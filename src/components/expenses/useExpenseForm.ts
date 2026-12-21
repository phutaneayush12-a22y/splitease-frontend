import { useState } from 'react';
import type { Expense, ExpenseInput, Group, SplitType } from '../../types';
import { useMutation } from '../../hooks/useMutation';
import { expenseService } from '../../services/expense.service';
import { expenseDay, today } from '../../utils/date';
import { equalShares, parsePaise, rupees } from '../../utils/money';
import { buildShares, expensePatch, validateExpense } from '../../utils/validation';

export function useExpenseForm(group: Group, currentId: string, original: Expense | undefined, onSaved: () => void) {
  const [description, setDescription] = useState(original?.description ?? '');
  const [amount, setAmount] = useState(original ? rupees(original.amount) : '');
  const [paidBy, setPaidBy] = useState(original?.paidBy ?? currentId);
  const [date, setDate] = useState(original ? expenseDay(original.date) : today());
  const [splitType, setSplitType] = useState<SplitType>(original?.splitType ?? 'equal');
  const [participants, setParticipants] = useState(original?.participants ?? group.members.map(member => member.id));
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(original?.shares.map(share => [share.userId, rupees(share.amount)]) ?? []));
  const mutation = useMutation();
  const paise = parsePaise(amount);
  const preview = equalShares(paise ?? 0, participants.length);

  function toggle(id: string) {
    setParticipants(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  function changeShare(id: string, value: string) {
    setValues(current => ({ ...current, [id]: value }));
  }

  function submit() {
    const input: ExpenseInput = { description: description.trim(), amount: paise ?? 0, paidBy, date, splitType, participants };
    if (splitType === 'custom' && paise !== null) input.shares = buildShares(participants, values, paise) ?? undefined;
    const error = validateExpense(input, group.members.map(member => member.id));
    if (error) return mutation.setError(error);
    void mutation.run(async () => {
      if (original) {
        const patch = expensePatch(original, input);
        if (Object.keys(patch).length) await expenseService.update(group.id, original.id, patch);
      } else await expenseService.create(group.id, input);
      onSaved();
    });
  }

  return { description, setDescription, amount, setAmount, paidBy, setPaidBy, date, setDate, splitType, setSplitType, participants,
    values, toggle, changeShare, submit, preview, paise, ...mutation };
}
