# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Indian credit card holders, mostly salaried professionals and frequent travellers holding roughly 2 to 10 cards. They use it mostly on a phone, often mid-task: about to pay at a shop or app, deciding which card to apply for next, or working out what their points are worth and where to use them.

## Product Purpose
VybeMoney's card planner (vybemoney.co.in/creditcardplanner) tells people which card to pay with, which card to get next, and how to use their points. Users enter the cards they hold and their rough monthly spending. The planner works out what each card really earns in a year after fees, and the single best change to make. Success is a user who pays with the right card every time and holds only cards that pay for themselves.

## Positioning
Honest maths on your own spending. It is free and independent. It counts monthly caps, shared limits, annual fees and fee waivers, spend milestones and realistic point values for 101 Indian cards. Results are always computed on the user's own spend rather than headline reward rates. Card links may be referral links, and that is disclosed.

## Operating Context
- Five tabs: Home, Pay, My cards, Get a card, Travel. Extra tools sit behind More / All tools.
- Points can be counted three ways: Easy (vouchers and cash), Travel (bank travel sites and economy miles, with an optional Accor hotel switch), and Business (business-class transfers). The user can also set their own value per points type.
- A first-run setup (promise, one question per screen, plan, then what happens next) opens on tap.
- An assistant called Rupi answers questions and can edit the plan.
- An optional account syncs the plan.

## Capabilities and Constraints
- **Built as** a plain JavaScript single page, generated from ui.b.js, core.b.js and shell.html. It is deployed through Lovable to Netlify under a strict content security policy with a hash-pinned inline boot script.
- **Card data** is reviewed against issuer pages, with a dated per-card check.
- **Rewards changes on dated schedules** are applied when the owner approves (for example Axis, from 1 Jan 2027).
- **Never claim** that data is local-only, not retained or excluded from transmission unless the code and service behaviour prove it. This is a standing rule from the owner.

## Brand Commitments
- **Name:** VybeMoney ("vybe." logo).
- **Tabs:** the five tabs are fixed (confirmed 2 Dec 2026).
- **Brand colours are fixed** (confirmed 2 Dec 2026):
  - aubergine bands
  - coral for the main action
  - gold accents
  - light and dark themes
- **Voice:** plain, direct and honest, in Indian English with ₹ and lakh formatting.

## Evidence on Hand
- Real card data for 101 cards from 21 issuers, with issuer source links and check dates.
- No testimonials, user counts or press exist. Future work must not invent them.

## Product Principles
1. The user's own numbers come first; headline rates never replace them.
2. One clear next action per screen; details are one tap away, never deleted.
3. Be honest about uncertainty: say "about" or "assumed" when a figure is estimated.
4. Fast on a phone in the middle of paying: the answer must be readable at a glance.

## Accessibility & Inclusion
- The owner uses large text on Android Chrome. Layouts must survive narrow effective widths (around 320px) without sideways scrolling.
- Reduced motion is respected.
