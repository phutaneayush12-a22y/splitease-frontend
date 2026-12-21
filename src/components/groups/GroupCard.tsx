import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import type { Group } from '../../types';

export function GroupCard({ group }: { group: Group }) {
  const { user } = useAuth();
  const count = group.members.length;
  return <Link className="group-card" to={'/groups/' + group.id}>
    <div className="card-top"><span className="badge">{group.createdBy === user?.id ? 'Creator' : 'Member'}</span><ArrowUpRight size={19} aria-hidden="true" /></div>
    <h2>{group.name}</h2>
    {group.description && <p>{group.description}</p>}
    <div className="card-foot">
      <div className="avatars">{group.members.slice(0, 4).map(member => <span key={member.id} className="avatar" title={member.name}>{member.name.charAt(0).toUpperCase()}</span>)}</div>
      <span className="muted">{count} {count === 1 ? 'member' : 'members'}</span>
    </div>
  </Link>;
}