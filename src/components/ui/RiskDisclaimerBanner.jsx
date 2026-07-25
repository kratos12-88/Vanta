import { Link } from "react-router-dom";
import { TriangleAlert } from "lucide-react";

export default function RiskDisclaimerBanner({ className = "", compact = false }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-border bg-surface px-5 py-4 text-sm text-text-secondary ${className}`}
    >
      <TriangleAlert size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
      <p>
        Trading forex involves substantial risk of loss and is not suitable for every investor. VANTA provides
        education and mentorship only — not financial advice or guaranteed outcomes.
        {!compact && (
          <>
            {" "}
            Read the full{" "}
            <Link to="/legal/risk-disclaimer" className="text-text underline underline-offset-2 hover:text-accent">
              risk disclaimer
            </Link>
            .
          </>
        )}
      </p>
    </div>
  );
}
