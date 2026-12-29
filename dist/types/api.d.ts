/** Envelopes used by DipleBill's Laravel resource endpoints. */
export interface IResourceResponse<T> {
    data: T;
}
export interface IPaginatedResourceResponse<T> extends IResourceResponse<T[]> {
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from?: number | null;
        to?: number | null;
    };
    links?: {
        first?: string | null;
        last?: string | null;
        prev?: string | null;
        next?: string | null;
    };
}
