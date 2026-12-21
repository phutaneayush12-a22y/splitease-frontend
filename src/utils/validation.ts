import type { Expense, ExpenseInput, Share } from '../types/index.ts';
import { expenseDay, validExpenseDay } from './date.ts';
import { parsePaise, sumPaise } from './money.ts';

export function validEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function authError(email: string, password: string, name?: string): string | null {
  if (name !== undefined && (name.trim().length < 1 || name.trim().length > 100)) return 'Enter a name of up to 100 characters.';
  if (!validEmail(email)) return 'Enter a valid email address.';
  if (!password.length || (name !== undefined && password.length < 8)) return name === undefined ? 'Enter your password.' : 'Use at least eight characters for your password.';
  if (new TextEncoder().encode(password).length > 72) return 'Use a password of at most 72 UTF-8 bytes.';
  return null;
}

export function buildShares(participants: string[], values: Record<string, string>, amount: number): Share[] | null {
  const shares: Share[] = [];
  for (const userId of participants) {
    const value = parsePaise(values[userId] ?? '', true);
    if (value === null) return null;
    shares.push({ userId, amount: value });
  }
  return shares.length && new Set(participants).size === shares.length && sumPaise(shares.map(share => share.amount)) === BigInt(amount) ? shares : null;
}

export function validateExpense(input: ExpenseInput, memberIds: string[]): string | null {
  if (!input.description.trim() || input.description.trim().length > 500) return 'Enter a description of up to 500 characters.';
  if (!Number.isSafeInteger(input.amount) || input.amount < 1) return 'Enter a positive INR amount with up to two decimal places.';
  if (!validExpenseDay(input.date)) return 'Enter a valid expense date.';
  if (!memberIds.includes(input.paidBy)) return 'Choose a group member as payer.';
  if (!input.participants.length || new Set(input.participants).size !== input.participants.length || input.participants.some(id => !memberIds.includes(id))) return 'Select at least one unique group member.';
  if (input.splitType === 'custom' && !input.shares) return 'Enter a share for every participant. Shares must add up to the expense amount.';
  return null;
}

export function expensePatch(original: Expense, input: ExpenseInput): Partial<ExpenseInput> {
  const patch: Partial<ExpenseInput> = {};
  if (input.description !== original.description) patch.description = input.description;
  if (input.paidBy !== original.paidBy) patch.paidBy = input.paidBy;
  if (input.date !== expenseDay(original.date)) patch.date = input.date;
  if (input.amount !== original.amount) patch.amount = input.amount;
  if (input.splitType !== original.splitType) patch.splitType = input.splitType;
  const participantsChanged = input.participants.length !== original.participants.length ||
    input.participants.some((id, index) => id !== original.participants[index]);
  if (participantsChanged) patch.participants = input.participants;
  if (input.splitType === 'custom' && (participantsChanged || patch.amount !== undefined ||
    patch.splitType !== undefined || input.shares?.some((share, index) =>
      share.amount !== original.shares[index]?.amount || share.userId !== original.shares[index]?.userId))) {
    patch.shares = input.shares;
  }
  return patch;
}

export function repaymentLimit(debtorNet: number, creditorNet: number): number {
  return Math.max(0, Math.min(-debtorNet, creditorNet));
}
