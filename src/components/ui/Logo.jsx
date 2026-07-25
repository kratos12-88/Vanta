export function LogoMark({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 8 L16 24 L24.5 8.5 L28.5 2.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className = "", markClassName = "h-6 w-6 text-accent", wordmark = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} />
      {wordmark && (
        <span className="font-display text-lg font-bold tracking-[0.14em] text-text">VANTA</span>
      )}
    </span>
  );
}
