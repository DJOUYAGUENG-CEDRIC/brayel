'use client';

import { useState } from 'react';

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="brayel-input">
      <input type="text" value={value} onChange={(event) => setValue(event.target.value)}
        placeholder="Écris ta question…" aria-label="Ta question" disabled={disabled}
        maxLength={2000} autoComplete="off" />
      <button type="submit" disabled={!value.trim() || disabled} aria-label="Envoyer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2 3l21 9-21 9v-7l14-2-14-2z" />
        </svg>
      </button>
    </form>
  );
}
