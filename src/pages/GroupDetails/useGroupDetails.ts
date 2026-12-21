import { useCallback, useState } from 'react';
import { useBalanceList } from '../../components/balances/useBalanceList';
import { useResource } from '../../hooks/useResource';
import { groupService } from '../../services/group.service';
import type { Expense, Transfer } from '../../types';
import { sumPaise } from '../../utils/money';

export const tabs = ['Expenses', 'Balances', 'Settlements', 'Members'] as const;
type Tab = typeof tabs[number];
type Dialog = { type: 'expense'; expense?: Expense } | { type: 'member' } | { type: 'repayment'; suggestion?: Transfer };

export function useGroupDetails(id: string, currentId: string) {
  const load = useCallback((signal: AbortSignal) => groupService.get(id, signal), [id]);
  const group = useResource(load);
  const balances = useBalanceList(id);
  const [tab, setTab] = useState<Tab>('Expenses');
  const [dialog, setDialog] = useState<Dialog>();
  const [expenseRevision, setExpenseRevision] = useState(0);
  const [settlementRevision, setSettlementRevision] = useState(0);
  const rows = balances.data?.balances;
  const net = rows?.find(row => row.userId === currentId)?.net ?? 0;
  const totalPaid = rows ? sumPaise(rows.map(row => row.paid)) : undefined;
  const outstanding = rows ? sumPaise(rows.filter(row => row.net > 0).map(row => row.net)) : undefined;

  function expenseChanged() {
    setExpenseRevision(value => value + 1);
    balances.reload();
  }

  function repaymentRecorded() {
    setDialog(undefined);
    setSettlementRevision(value => value + 1);
    balances.reload();
  }

  function memberAdded() {
    setDialog(undefined);
    group.reload();
    balances.reload();
  }

  return { group, balances, tab, setTab, dialog, setDialog, expenseRevision, settlementRevision, net,
    totalPaid, outstanding, expenseChanged, repaymentRecorded, memberAdded };
}
