import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import PricingPlan from "../components/ui/PricingPlan.jsx";
import { AccordionItem } from "../components/ui/Accordion.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { pricingTiers, pricingFaqs } from "../data/pricing.js";

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing & Programme Options"
        description="Compare VANTA's Foundation, Mentorship, and Private Mentorship programme options."
        path="/pricing"
      />

      <PageHero
        eyebrow="Programme Options"
        title="Choose your level of guidance."
        description="Pricing is confirmed individually during your application, based on the tier and format that fits your goals."
        breadcrumb={[{ label: "Pricing" }]}
      />

      <section className="section pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <Reveal key={tier.id} delay={i * 0.08}>
                <PricingPlan tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section border-t border-border bg-surface py-20 sm:py-28">
        <Container className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="Payment FAQ" title="Questions about access and payment." />
          <div className="mt-10">
            {pricingFaqs.map((item, i) => (
              <AccordionItem key={item.q} title={item.q} defaultOpen={i === 0}>
                {item.a}
              </AccordionItem>
            ))}
          </div>
        </Container>
      </section>

      <CTASection title="Not sure which tier fits?" description="Apply and we'll help you find the right starting point." />
    </>
  );
}
