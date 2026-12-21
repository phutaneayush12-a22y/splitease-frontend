import type { ReactNode } from 'react';
import { Button } from './Button';
import { Modal } from './Modal';
import { Feedback } from './Feedback';

export function ConfirmDialog({ title, children, onClose, onConfirm, busy, error, label = 'Confirm', danger = false }: {
  title: string; children: ReactNode; onClose: () => void; onConfirm: () => void; busy: boolean; error?: string; label?: string; danger?: boolean;
}) {
  return <Modal title={title} onClose={onClose} busy={busy}>
    <p>{children}</p>
    <Feedback error={error} />
    <div className="actions">
      <Button variant="secondary" onClick={onClose} disabled={busy}>Cancel</Button>
      <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} disabled={busy}>{busy ? 'Saving…' : label}</Button>
    </div>
  </Modal>;
}
