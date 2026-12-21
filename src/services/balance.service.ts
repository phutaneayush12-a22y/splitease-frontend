import type { Balances } from '../types';
import { request } from './api.client';

export const balanceService = {
  get: (id: string, signal: AbortSignal) => request<Balances>('/groups/' + id + '/balances', { signal }),
};
