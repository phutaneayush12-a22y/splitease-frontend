import type { User } from '../types';

export function memberName(members: User[], id: string, currentUserId?: string): string {
  if (id === currentUserId) return 'You';
  return members.find(member => member.id === id)?.name ?? 'Unknown member';
}
