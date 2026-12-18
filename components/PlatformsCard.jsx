'use client';

import { useState } from 'react';
import { FIRST_DEPOSIT, PLATFORMS, WHATSAPP_URL } from '@/lib/config';

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3 shrink-0" aria-hidden="true">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <path d="M15 3h6v6M10 14L21 3" />
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const platformMarks = {
  '1xBet': { initials: '1X', color: '#1d5da8' },
  Winwin: { initials: 'W', color: '#8e2948' },
  Linebet: { initials: 'L', color: '#216549' },
  Paripesa: { initials: 'P', color: '#158b56' },
  Melbet: { initials: 'M', color: '#855700' },
};

const listFormat = new Intl.ListFormat('fr');
const promoGroups = [...new Set(PLATFORMS.map(({ code }) => code))].map((code) => ({
  code,
  platforms: PLATFORMS.filter((platform) => platform.code === code),
}));

export default function PlatformsCard() {
  const [copyResult, setCopyResult] = useState(null);
  const [open, setOpen] = useState(true);

  const handleCopy = async (code, source) => {
    try {
      await navigator.clipboard.writeText(code);
      const result = { code, source };
      setCopyResult(result);
      setTimeout(() => setCopyResult((current) => current === result ? null : current), 1800);
    } catch {
      setCopyResult({ error: true });
    }
  };

  return (
    <section className="brayel-platforms" aria-label="Plateformes et code promo">
      <div className="brayel-platform-panel">
        <button type="button" className="brayel-platform-toggle" onClick={() => setOpen((current) => !current)}
          aria-expanded={open} aria-controls="brayel-platform-list">
          <span className="brayel-platform-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="size-5">
              <path d="M4 6h16a1 1 0 0 1 1 1v2a3 3 0 0 0 0 6v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a3 3 0 0 0 0-6V7a1 1 0 0 1 1-1Z" />
              <path d="M14 6v3m0 2v2m0 2v3" />
            </svg>
          </span>
          <span className="brayel-platform-title">Plateformes &amp; code promo</span>
          <span className="brayel-platform-disclosure">
            {open ? 'Masquer' : 'Afficher'}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
              strokeLinejoin="round" className="size-3.5 shrink-0" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        </button>

        <div id="brayel-platform-list" className="brayel-platform-details" hidden={!open}>
          {promoGroups.map(({ code, platforms }) => (
            <div key={code} className="brayel-promo-group">
              <div className="brayel-promo-heading">
                <span>Code promo</span>
                <button type="button" className="brayel-code brayel-group-code"
                  onClick={() => handleCopy(code, code)}
                  aria-label={`Copier le code ${code} pour ${listFormat.format(platforms.map(({ name }) => name))}`}>
                  <strong>{code}</strong>
                  {copyResult?.source === code ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>
              <ul className="brayel-platform-list">
                {platforms.map(({ name, url }) => {
                  const mark = platformMarks[name];
                  return (
                    <li key={name} className="brayel-bookmaker">
                      <a className="brayel-bookmaker-name" href={url} target="_blank" rel="noopener noreferrer"
                        aria-label={`S’inscrire sur ${name}`}>
                        <span className="brayel-bookmaker-mark" style={{ backgroundColor: mark?.color }} aria-hidden="true">
                          {mark?.initials ?? name[0]}
                        </span>
                        <strong>{name}</strong>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <p className="brayel-platform-deposit">Premier dépôt minimum <strong>{FIRST_DEPOSIT}</strong></p>
        </div>

        {!open && (
          <div className="brayel-promo-row">
            {promoGroups.map(({ code, platforms }) => (
              <button key={code} type="button" className="brayel-code brayel-quick-code" onClick={() => handleCopy(code, code)}
                aria-label={`Copier le code ${code} pour ${listFormat.format(platforms.map(({ name }) => name))}`}>
                <span>
                  <strong>{code}</strong>
                  <small>{listFormat.format(platforms.map(({ name }) => name))}</small>
                </span>
                {copyResult?.source === code ? <CheckIcon /> : <CopyIcon />}
              </button>
            ))}
          </div>
        )}
        {WHATSAPP_URL && (
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="brayel-whatsapp">
            <WhatsAppIcon /> Chaîne WhatsApp <ExternalLinkIcon />
          </a>
        )}
        <p className={copyResult?.error ? 'brayel-copy-error' : 'sr-only'} role="status">
          {copyResult?.error ? 'Copie impossible. Tu peux saisir le code à la main.' :
            copyResult?.code ? `Code ${copyResult.code} copié` : ''}
        </p>
      </div>
    </section>
  );
}
