export function KettlebellIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <path d="M20 26c-3-10 2-18 12-18s15 8 12 18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="40" r="17" fill="currentColor" />
    </svg>
  );
}

export function VerifiedIcon({ className = "verified" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Verified">
      <path fill="currentColor" d="M12 1l3 2.2 3.7-.2 1 3.6 3 2.2-1.3 3.5 1.3 3.5-3 2.2-1 3.6-3.7-.2L12 23l-3-2.2-3.7.2-1-3.6-3-2.2L2.6 12 1.3 8.5l3-2.2 1-3.6L9 3z" />
      <path d="M7.5 12.2l3 3 6-6.2" fill="none" stroke="#0B0B0C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
