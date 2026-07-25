import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Mail } from "lucide-react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import PageHero from "../components/sections/PageHero.jsx";

const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  topic: z.enum(["Programme Question", "Existing Member Support", "Partnership", "Press", "Other"], {
    errorMap: () => ({ message: "Select a topic" }),
  }),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = async () => {
    // No backend is connected. In production this would POST to a contact
    // API route or transactional email service.
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  return (
    <>
      <Seo title="Contact" description="Get in touch with VANTA for programme questions, support, or partnerships." path="/contact" />

      <PageHero eyebrow="Contact" title="Get in touch." breadcrumb={[{ label: "Contact" }]} />

      <section className="section pb-24 sm:pb-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-dim text-accent">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-semibold text-text">Programme questions</h2>
                <p className="mt-1 text-sm text-text-secondary">
                  For questions before applying, use the form or the FAQ page.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-dim text-accent">
                <Clock size={18} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-semibold text-text">Response time</h2>
                <p className="mt-1 text-sm text-text-secondary">
                  We aim to respond to all enquiries within 2–3 business days.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {submitted ? (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center" role="status">
                <CheckCircle2 size={40} className="mx-auto text-accent" aria-hidden="true" />
                <p className="mt-5 font-display text-lg font-semibold text-text">Message sent.</p>
                <p className="mt-2 text-sm text-text-secondary">
                  Thanks for reaching out — we'll be in touch soon. (Demo submission — no live backend connected.)
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <FormField label="Name" placeholder="Jane Doe" error={errors.name?.message} {...register("name")} />
                <FormField label="Email" type="email" placeholder="you@email.com" error={errors.email?.message} {...register("email")} />
                <FormField label="Topic" as="select" error={errors.topic?.message} {...register("topic")}>
                  <option value="">Select a topic</option>
                  <option>Programme Question</option>
                  <option>Existing Member Support</option>
                  <option>Partnership</option>
                  <option>Press</option>
                  <option>Other</option>
                </FormField>
                <FormField label="Message" as="textarea" placeholder="How can we help?" error={errors.message?.message} {...register("message")} />
                <Button type="submit" variant="accent" disabled={isSubmitting} className="mt-2">
                  {isSubmitting ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
