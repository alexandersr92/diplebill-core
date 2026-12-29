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
/** Direct response from Laravel's LengthAwarePaginator, without a resource wrapper. */
export interface ILaravelPaginatorResponse<T> extends IResourceResponse<T[]> {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    first_page_url: string;
    last_page_url: string;
    next_page_url: string | null;
    prev_page_url: string | null;
    path: string;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}
