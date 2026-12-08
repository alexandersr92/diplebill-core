import type { IInvoice, IInvoiceProduct } from './billing';
export type InvoiceDraftStatus = 'draft';
export interface IInvoiceDraft extends Omit<Partial<IInvoice>, 'products'> {
    id: string;
    invoice_status: InvoiceDraftStatus;
    products: IInvoiceProduct[];
    seller_id?: string | null;
    store_id?: string;
    proforma_id?: string | null;
    converted_invoice_id?: string | null;
    version?: number;
    updated_at?: string;
}
export interface IInvoiceDraftInput extends Omit<Partial<IInvoice>, 'products'> {
    products: IInvoiceProduct[];
}
