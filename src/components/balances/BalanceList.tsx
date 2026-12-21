import type { Balance, User } from '../../types';
import { memberName } from '../../utils/members';
import { money } from '../../utils/money';
import { EmptyState } from '../common/EmptyState';

export function BalanceList({ rows, members, currentId }: { rows: Balance[]; members: User[]; currentId: string }) {
  if (!rows.length) return <EmptyState title="No balances yet" />;
  const scale = rows.reduce((largest, row) => Math.max(largest, Math.abs(row.net)), 0) || 1;
  return <ul className="ledger balances">{rows.map(row => <li key={row.userId}>
    <div className="row-primary">
      <strong>{memberName(members, row.userId, currentId)}</strong>
      <span className="muted">Paid {money(row.paid)} · Share {money(row.owed)} · Sent {money(row.sent)} · Received {money(row.received)}</span>
      <div className="balance-track" aria-hidden="true"><div className={row.net < 0 ? 'debt-bar' : 'credit-bar'} style={{ width: Math.abs(row.net) / scale * 100 + '%' }} /></div>
    </div>
    <strong className={row.net < 0 ? 'debt amount' : 'credit amount'}>{row.net === 0 ? 'Settled' : (row.net < 0 ? 'Owes ' : 'Gets back ') + money(Math.abs(row.net))}</strong>
  </li>)}</ul>;
}
