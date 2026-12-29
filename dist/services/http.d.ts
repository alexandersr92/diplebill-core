export interface IDipleBillRequestOptions {
    params?: object;
    signal?: AbortSignal;
}
/** Pass the application's authenticated client; Core does not create sessions. */
export interface IDipleBillHttpClient {
    get<T>(url: string, options?: IDipleBillRequestOptions): Promise<{
        data: T;
    }>;
    post<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{
        data: T;
    }>;
    put<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{
        data: T;
    }>;
    patch<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{
        data: T;
    }>;
    delete<T>(url: string, options?: IDipleBillRequestOptions): Promise<{
        data: T;
    }>;
}
export declare const encodeResourceId: (id: string) => string;
