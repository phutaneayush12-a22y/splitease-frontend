import { useRef, useState } from 'react';
import { errorMessage } from '../services/api.client';

export function useMutation() {
  const active = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run(action: () => Promise<void>, onError?: (cause: unknown) => void) {
    if (active.current) return;
    active.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (cause) {
      setError(errorMessage(cause));
      onError?.(cause);
    } finally {
      active.current = false;
      setBusy(false);
    }
  }

  return { busy, error, setError, run };
}
