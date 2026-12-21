import { Navigate, Outlet } from 'react-router-dom';
import { Feedback } from '../components/common/Feedback';
import { Loader } from '../components/common/Loader';
import { Button } from '../components/common/Button';
import { useAuth } from '../context/useAuth';

export function ProtectedRoute() {
  const auth = useAuth();
  if (auth.loading) return <main className="session"><Loader /></main>;
  if (auth.error) return <main className="session"><Feedback error={auth.error} retry={auth.retry} /><Button variant="secondary" onClick={auth.logout}>Sign out</Button></main>;
  if (!auth.user) return <Navigate replace to="/login" />;
  return <Outlet />;
}
