export const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(/\/+$/, '');
export const TOKEN_KEY = 'splitease.accessToken';
export const PAGE_SIZE = 20;
export const MAX_PAGE = 100_000;
