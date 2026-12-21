import { ArrowRight } from 'lucide-react';
import type { Group } from '../../types';
import { formatTimestamp } from '../../utils/date';
import { memberName } from '../../utils/members';
import { money } from '../../utils/money';
import { EmptyState } from '../common/EmptyState';
import { Feedback } from '../common/Feedback';
import { Loader } from '../common/Loader';
import { Pagination } from '../common/Pagination';
import { useSettlementHistory } from './useSettlementHistory';

export function SettlementHistory({ group, currentId, revision }: { group: Group; currentId: string; revision: number }) {
  const history = useSettlementHistory(group.id, revision);
  return <>
    {history.loading && <Loader />}
    <Feedback error={history.error} retry={history.reload} />
    {history.data && (history.data.items.length ? <ul className="ledger">{history.data.items.map(item => <li key={item.id}>
      <div className="row-primary"><div className="transfer"><strong>{memberName(group.members, item.fromUserId, currentId)}</strong>
        <ArrowRight size={17} aria-label="paid" /><strong>{memberName(group.members, item.toUserId, currentId)}</strong></div>
        <span className="muted">{formatTimestamp(item.createdAt)}</span></div><strong className="amount">{money(item.amount)}</strong>
    </li>)}</ul> : <EmptyState title="No repayments recorded" />)}
    {history.data && <Pagination result={history.data} onPage={history.setPage} />}
  </>;
}
