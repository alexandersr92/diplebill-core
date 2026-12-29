import { ICategory } from './categories';
import { IBrand } from './brands';
import type { IAppliedLocationPricing, Money } from './location-pricing';

export const SELL_TYPES = {
  CREDITO: 'credito',
  CONTADO: 'contado'
};

export const PAYMENT_METHODS = {
  EFECTIVO: 'CASH',
  TRANSFERENCIA: 'BACS'
};

export type InvoiceItemType = 'product' | 'free' | 'gift';
export type PriceTier = 'retail' | 'wholesale' | 'promotion' | 'gift';
export type PromotionType = 'percentage' | 'fixed_amount' | 'buy_x_get_x' | 'buy_x_get_y';

export interface IPromotionSummary {
  id: string;
  name: string;
  type: PromotionType;
}

export interface IPricingSnapshot extends IAppliedLocationPricing {
  /** Promotion data are present only when the sale applied a promotion. */
  name?: string;
  type?: PromotionType;
  value?: number | string | null;
  buy_quantity?: number | string | null;
  reward_quantity?: number | string | null;
  reward_product_id?: string | null;
  buy_product_id?: string | null;
  promotion_discount?: number;
  version?: number;
  wholesale_rule_id?: string | null;
  unit_cost?: Money | null;
  unit_price?: Money;
}

export interface IPromotionQuoteItem extends IAppliedLocationPricing {
  item_type: InvoiceItemType;
  product_id: string | null;
  product_name?: string | null;
  sku?: string | null;
  origin_product_id?: string | null;
  inventory_id?: string | null;
  quantity: number;
  price: number;
  price_tier: PriceTier;
  discount: number;
  total: number;
  tax: number;
  grand_total: number;
  promotion_id?: string | null;
  pricing_snapshot?: IPricingSnapshot | null;
}

export interface IPromotionQuoteResponse {
  data: { items: IPromotionQuoteItem[]; total: number; discount: number; expected_total?: number };
}

export interface IGetBillingProducts {
  page: number;
  perPage: number;
  storeId?: string;
}

export type { ICategory };

export interface ITag {
  id: string;
  name: string;
}

// export interface IProductBase {
//   id: string;
//   sku: string;
//   barcode: string;
//   name: string;
//   image: string;
//   cost: number;
//   price: number;
//   stock: number;
//   min_stock: number;
//   unit_of_measure: string;
//   categories: ICategory[];
//   tags: ITag[];
//   inventory: IInventoryInProduct[];
// }

export interface IProducts extends Pick<IAppliedLocationPricing, 'price_source' | 'cost_source'> {
  id: string;
  product_id: string;
  sku: string;
  barcode: string;
  name: string;
  product?: string;
  image: string;
  cost: number;
  price: number;
  wholesale_price?: number | null;
  quantity: number;
  min_stock: number;
  unit_of_measure: string;
  category_id?: string | null;
  brand_id?: string | null;
  brand?: IBrand | null;
  categories: ICategory[];
  tags: ITag[];
  inventory: IInventoryInProduct[];
}

export interface IInventoryInProduct {
  id: string;
  quantity: number;
  inventory_id: string;
  inventory_name: string;
  store_id?: string | null;
  price?: Money | null;
  cost?: Money | null;
}

export interface IInvoiceProduct extends Omit<Partial<IProducts>, 'product_id'>, IAppliedLocationPricing {
  id: string;
  name: string;
  item_type?: InvoiceItemType;
  description?: string | null;
  product_id?: string | null;
  cost?: number;
  inventory_name?: string;
  inventory_id?: string | null;
  quantity: number;
  price: number;
  price_tier?: PriceTier;
  retail_price?: number;
  promotion_id?: string | null;
  pricing_snapshot?: IPricingSnapshot | null;
  discount: number;
  total: number;
  tax: number;
  grand_total: number;
  temp_id?: string;
}

export interface IGetBillingProductsResponse {
  data: IProducts[];
  meta: {
    per_page: number;
    total: number;
    current_page: number;
  };
}

export interface IBillingProductsProductsState {
  products: IProducts[];
  productsSelected: IInvoiceProduct[];
  invoice: IInvoice;
  invoices: ISingleInvoice[];
  lastNumberInvoice: string | number;
  isLoading: boolean;
  error: null | string;
  status: 'idle' | 'pending' | 'fulfilled' | 'rejected';
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
  isEditing: boolean;
  editingInvoiceId: string | null;
  editingInvoiceNumber: string | null;
}

