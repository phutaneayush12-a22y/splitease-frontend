import type { AuthSession, User } from '../types';
import { request } from './api.client';

export const authService = {
  login: (email: string, password: string) => request<AuthSession>('/auth/login', {
    method: 'POST', body: { email, password }, public: true,
  }),
  register: (name: string, email: string, password: string) => request<AuthSession>('/auth/register', {
    method: 'POST', body: { name, email, password }, public: true,
  }),
  me: (signal: AbortSignal) => request<User>('/auth/me', { signal }),
};
