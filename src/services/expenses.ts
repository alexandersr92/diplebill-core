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
  IPaginatedResourceResponse,
} from '../types';
import { encodeResourceId, type IDipleBillHttpClient } from './http';

const documentPath = (id: string) => '/expenses/' + encodeResourceId(id);
const categoryPath = (id: string) => '/expense-categories/' + encodeResourceId(id);

export function createDipleBillExpenseApi(client: IDipleBillHttpClient) {
  return {
    list: (params?: IExpensesQuery, signal?: AbortSignal) =>
      client.get<IPaginatedResourceResponse<IExpense>>('/expenses', { params, signal }).then(({ data }) => data),
    get: (id: string, signal?: AbortSignal) =>
      client.get<IExpense>(documentPath(id), { signal }).then(({ data }) => data),
    create: (input: IExpenseInput) =>
      client.post<IExpense>('/expenses', input).then(({ data }) => data),
    update: (id: string, input: Partial<IExpenseInput>) =>
      client.put<IExpense>(documentPath(id), input).then(({ data }) => data),
    recordPayment: (id: string, input: IExpensePaymentInput) =>
      client.post<IExpensePaymentResponse>(documentPath(id) + '/payments', input).then(({ data }) => data),
    cancel: (id: string) =>
      client.post(documentPath(id) + '/cancel').then(({ data }) => data),
    listCategories: (signal?: AbortSignal) =>
      client.get<IExpenseCategory[]>('/expense-categories', { signal }).then(({ data }) => data),
    createCategory: (input: IExpenseCategoryInput) =>
      client.post<IExpenseCategory>('/expense-categories', input).then(({ data }) => data),
    updateCategory: (id: string, input: IExpenseCategoryInput) =>
      client.put<IExpenseCategory>(categoryPath(id), input).then(({ data }) => data),
    removeCategory: (id: string) =>
      client.delete<{ message: string }>(categoryPath(id)).then(({ data }) => data),
    financialReport: (params: IFinancialReportQuery, signal?: AbortSignal) =>
      client.get<IFinancialReportSummary>('/financial-reports', { params, signal }).then(({ data }) => data),
  };
}
