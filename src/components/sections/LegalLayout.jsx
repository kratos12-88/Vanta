import Seo from "../../lib/Seo.jsx";
import Container from "../ui/Container.jsx";
import Reveal from "../ui/Reveal.jsx";
import Breadcrumbs from "../ui/Breadcrumbs.jsx";

export default function LegalLayout({ title, updated, description, path, children }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="pt-36 pb-24 sm:pt-40 sm:pb-32">
        <Container className="max-w-3xl">
          <Breadcrumbs items={[{ label: title }]} />
          <Reveal>
            <h1 className="mt-8 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-text">{title}</h1>
            {updated && <p className="mt-3 text-sm text-text-secondary">Last updated {updated}</p>}
            <div className="mt-10 flex flex-col gap-6 text-text-secondary [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-text [&_p]:leading-relaxed">
              {children}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
