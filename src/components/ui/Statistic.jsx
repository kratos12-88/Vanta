export default function Statistic({ value, label, note, className = "" }) {
  return (
    <div className={className}>
      <p className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold text-accent">{value}</p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>
      {note && <p className="mt-1 text-xs text-text-secondary/60">{note}</p>}
    </div>
  );
}
