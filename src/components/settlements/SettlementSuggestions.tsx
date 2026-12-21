import { ArrowRight } from 'lucide-react';
import type { Transfer, User } from '../../types';
import { memberName } from '../../utils/members';
import { money } from '../../utils/money';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

export function SettlementSuggestions({ suggestions, members, currentId, onSelect }: {
  suggestions: Transfer[]; members: User[]; currentId: string; onSelect: (transfer: Transfer) => void;
}) {
  return suggestions.length ? <ul className="ledger">{suggestions.map(transfer =>
    <li key={transfer.fromUserId + '/' + transfer.toUserId}>
      <div className="transfer"><strong>{memberName(members, transfer.fromUserId, currentId)}</strong><ArrowRight size={17} aria-label="pays" />
        <strong>{memberName(members, transfer.toUserId, currentId)}</strong></div>
      <strong className="amount">{money(transfer.amount)}</strong>
      {transfer.fromUserId === currentId && <Button variant="secondary" onClick={() => onSelect(transfer)}>Record</Button>}
    </li>)}</ul> : <EmptyState title="Everyone is settled up" />;
}
