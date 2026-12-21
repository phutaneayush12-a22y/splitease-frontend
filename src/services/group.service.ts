import type { Group } from '../types';
import { request } from './api.client';

export const groupService = {
  list: (signal: AbortSignal) => request<Group[]>('/groups', { signal }),
  get: (id: string, signal: AbortSignal) => request<Group>('/groups/' + id, { signal }),
  create: (name: string, description: string) => request<Group>('/groups', { method: 'POST', body: { name, description } }),
  addMember: (id: string, email: string) => request<Group>('/groups/' + id + '/members', { method: 'POST', body: { email } }),
};
