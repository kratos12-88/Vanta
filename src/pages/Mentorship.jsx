import { Check, X } from "lucide-react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import JourneyPath from "../components/ui/JourneyPath.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { journeySteps } from "../data/journey.js";

const forYou = [
  "You already understand basic chart reading and want structure, not more strategies",
  "You're willing to journal, review, and be accountable for your own decisions",
  "You can commit several focused hours per week for the length of the programme",
  "You want to trade independently, without relying on signals",
];

const notForYou = [
  "You're looking for a signal service or copy-trading arrangement",
  "You want guaranteed returns or a 'get rich quick' shortcut",
  "You're not willing to review your own mistakes honestly",
  "You can't commit any consistent time to the material",
];

const formatItems = [
  {
    title: "Live Sessions",
    body: "Weekly live sessions covering market breakdowns, curriculum material, and open Q&A — recorded for members who can't attend live.",
  },
  {
    title: "Market Breakdowns",
    body: "Regular structural breakdowns of current conditions, framed as context rather than predictions to trade off blindly.",
  },
  {
    title: "Accountability",
    body: "Structured check-ins against your own journal and goals — not generic motivation, but a review of what you actually did.",
  },
  {
    title: "Community Access",
    body: "A private space for trade review discussion and peer accountability, separate from the noise of public trading chats.",
  },
  {
    title: "Assignments & Progression",
    body: "Each module includes practical assignments — journaling, backtesting, or plan-writing — before moving to the next stage.",
  },
  {
    title: "Feedback",
    body: "Direct feedback on trade plans and execution, scaled to your programme tier, from guided group review to 1:1 sessions.",
  },
];

export default function Mentorship() {
  return (
    <>
      <Seo
        title="Mentorship"
        description="How the VANTA mentorship programme works — structure, format, commitment, and the journey from foundation to consistency."
        path="/mentorship"
      />

      <PageHero
        eyebrow="Mentorship"
        title="A structured path from foundation to consistency."
        description="VANTA mentorship is not a course you finish once. It's a guided progression — with accountability built in — from foundational structure to a trading system you operate independently."
        breadcrumb={[{ label: "Mentorship" }]}
      />

      {/* WHO IT'S FOR / NOT FOR */}
      <section className="section py-20 sm:py-28">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-border bg-surface p-8">
            <h2 className="font-display text-xl font-semibold text-text">This is for you if</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border border-border bg-surface p-8">
            <h2 className="font-display text-xl font-semibold text-text">This is not for you if</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                  <X size={16} className="mt-0.5 shrink-0 text-text-secondary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* JOURNEY */}
      <section className="section border-t border-border bg-surface py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeader eyebrow="The Programme Journey" title="Seven stages. One repeatable process." />
          <div className="mt-14">
            <JourneyPath steps={journeySteps} />
          </div>
        </Container>
      </section>

      {/* FORMAT */}
      <section className="section py-20 sm:py-28">
        <Container>
          <SectionHeader eyebrow="Format" title="How the mentorship actually runs." className="max-w-2xl" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formatItems.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.05}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold text-text">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* COMMITMENT */}
      <section className="border-t border-border bg-surface py-20 sm:py-28">
        <Container className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Expected Commitment
            </p>
            <p className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-snug text-text">
              A few focused hours a week, applied consistently, will outperform an unlimited amount of time applied
              sporadically.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Ready to build the process?"
        description="Applications are reviewed individually to make sure the programme is the right fit."
        primaryLabel="Apply to VANTA"
        secondaryLabel="View Curriculum"
        secondaryTo="/curriculum"
      />
    </>
  );
}
