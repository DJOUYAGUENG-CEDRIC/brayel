'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ASSISTANT_NAME, AVATAR_URL } from '@/lib/config';

export default function Header({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="brayel-header" onKeyDown={(event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    }}>
      <div className="brayel-avatar" aria-hidden="true">
        <span>{ASSISTANT_NAME[0]}</span>
        <span className="brayel-avatar-image" style={{ backgroundImage: `url(${JSON.stringify(AVATAR_URL)})` }} />
        <i />
      </div>

      <div className="brayel-identity">
        <h1>{ASSISTANT_NAME}</h1>
        <p>En ligne</p>
      </div>

      <button type="button" className="brayel-header-button" onClick={onToggleTheme}
        aria-label={darkMode ? 'Activer le thème clair' : 'Activer le thème sombre'}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          {darkMode
            ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
            : <path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />}
        </svg>
      </button>
      <button type="button" className="brayel-header-button" onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen} aria-controls={menuOpen ? 'brayel-menu' : undefined} aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
          {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M3 5h18M3 12h18M3 19h18" />}
        </svg>
      </button>

      {menuOpen && (
        <>
          <div className="brayel-menu-backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <nav className="brayel-menu" id="brayel-menu" aria-label="Administration">
            <Link href="/admin" onClick={() => setMenuOpen(false)}>Connexion admin</Link>
          </nav>
        </>
      )}
    </header>
  );
}
