import { Link, useLocation } from 'react-router-dom';
import { AuthForm } from '../../components/common/AuthForm';
import { useLogin } from './useLogin';

export function Login() {
  const { state } = useLocation();
  return <><AuthForm title="Sign in" {...useLogin()} /><p className="auth-switch">New to SplitEase? <Link to="/register" state={state}>Create an account</Link></p></>;
}
