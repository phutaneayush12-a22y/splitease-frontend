import { useCallback, useState } from 'react';
import { PAGE_SIZE } from '../../constants';
import { useResource } from '../../hooks/useResource';
import { settlementService } from '../../services/settlement.service';

export function useSettlementHistory(id: string, revision: number) {
  const [page, setPage] = useState(1);
  const load = useCallback((signal: AbortSignal) => settlementService.list(id, page, PAGE_SIZE, signal), [id, page]);
  return { ...useResource(load, revision), setPage };
}
