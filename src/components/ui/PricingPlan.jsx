import { Check } from "lucide-react";
import Button from "./Button.jsx";

export default function PricingPlan({ tier }) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-8 ${
        tier.highlighted ? "border-accent bg-surface-2 shadow-[0_30px_60px_-30px_rgba(199,243,107,0.25)]" : "border-border bg-surface"
      }`}
    >
      {tier.highlighted && (
        <span className="mb-4 inline-flex w-fit rounded-full bg-accent-dim px-3 py-1 font-display text-xs font-medium tracking-wide text-accent">
          Most Selected
        </span>
      )}
      <h3 className="font-display text-2xl font-semibold text-text">{tier.name}</h3>
      <p className="mt-2 text-sm text-text-secondary">{tier.tagline}</p>

      <p className="mt-6 font-display text-lg font-medium text-text">{tier.priceDisplay}</p>
      <p className="mt-1 text-xs text-text-secondary">{tier.format}</p>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
            <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <Button to={`/apply?tier=${tier.id}`} variant={tier.highlighted ? "accent" : "ghost"} className="mt-8 w-full">
        {tier.cta}
      </Button>
    </div>
  );
}
