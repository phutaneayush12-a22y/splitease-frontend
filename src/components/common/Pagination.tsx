import { MAX_PAGE } from '../../constants';
import type { Page } from '../../types';
import { Button } from './Button';

export function Pagination({ result, onPage }: { result: Page<unknown>; onPage: (page: number) => void }) {
  const pages = Math.min(MAX_PAGE, Math.max(1, Math.ceil(result.total / result.limit)));
  if (pages <= 1) return null;
  return <nav className="pagination" aria-label="Pagination">
    <Button variant="secondary" disabled={result.page <= 1} onClick={() => onPage(result.page - 1)}>Previous</Button>
    <span>Page {result.page} of {pages}</span>
    <Button variant="secondary" disabled={result.page >= pages} onClick={() => onPage(result.page + 1)}>Next</Button>
  </nav>;
}
