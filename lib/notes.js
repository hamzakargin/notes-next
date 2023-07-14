const store = globalThis.notesStore ?? (globalThis.notesStore = { nextId: 1, notes: [] });

export function listNotes() {
  return [...store.notes].reverse();
}

export function addNote(text) {
  store.notes.push({ id: store.nextId++, text, createdAt: new Date() });
}

export function removeNote(id) {
  store.notes = store.notes.filter((note) => note.id !== id);
}
