import { LayoutDashboard, LogOut, Menu, Plus, Users, Wallet } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { CreateGroupForm } from '../components/groups/CreateGroupForm';
import { useAuth } from '../context/useAuth';
import { useResource } from '../hooks/useResource';
import { groupService } from '../services/group.service';

export function AppLayout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  // Reload the sidebar list after each navigation
  const load = useCallback((signal: AbortSignal) => groupService.list(signal), [pathname]);
  const groups = useResource(load);
  const link = ({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link';

  return <div className="app">
    <a className="skip-link" href="#main">Skip to content</a>
    {open && <div className="scrim" onClick={() => setOpen(false)} />}
    <aside className={open ? 'sidebar open' : 'sidebar'} onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
      <Link to="/dashboard" className="brand" onClick={() => setOpen(false)}><span><Wallet size={20} /></span>SplitEase</Link>
      <NavLink to="/dashboard" className={link} onClick={() => setOpen(false)}><LayoutDashboard size={18} />Dashboard</NavLink>
      <p className="nav-label">My Groups</p>
      {groups.data?.map(group => <NavLink key={group.id} to={'/groups/' + group.id} className={link} onClick={() => setOpen(false)}><Users size={18} /><span className="truncate">{group.name}</span></NavLink>)}
      {groups.error && <button className="nav-link" onClick={groups.reload}>Retry loading groups</button>}
      <button className="nav-link" onClick={() => { setOpen(false); setCreating(true); }}><Plus size={18} />Create Group</button>
      <div className="sidebar-user">
        <p className="truncate px-3 py-1 text-sm">{user?.name}</p>
        <button className="nav-link" onClick={logout}><LogOut size={18} />Log out</button>
      </div>
    </aside>
    <div className="min-w-0">
      <header className="app-header">
        <Button variant="secondary" className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><Menu size={18} /></Button>
        <div className="account ml-auto"><span>{user?.email}</span><div className="avatar">{user?.name.charAt(0).toUpperCase()}</div></div>
      </header>
      <main id="main" tabIndex={-1} className="content"><Outlet /></main>
    </div>
    {creating && <CreateGroupForm onClose={() => setCreating(false)} onCreated={group => { setCreating(false); navigate('/groups/' + group.id); }} />}
  </div>;
}