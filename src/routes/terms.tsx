import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, Ul, Mail } from "@/components/LegalPage";

const SITE = "https://vybemoney.co.in";
const DESC = "The terms for using VybeMoney and its credit card planner: a planning tool, not financial advice.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of use — VybeMoney" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Terms of use — VybeMoney" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE}/terms` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/terms` }],
  }),
  component: Page,
});

// X1 (12 Dec 2026)
function Page() {
  return (
    <LegalPage kicker="Terms" title="Terms of use" updated="12 December 2026" intro={<p>By using vybemoney.co.in, including the credit card planner, you agree to these terms. If you do not agree, please do not use the site.</p>}>
      <LegalSection title="A planning tool, not advice">
        <p>VybeMoney gives estimates and education. It is not financial, investment, tax or legal advice, and it does not recommend any product for your particular circumstances. Decide for yourself, and speak to a qualified adviser where you need one.</p>
      </LegalSection>
      <LegalSection title="Figures can be wrong or out of date">
        <Ul>
          <li>Card rewards, caps, fees and transfer ratios come from banks' own pages and change often. We check them, but confirm on the bank's page before a large payment or points transfer.</li>
          <li>Projections, scores and comparisons are models based on what you enter and on stated assumptions; they are not promises.</li>
          <li>Live flight fares come from third-party feeds and can be wrong or stale. Check the final price before you pay.</li>
          <li>Answers from Rupi, the money coach and Ask are written by AI models and can be wrong.</li>
        </Ul>
        <p>Pay your card bills in full. Interest and late fees cost far more than any reward.</p>
      </LegalSection>
      <LegalSection title="Referral links">
        <p>Some Apply links pay us a referral fee if you are approved. That never changes how cards are ranked: the planner ranks cards only by their value for your spending. The bank decides every application.</p>
      </LegalSection>
      <LegalSection title="Fair use">
        <Ul>
          <li>Do not copy, scrape or republish the planner's card data, calculations, text or code, in whole or in substantial part, or use automated tools to extract them.</li>
          <li>Do not try to overload, break into or get around the limits of the service.</li>
          <li>Do not enter other people's personal data, or card numbers, passwords or OTPs.</li>
        </Ul>
        <p>We may limit or block access that breaks these rules.</p>
      </LegalSection>
      <LegalSection title="Your account">
        <p>Signing in is optional. Keep your sign-in details safe; you are responsible for what happens under your account. You can delete your saved data at any time, as described in the <Link to="/privacy" className="underline text-sage">privacy policy</Link>.</p>
      </LegalSection>
      <LegalSection title="Paid consultation">
        <p>The ₹199 consultation is a 15-minute educational conversation, paid through Razorpay. It is not regulated investment advice.</p>
      </LegalSection>
      <LegalSection title="The service as it is">
        <p>VybeMoney is in beta and is provided as it is, without guarantees that it will be available, error-free or suitable for a particular purpose. To the extent the law allows, we are not liable for losses arising from using it or relying on its figures, including rewards, fees or fares that turned out different.</p>
      </LegalSection>
      <LegalSection title="Changes and law">
        <p>We may update these terms; the date at the top shows the latest version. These terms are governed by the laws of India.</p>
      </LegalSection>
      <LegalSection title="Contact">
        <p>Questions, corrections or complaints: <Mail />.</p>
      </LegalSection>
    </LegalPage>
  );
}
