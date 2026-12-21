import type { Group } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Feedback } from '../common/Feedback';
import { useCreateGroupForm } from './useCreateGroupForm';

export function CreateGroupForm({ onClose, onCreated }: { onClose: () => void; onCreated: (group: Group) => void }) {
  const form = useCreateGroupForm(onCreated);
  return <Modal title="Create a group" onClose={onClose} busy={form.busy}>
    <form className="form" onSubmit={event => { event.preventDefault(); form.submit(); }}>
      <label>Group name<input required maxLength={100} value={form.name} onChange={event => form.setName(event.target.value)} /></label>
      <label>Description <span className="muted">(optional)</span><textarea rows={3} maxLength={500} value={form.description} onChange={event => form.setDescription(event.target.value)} /></label>
      <Feedback error={form.error} />
      <div className="actions"><Button type="submit" disabled={form.busy}>{form.busy ? 'Creating…' : 'Create group'}</Button></div>
    </form>
  </Modal>;
}
