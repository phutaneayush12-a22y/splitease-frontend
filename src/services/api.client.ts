import { API_BASE, TOKEN_KEY } from '../constants';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = {
  method?: 'POST' | 'PATCH' | 'DELETE';
  body?: object;
  query?: Record<string, string | number | undefined>;
  public?: boolean;
  signal?: AbortSignal;
};

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined) query.set(key, String(value));
  }
  const headers = new Headers({ Accept: 'application/json' });
  const token = options.public ? null : localStorage.getItem(TOKEN_KEY);
  if (token) headers.set('Authorization', 'Bearer ' + token);
  if (options.body) headers.set('Content-Type', 'application/json');

  let response: Response;
  try {
    response = await fetch(API_BASE + path + (query.size ? '?' + query : ''), {
      method: options.method ?? 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new ApiError(0, 'Could not reach the SplitEase API. Check your connection and try again.');
  }

  if (response.status === 204) return undefined as T;
  if (response.status === 401 && !options.public && localStorage.getItem(TOKEN_KEY) === token) {
    window.dispatchEvent(new Event('splitease:unauthorized'));
  }
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const details = Array.isArray(result?.details) ? result.details.map(({ field, message }: { field: string; message: string }) =>
      field ? field + ' — ' + message : message).join(' ') : '';
    throw new ApiError(response.status, [result?.message || 'Request failed (HTTP ' + response.status + ').', details].filter(Boolean).join(' '));
  }
  if (result?.success !== true || !('data' in result)) throw new ApiError(response.status, 'The API returned an unexpected response.');
  return result.data as T;
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}
