import type {
  ILocationPriceInput,
  ILocationQuoteInput,
  ILaravelPaginatorResponse,
  IPriceBulkApplyInput,
  IPriceBulkApplyResponse,
  IPriceBulkPreviewInput,
  IPriceBulkPreviewResponse,
  IPriceChangeHistory,
  IPriceManagementQuery,
  IPriceManagementRow,
  IPromotionQuoteResponse,
  IResourceResponse,
  IWholesaleRule,
  IWholesaleRuleInput,
  IWholesaleTier,
  IWholesaleTierInput,
  IWholesaleTierAssignment,
  IWholesaleTierAssignmentInput,
} from '../types';
import { apiPath, encodeResourceId, type IDipleBillApiOptions, type IDipleBillHttpClient } from './http';

export const PRICE_COST_PERMISSIONS = {
  view: 'product.cost.view',
  update: 'product.cost.update',
} as const;

export function createDipleBillPricingApi(client: IDipleBillHttpClient, options?: IDipleBillApiOptions) {
  const path = apiPath(options);
  const pricePath = (productId: string) => path('/prices/' + encodeResourceId(productId));
  const tierPath = (tierId: string) => path('/wholesale-tiers/' + encodeResourceId(tierId));
  return {
    listPrices: (params?: IPriceManagementQuery, signal?: AbortSignal) =>
      client.get<ILaravelPaginatorResponse<IPriceManagementRow>>(path('/prices'), { params, signal }).then(({ data }) => data),
    updateLocation: (productId: string, input: ILocationPriceInput) =>
      client.put(pricePath(productId) + '/location', input).then(({ data }) => data),
    priceHistory: (productId: string, signal?: AbortSignal) =>
      client.get<IResourceResponse<IPriceChangeHistory[]>>(pricePath(productId) + '/history', { signal }).then(({ data }) => data.data),
    previewBulkEdit: (input: IPriceBulkPreviewInput, signal?: AbortSignal) =>
      client.post<IResourceResponse<IPriceBulkPreviewResponse>>(path('/prices/bulk/preview'), input, { signal }).then(({ data }) => data.data),
    applyBulkEdit: (input: IPriceBulkApplyInput) =>
      client.post<IResourceResponse<IPriceBulkApplyResponse>>(path('/prices/bulk/apply'), input).then(({ data }) => data.data),
    listWholesaleTiers: (signal?: AbortSignal) =>
      client.get<IResourceResponse<IWholesaleTier[]>>(path('/wholesale-tiers'), { signal }).then(({ data }) => data.data),
    createWholesaleTier: (input: IWholesaleTierInput) =>
      client.post<IResourceResponse<IWholesaleTier>>(path('/wholesale-tiers'), input).then(({ data }) => data.data),
    updateWholesaleTier: (tierId: string, input: Partial<IWholesaleTierInput>) =>
      client.put<IResourceResponse<IWholesaleTier>>(tierPath(tierId), input).then(({ data }) => data.data),
    deactivateWholesaleTier: (tierId: string) =>
      client.delete(tierPath(tierId)).then(({ data }) => data),
    listWholesaleRules: (tierId: string, signal?: AbortSignal) =>
      client.get<IResourceResponse<IWholesaleRule[]>>(tierPath(tierId) + '/rules', { signal }).then(({ data }) => data.data),
    saveWholesaleRule: (tierId: string, productId: string, input: IWholesaleRuleInput) =>
      client.put<IResourceResponse<IWholesaleRule>>(tierPath(tierId) + '/rules/' + encodeResourceId(productId), input).then(({ data }) => data.data),
    assignWholesaleTier: (id: string, input: IWholesaleTierAssignmentInput) =>
      client.patch<IResourceResponse<IWholesaleTierAssignment>>(path('/clients/' + encodeResourceId(id) + '/wholesale-tier'), input).then(({ data }) => data.data),
    quote: (input: ILocationQuoteInput, signal?: AbortSignal) =>
      client.post<IPromotionQuoteResponse>(path('/invoices/quote'), input, { signal }).then(({ data }) => data.data),
  };
}
