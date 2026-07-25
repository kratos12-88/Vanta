import { useState } from "react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { AccordionItem } from "../components/ui/Accordion.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { faqCategories } from "../data/faq.js";

export default function FAQ() {
  const [active, setActive] = useState(faqCategories[0].category);
  const current = faqCategories.find((c) => c.category === active) ?? faqCategories[0];

  return (
    <>
      <Seo
        title="FAQ"
        description="Answers to common questions about the VANTA mentorship — programme, experience level, trading, community, payments, access, and support."
        path="/faq"
      />

      <PageHero
        eyebrow="FAQ"
        title="Questions people ask before joining."
        breadcrumb={[{ label: "FAQ" }]}
      />

      <section className="section pb-24 sm:pb-32">
        <Container className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <Reveal
            as="nav"
            aria-label="FAQ categories"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {faqCategories.map((cat) => (
              <button
                key={cat.category}
                type="button"
                onClick={() => setActive(cat.category)}
                aria-current={active === cat.category ? "true" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-left text-sm transition-colors lg:rounded-lg ${
                  active === cat.category
                    ? "bg-accent-dim text-accent"
                    : "text-text-secondary hover:text-text"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </Reveal>

          <Reveal key={current.category} className="max-w-3xl">
            <h2 className="mb-4 font-display text-xl font-semibold text-text">{current.category}</h2>
            <div>
              {current.questions.map((item, i) => (
                <AccordionItem key={item.q} title={item.q} defaultOpen={i === 0}>
                  {item.a}
                </AccordionItem>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection title="Still have a question?" secondaryLabel="Contact Us" secondaryTo="/contact" />
    </>
  );
}
