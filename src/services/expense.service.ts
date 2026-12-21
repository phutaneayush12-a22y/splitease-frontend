import type { Expense, ExpenseInput, Page, SplitType } from '../types';
import { request } from './api.client';

const path = (groupId: string) => '/groups/' + groupId + '/expenses';

export const expenseService = {
  list: (id: string, query: { page: number; limit: number; search?: string; splitType?: SplitType }, signal: AbortSignal) =>
    request<Page<Expense>>(path(id), { query, signal }),
  create: (id: string, body: ExpenseInput) => request<Expense>(path(id), { method: 'POST', body }),
  update: (id: string, expenseId: string, body: Partial<ExpenseInput>) =>
    request<Expense>(path(id) + '/' + expenseId, { method: 'PATCH', body }),
  remove: (id: string, expenseId: string) => request<void>(path(id) + '/' + expenseId, { method: 'DELETE' }),
};
