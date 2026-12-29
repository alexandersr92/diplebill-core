const test = require('node:test');
const assert = require('node:assert/strict');
const axios = require('axios');
const { createDipleBillPricingApi, createDipleBillExpenseApi } = require('../dist');

function mockClient(payload) {
  const requests = [];
  const client = axios.create({
    baseURL: 'https://example.invalid/api/v1',
    headers: { 'X-Session-Test': 'authenticated-client' },
    adapter: async config => {
      requests.push(config);
      return { data: payload, status: 200, statusText: 'OK', headers: {}, config };
    },
  });
  return { client, requests };
}

test('quotes preserve location, date, and session handling and unwrap a Laravel resource', async () => {
  const quote = { total: 80, discount: 0, items: [{ price: 80, wholesale_tier_id: 'tier' }] };
  const { client, requests } = mockClient({ data: quote });
  const options = {
    store_id: 'store',
    client_id: 'client',
    invoice_date: '2026-12-29',
    items: [{ product_id: 'item', inventory_id: 'shared', quantity: 1, price_tier: 'wholesale' }],
  };
  const { signal } = new AbortController();
  assert.deepEqual(await createDipleBillPricingApi(client).quote(options, signal), quote);
  const [request] = requests;
  assert.equal(request.url, '/invoices/quote');
  assert.equal(request.method, 'post');
  assert.equal(request.signal, signal);
  assert.equal(request.headers.get('X-Session-Test'), 'authenticated-client');
  assert.deepEqual(JSON.parse(request.data), options);
});

test('list prices carries search/location scope and retains pagination', async () => {
  const response = { data: [], meta: { current_page: 1, last_page: 1, per_page: 20, total: 0 } };
  const { client, requests } = mockClient(response);
  const filters = { q: 'sku-01', store_id: 'store', inventory_id: 'warehouse', page: 1, per_page: 20 };
  assert.deepEqual(await createDipleBillPricingApi(client).listPrices(filters), response);
  assert.equal(requests[0].url, '/prices');
  assert.deepEqual(requests[0].params, filters);
});

test('expenses payment request preserves amount and date and encodes route id', async () => {
  const response = { expense: { id: 'x', paid_amount: '12.20' }, payment: { id: 'p', amount: '12.20' } };
  const { client, requests } = mockClient(response);
  const input = { amount: '12.20', payment_date: '2026-12-29', method: 'transfer', reference: 'r' };
  assert.deepEqual(await createDipleBillExpenseApi(client).recordPayment('x/y', input), response);
  assert.equal(requests[0].url, '/expenses/x%2Fy/payments');
  assert.equal(requests[0].method, 'post');
  assert.deepEqual(JSON.parse(requests[0].data), input);
});

test('server conflicts remain visible to the consuming application', async () => {
  const error = Object.assign(new Error('Stale quote'), { response: { status: 409 } });
  const client = axios.create({ adapter: async () => { throw error; } });
  await assert.rejects(createDipleBillPricingApi(client).quote({ items: [] }), e => e === error);
});

test('bulk edits apply only the explicit scope and matching preview token', async () => {
  const preview = { data: { preview_token: 'preview-id', affected_count: 1, overridden_count: 0, rows: [] } };
  const change = {
    scope: 'store_inventory', store_id: 'store', inventory_id: 'warehouse', product_ids: ['item'],
    field: 'price', operation: 'set', value: 110, overwrite_local: false,
  };
  const first = mockClient(preview);
  const result = await createDipleBillPricingApi(first.client).previewBulkEdit(change);
  assert.deepEqual(result, preview.data);
  assert.equal(first.requests[0].url, '/prices/bulk/preview');
  assert.deepEqual(JSON.parse(first.requests[0].data), change);
  const second = mockClient({ data: { updated_count: 1, rejected_count: 0 } });
  const apply = { ...change, preview_token: result.preview_token };
  assert.deepEqual(await createDipleBillPricingApi(second.client).applyBulkEdit(apply), { updated_count: 1, rejected_count: 0 });
  assert.equal(second.requests[0].url, '/prices/bulk/apply');
  assert.deepEqual(JSON.parse(second.requests[0].data), apply);
});
