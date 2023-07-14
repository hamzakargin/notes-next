'use client';

import { useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { createNote } from './actions';

function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Saving…' : 'Add'}</button>;
}

export default function NoteForm() {
  const form = useRef(null);

  async function action(formData) {
    await createNote(formData);
    form.current?.reset();
  }

  return (
    <form ref={form} action={action}>
      <input name="text" maxLength={500} placeholder="Write a note" aria-label="Note" required />
      <Submit />
    </form>
  );
}
