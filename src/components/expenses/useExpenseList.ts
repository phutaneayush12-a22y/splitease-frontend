import { useCallback, useEffect, useState } from 'react';
import { PAGE_SIZE } from '../../constants';
import { useResource } from '../../hooks/useResource';
import { useMutation } from '../../hooks/useMutation';
import { expenseService } from '../../services/expense.service';
import type { Expense, SplitType } from '../../types';

export function useExpenseList(id: string, revision: number, onChanged: () => void) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<{ search: string; splitType: SplitType | '' }>({ search: '', splitType: '' });
  const [deleting, setDeleting] = useState<Expense>();
  const mutation = useMutation();
  const load = useCallback((signal: AbortSignal) => {
    return expenseService.list(id, { page, limit: PAGE_SIZE, search: filter.search.trim() || undefined, splitType: filter.splitType || undefined }, signal);
  }, [id, page, filter]);
  const resource = useResource(load, revision);
  const lastPage = resource.data ? Math.max(1, Math.ceil(resource.data.total / resource.data.limit)) : page;
  useEffect(() => { if (lastPage < page) setPage(lastPage); }, [lastPage, page]);

  function applyFilter(next: typeof filter) {
    setPage(1);
    setFilter(next);
  }

  function remove() {
    if (!deleting) return;
    void mutation.run(async () => {
      await expenseService.remove(id, deleting.id);
      setDeleting(undefined);
      onChanged();
    });
  }
  function selectDelete(expense?: Expense) {
    mutation.setError('');
    setDeleting(expense);
  }
  return { ...resource, setPage, filter, applyFilter, deleting, selectDelete, remove, mutation };
}
