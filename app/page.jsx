import { listNotes } from '../lib/notes';
import { deleteNote } from './actions';
import NoteForm from './NoteForm';

export const dynamic = 'force-dynamic';

export default function Page() {
  const notes = listNotes();
  return (
    <main className="wrap">
      <h1>Quick Notes</h1>
      <NoteForm />
      <ul id="notes">
        {notes.map((note) => (
          <li key={note.id}>
            <p>{note.text}</p>
            <form action={deleteNote.bind(null, note.id)}>
              <button aria-label={`Delete ${note.text}`}>×</button>
            </form>
          </li>
        ))}
      </ul>
      {notes.length === 0 && <p className="empty">Notes live in server memory until it restarts.</p>}
    </main>
  );
}
