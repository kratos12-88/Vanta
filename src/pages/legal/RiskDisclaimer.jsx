import LegalLayout from "../../components/sections/LegalLayout.jsx";

export default function RiskDisclaimer() {
  return (
    <LegalLayout
      title="Risk Disclaimer"
      updated="July 2026"
      description="Important risk information regarding forex trading and VANTA's educational content."
      path="/legal/risk-disclaimer"
    >
      <p>
        Trading foreign exchange (forex) and other leveraged financial instruments carries a high level of risk and
        may not be suitable for all investors. Before deciding to trade, you should carefully consider your
        investment objectives, level of experience, and risk tolerance.
      </p>

      <h2>Educational purpose only</h2>
      <p>
        All content provided by VANTA — including curriculum materials, mentorship sessions, market insights, and
        any illustrative figures, calculators, or examples shown on this website — is provided for educational
        purposes only. Nothing on this site constitutes financial, investment, or trading advice, and should not be
        relied upon as such.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        Past performance is not indicative of future results. VANTA does not guarantee any specific trading outcome,
        profitability, or level of consistency as a result of participating in the mentorship programme. Any
        performance figures, statistics, or student stories referenced on this site are illustrative or
        self-reported and do not represent verified, audited trading results.
      </p>

      <h2>You are responsible for your own decisions</h2>
      <p>
        You are solely responsible for your own trading decisions and any resulting gains or losses. VANTA, its
        founder, and its representatives accept no liability for losses incurred as a result of using information,
        tools, or education provided through this website or the mentorship programme.
      </p>

      <h2>No signals or managed accounts</h2>
      <p>
        VANTA does not provide trading signals, managed accounts, or any service that trades on your behalf. The
        mentorship is designed to build your own independent trading process.
      </p>

      <h2>Seek independent advice</h2>
      <p>
        If you are unsure about the risks involved in trading, you should seek advice from an independent financial
        advisor licensed in your jurisdiction before committing capital to any market.
      </p>
    </LegalLayout>
  );
}
