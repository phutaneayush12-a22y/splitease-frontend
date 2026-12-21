import { Pencil, Search, Trash2 } from 'lucide-react';
import type { Expense, Group, SplitType } from '../../types';
import { formatExpenseDay } from '../../utils/date';
import { memberName } from '../../utils/members';
import { money } from '../../utils/money';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';
import { Feedback } from '../common/Feedback';
import { Loader } from '../common/Loader';
import { Pagination } from '../common/Pagination';
import { useExpenseList } from './useExpenseList';

export function ExpenseList({ group, currentId, revision, onChanged, onEdit }: {
  group: Group; currentId: string; revision: number; onChanged: () => void; onEdit: (expense: Expense) => void;
}) {
  const list = useExpenseList(group.id, revision, onChanged);
  return <>
    <div className="filters">
      <label className="search"><Search size={18} aria-hidden="true" /><input type="search" maxLength={100} placeholder="Search expenses" aria-label="Search expenses" value={list.filter.search} onChange={event =>
        list.applyFilter({ ...list.filter, search: event.target.value })} /></label>
      <select aria-label="Filter split type" value={list.filter.splitType} onChange={event =>
        list.applyFilter({ ...list.filter, splitType: event.target.value as SplitType | '' })}>
        <option value="">All splits</option><option value="equal">Equal</option><option value="custom">Custom</option>
      </select>
    </div>
    {list.loading && <Loader />}
    <Feedback error={list.error} retry={list.reload} />
    {list.data && (list.data.items.length ? <ul className="ledger">{list.data.items.map(expense => <li key={expense.id}>
      <div className="row-primary"><strong>{expense.description}</strong><span className="muted">{memberName(group.members, expense.paidBy, currentId)} paid · {formatExpenseDay(expense.date)} · {expense.splitType} split</span>
        <details><summary>Shares</summary><ul>{expense.shares.map(share => <li key={share.userId}>{memberName(group.members, share.userId, currentId)} · {money(share.amount)}</li>)}</ul></details>
      </div>
      <strong className="amount">{money(expense.amount)}</strong>
      {expense.createdBy === currentId && <div className="row-actions">
        <button type="button" className="icon-button" aria-label={'Edit ' + expense.description} onClick={() => onEdit(expense)}><Pencil size={17} /></button>
        <button type="button" className="icon-button" aria-label={'Delete ' + expense.description} onClick={() => list.selectDelete(expense)}><Trash2 size={17} /></button>
      </div>}
    </li>)}</ul> : <EmptyState title={list.filter.search || list.filter.splitType ? 'No matching expenses' : 'No expenses yet'} />)}
    {list.data && <Pagination result={list.data} onPage={list.setPage} />}
    {list.deleting && <ConfirmDialog title="Delete expense?" danger label="Delete expense" busy={list.mutation.busy} error={list.mutation.error}
      onClose={() => list.selectDelete()} onConfirm={list.remove}>Delete “{list.deleting.description}” and remove it from the group balances?</ConfirmDialog>}
  </>;
}
