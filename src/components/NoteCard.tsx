import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Note } from '../types/note';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLE = {
  high:   { label: 'High',   bg: '#f4f4f5', color: '#09090b', border: '#d4d4d8' },
  medium: { label: 'Medium', bg: '#f4f4f5', color: '#52525b', border: '#d4d4d8' },
  low:    { label: 'Low',    bg: '#f4f4f5', color: '#71717a', border: '#e4e4e7' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [hovered, setHovered] = useState(false);
  const p = PRIORITY_STYLE[note.priority];

  return (
    <div
      className="animate-in"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setConfirmDelete(false); }}
      style={{
        background: '#ffffff',
        border: `1px solid ${hovered ? '#d4d4d8' : '#e4e4e7'}`,
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        boxShadow: hovered ? '0 2px 8px rgba(0,0,0,0.06)' : '0 1px 3px rgba(0,0,0,0.04)',
        cursor: 'default',
      }}
    >
      {/* Top row: title + priority badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <h3
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#09090b',
            lineHeight: 1.4,
            flex: 1,
            wordBreak: 'break-word',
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
            color: p.color,
            border: `1px solid ${p.border}`,
            letterSpacing: '0.01em',
          }}
        >
          {p.label}
        </span>
      </div>

      {/* Description */}
      {note.description && (
        <p
          style={{
            fontSize: '13px',
            color: '#71717a',
            lineHeight: 1.6,
            wordBreak: 'break-word',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {note.description}
        </p>
      )}

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '10px',
          borderTop: '1px solid #f4f4f5',
        }}
      >
        <span style={{ fontSize: '11px', color: '#a1a1aa' }}>
          {note.updatedAt !== note.createdAt
            ? `Updated ${formatDate(note.updatedAt)}`
            : `${formatDate(note.createdAt)}`}
        </span>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '6px' }}>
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
              transition: 'background 0.12s',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = '#f4f4f5')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = '#ffffff')}
          >
            <Pencil size={12} strokeWidth={2} /> Edit
          </button>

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
                transition: 'background 0.12s, color 0.12s',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = '#fef2f2';
                (e.currentTarget as HTMLButtonElement).style.color = '#dc2626';
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#fecaca';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = '#ffffff';
                (e.currentTarget as HTMLButtonElement).style.color = '#71717a';
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#e4e4e7';
              }}
            >
              <Trash2 size={12} strokeWidth={2} /> Delete
            </button>
          ) : (
            <button
              id={`confirm-delete-${note.id}`}
              onClick={() => onDelete(note.id)}
              style={{
                padding: '4px 10px',
                borderRadius: '5px',
                border: '1px solid #fecaca',
                background: '#fef2f2',
                color: '#dc2626',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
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
