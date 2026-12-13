import { ArrowRight, CreditCard, Plane, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./CreditCardPlannerHighlight.css";

export function CreditCardPlannerHighlight() {
  return (
    <section className="card-planner-highlight" aria-labelledby="card-planner-heading">
      <span className="planner-pill">New · Beta</span>
      <h2 id="card-planner-heading">Credit Card Planner</h2>
      <p className="planner-description">
        Pick the cards you hold and what you spend. See which card earns the most on every rupee, what your points are really worth, and how to turn them into flights and hotel stays.
      </p>
      <ul className="planner-benefits">
        <li><CreditCard aria-hidden="true" /><span>Best card for every spend, after caps and fees</span></li>
        <li><Plane aria-hidden="true" /><span>Points value, transfers, lounges and milestones in one place</span></li>
        <li><ShieldCheck aria-hidden="true" /><span>No sign-in. Your plan is saved on your device; to work out your cards, only your spends, cards and eligibility answers go to our server, and are not saved there</span></li>
      </ul>
      <Button asChild className="planner-open">
        <a href="/creditcardplanner/">Open the planner <ArrowRight aria-hidden="true" /></a>
      </Button>
    </section>
  );
}