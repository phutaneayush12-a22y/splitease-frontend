import test from 'node:test';
import assert from 'node:assert/strict';
import { equalShares, money, parsePaise, sumPaise } from '../src/utils/money.ts';
import { expenseDay, validExpenseDay } from '../src/utils/date.ts';
import { authError, buildShares, expensePatch, repaymentLimit, validateExpense } from '../src/utils/validation.ts';

test('parses exact paise and rejects unsupported amounts', () => {
  assert.equal(parsePaise(' 12.3 '), 1230);
  assert.equal(parsePaise('0.01'), 1);
  assert.equal(parsePaise('0.00', true), 0);
  assert.equal(parsePaise('90071992547409.91'), Number.MAX_SAFE_INTEGER);
  for (const value of ['', '0.00', '-1', '+1', '1e3', '1.001', '1,000', 'NaN', '90071992547409.92']) {
    assert.equal(parsePaise(value), null, value);
  }
  assert.equal(money(Number.MAX_SAFE_INTEGER), '₹9,00,71,99,25,47,409.91');
});

test('splits remainder in participant order and compares full-range shares exactly', () => {
  assert.deepEqual(equalShares(101, 2), [51, 50]);
  assert.deepEqual(equalShares(1, 3), [1, 0, 0]);
  assert.equal(sumPaise(equalShares(Number.MAX_SAFE_INTEGER, 3)), BigInt(Number.MAX_SAFE_INTEGER));
  assert.deepEqual(buildShares(['a', 'b'], { a: '1.01', b: '0' }, 101), [{ userId: 'a', amount: 101 }, { userId: 'b', amount: 0 }]);
  assert.equal(buildShares(['a', 'b'], { a: '90071992547409.91', b: '0.02' }, Number.MAX_SAFE_INTEGER), null);
  assert.equal(buildShares(['a', 'a'], { a: '0.01' }, 2), null);
  assert.equal(buildShares(['a', 'b'], { a: '1.01' }, 101), null);
});

test('keeps the stored UTC day and validates calendar dates', () => {
  assert.equal(expenseDay('2026-12-20T00:00:00.000Z'), '2026-12-20');
  assert.equal(validExpenseDay('2024-02-29'), true);
  for (const value of ['2026-02-29', '2026-04-31', '2026-1-01', '2026-12-20T00:00:00Z']) assert.equal(validExpenseDay(value), false);
});

test('patches only changed metadata and sends replacement shares for custom changes', () => {
  const original = {
    description: 'Dinner', amount: 101, paidBy: 'a', date: '2026-12-20T00:00:00.000Z', splitType: 'custom',
    participants: ['b', 'a'], shares: [{ userId: 'b', amount: 50 }, { userId: 'a', amount: 51 }],
  };
  const input = { ...original, description: 'Lunch', date: '2026-12-20' };
  assert.deepEqual(expensePatch(original, input), { description: 'Lunch' });
  assert.equal(validateExpense(input, ['a', 'b']), null);
  assert.match(validateExpense({ ...input, participants: ['b', 'b'] }, ['a', 'b']), /unique/);
  const shares = [{ userId: 'b', amount: 50 }, { userId: 'a', amount: 52 }];
  assert.deepEqual(expensePatch(original, { ...input, amount: 102, shares }), { description: 'Lunch', amount: 102, shares });
  assert.deepEqual(expensePatch(original, { ...input, splitType: 'equal', shares: undefined }), { description: 'Lunch', splitType: 'equal' });
});

test('caps repayment by both balances and validates auth input', () => {
  assert.equal(repaymentLimit(-300, 100), 100);
  assert.equal(repaymentLimit(-100, 300), 100);
  assert.equal(repaymentLimit(100, 300), 0);
  assert.equal(repaymentLimit(-100, 0), 0);
  assert.equal(authError('alice@example.com', 'valid123', 'Alice'), null);
  assert.match(authError('alice@example.com', '😀'.repeat(19)), /72 UTF-8 bytes/);
  assert.match(authError('invalid', 'valid123'), /email/);
});
