import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import StepIndicator from "../components/apply/StepIndicator.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import { applySchema, stepFields, stepLabels, marketOptions, applyDefaultValues } from "../lib/applySchema.js";

export default function Apply() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applySchema),
    defaultValues: applyDefaultValues,
    mode: "onTouched",
  });

  const markets = watch("marketsTraded") || [];
  const values = watch();

  const toggleMarket = (market) => {
    const next = markets.includes(market) ? markets.filter((m) => m !== market) : [...markets, market];
    setValue("marketsTraded", next, { shouldValidate: true, shouldDirty: true });
  };

  const goNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, stepLabels.length - 1));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async () => {
    // No backend is currently connected. In production this would POST to
    // an application API / CRM (e.g. HubSpot, Airtable, or a custom endpoint).
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Seo title="Application Received" description="Your VANTA mentorship application has been received." path="/apply" />
        <section className="flex min-h-[80vh] items-center bg-grid">
          <Container className="mx-auto max-w-lg text-center">
            <Reveal>
              <CheckCircle2 size={48} className="mx-auto text-accent" aria-hidden="true" />
              <h1 className="mt-6 font-display text-3xl font-semibold text-text">Application received.</h1>
              <p className="mt-4 text-text-secondary">
                Thank you, {values.fullName?.split(" ")[0] || "there"}. Applications are reviewed individually — if
                the programme looks like a fit, we'll follow up at {values.email || "the email you provided"} to
                schedule a short call.
              </p>
              <p className="mt-3 text-xs text-text-secondary/70">
                This is a demo submission flow for portfolio purposes — no data has been sent to a live server.
              </p>
              <Button to="/" variant="ghost" className="mt-8">
                Return Home
              </Button>
            </Reveal>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Apply to VANTA"
        description="Apply for the VANTA trading mentorship — a structured, multi-step application reviewed individually."
        path="/apply"
      />

      <PageHero
        eyebrow="Apply"
        title="Apply to VANTA."
        description="Six short steps. Applications are reviewed individually — this isn't an instant checkout."
        breadcrumb={[{ label: "Apply" }]}
      />

      <section className="section pb-24 sm:pb-32">
        <Container className="mx-auto max-w-2xl">
          <StepIndicator steps={stepLabels} currentStep={step} />

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? {} : { opacity: 0, x: -16 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {step === 0 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Personal Information</h2>
                    <FormField label="Full name" placeholder="Jane Doe" error={errors.fullName?.message} {...register("fullName")} />
                    <FormField
                      label="Email address"
                      type="email"
                      placeholder="you@email.com"
                      error={errors.email?.message}
                      {...register("email")}
                    />
                    <FormField label="Country" placeholder="United Kingdom" error={errors.country?.message} {...register("country")} />
                  </div>
                )}

                {step === 1 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Trading Experience</h2>
                    <FormField label="Experience level" as="select" error={errors.experienceLevel?.message} {...register("experienceLevel")}>
                      <option value="">Select an option</option>
                      <option>New to trading</option>
                      <option>Less than 1 year</option>
                      <option>1–3 years</option>
                      <option>3+ years</option>
                    </FormField>

                    <div>
                      <span className="text-sm text-text-secondary">Markets traded</span>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {marketOptions.map((market) => (
                          <label
                            key={market}
                            className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                              markets.includes(market)
                                ? "border-accent bg-accent-dim text-accent"
                                : "border-border-strong text-text-secondary hover:text-text"
                            }`}
                          >
                            <input
                              type="checkbox"
                              className="sr-only"
                              checked={markets.includes(market)}
                              onChange={() => toggleMarket(market)}
                            />
                            {market}
                          </label>
                        ))}
                      </div>
                      {errors.marketsTraded && (
                        <p role="alert" className="mt-2 text-xs text-danger">
                          {errors.marketsTraded.message}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Goals</h2>
                    <FormField
                      label="What do you want to get out of the mentorship?"
                      as="textarea"
                      placeholder="e.g. Build a consistent process I can trust and stop jumping between strategies."
                      error={errors.goals?.message}
                      {...register("goals")}
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Current Challenges</h2>
                    <FormField
                      label="What's your primary trading challenge right now?"
                      as="textarea"
                      placeholder="e.g. I struggle with sizing positions consistently and often move my stop-loss."
                      error={errors.primaryChallenge?.message}
                      {...register("primaryChallenge")}
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Commitment & Expectations</h2>
                    <FormField
                      label="How much time can you commit weekly?"
                      as="select"
                      error={errors.timeCommitment?.message}
                      {...register("timeCommitment")}
                    >
                      <option value="">Select an option</option>
                      <option>Less than 2 hrs/week</option>
                      <option>2–5 hrs/week</option>
                      <option>5–10 hrs/week</option>
                      <option>10+ hrs/week</option>
                    </FormField>
                    <FormField
                      label="Why do you want to join VANTA specifically?"
                      as="textarea"
                      error={errors.whyJoin?.message}
                      {...register("whyJoin")}
                    />

                    <label className="flex items-start gap-3 text-sm text-text-secondary">
                      <input type="checkbox" className="mt-0.5 accent-[#C7F36B]" {...register("agreeNoGuarantee")} />
                      I understand VANTA does not guarantee trading profits and trading involves risk of loss.
                    </label>
                    {errors.agreeNoGuarantee && (
                      <p role="alert" className="-mt-3 text-xs text-danger">
                        {errors.agreeNoGuarantee.message}
                      </p>
                    )}

                    <label className="flex items-start gap-3 text-sm text-text-secondary">
                      <input type="checkbox" className="mt-0.5 accent-[#C7F36B]" {...register("agreeCommit")} />
                      I can commit to the time and process required to complete the mentorship.
                    </label>
                    {errors.agreeCommit && (
                      <p role="alert" className="-mt-3 text-xs text-danger">
                        {errors.agreeCommit.message}
                      </p>
                    )}
                  </div>
                )}

                {step === 5 && (
                  <div className="flex flex-col gap-5">
                    <h2 className="font-display text-xl font-semibold text-text">Review & Submit</h2>
                    <dl className="flex flex-col divide-y divide-border rounded-xl border border-border">
                      {[
                        ["Name", values.fullName],
                        ["Email", values.email],
                        ["Country", values.country],
                        ["Experience", values.experienceLevel],
                        ["Markets", markets.join(", ")],
                        ["Goals", values.goals],
                        ["Primary challenge", values.primaryChallenge],
                        ["Time commitment", values.timeCommitment],
                        ["Why VANTA", values.whyJoin],
                      ].map(([label, val]) => (
                        <div key={label} className="grid grid-cols-3 gap-4 px-4 py-3 text-sm">
                          <dt className="text-text-secondary">{label}</dt>
                          <dd className="col-span-2 text-text">{val || "—"}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-text-secondary/70">
                      By submitting, you confirm the information above is accurate. This is a demo application flow;
                      no data is sent to a live server in this portfolio build.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={goBack}
                disabled={step === 0}
                className={step === 0 ? "pointer-events-none opacity-0" : ""}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back
              </Button>

              {step < stepLabels.length - 1 ? (
                <Button type="button" variant="accent" onClick={goNext}>
                  Continue
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              ) : (
                <Button type="button" variant="accent" disabled={isSubmitting} onClick={handleSubmit(onSubmit)}>
                  {isSubmitting ? "Submitting…" : "Submit Application"}
                </Button>
              )}
            </div>
          </form>
        </Container>
      </section>
    </>
  );
}
