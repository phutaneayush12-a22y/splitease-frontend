import { useCallback, useEffect, useState } from 'react';
import { errorMessage } from '../services/api.client';

export function useResource<T>(load: (signal: AbortSignal) => Promise<T>, revision = 0) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ load: typeof load; version: number; revision: number; data?: T; error?: string }>();
  const current = state?.load === load && state.version === version && state.revision === revision ? state : undefined;
  const reload = useCallback(() => setVersion(value => value + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      data => { if (!controller.signal.aborted) setState({ load, version, revision, data }); },
      error => { if (!controller.signal.aborted) setState({ load, version, revision, error: errorMessage(error) }); },
    );
    return () => controller.abort();
  }, [load, version, revision]);
  return { data: current?.data, error: current?.error, loading: !current, reload };
}
