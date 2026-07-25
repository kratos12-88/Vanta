import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import Breadcrumbs from "../ui/Breadcrumbs.jsx";

export default function PageHero({ eyebrow, title, description, breadcrumb, children }) {
  return (
    <section className="relative overflow-hidden bg-grid pt-36 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="pointer-events-none absolute -right-40 -top-32 h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(199,243,107,0.10) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <Container className="relative">
        {breadcrumb && (
          <div className="mb-8">
            <Breadcrumbs items={breadcrumb} />
          </div>
        )}
        <Reveal>
          {eyebrow && (
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-3xl font-display text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-text">
            {title}
          </h1>
          {description && <p className="mt-6 max-w-xl text-lg text-text-secondary">{description}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
