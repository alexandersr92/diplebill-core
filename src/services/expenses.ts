import type {
  IExpense,
  IExpenseCategory,
  IExpenseCategoryInput,
  IExpenseInput,
  IExpensePaymentInput,
  IExpensePaymentResponse,
  IExpensesQuery,
  IFinancialReportQuery,
  IFinancialReportSummary,
  ILaravelPaginatorResponse,
} from '../types';
import { apiPath, encodeResourceId, type IDipleBillApiOptions, type IDipleBillHttpClient } from './http';

export function createDipleBillExpenseApi(client: IDipleBillHttpClient, options?: IDipleBillApiOptions) {
  const path = apiPath(options);
  const documentPath = (id: string) => path('/expenses/' + encodeResourceId(id));
  const categoryPath = (id: string) => path('/expense-categories/' + encodeResourceId(id));
  return {
    list: (params?: IExpensesQuery, signal?: AbortSignal) =>
      client.get<ILaravelPaginatorResponse<IExpense>>(path('/expenses'), { params, signal }).then(({ data }) => data),
    get: (id: string, signal?: AbortSignal) =>
      client.get<IExpense>(documentPath(id), { signal }).then(({ data }) => data),
    create: (input: IExpenseInput) =>
      client.post<IExpense>(path('/expenses'), input).then(({ data }) => data),
    update: (id: string, input: Partial<IExpenseInput>) =>
      client.put<IExpense>(documentPath(id), input).then(({ data }) => data),
    recordPayment: (id: string, input: IExpensePaymentInput) =>
      client.post<IExpensePaymentResponse>(documentPath(id) + '/payments', input).then(({ data }) => data),
    cancel: (id: string) =>
      client.post<IExpense>(documentPath(id) + '/cancel').then(({ data }) => data),
    listCategories: (signal?: AbortSignal) =>
      client.get<IExpenseCategory[]>(path('/expense-categories'), { signal }).then(({ data }) => data),
    createCategory: (input: IExpenseCategoryInput) =>
      client.post<IExpenseCategory>(path('/expense-categories'), input).then(({ data }) => data),
    updateCategory: (id: string, input: IExpenseCategoryInput) =>
      client.put<IExpenseCategory>(categoryPath(id), input).then(({ data }) => data),
    removeCategory: (id: string) =>
      client.delete<{ message: string }>(categoryPath(id)).then(({ data }) => data),
    financialReport: (params: IFinancialReportQuery, signal?: AbortSignal) =>
      client.get<IFinancialReportSummary>(path('/financial-reports'), { params, signal }).then(({ data }) => data),
  };
}
