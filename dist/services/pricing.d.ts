import type { ILocationPriceInput, ILocationQuoteInput, ILaravelPaginatorResponse, IPriceBulkApplyInput, IPriceBulkApplyResponse, IPriceBulkPreviewInput, IPriceBulkPreviewResponse, IPriceChangeHistory, IPriceManagementQuery, IPriceManagementRow, IWholesaleRule, IWholesaleRuleInput, IWholesaleTier, IWholesaleTierInput, IWholesaleTierAssignment, IWholesaleTierAssignmentInput } from '../types';
import { type IDipleBillApiOptions, type IDipleBillHttpClient } from './http';
export declare const PRICE_COST_PERMISSIONS: {
    readonly view: 'product.cost.view';
    readonly update: 'product.cost.update';
};
export declare function createDipleBillPricingApi(client: IDipleBillHttpClient, options?: IDipleBillApiOptions): {
    listPrices: (params?: IPriceManagementQuery, signal?: AbortSignal) => Promise<ILaravelPaginatorResponse<IPriceManagementRow>>;
    updateLocation: (productId: string, input: ILocationPriceInput) => Promise<unknown>;
    priceHistory: (productId: string, signal?: AbortSignal) => Promise<IPriceChangeHistory[]>;
    previewBulkEdit: (input: IPriceBulkPreviewInput, signal?: AbortSignal) => Promise<IPriceBulkPreviewResponse>;
    applyBulkEdit: (input: IPriceBulkApplyInput) => Promise<IPriceBulkApplyResponse>;
    listWholesaleTiers: (signal?: AbortSignal) => Promise<IWholesaleTier[]>;
    createWholesaleTier: (input: IWholesaleTierInput) => Promise<IWholesaleTier>;
    updateWholesaleTier: (tierId: string, input: Partial<IWholesaleTierInput>) => Promise<IWholesaleTier>;
    deactivateWholesaleTier: (tierId: string) => Promise<unknown>;
    listWholesaleRules: (tierId: string, signal?: AbortSignal) => Promise<IWholesaleRule[]>;
    saveWholesaleRule: (tierId: string, productId: string, input: IWholesaleRuleInput) => Promise<({
        scope: 'global';
        store_id?: null;
        inventory_id?: null;
    } & {
        type: import("..").WholesaleRuleType;
        value: import("..").Money;
    } & {
        id: string;
        product_id: string;
        wholesale_tier_id: string;
        updated_at?: string;
    }) | ({
        scope: 'store';
        store_id: string;
        inventory_id?: null;
    } & {
        type: import("..").WholesaleRuleType;
        value: import("..").Money;
    } & {
        id: string;
        product_id: string;
        wholesale_tier_id: string;
        updated_at?: string;
    }) | ({
        scope: 'inventory';
        store_id?: null;
        inventory_id: string;
    } & {
        type: import("..").WholesaleRuleType;
        value: import("..").Money;
    } & {
        id: string;
        product_id: string;
        wholesale_tier_id: string;
        updated_at?: string;
    }) | ({
        scope: 'store_inventory';
        store_id: string;
        inventory_id: string;
    } & {
        type: import("..").WholesaleRuleType;
        value: import("..").Money;
    } & {
        id: string;
        product_id: string;
        wholesale_tier_id: string;
        updated_at?: string;
    })>;
    assignWholesaleTier: (id: string, input: IWholesaleTierAssignmentInput) => Promise<IWholesaleTierAssignment>;
    quote: (input: ILocationQuoteInput, signal?: AbortSignal) => Promise<{
        items: import("..").IPromotionQuoteItem[];
        total: number;
        discount: number;
        expected_total?: number;
    }>;
};
