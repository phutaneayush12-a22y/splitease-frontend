import type { Balance, Group, Transfer } from '../../types';
import { memberName } from '../../utils/members';
import { money, rupees } from '../../utils/money';
import { Button } from '../common/Button';
import { Feedback } from '../common/Feedback';
import { Modal } from '../common/Modal';
import { useSettlementForm } from './useSettlementForm';

export function SettlementForm({ group, currentId, rows, suggestion, balanceError, onClose, onRecorded, reloadBalances }: {
  group: Group; currentId: string; rows: Balance[] | undefined; suggestion?: Transfer; balanceError?: string;
  onClose: () => void; onRecorded: () => void; reloadBalances: () => void;
}) {
  const form = useSettlementForm(group.id, currentId, rows, suggestion, onRecorded, reloadBalances);
  return <Modal title={form.pending ? 'Confirm repayment' : 'Record a repayment'} onClose={onClose} busy={form.busy}>
    {form.pending ? <>
      <p>Confirm that you already paid {money(form.pending.amount)} to {memberName(group.members, form.pending.toUserId)} outside SplitEase.</p>
      <Feedback error={form.error} />
      <div className="actions"><Button variant="secondary" disabled={form.busy} onClick={form.back}>Back</Button>
        <Button disabled={form.busy} onClick={form.confirm}>{form.busy ? 'Recording…' : 'Record repayment'}</Button></div>
    </> : <form className="form" onSubmit={event => { event.preventDefault(); form.review(); }}>
      <p>Record a payment you made outside SplitEase.</p>
      <label>Paid to<select required value={form.toUserId} onChange={event => form.setToUserId(event.target.value)}>
        <option value="">Choose a member</option>
        {form.creditors.map(creditor => <option key={creditor.userId} value={creditor.userId}>{memberName(group.members, creditor.userId)}</option>)}
      </select></label>
      <label>Amount (INR)<input required inputMode="decimal" value={form.amount} onChange={event => form.setAmount(event.target.value)} /></label>
      {form.max > 0 && <div className="actions"><span>Maximum {money(form.max)}</span><Button variant="secondary" onClick={() => form.setAmount(rupees(form.max))}>Use full amount</Button></div>}
      {!rows && !balanceError && <span role="status">Waiting for current balances…</span>}
      <Feedback error={balanceError} retry={reloadBalances} />
      <Feedback error={form.error} />
      <div className="actions"><Button type="submit" disabled={!rows || !form.max || form.busy}>Review repayment</Button></div>
    </form>}
  </Modal>;
}
