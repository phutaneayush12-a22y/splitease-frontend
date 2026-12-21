import { useState } from 'react';
import { useResource } from '../../hooks/useResource';
import { groupService } from '../../services/group.service';

export function useDashboard() {
  const groups = useResource(groupService.list);
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState(false);
  const query = search.trim().toLowerCase();
  const filtered = groups.data?.filter(group => [group.name, group.description].some(text => text.toLowerCase().includes(query))) ?? [];
  return { ...groups, search, setSearch, creating, setCreating, filtered };
}
