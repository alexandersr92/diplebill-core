import axios from 'axios';
import {
  createDipleBillExpenseApi,
  createDipleBillPricingApi,
  type IClient,
  type IExpenseInput,
  type ILocationPriceInput,
  type IPromotionQuoteResponse,
  type IWholesaleRuleInput,
} from '../dist';

const client = axios.create({ baseURL: 'https://example.invalid/api/v1' });
const pricing = createDipleBillPricingApi(client);
const expenses = createDipleBillExpenseApi(client);

const sharedWarehouse: ILocationPriceInput = { scope: 'inventory', inventory_id: 'warehouse', cost: '35.00' };
const localOverride: ILocationPriceInput = { scope: 'store_inventory', store_id: 'store', inventory_id: 'warehouse', price: null };
const tierRule: IWholesaleRuleInput = { scope: 'store', store_id: 'store', type: 'fixed_price', value: '60.00' };
// @ts-expect-error A combined scope must specify both the store and the warehouse.
const malformedScope: ILocationPriceInput = { scope: 'store_inventory', store_id: 'store', price: 60 };
// @ts-expect-error Legacy clients may lack a tier, but a supplied ID is not numeric.
const malformedClient: IClient = { name: 'Retail', has_credit: false, wholesaler: false, stores: [], wholesale_tier_id: 12 };
const legacyClient: IClient = { name: 'Retail', has_credit: false, wholesaler: false, stores: [] };
const legacyQuote: IPromotionQuoteResponse = { data: { discount: 5, total: 95, items: [
  { item_type: 'product', product_id: 'product', quantity: 1, price: 100, price_tier: 'retail',
    discount: 5, total: 95, tax: 0, grand_total: 95, pricing_snapshot: { name: 'Promo', type: 'fixed_amount', promotion_discount: 5 } },
] } };
const rental: IExpenseInput = { description: 'Renta', document_date: '2026-12-29', subtotal: '600.00', total: '600.00' };

export async function typecheckConsumer() {
  const quoted = await pricing.quote({
    invoice_date: '2026-12-29',
    store_id: 'store',
    items: [{ product_id: 'product', inventory_id: 'warehouse', quantity: 1, price_tier: 'wholesale' }],
  });
  const expense = await expenses.create(rental);
  return [expense.paid_amount, quoted.items[0]?.wholesale_tier_id, legacyQuote.data.total, sharedWarehouse.cost,
    localOverride.price, tierRule.value, legacyClient.id, malformedScope.scope, malformedClient.wholesale_tier_id];
}
