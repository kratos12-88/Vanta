import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";

const values = [
  {
    title: "Process over prediction",
    body: "We don't teach traders to forecast markets. We teach traders to build a process that holds up regardless of what happens next.",
  },
  {
    title: "Discipline over intensity",
    body: "Progress in trading rarely comes from working harder in a single session. It comes from showing up to the same process, repeatedly, without exception.",
  },
  {
    title: "Ownership over dependency",
    body: "The goal of mentorship is to become unnecessary. Every module is designed to move you toward independent decision-making, not reliance on our calls.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="Why VANTA exists, its approach to trading education, and the philosophy behind the mentorship."
        path="/about"
      />

      <PageHero
        eyebrow="About"
        title="Built through repetition."
        breadcrumb={[{ label: "About" }]}
      />

      {/* WHY VANTA EXISTS */}
      <section className="section py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="border-l-2 border-accent pl-6 font-display text-2xl font-medium leading-snug text-text sm:text-3xl">
              “Before the charts became clear, the process had to become clear.”
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5 text-text-secondary">
            <p>
              VANTA was built around a simple belief: trading education should move beyond predictions and signals.
              Most of what passes for trading education online sells certainty — a setup, an indicator, a call — in
              a market that offers none of those things reliably.
            </p>
            <p>
              The problem with hype-driven trading culture isn't that it's dishonest about outcomes; it's that it
              skips the actual skill. Reacting well to incomplete information, under pressure, on a repeated basis —
              that is the skill. Everything else is decoration.
            </p>
            <p>
              The goal of VANTA is to help traders develop the ability to think, plan, execute, and review
              independently — so the process still works long after any single mentor stops being in the room.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* VALUES */}
      <section className="section border-t border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeader eyebrow="Values" title="What VANTA is built on." className="max-w-xl" />
          <div className="mt-14 divide-y divide-border border-t border-border">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 0.06}
                className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-[1fr_1.6fr] sm:gap-10"
              >
                <h3 className="font-display text-lg font-semibold text-text">{v.title}</h3>
                <p className="max-w-xl text-text-secondary">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FOUNDER */}
      <section className="section py-16 sm:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div className="flex aspect-square w-full max-w-xs items-center justify-center rounded-2xl border border-border bg-surface">
              <span className="font-display text-6xl font-semibold text-accent">KV</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Founder & Mentor
            </p>
            <h2 className="font-display text-3xl font-semibold text-text">Kairo Vale</h2>
            <div className="mt-5 flex flex-col gap-4 text-text-secondary">
              <p>
                Kairo founded VANTA after seeing how much of trading education focused on selling excitement rather
                than teaching a process. VANTA is the mentorship he wished existed earlier in his own trading —
                built around structure, risk, and honest review rather than hype.
              </p>
              <p>
                Specific track record details, certifications, and programme statistics are shared directly with
                applicants during the review process rather than published as marketing claims on this page.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection title="Learn the process, not the prediction." secondaryLabel="Meet the Curriculum" secondaryTo="/curriculum" />
    </>
  );
}
