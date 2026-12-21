import type { Page, Settlement } from '../types';
import { request } from './api.client';

const path = (id: string) => '/groups/' + id + '/settlements';

export const settlementService = {
  list: (id: string, page: number, limit: number, signal: AbortSignal) =>
    request<Page<Settlement>>(path(id), { query: { page, limit }, signal }),
  record: (id: string, toUserId: string, amount: number) =>
    request<Settlement>(path(id), { method: 'POST', body: { toUserId, amount } }),
};
