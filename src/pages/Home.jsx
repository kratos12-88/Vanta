import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import Statistic from "../components/ui/Statistic.jsx";
import HeroChart from "../components/ui/HeroChart.jsx";
import JourneyPath from "../components/ui/JourneyPath.jsx";
import InsightCard from "../components/ui/InsightCard.jsx";
import PricingPlan from "../components/ui/PricingPlan.jsx";
import TestimonialCarousel from "../components/ui/TestimonialCarousel.jsx";
import { AccordionItem } from "../components/ui/Accordion.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { journeySteps } from "../data/journey.js";
import { curriculum } from "../data/curriculum.js";
import { articles } from "../data/insights.js";
import { pricingTiers } from "../data/pricing.js";
import { faqCategories } from "../data/faq.js";
import { stories } from "../data/results.js";

const trustStats = [
  { value: "10", label: "Structured Curriculum Modules" },
  { value: "3", label: "Programme Tiers" },
  { value: "1:1", label: "Private Mentorship Available" },
  { value: "100%", label: "Process-Based, Not Signals" },
];

const pillars = [
  {
    n: "01",
    title: "Structure",
    body: "Every trade idea starts with a read of market structure — trend, range, and liquidity — before any entry is considered.",
  },
  {
    n: "02",
    title: "Risk",
    body: "Capital preservation is the first calculation, not the last. Position size and invalidation are defined before conviction enters the picture.",
  },
  {
    n: "03",
    title: "Execution",
    body: "A correct idea, poorly executed, still fails. We treat execution as a trainable skill, not a personality trait.",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Trading Mentorship & Education"
        description="VANTA is a structured trading mentorship for traders who are done guessing — built around market structure, risk management, and disciplined execution."
        path="/"
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-grid pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[500px] w-[500px] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(199,243,107,0.12) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="mb-5 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              VANTA Trading Institute
            </p>
            <h1 className="font-display text-[clamp(2.6rem,6.2vw,4.4rem)] font-semibold leading-[1.03] tracking-tight text-text">
              THE MARKET REWARDS <span className="text-accent">CLARITY</span>, NOT CONVICTION.
            </h1>
            <p className="mt-7 max-w-xl text-[clamp(1.02rem,1.4vw,1.2rem)] text-text-secondary">
              VANTA is a structured mentorship for traders who already know the basics and are ready to replace
              guesswork with a repeatable process — built around market structure, risk management, and disciplined
              execution.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/apply" variant="accent" size="lg">
                Apply to VANTA
              </Button>
              <Button to="/mentorship" variant="ghost" size="lg">
                Explore the Mentorship
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <HeroChart />
          </Reveal>
        </Container>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border py-10">
        <Container className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {trustStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <Statistic value={s.value} label={s.label} />
            </Reveal>
          ))}
        </Container>
      </section>

      {/* PHILOSOPHY */}
      <section className="section py-24 sm:py-32">
        <Container>
          <SectionHeader
            eyebrow="Philosophy"
            title="Trading is not about predicting the future."
            description="It is about building a process that allows you to make decisions with incomplete information — and execute that process consistently."
          />
          <div className="mt-16 divide-y divide-border border-t border-border">
            {pillars.map((p, i) => (
              <Reveal
                key={p.n}
                delay={i * 0.08}
                className="grid grid-cols-1 gap-4 py-9 sm:grid-cols-[100px_1fr_1.4fr] sm:items-start sm:gap-8"
              >
                <span className="font-display text-sm text-accent">{p.n}</span>
                <h3 className="font-display text-2xl font-semibold text-text">{p.title}</h3>
                <p className="max-w-xl text-text-secondary">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* MENTORSHIP OVERVIEW */}
      <section className="section bg-surface py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Mentorship
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-tight text-text">
              Stop collecting strategies. Start building a process.
            </h2>
            <p className="mt-5 max-w-lg text-text-secondary">
              The VANTA mentorship moves traders through a defined progression — from foundational structure to a
              fully personal, independently operated trading system. No shortcuts, no signal groups.
            </p>
            <Button to="/mentorship" variant="ghost" className="mt-8">
              View the mentorship
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <JourneyPath steps={journeySteps} compact />
          </Reveal>
        </Container>
      </section>

      {/* CURRICULUM PREVIEW */}
      <section className="section py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow="Curriculum" title="A framework built for repeatability." className="max-w-xl" />
            <Reveal>
              <Button to="/curriculum" variant="ghost">
                View full curriculum
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {curriculum.slice(0, 4).map((mod, i) => (
              <Reveal
                key={mod.id}
                delay={i * 0.06}
                className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <span className="font-display text-xs text-accent">{mod.id}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-text">{mod.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{mod.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PSYCHOLOGY — full-width statement */}
      <section className="border-y border-border bg-surface py-24 sm:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="mb-6 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Trading Psychology
            </p>
            <p className="font-display text-[clamp(1.6rem,3.6vw,2.6rem)] font-medium leading-[1.25] tracking-tight text-text">
              Most trading mistakes are not analytical. They happen after the analysis is done — in the moment a
              plan meets pressure, and discipline becomes optional.
            </p>
            <p className="mx-auto mt-6 max-w-xl text-text-secondary">
              We treat psychology as a trainable discipline, not an afterthought — with routines, journaling, and
              review built into every stage of the mentorship.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* RISK MANAGEMENT PHILOSOPHY */}
      <section className="section py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Risk Management
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-tight text-text">
              Protect your capital before you pursue returns.
            </h2>
            <p className="mt-5 max-w-lg text-text-secondary">
              Position sizing, invalidation, and exposure limits are set before conviction enters the room. It is
              the least exciting part of trading, and the most decisive one.
            </p>
            <Button to="/resources" variant="ghost" className="mt-8">
              Try the position size calculator
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            {[
              { label: "Risk per trade", value: "Defined before entry" },
              { label: "Invalidation", value: "Set at the structural level" },
              { label: "Position size", value: "Calculated, not guessed" },
              { label: "Max exposure", value: "Capped across open trades" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-surface p-5">
                <Check size={16} className="text-accent" aria-hidden="true" />
                <p className="mt-3 font-display text-sm font-medium text-text">{item.label}</p>
                <p className="mt-1 text-xs text-text-secondary">{item.value}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* MENTOR INTRO */}
      <section className="border-t border-border py-24 sm:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="flex aspect-square w-full max-w-xs items-center justify-center rounded-2xl border border-border bg-surface">
              <span className="font-display text-6xl font-semibold text-accent">KV</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Founder & Mentor
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-tight text-text">
              Kairo Vale
            </h2>
            <p className="mt-5 max-w-xl text-text-secondary">
              “Before the charts became clear, the process had to become clear.” VANTA was built around a simple
              belief: trading education should move beyond predictions and signals, toward independent thinking.
            </p>
            <Button to="/about" variant="ghost" className="mt-8">
              About VANTA
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* COMMUNITY */}
      <section className="section bg-surface py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <p className="mb-4 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
              Community
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-tight text-text">
              Accountability changes how consistently you show up.
            </h2>
            <p className="mt-5 max-w-lg text-text-secondary">
              Members get access to a private community built for trade review, structured discussion, and honest
              feedback — not chat noise or trade calls.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center gap-4 rounded-2xl border border-border bg-bg p-8">
            <p className="font-display text-sm text-text-secondary uppercase tracking-wide">What it isn't</p>
            <ul className="flex flex-col gap-2 text-sm text-text-secondary">
              <li>— No signal calls or trade alerts</li>
              <li>— No public win-rate leaderboards</li>
              <li>— No pressure to trade more, only better</li>
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* RESULTS PREVIEW */}
      <section className="section py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow="Results" title="Progress that compounds quietly." className="max-w-xl" />
            <Reveal>
              <Button to="/results" variant="ghost">
                Read student journeys
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {stories.slice(0, 2).map((story, i) => (
              <Reveal key={story.name} delay={i * 0.08} className="rounded-2xl border border-border bg-surface p-8">
                <p className="font-display text-xs tracking-[0.1em] text-accent uppercase">{story.focus}</p>
                <p className="mt-4 font-display text-lg font-medium leading-snug text-text">“{story.quote}”</p>
                <p className="mt-6 text-sm text-text-secondary">
                  {story.name} · {story.since}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section className="section bg-surface py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow="Market Insights" title="Educational, not predictive." className="max-w-xl" />
            <Reveal>
              <Button to="/insights" variant="ghost">
                Browse all insights
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="section py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow="Testimonials" title="From the process." className="max-w-xl" />
          <div className="mt-14">
            <TestimonialCarousel />
          </div>
          <p className="mt-6 text-xs text-text-secondary/70">
            Demo testimonials created for illustrative purposes on this portfolio site.
          </p>
        </Container>
      </section>

      {/* PRICING PREVIEW */}
      <section className="section bg-surface py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow="Programme Options" title="Choose your level of guidance." align="center" className="mx-auto" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <Reveal key={tier.id} delay={i * 0.08}>
                <PricingPlan tier={tier} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button to="/pricing" variant="ghost">
              Compare full programme details
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section py-24 sm:py-32">
        <Container className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="FAQ" title="Before you apply." align="center" className="mx-auto" />
          <div className="mt-12">
            {faqCategories[2].questions.slice(0, 4).map((item, i) => (
              <AccordionItem key={item.q} title={item.q} defaultOpen={i === 0}>
                {item.a}
              </AccordionItem>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <Button to="/faq" variant="ghost">
              View all questions
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
