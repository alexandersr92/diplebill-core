export interface IDipleBillRequestOptions {
  params?: object;
  signal?: AbortSignal;
}

/** Pass the application's authenticated client; Core does not create sessions. */
export interface IDipleBillHttpClient {
  get<T>(url: string, options?: IDipleBillRequestOptions): Promise<{ data: T }>;
  post<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{ data: T }>;
  put<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{ data: T }>;
  patch<T>(url: string, data?: unknown, options?: IDipleBillRequestOptions): Promise<{ data: T }>;
  delete<T>(url: string, options?: IDipleBillRequestOptions): Promise<{ data: T }>;
}

export const encodeResourceId = (id: string): string => encodeURIComponent(id);

export interface IDipleBillApiOptions {
  /** Apps use /api as their Axios base. Set this to an empty string for a base ending in /api/v1. */
  versionPrefix?: '/v1' | '';
}

export function apiPath(options?: IDipleBillApiOptions) {
  const prefix = options?.versionPrefix ?? '/v1';
  return (resource: string) => prefix + resource;
}
