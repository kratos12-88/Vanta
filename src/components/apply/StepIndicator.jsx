import { Check } from "lucide-react";

export default function StepIndicator({ steps, currentStep }) {
  return (
    <div>
      <p className="text-sm text-text-secondary" aria-live="polite">
        Step {currentStep + 1} of {steps.length} — {steps[currentStep]}
      </p>
      <ol className="mt-4 flex items-center gap-2" aria-label="Application progress">
        {steps.map((step, i) => (
          <li key={step} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-display text-xs transition-colors duration-300 ${
                i < currentStep
                  ? "border-accent bg-accent text-[#0A1006]"
                  : i === currentStep
                    ? "border-accent text-accent"
                    : "border-border-strong text-text-secondary"
              }`}
              aria-current={i === currentStep ? "step" : undefined}
            >
              {i < currentStep ? <Check size={13} aria-hidden="true" /> : i + 1}
            </span>
            {i !== steps.length - 1 && (
              <span
                className={`h-px flex-1 transition-colors duration-300 ${
                  i < currentStep ? "bg-accent" : "bg-border"
                }`}
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
