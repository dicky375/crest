export function Logo() {
  return (
    <div className="logo">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M3 27 L16 5 L29 27 Z" fill="var(--indigo)" />
        <path d="M10 27 L16 16 L22 27 Z" fill="var(--sand)" />
      </svg>
      <span className="logo__text">Crest</span>
    </div>
  );
}
