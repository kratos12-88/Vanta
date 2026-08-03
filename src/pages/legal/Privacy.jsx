import LegalLayout from "../../components/sections/LegalLayout.jsx";

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="July 2026"
      description="How VANTA collects, uses, and protects information submitted through this website."
      path="/legal/privacy"
    >
      <p>
        This Privacy Policy describes how VANTA ("we", "us") would handle information collected through this
        website, including the application form, contact form, and newsletter sign-up. This site is a portfolio
        demonstration — no form on this site currently transmits data to a live backend or third-party service.
      </p>

      <h2>Information we would collect</h2>
      <p>
        In a live deployment, information collected would typically include your name, email address, country,
        trading experience level, and any details you choose to share in application or contact forms.
      </p>

      <h2>How information would be used</h2>
      <p>
        Information submitted would be used solely to evaluate mentorship applications, respond to enquiries, and
        communicate relevant programme updates. It would not be sold to third parties.
      </p>

      <h2>Data retention</h2>
      <p>
        Application and contact data would be retained only for as long as necessary to process your enquiry or
        maintain a member relationship, in line with applicable data protection regulations.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your jurisdiction, you would have the right to request access to, correction of, or deletion
        of your personal data. Requests would be handled via the Contact page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be directed through the Contact page.
      </p>
    </LegalLayout>
  );
}
