import React from 'react';
import type { Note, Priority } from '../types/note';
import NoteCard from './NoteCard';

interface NoteListProps {
  notes: Note[];
  filterPriority: Priority | 'all';
  searchQuery: string;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const NoteList: React.FC<NoteListProps> = ({
  notes, filterPriority, searchQuery, onEdit, onDelete,
}) => {
  const filtered = notes.filter((n) => {
    const matchesPriority = filterPriority === 'all' || n.priority === filterPriority;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q || n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q);
    return matchesPriority && matchesSearch;
  });

  if (filtered.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px 24px',
          gap: '12px',
          textAlign: 'center',
          border: '1px dashed #e4e4e7',
          borderRadius: '8px',
          background: '#fafafa',
        }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4d4d8"
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/>
          <line x1="9" y1="15" x2="15" y2="15"/>
        </svg>
        <div>
          <p style={{ fontSize: '14px', fontWeight: 500, color: '#71717a' }}>
            {searchQuery || filterPriority !== 'all' ? 'No notes found' : 'No notes yet'}
          </p>
          <p style={{ fontSize: '12px', color: '#a1a1aa', marginTop: '2px' }}>
            {searchQuery || filterPriority !== 'all'
              ? 'Try adjusting your search or filter'
              : 'Create your first note using the form'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '12px',
      }}
    >
      {filtered.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default NoteList;
