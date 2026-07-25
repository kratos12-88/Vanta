import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const categoryHue = {
  "Market Analysis": "0",
  "Trading Psychology": "40",
  "Risk Management": "80",
  Education: "160",
  Strategy: "200",
  "Weekly Outlook": "280",
};

export default function InsightCard({ article, featured = false }) {
  const hue = categoryHue[article.category] ?? "0";
  return (
    <Link
      to={`/insights/${article.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-border-strong ${
        featured ? "lg:col-span-2 lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          featured ? "h-52 lg:h-auto lg:w-2/5" : "h-40"
        }`}
        style={{
          background: `linear-gradient(135deg, hsl(${hue} 35% 10%), #11151A 70%)`,
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid opacity-40" />
        <span className="relative font-display text-xs tracking-[0.2em] text-text-secondary uppercase">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-text-secondary">
          <span>{new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
        <h3
          className={`mt-3 font-display font-semibold text-text ${featured ? "text-2xl" : "text-lg"} leading-snug`}
        >
          {article.title}
        </h3>
        <p className="mt-3 flex-1 text-sm text-text-secondary">{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-medium text-accent">
          Read insight
          <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
