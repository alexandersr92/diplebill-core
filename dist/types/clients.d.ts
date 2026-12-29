import type { IWholesaleTierSummary } from './location-pricing';
export interface IClient {
    id?: string;
    name: string;
    cedula_ruc?: string | null;
    phone?: string | null;
    city?: string | null;
    state?: string | null;
    has_credit: boolean;
    wholesaler: boolean;
    wholesale_tier_id?: string | null;
    wholesale_tier?: IWholesaleTierSummary | null;
    created_at?: string;
    updated_at?: string;
    stores: string[];
}
export type TClients = IClient[];
export interface ISingleClient {
    id?: string;
    name: string;
    cedula_ruc?: string | null;
    email?: string | null;
    phone?: string | null;
    city?: string | null;
    state?: string | null;
    address?: string | null;
    country?: string | null;
    has_credit: boolean;
    notes?: string | null;
    organization_id?: string;
    wholesaler: boolean;
    wholesale_tier_id?: string | null;
    wholesale_tier?: IWholesaleTierSummary | null;
    created_at?: string;
    updated_at?: string;
    stores?: string[];
}
export interface IUpdatedClient {
    id?: string;
    name: string;
    cedula_ruc?: string | null;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    wholesaler: boolean;
    wholesale_tier_id?: string | null;
    has_credit: boolean;
    notes?: string | null;
}
export interface IAddClient {
    name: string;
    cedula_ruc?: string | null;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    wholesaler: boolean;
    wholesale_tier_id?: string | null;
    organization_id: string;
    notes?: string | null;
    stores: string[];
}
