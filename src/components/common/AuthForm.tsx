import { useState } from 'react';
import type { ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from './Button';
import { Feedback } from './Feedback';

export function AuthForm({ title, email, setEmail, password, setPassword, busy, error, submit, registration = false, children }: {
  title: string; email: string; setEmail: (value: string) => void; password: string; setPassword: (value: string) => void;
  busy: boolean; error: string; submit: () => void; registration?: boolean; children?: ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  return <form className="form" onSubmit={event => { event.preventDefault(); submit(); }}>
    <h1>{title}</h1>
    {children}
    <label>Email<input required type="email" autoComplete="email" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label>
    <div className="password-field">
      <label>Password<input required type={visible ? 'text' : 'password'} autoComplete={registration ? 'new-password' : 'current-password'}
        minLength={registration ? 8 : 1} value={password} onChange={event => setPassword(event.target.value)} /></label>
      <button type="button" className="icon-button password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
        {visible ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
    <Feedback error={error} />
    <Button type="submit" disabled={busy}>{busy ? 'Please wait…' : title}</Button>
  </form>;
}