// export interface INewBilling {
//   inventoryId: string;
//   storeId: string;
//   invoiceNumber: string;
//   invoiceDate: string;
//   clientName: string;
//   idSeller: string;
//   idClient?: string;
//   credit?: boolean;
//   creditAmount?: number;
//   expDate: string;
//   paymentMethod: 'BACS' | 'CASH' | 'BANK' | string;
//   paymentDate: string;
//   invoiceDescription: string;
//   invoiceProducts: {
//     id: string;
//     inventoryId: string;
//     price: number;
//     stock: number;
//     discount: number;
//     tax: number;
//     grandTotal: number;
//   }[];
// }

// export interface IAddNewInvoice {
//   inventory_id?: string;
//   store_id: string;
//   invoice_number: string;
//   invoice_date: string;
//   client_name: string;
//   seller_id: string;
//   client_id?: string;
//   idCredit?: boolean;
//   creditAmount?: number;
//   expDate: string;
//   payment_method: 'BACS' | 'CASH' | 'BANK' | string;
//   payment_date: string;
//   invoice_note: string;
//   products: InvoiceProduct[];
//   init_payment: number;
//   total: number;
//   discount: number;
//   tax: number;
//   grand_total: number;
// }

export interface IInvoice {
  client_id: string | null;
  store_id: string;
  invoice_number: string;
  invoice_date: string;
  invoice_note: string;
  client_name: string;
  total: number;
  discount: number;
  tax: number;
  grand_total: number;
  payment_method: string;
  payment_date: string;
  products: IInvoiceProducts[];
  isCredit: boolean;
  init_payment: number;
  seller_id: string | null;
  payment_metadata?: any;
}

export interface IInvoices extends IInvoice {
  id: string;
  invoice_status?: 'draft' | 'proforma' | 'completed' | 'credit' | 'canceled' | string;
  invoice_type?: string;
  proforma_id?: string | null;
  converted_invoice_id?: string | null;
  converted_at?: string | null;
  version?: number;
  total_items?: number;
  client?: IInvoiceClient;
}

export interface IInvoiceProducts extends IAppliedLocationPricing {
  item_type?: InvoiceItemType;
  description?: string | null;
  product_id?: string | null;
  price_tier?: PriceTier;
  promotion_id?: string | null;
  pricing_snapshot?: IPricingSnapshot | null;
  inventory_id?: string | null;
  quantity: number;
  price: number;
  cost?: number;
  total: number;
  discount: number;
  tax: number;
  grand_total: number;
}

export interface IInvoiceBase {
  id?: string;
  client_name: string;
  invoice_number: string;
  invoice_date: string;
  invoice_status: string;
  total_items: number;
  client: IInvoiceClient;
  grand_total: number;
  invoice_note?: string | null;
}

export interface IInvoiceClient {
  id?: string;
  organization_id: string;
  name: string;
  cedula_ruc?: string | null;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zip: null | string;
  status: string;
  wholesaler: number;
  wholesale_tier_id?: string | null;
  notes: string;
}

export interface ISingleInvoice extends IInvoiceBase {
  client_id: string | null;
  discount: number;
  tax: number;
  method: null | string;
  invoice_type?: string;
  invoice_note?: string;
  payment_metadata?: any;
  seller_id?: string | null;
  seller?: string | null;
  client_cedula_ruc?: string | null;
  invoice_details: (IAppliedLocationPricing & {
    id: string;
    item_type?: InvoiceItemType;
    description?: string | null;
    product_id?: string | null;
    product_name?: string | null;
    inventory_id?: string | null;
    quantity: number;
    price: number;
    cost?: number;
    total: number;
    sku?: string | null;
    barcode?: string | null;
    discount?: number;
    tax?: number;
    grand_total?: number;
    sort_order?: number;
    price_tier?: PriceTier;
    promotion_id?: string | null;
    pricing_snapshot?: IPricingSnapshot | null;
  })[];
}

export interface IGetSingleInvoiceResponse {
  data: ISingleInvoice;
}

/** Totales del conjunto filtrado completo, independientes de la página. */
export interface IInvoiceListSummary {
  valid_count: number;
  valid_amount: number | string;
  canceled_count: number;
  canceled_amount: number | string;
  currency: string;
}

export interface IReplaceInvoiceResponse {
  message: string;
  invoice: ISingleInvoice;
}

export interface IGetInvoiceResponse {
  data: ISingleInvoice[];
  summary?: IInvoiceListSummary;
  meta: {
    last_page: number;
    per_page: number;
    total: number;
    current_page: number;
  };
}
