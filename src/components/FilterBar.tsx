import React from 'react';
import type { Priority } from '../types/note';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterPriority: Priority | 'all';
  onFilterChange: (p: Priority | 'all') => void;
  counts: { all: number; high: number; medium: number; low: number };
}

const FILTERS: { value: Priority | 'all'; label: string }[] = [
  { value: 'all',    label: 'All'    },
  { value: 'high',   label: 'High'   },
  { value: 'medium', label: 'Medium' },
  { value: 'low',    label: 'Low'    },
];

const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery, onSearchChange,
  filterPriority, onFilterChange,
  counts,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <svg
          style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          id="search-notes"
          type="text"
          placeholder="Search notes…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            width: '100%',
            background: '#ffffff',
            border: '1px solid #e4e4e7',
            borderRadius: '6px',
            padding: '8px 32px 8px 32px',
            fontSize: '13px',
            color: '#09090b',
            outline: 'none',
            fontFamily: 'Inter, sans-serif',
            transition: 'border-color 0.15s, box-shadow 0.15s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#09090b';
            e.currentTarget.style.boxShadow = '0 0 0 2px rgba(9,9,11,0.08)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#e4e4e7';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            style={{
              position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', color: '#a1a1aa',
              cursor: 'pointer', fontSize: '13px', lineHeight: 1, padding: '2px',
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '4px' }}>
        {FILTERS.map((f) => {
          const active = filterPriority === f.value;
          return (
            <button
              key={f.value}
              id={`filter-${f.value}`}
              onClick={() => onFilterChange(f.value)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 12px',
                borderRadius: '5px',
                border: `1px solid ${active ? '#d4d4d8' : 'transparent'}`,
                background: active ? '#ffffff' : 'transparent',
                color: active ? '#09090b' : '#71717a',
                fontSize: '13px',
                fontWeight: active ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.12s',
                fontFamily: 'Inter, sans-serif',
                boxShadow: active ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!active) (e.currentTarget as HTMLButtonElement).style.background = '#f4f4f5';
              }}
              onMouseLeave={(e) => {
                if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              }}
            >
              {f.label}
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  color: active ? '#52525b' : '#a1a1aa',
                  background: active ? '#f4f4f5' : 'transparent',
                  padding: '0 5px',
                  borderRadius: '3px',
                }}
              >
                {counts[f.value]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterBar;
