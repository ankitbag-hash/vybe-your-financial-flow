import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, Ul, Mail } from "@/components/LegalPage";

const SITE = "https://vybemoney.co.in";
const DESC = "How to reach VybeMoney: corrections to card rates, data requests, feedback and complaints.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VybeMoney" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Contact — VybeMoney" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
  }),
  component: Page,
});

// X1 (12 Dec 2026): one address for everything until there is a separate officer (Ankit, 12 Dec)
function Page() {
  return (
    <LegalPage kicker="Contact" title="Contact us" intro={<p>Write to <Mail /> for anything: a wrong rate, a missing card, feedback, a data request or a complaint. We aim to reply within 7 days.</p>}>
      <LegalSection title="Helpful to include">
        <Ul>
          <li><b>A wrong figure:</b> the card, what the planner shows, and the bank page that says otherwise. We usually fix confirmed errors within a week.</li>
          <li><b>A data request:</b> the email you sign in with, and whether you want a copy, a correction or deletion.</li>
          <li><b>A complaint:</b> what happened and what you would like us to do.</li>
        </Ul>
        <p>Please never send card numbers, CVVs, OTPs, PINs, passwords, statements, PAN or Aadhaar.</p>
      </LegalSection>
      <LegalSection title="More">
        <p>See the <Link to="/privacy" className="underline text-sage">privacy policy</Link>, the <Link to="/terms" className="underline text-sage">terms</Link> and <Link to="/why-we-wont-call" className="underline text-sage">why we won't call you</Link>.</p>
      </LegalSection>
    </LegalPage>
  );
}
