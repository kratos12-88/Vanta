import { useState } from "react";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import InsightCard from "../components/ui/InsightCard.jsx";
import PageHero from "../components/sections/PageHero.jsx";
import { articles, categories } from "../data/insights.js";

export default function InsightsIndex() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <>
      <Seo
        title="Market Insights"
        description="Educational and analytical writing on market structure, risk management, trading psychology, and strategy."
        path="/insights"
      />

      <PageHero
        eyebrow="Market Insights"
        title="Educational, not predictive."
        description="Analysis and writing built to sharpen process — not breaking news, and not trade calls."
        breadcrumb={[{ label: "Insights" }]}
      />

      <section className="section pb-24 sm:pb-32">
        <Container>
          <Reveal className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active === cat
                    ? "border-accent bg-accent-dim text-accent"
                    : "border-border-strong text-text-secondary hover:text-text"
                }`}
              >
                {cat}
              </button>
            ))}
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, i) => (
              <InsightCard key={article.slug} article={article} featured={i === 0 && active === "All"} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-text-secondary">No insights in this category yet.</p>
          )}
        </Container>
      </section>
    </>
  );
}
