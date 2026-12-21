import { createContext, useContext } from 'react';
import type { AuthSession, User } from '../types';

export const AuthContext = createContext<{
  user: User | null;
  loading: boolean;
  error: string;
  retry: () => void;
  signIn: (session: AuthSession) => void;
  logout: () => void;
} | null>(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
