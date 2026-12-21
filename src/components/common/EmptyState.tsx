import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="empty"><Inbox size={26} aria-hidden="true" /><h3>{title}</h3>{children}</div>;
}
