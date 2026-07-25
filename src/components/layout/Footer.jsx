import { Link } from "react-router-dom";
import Container from "../ui/Container.jsx";
import { footerGroups } from "../../data/nav.js";

export default function Footer() {
  return (
    <footer className="border-t border-border pt-16 sm:pt-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pb-12 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <p className="font-display text-lg font-bold tracking-[0.14em] text-text">VANTA</p>
            <p className="mt-4 max-w-[32ch] text-sm text-text-secondary">
              A private trading institute built around structure, risk, and disciplined execution.
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <p className="font-display text-xs font-semibold tracking-[0.12em] text-text-secondary uppercase">
                {group.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-text-secondary transition-colors hover:text-text">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-border py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            {["X", "IG", "YT"].map((label) => (
              <a
                key={label}
                href="#"
                aria-label={`VANTA on ${label} (placeholder)`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-[0.68rem] text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>
          <p className="text-xs text-text-secondary/70">© {new Date().getFullYear()} VANTA Trading Institute. All rights reserved.</p>
        </div>

        <p className="max-w-[95ch] border-t border-border py-6 text-xs leading-relaxed text-text-secondary/70">
          Trading forex involves substantial risk of loss and is not suitable for every investor. Past performance,
          including any illustrative figures shown on this site, is not indicative of future results. VANTA
          provides education and mentorship only and does not provide financial advice or signal services. See our{" "}
          <Link to="/legal/risk-disclaimer" className="underline underline-offset-2 hover:text-text">
            Risk Disclaimer
          </Link>
          .
        </p>
      </Container>
    </footer>
  );
}
