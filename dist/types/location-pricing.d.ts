/** Laravel decimal fields may be serialized as strings. */
export type Money = number | string;
/** Location precedence: store+inventory, store, inventory, global. */
export type PricingScope = {
    scope: 'global';
    store_id?: null;
    inventory_id?: null;
} | {
    scope: 'store';
    store_id: string;
    inventory_id?: null;
} | {
    scope: 'inventory';
    store_id?: null;
    inventory_id: string;
} | {
    scope: 'store_inventory';
    store_id: string;
    inventory_id: string;
};
export type LocationPriceSource = PricingScope['scope'] | 'legacy_inventory' | 'legacy_wholesale' | 'wholesale_tier' | 'promotion' | 'manual';
export type WholesaleRuleType = 'fixed_price' | 'percentage' | 'fixed_amount';
export interface IWholesaleTier {
    id: string;
    name: string;
    code: string;
    is_active: boolean;
    rules_count?: number;
    created_at?: string;
    updated_at?: string;
}
export type IWholesaleTierSummary = Pick<IWholesaleTier, 'id' | 'name' | 'code' | 'is_active'>;
export interface IWholesaleTierAssignmentInput {
    wholesale_tier_id: string | null;
}
export interface ILocationQuoteItemInput {
    product_id: string;
    quantity: number;
    inventory_id?: string | null;
    price_tier?: 'retail' | 'wholesale' | null;
    /** Legacy POS fields. The server validates and resolves prices for the location. */
    price?: number;
    discount?: number;
    tax?: number;
}
export interface ILocationQuoteInput {
    client_id?: string | null;
    store_id?: string | null;
    inventory_id?: string | null;
    invoice_date?: string | null;
    items: ILocationQuoteItemInput[];
}
/** New fields are optional because historical documents predate location pricing. */
export interface IAppliedLocationPricing {
    store_id?: string | null;
    inventory_id?: string | null;
    retail_price?: number;
    wholesale_tier_id?: string | null;
    wholesale_tier_name?: string | null;
    location_scope?: PricingScope['scope'] | null;
    price_source?: LocationPriceSource | null;
    cost_source?: LocationPriceSource | null;
}
export type IWholesaleTierInput = Pick<IWholesaleTier, 'name' | 'code'> & Partial<Pick<IWholesaleTier, 'is_active'>>;
export interface IWholesaleTierAssignment {
    client_id: string;
    wholesale_tier_id: string | null;
    wholesale_tier_name: string | null;
}
export type IWholesaleRuleInput = PricingScope & {
    type: WholesaleRuleType;
    value: Money;
};
export type IWholesaleRule = IWholesaleRuleInput & {
    id: string;
    product_id: string;
    wholesale_tier_id: string;
    updated_at?: string;
};
export interface IWholesalePriceCell {
    id: string;
    name: string;
    code: string;
    type: WholesaleRuleType | null;
    value: Money | null;
    effective_price: Money | null;
}
export interface IPriceManagementQuery {
    search?: string;
    q?: string;
    store_id?: string;
    inventory_id?: string;
    category_id?: string;
    wholesale_tier_id?: string;
    page?: number;
    per_page?: number;
}
export interface IPriceManagementRow {
    id: string;
    product_id: string;
    name: string;
    sku: string | null;
    barcode: string | null;
    category_id: string | null;
    scope: PricingScope['scope'];
    store_id: string | null;
    inventory_id: string | null;
    /** May be omitted for users without permission to view cost. */
    cost?: Money | null;
    price: Money | null;
    price_source: LocationPriceSource | null;
    cost_source?: LocationPriceSource | null;
    wholesale_tiers: IWholesalePriceCell[];
}
export type ILocationPriceInput = PricingScope & {
    /** Absent leaves the field unchanged; null removes a local override. */
    price?: Money | null;
    cost?: Money | null;
};
export interface IPriceChangeHistory {
    id: string;
    product_id: string;
    field: PriceBulkField;
    scope: PricingScope['scope'];
    store_id: string | null;
    inventory_id: string | null;
    old_value: Money | null;
    new_value: Money | null;
    user_id: string | null;
    operation: PriceBulkOperation | 'update';
    overwrite_local: boolean | number;
    created_at: string;
}
export type PriceBulkField = 'price' | 'cost';
export type PriceBulkOperation = 'set' | 'increase_percent' | 'decrease_percent' | 'inherit';
type PriceBulkEdit = {
    operation: Exclude<PriceBulkOperation, 'inherit'>;
    value: number;
} | {
    operation: 'inherit';
    value?: never;
};
export type IPriceBulkPreviewInput = PricingScope & PriceBulkEdit & {
    product_ids?: string[];
    search?: string;
    field: PriceBulkField;
    overwrite_local: boolean;
};
export type IPriceBulkApplyInput = IPriceBulkPreviewInput & {
    preview_token: string;
};
export interface IPriceBulkPreviewRow {
    product_id: string;
    name: string;
    sku: string | null;
    location: {
        scope: PricingScope['scope'];
        store_id: string | null;
        inventory_id: string | null;
    };
    before: Money | null;
    after: Money | null;
    is_override: boolean;
    overrides_to_overwrite: number;
}
export interface IPriceBulkPreviewResponse {
    preview_token: string;
    affected_count: number;
    overridden_count: number;
    rows: IPriceBulkPreviewRow[];
}
export interface IPriceBulkApplyResponse {
    updated_count: number;
    rejected_count: number;
}
export {};
