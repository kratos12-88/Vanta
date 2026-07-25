import { forwardRef } from "react";

const FormField = forwardRef(function FormField(
  { label, hint, error, as = "input", className = "", children, ...props },
  ref
) {
  const Comp = as;
  const fieldId = props.id || props.name;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <label htmlFor={fieldId} className={`block ${className}`}>
      <span className="text-sm text-text-secondary">{label}</span>
      {as === "select" ? (
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={errorId}
          className="mt-2 w-full appearance-none rounded-xl border border-border-strong bg-bg px-4 py-3 text-text outline-none focus:border-accent"
          {...props}
        >
          {children}
        </select>
      ) : (
        <Comp
          ref={ref}
          id={fieldId}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={errorId}
          rows={as === "textarea" ? 4 : undefined}
          className="mt-2 w-full rounded-xl border border-border-strong bg-bg px-4 py-3 text-text outline-none placeholder:text-text-secondary/50 focus:border-accent"
          {...props}
        />
      )}
      {hint && !error && <span className="mt-1.5 block text-xs text-text-secondary/70">{hint}</span>}
      {error && (
        <span id={errorId} role="alert" className="mt-1.5 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
});

export default FormField;
