import { useState } from 'react';
import { useMutation } from '../../hooks/useMutation';
import { ApiError } from '../../services/api.client';
import { settlementService } from '../../services/settlement.service';
import type { Balance, Transfer } from '../../types';
import { parsePaise, rupees } from '../../utils/money';
import { repaymentLimit } from '../../utils/validation';

export function useSettlementForm(id: string, userId: string, rows: Balance[] | undefined, suggestion: Transfer | undefined,
  onRecorded: () => void, onConflict: () => void) {
  const [toUserId, setToUserId] = useState(suggestion?.toUserId ?? '');
  const [amount, setAmount] = useState(suggestion ? rupees(suggestion.amount) : '');
  const [pending, setPending] = useState<{ toUserId: string; amount: number }>();
  const mutation = useMutation();
  const net = rows?.find(row => row.userId === userId)?.net ?? 0;
  const creditors = rows?.filter(row => row.userId !== userId && row.net > 0) ?? [];
  const max = repaymentLimit(net, creditors.find(row => row.userId === toUserId)?.net ?? 0);

  function check(value: number | null) {
    if (!rows) return 'Wait for the latest balances before recording a repayment.';
    if (net >= 0) return 'You have no outstanding debt in this group.';
    if (!max) return 'Choose a member with an outstanding credit.';
    if (value === null) return 'Enter a positive INR amount with up to two decimal places.';
    if (value > max) return 'The amount exceeds the current debt or credit.';
    return '';
  }

  function review() {
    const value = parsePaise(amount);
    const error = check(value);
    mutation.setError(error);
    if (!error && value !== null) setPending({ toUserId, amount: value });
  }

  function confirm() {
    if (!pending) return;
    const error = check(pending.amount);
    if (error) {
      setPending(undefined);
      mutation.setError(error);
      return;
    }
    void mutation.run(async () => {
      await settlementService.record(id, pending.toUserId, pending.amount);
      onRecorded();
    }, cause => {
      if (cause instanceof ApiError && cause.status === 409) {
        setPending(undefined);
        onConflict();
      }
    });
  }

  function back() {
    mutation.setError('');
    setPending(undefined);
  }

  return { toUserId, setToUserId, amount, setAmount, creditors, max, pending, review, confirm, back, ...mutation };
}
