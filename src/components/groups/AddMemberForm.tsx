import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Feedback } from '../common/Feedback';
import { useAddMemberForm } from './useAddMemberForm';

export function AddMemberForm({ id, onClose, onAdded }: { id: string; onClose: () => void; onAdded: () => void }) {
  const form = useAddMemberForm(id, onAdded);
  return <Modal title="Add a member" onClose={onClose} busy={form.busy}>
    <form className="form" onSubmit={event => { event.preventDefault(); form.submit(); }}>
      <label>Registered email address<input required type="email" maxLength={254} value={form.email} onChange={event => form.setEmail(event.target.value)} /></label>
      <Feedback error={form.error} />
      <div className="actions"><Button type="submit" disabled={form.busy}>{form.busy ? 'Adding…' : 'Add member'}</Button></div>
    </form>
  </Modal>;
}
