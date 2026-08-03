import Seo from "../lib/Seo.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist." noindex />
      <section className="flex min-h-[70vh] items-center bg-grid">
        <Container className="text-center">
          <p className="font-display text-xs font-semibold tracking-[0.22em] text-accent uppercase">404</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold text-text">
            This page isn't part of the process.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-text-secondary">
            The page you're looking for may have moved or no longer exists. Let's get you back on structure.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="accent">
              Return Home
            </Button>
            <Button to="/contact" variant="ghost">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
