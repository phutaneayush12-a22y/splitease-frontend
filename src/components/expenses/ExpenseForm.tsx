import type { Expense, Group, SplitType } from '../../types';
import { money } from '../../utils/money';
import { memberName } from '../../utils/members';
import { Button } from '../common/Button';
import { Feedback } from '../common/Feedback';
import { Modal } from '../common/Modal';
import { useExpenseForm } from './useExpenseForm';

export function ExpenseForm({ group, currentId, original, onClose, onSaved }: {
  group: Group; currentId: string; original?: Expense; onClose: () => void; onSaved: () => void;
}) {
  const form = useExpenseForm(group, currentId, original, onSaved);
  return <Modal title={original ? 'Edit expense' : 'Add expense'} onClose={onClose} busy={form.busy}>
    <form className="form" onSubmit={event => { event.preventDefault(); form.submit(); }}>
      <label>Description<input required maxLength={500} value={form.description} onChange={event => form.setDescription(event.target.value)} /></label>
      <div className="fields">
        <label>Amount (INR)<input required inputMode="decimal" value={form.amount} onChange={event => form.setAmount(event.target.value)} placeholder="0.00" /></label>
        <label>Date<input required type="date" value={form.date} onChange={event => form.setDate(event.target.value)} /></label>
      </div>
      <div className="fields">
        <label>Paid by<select value={form.paidBy} onChange={event => form.setPaidBy(event.target.value)}>{group.members.map(member =>
          <option key={member.id} value={member.id}>{memberName(group.members, member.id, currentId)}</option>)}</select></label>
        <label>Split<select value={form.splitType} onChange={event => form.setSplitType(event.target.value as SplitType)}>
          <option value="equal">Equal</option><option value="custom">Custom</option>
        </select></label>
      </div>
      <fieldset><legend>Participants</legend>{group.members.map(member =>
        <label key={member.id} className="check"><input type="checkbox" checked={form.participants.includes(member.id)} onChange={() => form.toggle(member.id)} />
          {memberName(group.members, member.id, currentId)}</label>)}</fieldset>
      {form.participants.length > 0 && <fieldset><legend>{form.splitType === 'equal' ? 'Share preview' : 'Custom shares (INR)'}</legend>
        {form.participants.map((id, index) => <label className="share" key={id}>
          <span>{memberName(group.members, id, currentId)}</span>
          {form.splitType === 'custom' ? <input required inputMode="decimal" value={form.values[id] ?? ''} onChange={event => form.changeShare(id, event.target.value)} placeholder="0.00" /> :
            <strong>{form.paise === null ? '—' : money(form.preview[index])}</strong>}
        </label>)}
      </fieldset>}
      <Feedback error={form.error} />
      <div className="actions"><Button type="submit" disabled={form.busy}>{form.busy ? 'Saving…' : 'Save expense'}</Button></div>
    </form>
  </Modal>;
}
