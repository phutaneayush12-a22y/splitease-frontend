import { useCallback } from 'react';
import { useResource } from '../../hooks/useResource';
import { balanceService } from '../../services/balance.service';

export function useBalanceList(id: string) {
  const load = useCallback((signal: AbortSignal) => balanceService.get(id, signal), [id]);
  return useResource(load);
}
