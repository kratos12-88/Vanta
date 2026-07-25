import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Statistic from "../components/ui/Statistic.jsx";
import RiskDisclaimerBanner from "../components/ui/RiskDisclaimerBanner.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { stories, progressionStats } from "../data/results.js";

export default function Results() {
  return (
    <>
      <Seo
        title="Results & Success Stories"
        description="Credible member progression — improved consistency, risk management, and disciplined execution. Individual results vary."
        path="/results"
      />

      <PageHero
        eyebrow="Results"
        title="Progress that compounds quietly."
        description="We don't showcase account screenshots or overnight windfalls. These are demo stories illustrating the kind of process-level progress VANTA is built around — individual results vary."
        breadcrumb={[{ label: "Results" }]}
      />

      <section className="border-y border-border py-12">
        <Container className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {progressionStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <Statistic value={s.value} label={s.label} note={s.note} />
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="section py-20 sm:py-28">
        <Container className="flex flex-col gap-6">
          {stories.map((story, i) => (
            <Reveal
              key={story.name}
              delay={i * 0.05}
              className="grid gap-8 rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:grid-cols-[1fr_1.3fr]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong font-display text-sm text-accent">
                    {story.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-text">{story.name}</p>
                    <p className="text-xs text-text-secondary">{story.since}</p>
                  </div>
                </div>
                <span className="mt-5 inline-block rounded-full border border-border-strong px-3 py-1 text-xs uppercase tracking-wide text-text-secondary">
                  {story.tag}
                </span>
                <p className="mt-4 font-display text-xs font-semibold tracking-[0.1em] text-accent uppercase">
                  Focus: {story.focus}
                </p>
              </div>

              <div>
                <blockquote className="font-display text-xl font-medium leading-snug text-text">
                  “{story.quote}”
                </blockquote>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-bg p-4">
                    <p className="text-xs font-semibold tracking-wide text-text-secondary uppercase">Before</p>
                    <p className="mt-2 text-sm text-text-secondary">{story.before}</p>
                  </div>
                  <div className="rounded-xl bg-bg p-4">
                    <p className="text-xs font-semibold tracking-wide text-accent uppercase">After</p>
                    <p className="mt-2 text-sm text-text-secondary">{story.after}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="pb-20">
        <Container className="max-w-3xl">
          <RiskDisclaimerBanner />
        </Container>
      </section>

      <CTASection title="Your process could be next." secondaryLabel="Read Market Insights" secondaryTo="/insights" />
    </>
  );
}
