export function parsePaise(input: string, allowZero = false): number | null {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(input.trim());
  if (!match) return null;
  const exact = BigInt(match[1] + (match[2] ?? '').padEnd(2, '0'));
  if (exact > BigInt(Number.MAX_SAFE_INTEGER) || (!allowZero && exact === 0n)) return null;
  return Number(exact);
}

export function rupees(paise: number | bigint): string {
  const exact = BigInt(paise);
  const positive = exact < 0n ? -exact : exact;
  return (exact < 0n ? '-' : '') + (positive / 100n) + '.' + String(positive % 100n).padStart(2, '0');
}

const integerFormat = new Intl.NumberFormat('en-IN');

export function money(paise: number | bigint): string {
  const exact = BigInt(paise);
  const positive = exact < 0n ? -exact : exact;
  return (exact < 0n ? '-₹' : '₹') + integerFormat.format(positive / 100n) + '.' + String(positive % 100n).padStart(2, '0');
}

export function sumPaise(amounts: readonly number[]): bigint {
  return amounts.reduce((total, amount) => total + BigInt(amount), 0n);
}

export function equalShares(amount: number, count: number): number[] {
  if (!count) return [];
  const total = BigInt(amount);
  const size = BigInt(count);
  const base = total / size;
  const remainder = total % size;
  return Array.from({ length: count }, (_, index) => Number(base + (BigInt(index) < remainder ? 1n : 0n)));
}
