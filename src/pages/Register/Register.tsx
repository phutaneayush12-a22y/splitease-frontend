import { Link, useLocation } from 'react-router-dom';
import { AuthForm } from '../../components/common/AuthForm';
import { useRegister } from './useRegister';

export function Register() {
  const { state } = useLocation();
  const form = useRegister();
  return <><AuthForm title="Create account" registration {...form}>
    <label>Name<input required autoComplete="name" maxLength={100} value={form.name} onChange={event => form.setName(event.target.value)} /></label>
  </AuthForm><p className="auth-switch">Already registered? <Link to="/login" state={state}>Sign in</Link></p></>;
}
