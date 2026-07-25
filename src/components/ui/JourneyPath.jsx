import Reveal from "./Reveal.jsx";

export default function JourneyPath({ steps, compact = false }) {
  return (
    <div className={`grid gap-0 ${compact ? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7" : "grid-cols-1"}`}>
      {steps.map((step, i) => (
        <Reveal
          key={step.title}
          delay={i * 0.06}
          className={
            compact
              ? "relative flex flex-col items-start gap-2 border-t-2 border-border pt-4 [&:not(:first-child)]:mt-0"
              : "relative grid grid-cols-[auto_1fr] gap-x-6 pb-10 last:pb-0"
          }
        >
          {compact ? (
            <>
              <span className="font-display text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-sm font-medium text-text">{step.title}</span>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong font-display text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i !== steps.length - 1 && <span className="mt-2 w-px flex-1 bg-border" aria-hidden="true" />}
              </div>
              <div className="pb-2">
                <h3 className="font-display text-xl font-semibold text-text">{step.title}</h3>
                <p className="mt-2 max-w-lg text-sm text-text-secondary sm:text-base">{step.description}</p>
              </div>
            </>
          )}
        </Reveal>
      ))}
    </div>
  );
}
