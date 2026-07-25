import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

export default function NewsletterForm({ className = "" }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    // No live backend is connected. In production this would POST to an
    // email service (e.g. a newsletter API route or third-party provider).
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className={`flex items-center gap-2 text-sm text-accent ${className}`} role="status">
        <Check size={16} aria-hidden="true" />
        You're on the list. Thank you.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={className}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "newsletter-email-error" : undefined}
            className="w-full rounded-full border border-border-strong bg-surface px-5 py-3 text-sm text-text placeholder:text-text-secondary focus:border-accent"
            {...register("email")}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-accent px-6 py-3 font-display text-sm font-medium text-[#0A1006] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Subscribe"}
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-email-error" className="mt-2 text-xs text-danger">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
