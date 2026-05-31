import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Note } from '../types/note';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const PRIORITY_STYLE = {
  high: { label: 'High', bg: '#f4f4f5', color: '#09090b', border: '#d4d4d8' },
  medium: { label: 'Medium', bg: '#f4f4f5', color: '#52525b', border: '#d4d4d8' },
  low: { label: 'Low', bg: '#f4f4f5', color: '#71717a', border: '#e4e4e7' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [hovered, setHovered] = useState(false);

  const p = PRIORITY_STYLE[note.priority];
  const done = note.completed;

  return (
    <div
      className="animate-in"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setConfirmDelete(false);
      }}
      style={{
        background: done ? '#fafafa' : '#ffffff',
        border: `1px solid ${hovered ? '#d4d4d8' : '#e4e4e7'}`,
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        opacity: done ? 0.72 : 1,
      }}
    >
      {/* Top Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
        }}
      >
        <input
          id={`toggle-complete-${note.id}`}
          type="checkbox"
          checked={done}
          onChange={() => onToggleComplete(note.id)}
          title={done ? 'Mark as incomplete' : 'Mark as complete'}
          style={{
            width: '18px',
            height: '18px',
            marginTop: '2px',
            cursor: 'pointer',
            flexShrink: 0,
            accentColor: '#09090b',
          }}
        />

        <h3
          style={{
            flex: 1,
            fontSize: '14px',
            fontWeight: 600,
            color: done ? '#a1a1aa' : '#09090b',
            lineHeight: 1.4,
            wordBreak: 'break-word',
            textDecoration: done ? 'line-through' : 'none',
            transition: 'all 0.2s',
          }}
        >
          {note.title}
        </h3>

        <span
          style={{
            flexShrink: 0,
            fontSize: '11px',
            fontWeight: 500,
            padding: '2px 8px',
            borderRadius: '4px',
            background: p.bg,
            color: done ? '#a1a1aa' : p.color,
            border: `1px solid ${p.border}`,
          }}
        >
          {p.label}
        </span>
      </div>

      {note.description && (
        <p
          style={{
            fontSize: '13px',
            color: done ? '#a1a1aa' : '#71717a',
            lineHeight: 1.6,
            wordBreak: 'break-word',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textDecoration: done ? 'line-through' : 'none',
          }}
        >
          {note.description}
        </p>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '10px',
          borderTop: '1px solid #f4f4f5',
          marginTop: 'auto',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            color: '#a1a1aa',
          }}
        >
          {done
            ? '✓ Completed'
            : note.updatedAt !== note.createdAt
              ? `Updated ${formatDate(note.updatedAt)}`
              : formatDate(note.createdAt)}
        </span>

        <div style={{ display: 'flex', gap: '6px' }}>
          {!done && (
            <button
              id={`edit-note-${note.id}`}
              onClick={() => onEdit(note)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: '5px',
                border: '1px solid #e4e4e7',
                background: '#ffffff',
                color: '#09090b',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <Pencil size={12} />
              Edit
            </button>
          )}

          {!confirmDelete ? (
            <button
              id={`delete-note-${note.id}`}
              onClick={() => setConfirmDelete(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: '5px',
                border: '1px solid #e4e4e7',
                background: '#ffffff',
                color: '#71717a',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <Trash2 size={12} />
              Delete
            </button>
          ) : (
            <button
              id={`confirm-delete-${note.id}`}
              onClick={() => onDelete(note.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: '5px',
                border: '1px solid #fecaca',
                background: '#fef2f2',
                color: '#dc2626',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Confirm?
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;