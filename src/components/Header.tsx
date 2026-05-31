import React from 'react';

const Header: React.FC<{ count: number }> = ({ count }) => {
  return (
    <header
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e4e4e7',
        padding: '0 24px',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '6px',
            background: '#09090b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
          }}
        >
          📝
        </div>
        <span style={{ fontSize: '15px', fontWeight: 600, color: '#09090b', letterSpacing: '-0.01em' }}>
          NoteVault
        </span>
      </div>

      {/* Badge */}
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '3px 10px',
          borderRadius: '999px',
          border: '1px solid #e4e4e7',
          background: '#f4f4f5',
          fontSize: '12px',
          fontWeight: 500,
          color: '#71717a',
        }}
      >
        {count} {count === 1 ? 'note' : 'notes'}
      </span>
    </header>
  );
};

export default Header;
