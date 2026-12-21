import { Wallet } from 'lucide-react';
import { Link, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { Button } from '../components/common/Button';
import { Feedback } from '../components/common/Feedback';
import { Loader } from '../components/common/Loader';

export function AuthLayout() {
  const auth = useAuth();
  if (auth.user) return <Navigate replace to="/dashboard" />;
    return <div className="auth-split">
    <section className="auth-hero">
      <div className="receipt" aria-hidden="true"><Wallet size={28} /><i /><i className="w-3/4" /><i className="w-1/2" /></div>
      <h2 className="text-3xl">Shared costs, settled clearly.</h2>
      <p className="max-w-sm text-emerald-100">Record group expenses, see who owes whom, and keep track of repayments.</p>
    </section>
    <main className="auth-panel">
      <Link to="/" className="brand"><span><Wallet size={21} /></span>SplitEase</Link>
      <div className="auth-card">
        {auth.loading ? <Loader /> : auth.error ? <><Feedback error={auth.error} retry={auth.retry} /><Button variant="secondary" onClick={auth.logout}>Use another account</Button></> : <Outlet />}
      </div>
    </main>
  </div>;
}

