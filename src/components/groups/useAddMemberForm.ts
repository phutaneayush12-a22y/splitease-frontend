import { useState } from 'react';
import { useMutation } from '../../hooks/useMutation';
import { groupService } from '../../services/group.service';
import { validEmail } from '../../utils/validation';

export function useAddMemberForm(id: string, onAdded: () => void) {
  const [email, setEmail] = useState('');
  const mutation = useMutation();
  function submit() {
    if (!validEmail(email)) return mutation.setError('Enter a valid email address.');
    void mutation.run(async () => {
      await groupService.addMember(id, email.trim());
      onAdded();
    });
  }
  return { email, setEmail, submit, ...mutation };
}
