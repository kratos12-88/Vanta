import { useParams, Navigate, Link } from "react-router-dom";
import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Breadcrumbs from "../components/ui/Breadcrumbs.jsx";
import InsightCard from "../components/ui/InsightCard.jsx";
import CTASection from "../components/sections/CTASection.jsx";
import { getArticleBySlug, getRelatedArticles } from "../data/insights.js";

export default function InsightArticle() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) return <Navigate to="/insights" replace />;

  const related = getRelatedArticles(slug);
  const formattedDate = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Seo title={article.title} description={article.excerpt} path={`/insights/${article.slug}`} />

      <article>
        <header className="bg-grid pt-36 pb-16 sm:pt-40 sm:pb-20">
          <Container className="max-w-3xl">
            <Breadcrumbs items={[{ label: "Insights", path: "/insights" }, { label: article.title }]} />
            <Reveal>
              <p className="mt-8 font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">
                {article.category}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-text">
                {article.title}
              </h1>
              <div className="mt-6 flex items-center gap-3 text-sm text-text-secondary">
                <span>{formattedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </Reveal>
          </Container>
        </header>

        <div className="section py-16 sm:py-20">
          <Container className="max-w-3xl">
            <Reveal className="flex flex-col gap-10">
              {article.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-display text-xl font-semibold text-text sm:text-2xl">{sec.heading}</h2>
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-[1.05rem] leading-relaxed text-text-secondary">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </Reveal>

            <Reveal className="mt-16 rounded-2xl border border-border bg-surface p-8 text-center">
              <p className="font-display text-lg font-medium text-text">
                Want a framework, not just an idea?
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                The VANTA mentorship turns concepts like this into a practiced, repeatable process.
              </p>
              <Link
                to="/mentorship"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 font-display text-sm font-medium text-[#0A1006] transition-transform hover:-translate-y-0.5"
              >
                Explore the Mentorship
              </Link>
            </Reveal>
          </Container>
        </div>

        {related.length > 0 && (
          <section className="section border-t border-border bg-surface py-16 sm:py-20">
            <Container>
              <Reveal>
                <h2 className="font-display text-xl font-semibold text-text sm:text-2xl">Related Insights</h2>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((a) => (
                  <InsightCard key={a.slug} article={a} />
                ))}
              </div>
            </Container>
          </section>
        )}
      </article>

      <CTASection />
    </>
  );
}
