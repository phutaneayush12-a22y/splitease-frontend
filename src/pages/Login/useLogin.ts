import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { useMutation } from '../../hooks/useMutation';
import { authService } from '../../services/auth.service';
import { authError } from '../../utils/validation';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation();
  function submit() {
    const error = authError(email, password);
    if (error) return mutation.setError(error);
    void mutation.run(async () => {
      signIn(await authService.login(email.trim(), password));
      navigate('/dashboard', { replace: true });
    });
  }
  return { email, setEmail, password, setPassword, ...mutation, submit };
}
