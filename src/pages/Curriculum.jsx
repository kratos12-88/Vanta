import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { curriculum, curriculumPhases } from "../data/curriculum.js";

export default function Curriculum() {
  return (
    <>
      <Seo
        title="Curriculum"
        description="Ten structured modules covering foundation, market structure, strategy, risk, psychology, execution, and mastery."
        path="/curriculum"
      />

      <PageHero
        eyebrow="Curriculum"
        title="Ten modules. One repeatable framework."
        description="Each module builds directly on the last — from foundational mechanics to a fully personal trading system you can operate on your own."
        breadcrumb={[{ label: "Curriculum" }]}
      />

      <section className="section py-16 sm:py-24">
        <Container className="max-w-4xl">
          {curriculumPhases.map((phase) => {
            const modules = curriculum.filter((m) => m.phase === phase);
            return (
              <div key={phase} className="mb-16 last:mb-0">
                <Reveal className="mb-6 flex items-center gap-4">
                  <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-accent uppercase">
                    {phase}
                  </h2>
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                </Reveal>

                <div className="flex flex-col gap-4">
                  {modules.map((mod, i) => (
                    <Reveal
                      key={mod.id}
                      delay={i * 0.05}
                      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
                    >
                      <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
                        <div className="flex shrink-0 items-start gap-4 sm:w-48">
                          <span className="font-display text-2xl font-semibold text-accent">{mod.id}</span>
                          <h3 className="font-display text-lg font-semibold text-text sm:hidden">{mod.title}</h3>
                        </div>
                        <div className="flex-1">
                          <h3 className="hidden font-display text-xl font-semibold text-text sm:block">
                            {mod.title}
                          </h3>
                          <p className="mt-2 text-sm text-text-secondary sm:text-base">{mod.description}</p>

                          <div className="mt-5 grid gap-6 sm:grid-cols-2">
                            <div>
                              <p className="font-display text-xs font-semibold tracking-[0.1em] text-text-secondary uppercase">
                                Key Topics
                              </p>
                              <ul className="mt-3 flex flex-col gap-2">
                                {mod.topics.map((t) => (
                                  <li key={t} className="text-sm text-text-secondary">
                                    — {t}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="font-display text-xs font-semibold tracking-[0.1em] text-text-secondary uppercase">
                                Expected Outcome
                              </p>
                              <p className="mt-3 text-sm text-text-secondary">{mod.outcome}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <CTASection
        title="See how the curriculum is taught."
        description="The full experience includes live sessions, guided review, and accountability — not just the modules."
        primaryLabel="View Mentorship Format"
        primaryTo="/mentorship"
        secondaryLabel="Apply to VANTA"
        secondaryTo="/apply"
      />
    </>
  );
}
