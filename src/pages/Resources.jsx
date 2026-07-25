import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import PositionSizeCalculator from "../components/ui/PositionSizeCalculator.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { resources } from "../data/resources.js";

export default function Resources() {
  return (
    <>
      <Seo
        title="Resources"
        description="Free trading resources — journal template, risk calculator, checklists, and a beginner glossary."
        path="/resources"
      />

      <PageHero
        eyebrow="Resources"
        title="A resource hub, not a giveaway funnel."
        description="Tools and references built to support the same process taught inside the mentorship."
        breadcrumb={[{ label: "Resources" }]}
      />

      <section className="section pb-16 sm:pb-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal
                  key={r.title}
                  delay={i * 0.05}
                  as={r.anchor ? "a" : "div"}
                  href={r.anchor}
                  className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-dim text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-text">{r.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary">{r.description}</p>
                  <p className="mt-4 text-xs uppercase tracking-wide text-text-secondary/70">{r.format}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="calculator" className="section scroll-mt-28 border-t border-border bg-surface py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeader
            eyebrow="Interactive Tool"
            title="Position Size Calculator"
            description="Enter your account balance, risk percentage, entry, and stop-loss to estimate an appropriate position size."
          />
          <div className="mt-10">
            <PositionSizeCalculator />
          </div>
        </Container>
      </section>

      <CTASection title="Resources are a starting point, not a shortcut." secondaryLabel="Explore Curriculum" secondaryTo="/curriculum" />
    </>
  );
}
