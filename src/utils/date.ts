export function expenseDay(value: string): string {
  return value.slice(0, 10);
}

export function validExpenseDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.valueOf()) && expenseDay(date.toISOString()) === value;
}

export function today(): string {
  const local = new Date();
  return [String(local.getFullYear()).padStart(4, '0'), String(local.getMonth() + 1).padStart(2, '0'), String(local.getDate()).padStart(2, '0')].join('-');
}

const expenseFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });
const localFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export const formatExpenseDay = (value: string) => expenseFormat.format(new Date(expenseDay(value) + 'T00:00:00Z'));
export const formatTimestamp = (value: string) => localFormat.format(new Date(value));
