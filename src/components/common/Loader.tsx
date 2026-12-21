import { LoaderCircle } from 'lucide-react';

export function Loader() {
  return <div className="notice" role="status"><LoaderCircle className="animate-spin" size={20} aria-hidden="true" /> Loading…</div>;
}
