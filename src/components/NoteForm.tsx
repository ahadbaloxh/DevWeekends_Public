import React, { useState, useEffect } from 'react';
import { PenLine, AlignLeft, ChevronDown, Plus, Save, X } from 'lucide-react';
import type { Note, Priority } from '../types/note';

interface NoteFormProps {
  onSubmit: (title: string, description: string, priority: Priority) => void;
  editingNote?: Note | null;
  onCancelEdit?: () => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'high',   label: 'High'   },
  { value: 'medium', label: 'Medium' },
  { value: 'low',    label: 'Low'    },
];

const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, editingNote, onCancelEdit }) => {
  const [title, setTitle]             = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority]       = useState<Priority>('medium');
  const [titleFocused, setTitleFocused]   = useState(false);
  const [descFocused, setDescFocused]     = useState(false);
  const [shake, setShake]             = useState(false);

  const isEditing = !!editingNote;

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setDescription(editingNote.description);
      setPriority(editingNote.priority);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  }, [editingNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    onSubmit(title, description, priority);
    if (!isEditing) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  };

  return (
    <>
      <style>{`
        @keyframes shakeX {
          0%,100%{transform:translateX(0)}
          25%,75%{transform:translateX(-4px)}
          50%{transform:translateX(4px)}
        }
        .shake { animation: shakeX 0.32s ease; }

        input::placeholder, textarea::placeholder { color: #a1a1aa; }

        /* Native select arrow hidden — custom arrow shown via background */
        select.priority-select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          cursor: pointer;
        }

        .form-field-wrap:focus-within .field-icon {
          color: #09090b !important;
        }

        @media (max-width: 700px) {
          .note-form-row { flex-direction: column !important; }
          .note-form-row > * { width: 100% !important; flex: none !important; }
        }
      `}</style>

      <div
        style={{
          background: '#ffffff',
          border: `1px solid ${isEditing ? '#09090b' : '#e4e4e7'}`,
          borderRadius: '10px',
          padding: '20px 24px',
          boxShadow: isEditing
            ? '0 0 0 3px rgba(9,9,11,0.06), 0 2px 8px rgba(0,0,0,0.06)'
            : '0 1px 4px rgba(0,0,0,0.04)',
        }}
      >
        {/* ── Header row ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <PenLine size={15} color="#71717a" strokeWidth={2} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#09090b', letterSpacing: '-0.01em' }}>
            {isEditing ? 'Edit note' : 'New note'}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            className="note-form-row"
            style={{ display: 'flex', alignItems: 'stretch', gap: '10px', flexWrap: 'nowrap' }}
          >
            {/* ── Title ── */}
            <div
              className={`form-field-wrap ${shake ? 'shake' : ''}`}
              style={{
                position: 'relative',
                flex: '0 0 220px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <PenLine
                className="field-icon"
                size={14}
                color="#a1a1aa"
                strokeWidth={2}
                style={{
                  position: 'absolute',
                  left: '11px',
                  pointerEvents: 'none',
                  transition: 'color 0.15s',
                  flexShrink: 0,
                }}
              />
              <input
                id="note-title"
                type="text"
                placeholder="Note title…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onFocus={() => setTitleFocused(true)}
                onBlur={() => setTitleFocused(false)}
                style={{
                  width: '100%',
                  height: '40px',
                  paddingLeft: '32px',
                  paddingRight: '12px',
                  background: '#fafafa',
                  border: `1px solid ${titleFocused ? '#09090b' : '#e4e4e7'}`,
                  borderRadius: '7px',
                  fontSize: '13.5px',
                  fontWeight: 500,
                  color: '#09090b',
                  outline: 'none',
                  transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: titleFocused ? '0 0 0 3px rgba(9,9,11,0.07)' : 'none',
                }}
              />
            </div>

            {/* ── Description ── */}
            <div
              className="form-field-wrap"
              style={{ position: 'relative', flex: 1, minWidth: 0, display: 'flex', alignItems: 'center' }}
            >
              <AlignLeft
                className="field-icon"
                size={14}
                color="#a1a1aa"
                strokeWidth={2}
                style={{ position: 'absolute', left: '11px', pointerEvents: 'none', transition: 'color 0.15s', flexShrink: 0 }}
              />
              <input
                id="note-description"
                type="text"
                placeholder="Add a description…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onFocus={() => setDescFocused(true)}
                onBlur={() => setDescFocused(false)}
                style={{
                  width: '100%',
                  height: '40px',
                  paddingLeft: '32px',
                  paddingRight: '12px',
                  background: '#fafafa',
                  border: `1px solid ${descFocused ? '#09090b' : '#e4e4e7'}`,
                  borderRadius: '7px',
                  fontSize: '13.5px',
                  color: '#09090b',
                  outline: 'none',
                  transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: descFocused ? '0 0 0 3px rgba(9,9,11,0.07)' : 'none',
                }}
              />
            </div>

            {/* ── Priority dropdown ── */}
            <div style={{ position: 'relative', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
              <select
                id="priority-select"
                className="priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                style={{
                  height: '40px',
                  paddingLeft: '12px',
                  paddingRight: '32px',
                  background: '#fafafa',
                  border: '1px solid #e4e4e7',
                  borderRadius: '7px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#09090b',
                  outline: 'none',
                  fontFamily: 'Inter, sans-serif',
                  width: '120px',
                  transition: 'border-color 0.15s',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#09090b';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(9,9,11,0.07)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e4e4e7';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label} Priority
                  </option>
                ))}
              </select>
              {/* Custom dropdown arrow */}
              <ChevronDown
                size={14}
                color="#71717a"
                strokeWidth={2}
                style={{ position: 'absolute', right: '10px', pointerEvents: 'none' }}
              />
            </div>

            {/* ── Submit button ── */}
            <button
              id={isEditing ? 'save-note-btn' : 'add-note-btn'}
              type="submit"
              style={{
                flexShrink: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                height: '40px',
                padding: '0 18px',
                borderRadius: '7px',
                border: 'none',
                background: '#09090b',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'opacity 0.15s, transform 0.1s',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.82'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
              onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)'; }}
              onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
            >
              {isEditing
                ? <><Save size={14} strokeWidth={2} /> Save</>
                : <><Plus size={14} strokeWidth={2.5} /> Add note</>
              }
            </button>

            {/* ── Cancel (edit mode) ── */}
            {isEditing && (
              <button
                id="cancel-edit-btn"
                type="button"
                onClick={onCancelEdit}
                style={{
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  height: '40px',
                  padding: '0 14px',
                  borderRadius: '7px',
                  border: '1px solid #e4e4e7',
                  background: '#ffffff',
                  color: '#71717a',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background 0.12s',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#f4f4f5'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#ffffff'; }}
              >
                <X size={13} strokeWidth={2} /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
};

export default NoteForm;
