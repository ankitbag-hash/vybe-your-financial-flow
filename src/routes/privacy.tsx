import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, Ul, Mail } from "@/components/LegalPage";

const SITE = "https://vybemoney.co.in";
const DESC = "What VybeMoney saves, where it goes, who helps us run the service, and how to get a copy or delete it.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — VybeMoney" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Privacy policy — VybeMoney" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/privacy` }],
  }),
  component: Page,
});

// X1 (12 Dec 2026). Every statement here was checked against the code and the database on 12 Dec 2026.
// Update this page whenever a feature starts sending or saving something new.
function Page() {
  return (
    <LegalPage
      kicker="Privacy"
      title="Privacy policy"
      updated="18 December 2026"
      intro={<p>VybeMoney (vybemoney.co.in) is a personal finance planner for India, including the credit card planner. This page says what we save, where it goes and what you can do about it. We never ask for bank logins, card numbers, PAN or Aadhaar, and we do not sell or share your data for marketing.</p>}
    >
      <LegalSection title="If you do not sign in">
        <p>Your plan, card planner, reminders and settings are saved in your browser's local storage on that device. They stay there until you clear them. We do not receive them, except for the features listed in the next section, which send only what they need to answer.</p>
      </LegalSection>

      <LegalSection title="Reading card emails from Gmail (optional, early access)">
        <p>In the card planner's bill tracker you can choose "Read from Gmail". Your browser then asks Google for read-only access to your Gmail (the gmail.readonly permission) and, in your browser:</p>
        <Ul>
          <li>searches for statement, due-date and payment emails from card issuers from the last 4 months;</li>
          <li>reads the amount due, minimum due, due date, payments and the card's last 4 digits from those emails, noting for each figure the words it was read from and the email's subject and date, so you can check it;</li>
          <li>keeps only those figures and notes in your browser's local storage on that device, separate from the plan your account saves, until you choose "Remove from this browser" or clear your browser. While a read is under way it also keeps there the list of Gmail message IDs still to read, so an interrupted read can continue; that list is deleted when the read finishes, when you remove the figures, or the next time you open the planner once it is two days old;</li>
          <li>asks Google to cancel the access as soon as the read ends (access given this way lasts at most an hour in any case).</li>
        </Ul>
        <p>Your emails and the figures read from them are not sent to VybeMoney's servers, are not saved to your account, are not shared with anyone, and are not used for ads or to train AI models. Statement PDFs are not opened. You can also remove VybeMoney's access at any time in your Google Account's security settings. VybeMoney's use of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline text-sage" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
      </LegalSection>

      <LegalSection title="Features that send data to our servers">
        <Ul>
          <li><b>Card planner, best cards:</b> your monthly spends, the cards you hold, your plan settings and your eligibility answers (work type, income band, city and credit-score band, if you gave them) go to our server to work out the best cards. The server sends back the answer, keeps recent answers briefly in its memory so a repeat request is fast, and does not save them to a database.</li>
          <li><b>Apply links:</b> many Apply buttons go through our referral partner EarnKaro (CashKaro) on the way to the bank's page. The partner sees that you clicked and sets its own tracking cookies; we never pass it your spends, cards or answers.</li>
          <li><b>Rupi, the card planner assistant:</b> your question, monthly spends, card names and points setting go to our server and an AI service (Google Gemini, with Groq as a backup). Card numbers, card endings, OTPs, CVVs and PINs are removed first.</li>
          <li><b>Money coach:</b> your question and any numbers you include go to an AI model (Google Gemini) through Lovable's AI gateway.</li>
          <li><b>Ask about your dashboard:</b> your question and a summary of your dashboard figures go to an AI model (OpenAI) through Lovable's AI gateway.</li>
          <li><b>Live flight fares:</b> the route, dates, cabin and number of travellers go to our server, which asks Ignav and Travelpayouts for fares.</li>
          <li><b>Vybe Score comparison:</b> your score and age band are saved without your name, email or any other identifier, so we can show how you compare with others your age.</li>
        </Ul>
        <p>AI answers can be wrong. Do not put card numbers, passwords or other secrets in a question.</p>
      </LegalSection>

      <LegalSection title="If you sign in">
        <p>Signing in is optional (Google, email and password, or an email link). When you sign in, we save to your VybeMoney account:</p>
        <Ul>
          <li>your email address and, with Google sign-in, your name;</li>
          <li>your plan (the figures you enter, such as income, savings, investments, loans and goals) and your card planner (cards, spends, reminders, vouchers and settings), so they follow you across devices;</li>
          <li>one snapshot a month of your score, total assets, loans, income, living costs, EMIs and SIPs, to show your trend;</li>
          <li>your Vybe Score history;</li>
          <li>your Ask conversations, so you can come back to them;</li>
          <li>whether you asked for the monthly email. If you did and you saved a card plan to your account, the monthly email job reads which cards that plan holds (card names only) to list bank rule changes for those cards. It reads nothing else from the plan.</li>
        </Ul>
        <p>This is stored in our database (Lovable Cloud), with access rules that let each account read and change only its own data. It is not end-to-end encrypted: like most web services, the people who run it can technically reach stored data. We look at it only to fix a problem you report or to keep the service secure.</p>
      </LegalSection>

      <LegalSection title="Monthly email">
        <p>If you switch it on, we use your email address to send one email a month through Resend. Every email has a one-click unsubscribe link that works without signing in.</p>
      </LegalSection>

      <LegalSection title="Usage counts and security">
        <Ul>
          <li><b>Google Analytics</b> counts visits: the page address, the site you came from and your device type. Your figures, cards and spends are never sent to it. It uses cookies.</li>
          <li><b>Feature counters:</b> we count how often features are used (for example "setup finished"), with no amounts, card names or personal details.</li>
          <li><b>Abuse limits:</b> to stop automated misuse, our servers count requests against a one-way code made from your network address. The address itself is not saved.</li>
        </Ul>
      </LegalSection>

      <LegalSection title="Who helps us run the service">
        <p>These providers process data for us only to provide their part of the service: Lovable (website and database), Netlify (website hosting), Supabase (server counters and card data, no personal data), Google (sign-in, Analytics and the Gemini AI model), Groq and OpenAI (AI models), Resend (email), Ignav and Travelpayouts (flight fares), and Razorpay if you pay for a consultation. Some of them process data outside India.</p>
        <p>We disclose data to anyone else only if the law requires it.</p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>Data in your browser stays until you clear it. Data in your account stays until you delete it or ask us to. Server requests for best cards, fares and AI answers are not kept by us beyond what is needed to answer and to apply the abuse limits.</p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <Ul>
          <li><b>See or copy your data:</b> the card planner's menu has Copy my data; your account page shows what is synced.</li>
          <li><b>Correct it:</b> edit it in the planner; signed-in changes sync to your account.</li>
          <li><b>Delete it:</b> <Link to="/account" className="underline text-sage">Your account</Link> has "Delete everything saved to my account". In the card planner, Clear everything removes this browser's copy. To close the sign-in itself, email us.</li>
          <li><b>Withdraw consent:</b> sign out, unsubscribe from the monthly email, or delete your data as above.</li>
        </Ul>
        <p>For any of these, or a grievance about how we handle your data, write to <Mail />. We aim to reply within 7 days. Please do not send card numbers, statements or passwords.</p>
      </LegalSection>

      <LegalSection title="Children">
        <p>VybeMoney is meant for adults. Please do not use it if you are under 18.</p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>When we change what is saved or sent, we update this page and the date at the top. See also <Link to="/terms" className="underline text-sage">Terms</Link> and <Link to="/contact" className="underline text-sage">Contact</Link>.</p>
      </LegalSection>
    </LegalPage>
  );
}
