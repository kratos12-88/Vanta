import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import Button from "../ui/Button.jsx";

export default function CTASection({
  title = "Your next trade starts before you enter it.",
  description = "Build the process. Refine the execution. Let the results follow.",
  primaryLabel = "Apply for Mentorship",
  primaryTo = "/apply",
  secondaryLabel,
  secondaryTo,
}) {
  return (
    <section className="relative overflow-hidden border-t border-border py-24 text-center sm:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(199,243,107,0.1), transparent 70%)" }}
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-text">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-text-secondary">{description}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button to={primaryTo} variant="accent" size="lg">
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button to={secondaryTo} variant="ghost" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
