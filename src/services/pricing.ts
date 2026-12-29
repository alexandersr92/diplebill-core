import type {
  ILocationQuoteInput,
  IPaginatedResourceResponse,
  IPriceManagementQuery,
  IPriceManagementRow,
  IPromotionQuoteResponse,
  IResourceResponse,
  IWholesaleTier,
  IWholesaleTierAssignmentInput,
} from '../types';
import { encodeResourceId, type IDipleBillHttpClient } from './http';

/** Paths are relative to the same API base URL configured by Admin/Seller. */
export function createDipleBillPricingApi(client: IDipleBillHttpClient) {
  return {
    listPrices: (params?: IPriceManagementQuery, signal?: AbortSignal) =>
      client.get<IPaginatedResourceResponse<IPriceManagementRow>>('/prices', { params, signal }).then(({ data }) => data),
    listWholesaleTiers: (signal?: AbortSignal) =>
      client.get<IResourceResponse<IWholesaleTier[]>>('/wholesale-tiers', { signal }).then(({ data }) => data.data),
    assignWholesaleTier: (id: string, input: IWholesaleTierAssignmentInput) =>
      client.patch('/clients/' + encodeResourceId(id) + '/wholesale-tier', input).then(({ data }) => data),
    quote: (input: ILocationQuoteInput, signal?: AbortSignal) =>
      client.post<IPromotionQuoteResponse>('/invoices/quote', input, { signal }).then(({ data }) => data.data),
  };
}
