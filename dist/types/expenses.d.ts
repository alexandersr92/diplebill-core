import type { Money } from './location-pricing';
export type ExpenseStatus = 'draft' | 'pending' | 'partial' | 'paid' | 'cancelled';
export type ExpenseCurrency = 'NIO' | 'USD';
export type ExpensePaymentMethod = 'cash' | 'transfer' | 'card' | 'other';
export interface IExpenseCategory {
    id: string;
    name: string;
    organization_id?: string;
    is_active?: boolean;
}
export type IExpenseCategoryInput = Pick<IExpenseCategory, 'name' | 'is_active'>;
export interface IExpensePaymentInput {
    amount: Money;
    payment_date: string;
    method: ExpensePaymentMethod;
    reference?: string | null;
    cash_session_id?: string | null;
}
export interface IExpensePayment extends Omit<IExpensePaymentInput, 'cash_session_id'> {
    id: string;
    expense_id?: string;
    cash_transaction_id?: string | null;
    created_at?: string;
}
export interface IExpenseAllocationInput {
    store_id: string;
    amount: Money;
}
export interface IExpenseAllocation extends IExpenseAllocationInput {
    id?: string;
    expense_id?: string;
}
export interface IExpenseInput {
    category_id?: string | null;
    store_id?: string | null;
    inventory_id?: string | null;
    supplier?: string | null;
    beneficiary?: string | null;
    description: string;
    reference?: string | null;
    currency?: ExpenseCurrency | null;
    document_date: string;
    due_date?: string | null;
    subtotal: Money;
    tax?: Money;
    total: Money;
    notes?: string | null;
    allocations?: IExpenseAllocationInput[] | null;
}
export interface IExpense extends IExpenseInput {
    id: string;
    currency: ExpenseCurrency;
    tax: Money;
    paid_amount: Money;
    status: ExpenseStatus;
    category?: IExpenseCategory | null;
    payments?: IExpensePayment[];
    allocations?: IExpenseAllocation[];
    created_at?: string;
    updated_at?: string;
}
export interface IExpensesQuery {
    page?: number;
    pageSize?: number;
    search?: string;
    date_from?: string;
    date_to?: string;
    category_id?: string;
    store_id?: string;
    status?: ExpenseStatus;
}
export interface IFinancialReportQuery {
    date_from: string;
    date_to: string;
    store_id?: string;
    currency?: ExpenseCurrency;
}
export interface IFinancialReportSummary {
    date_from: string;
    date_to: string;
    store_id: string | null;
    currency: ExpenseCurrency;
    sales_gross: Money;
    discounts: Money;
    net_sales: Money;
    cogs: Money;
    gross_profit: Money;
    expenses: Money;
    operating_result: Money;
    cash_collected: Money;
    cash_expenses: Money;
    net_cash: Money;
    credit_outstanding: Money;
    cost_basis: string;
}
export interface IExpensePaymentResponse {
    expense: IExpense;
    payment: IExpensePayment;
}
