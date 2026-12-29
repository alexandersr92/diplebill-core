import type { IExpense, IExpenseCategory, IExpenseCategoryInput, IExpenseInput, IExpensePaymentInput, IExpensePaymentResponse, IExpensesQuery, IFinancialReportQuery, IFinancialReportSummary, IPaginatedResourceResponse } from '../types';
import { type IDipleBillHttpClient } from './http';
export declare function createDipleBillExpenseApi(client: IDipleBillHttpClient): {
    list: (params?: IExpensesQuery, signal?: AbortSignal) => Promise<IPaginatedResourceResponse<IExpense>>;
    get: (id: string, signal?: AbortSignal) => Promise<IExpense>;
    create: (input: IExpenseInput) => Promise<IExpense>;
    update: (id: string, input: Partial<IExpenseInput>) => Promise<IExpense>;
    recordPayment: (id: string, input: IExpensePaymentInput) => Promise<IExpensePaymentResponse>;
    cancel: (id: string) => Promise<unknown>;
    listCategories: (signal?: AbortSignal) => Promise<IExpenseCategory[]>;
    createCategory: (input: IExpenseCategoryInput) => Promise<IExpenseCategory>;
    updateCategory: (id: string, input: IExpenseCategoryInput) => Promise<IExpenseCategory>;
    removeCategory: (id: string) => Promise<{
        message: string;
    }>;
    financialReport: (params: IFinancialReportQuery, signal?: AbortSignal) => Promise<IFinancialReportSummary>;
};
