import type { ILocationQuoteInput, IPaginatedResourceResponse, IPriceManagementQuery, IPriceManagementRow, IWholesaleTier, IWholesaleTierAssignmentInput } from '../types';
import { type IDipleBillHttpClient } from './http';
/** Paths are relative to the same API base URL configured by Admin/Seller. */
export declare function createDipleBillPricingApi(client: IDipleBillHttpClient): {
    listPrices: (params?: IPriceManagementQuery, signal?: AbortSignal) => Promise<IPaginatedResourceResponse<IPriceManagementRow>>;
    listWholesaleTiers: (signal?: AbortSignal) => Promise<IWholesaleTier[]>;
    assignWholesaleTier: (id: string, input: IWholesaleTierAssignmentInput) => Promise<unknown>;
    quote: (input: ILocationQuoteInput, signal?: AbortSignal) => Promise<{
        items: import("..").IPromotionQuoteItem[];
        total: number;
        discount: number;
        expected_total?: number;
    }>;
};
