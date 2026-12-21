import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { useMutation } from '../../hooks/useMutation';
import { authService } from '../../services/auth.service';
import { authError } from '../../utils/validation';

export function useRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation();
  function submit() {
    const error = authError(email, password, name);
    if (error) return mutation.setError(error);
    void mutation.run(async () => {
      signIn(await authService.register(name.trim(), email.trim(), password));
      navigate('/dashboard', { replace: true });
    });
  }
  return { name, setName, email, setEmail, password, setPassword, ...mutation, submit };
}
