import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AuthSession, User } from '../types';
import { TOKEN_KEY } from '../constants';
import { ApiError, errorMessage } from '../services/api.client';
import { authService } from '../services/auth.service';
import { AuthContext } from './useAuth';

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setLoading(false);
    setError('');
  }, []);

  function logout() {
    clearSession();
    navigate('/login', { replace: true });
  }

  useEffect(() => {
    window.addEventListener('splitease:unauthorized', clearSession);
    return () => window.removeEventListener('splitease:unauthorized', clearSession);
  }, [clearSession]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;
    const controller = new AbortController();
    const current = () => !controller.signal.aborted && localStorage.getItem(TOKEN_KEY) === token;
    authService.me(controller.signal).then(
      profile => {
        if (!current()) return;
        setUser(profile);
        setLoading(false);
      },
      cause => {
        if (!current()) return;
        if (cause instanceof ApiError && cause.status === 404) clearSession();
        else {
          setError(errorMessage(cause));
          setLoading(false);
        }
      },
    );
    return () => controller.abort();
  }, [attempt, clearSession]);

  function signIn(session: AuthSession) {
    localStorage.setItem(TOKEN_KEY, session.token);
    setUser(session.user);
    setError('');
    setLoading(false);
  }

  function retry() {
    setError('');
    setLoading(true);
    setAttempt(value => value + 1);
  }

  return <AuthContext.Provider value={{ user, loading, error, retry, signIn, logout }}>{children}</AuthContext.Provider>;
}
