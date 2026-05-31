import { useState } from 'react';
import './index.css';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import FilterBar from './components/FilterBar';
import { useNotes } from './hooks/useNotes';
import type { Note, Priority } from './types/note';

function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const [editingNote, setEditingNote]       = useState<Note | null>(null);
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [searchQuery, setSearchQuery]       = useState('');

  const handleFormSubmit = (title: string, description: string, priority: Priority) => {
    if (editingNote) {
      updateNote(editingNote.id, title, description, priority);
      setEditingNote(null);
    } else {
      addNote(title, description, priority);
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const counts = {
    all:    notes.length,
    high:   notes.filter((n) => n.priority === 'high').length,
    medium: notes.filter((n) => n.priority === 'medium').length,
    low:    notes.filter((n) => n.priority === 'low').length,
  };

  return (
    <>
      <Header count={notes.length} />

      <main
        style={{
          flex: 1,
          background: '#fafafa',
          minHeight: 'calc(100vh - 56px)',
        }}
      >
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {/* ── Add / Edit form ── */}
          <NoteForm
            onSubmit={handleFormSubmit}
            editingNote={editingNote}
            onCancelEdit={() => setEditingNote(null)}
          />

          {/* ── Divider ── */}
          <div style={{ borderTop: '1px solid #e4e4e7' }} />

          {/* ── Filter bar + note list ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterPriority={filterPriority}
              onFilterChange={setFilterPriority}
              counts={counts}
            />
            <NoteList
              notes={notes}
              filterPriority={filterPriority}
              searchQuery={searchQuery}
              onEdit={handleEdit}
              onDelete={deleteNote}
            />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
