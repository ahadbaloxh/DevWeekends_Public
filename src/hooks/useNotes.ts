import { useState, useEffect } from 'react';
import type { Note, Priority } from '../types/note';

const STORAGE_KEY = 'persistant-notes-v1';

function generateId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ── 10 realistic dummy notes ──────────────────────────────────────
function makeDummyNotes(): Note[] {
  const entries: { title: string; description: string; priority: Priority; daysAgo: number }[] = [
    {
      title: 'Finish project proposal',
      description: 'Write the executive summary and attach budget estimates before the Monday standup.',
      priority: 'high',
      daysAgo: 0,
    },
    {
      title: 'Review pull requests',
      description: 'Three PRs are open on the main repo — need to review and merge before the sprint ends.',
      priority: 'high',
      daysAgo: 1,
    },
    {
      title: 'Update README documentation',
      description: 'Add setup instructions for the new environment variables introduced in v2.4.',
      priority: 'medium',
      daysAgo: 1,
    },
    {
      title: 'Schedule team sync',
      description: 'Coordinate with design and backend teams to align on the Q3 roadmap priorities.',
      priority: 'medium',
      daysAgo: 2,
    },
    {
      title: 'Fix mobile nav bug',
      description: 'Hamburger menu does not close on outside click on iOS Safari. Reproduced on v15.',
      priority: 'high',
      daysAgo: 2,
    },
    {
      title: 'Research competitor pricing',
      description: 'Gather pricing tiers from at least 5 competitors and summarise in a spreadsheet.',
      priority: 'low',
      daysAgo: 3,
    },
    {
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions to run lint, tests, and deploy to staging on every PR.',
      priority: 'medium',
      daysAgo: 4,
    },
    {
      title: 'Write unit tests for auth module',
      description: 'Cover login, logout, token refresh, and edge cases for expired sessions.',
      priority: 'high',
      daysAgo: 5,
    },
    {
      title: 'Order office supplies',
      description: 'Running low on sticky notes, whiteboard markers, and coffee pods.',
      priority: 'low',
      daysAgo: 6,
    },
    {
      title: 'Read "Clean Code" chapter 5',
      description: 'Focus on the section about meaningful names and function design principles.',
      priority: 'low',
      daysAgo: 7,
    },
  ];

  return entries.map(({ title, description, priority, daysAgo }, i) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    date.setHours(date.getHours() - i);
    const iso = date.toISOString();
    return {
      id: `seed-${i + 1}`,
      title,
      description,
      priority,
      createdAt: iso,
      updatedAt: iso,
    };
  });
}

function loadFromStorage(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: Note[] = JSON.parse(raw);
      if (parsed.length > 0) return parsed;
    }
    // First run — seed with dummy notes and persist immediately
    const seeds = makeDummyNotes();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
    return seeds;
  } catch {
    return [];
  }
}

function saveToStorage(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadFromStorage);

  // Persist on every change
  useEffect(() => {
    saveToStorage(notes);
  }, [notes]);

  const addNote = (title: string, description: string, priority: Priority): void => {
    const now = new Date().toISOString();
    const newNote: Note = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      priority,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (
    id: string,
    title: string,
    description: string,
    priority: Priority
  ): void => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, title: title.trim(), description: description.trim(), priority, updatedAt: new Date().toISOString() }
          : n
      )
    );
  };

  const deleteNote = (id: string): void => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return { notes, addNote, updateNote, deleteNote };
}
