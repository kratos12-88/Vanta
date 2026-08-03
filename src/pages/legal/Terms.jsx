import LegalLayout from "../../components/sections/LegalLayout.jsx";

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of Use"
      updated="July 2026"
      description="Terms governing use of the VANTA website and mentorship programme."
      path="/legal/terms"
    >
      <p>
        These Terms of Use govern your access to and use of the VANTA website. By using this site, you agree to
        these terms. This site is presented as a portfolio demonstration; programme enrolment terms would be
        confirmed separately in writing before any paid engagement.
      </p>

      <h2>Educational service</h2>
      <p>
        VANTA provides trading education and mentorship. It is not a broker, financial advisor, or signal provider,
        and does not execute trades on behalf of members.
      </p>

      <h2>Eligibility</h2>
      <p>
        The mentorship programme is intended for individuals of legal age in their jurisdiction who are able to
        enter into binding agreements.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All curriculum materials, articles, and resources on this site are the property of VANTA and are provided
        for personal educational use by enrolled members and site visitors. Redistribution without permission is
        not permitted.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        VANTA is not liable for any trading losses, missed opportunities, or damages arising from use of this
        website or participation in the mentorship programme, to the fullest extent permitted by law.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        These terms may be updated from time to time. Continued use of the site after changes constitutes
        acceptance of the revised terms.
      </p>
    </LegalLayout>
  );
}
