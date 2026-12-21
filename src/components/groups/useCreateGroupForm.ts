import { useState } from 'react';
import { useMutation } from '../../hooks/useMutation';
import { groupService } from '../../services/group.service';
import type { Group } from '../../types';

export function useCreateGroupForm(onCreated: (group: Group) => void) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const mutation = useMutation();
  function submit() {
    if (!name.trim() || name.trim().length > 100 || description.trim().length > 500) {
      return mutation.setError('Enter a group name of up to 100 characters and a description of up to 500 characters.');
    }
    void mutation.run(async () => onCreated(await groupService.create(name.trim(), description.trim())));
  }
  return { name, setName, description, setDescription, submit, ...mutation };
}
