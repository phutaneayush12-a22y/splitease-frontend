import { Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { Feedback } from '../../components/common/Feedback';
import { Loader } from '../../components/common/Loader';
import { GroupCard } from '../../components/groups/GroupCard';
import { CreateGroupForm } from '../../components/groups/CreateGroupForm';
import { useAuth } from '../../context/useAuth';
import { useDashboard } from './useDashboard';

export function Dashboard() {
  const page = useDashboard();
  const navigate = useNavigate();
  const { user } = useAuth();
  return <>
    <div className="page-head"><h1>Hello, {user?.name.split(' ')[0]}</h1><Button onClick={() => page.setCreating(true)}><Plus size={18} aria-hidden="true" /> New group</Button></div>
    {page.data?.length ? <div className="metrics">
      <div><span>Your groups</span><strong>{page.data.length}</strong></div>
      <div><span>Groups you created</span><strong>{page.data.filter(group => group.createdBy === user?.id).length}</strong></div>
      <div><span>People you share with</span><strong>{new Set(page.data.flatMap(group => group.members.map(member => member.id)).filter(id => id !== user?.id)).size}</strong></div>
    </div> : null}
    {page.data?.length ? <label className="search"><Search size={18} aria-hidden="true" /><input type="search" aria-label="Search groups" placeholder="Search groups" value={page.search} onChange={event => page.setSearch(event.target.value)} /></label> : null}
    {page.loading && <Loader />}
    <Feedback error={page.error} retry={page.reload} />
    {page.data && (page.filtered.length ? <div className="group-grid">{page.filtered.map(group => <GroupCard key={group.id} group={group} />)}</div> :
      <EmptyState title={page.data.length ? 'No matching groups' : 'No groups yet'}>
        {!page.data.length && <Button onClick={() => page.setCreating(true)}>Create a group</Button>}
      </EmptyState>)}
    {page.creating && <CreateGroupForm onClose={() => page.setCreating(false)} onCreated={group => navigate('/groups/' + group.id)} />}
  </>;
}