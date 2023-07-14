'use server';

import { revalidatePath } from 'next/cache';
import { addNote, removeNote } from '../lib/notes';

export async function createNote(formData) {
  const text = String(formData.get('text') ?? '')
    .trim()
    .slice(0, 500);
  if (!text) return;
  addNote(text);
  revalidatePath('/');
}

export async function deleteNote(id) {
  removeNote(Number(id));
  revalidatePath('/');
}
