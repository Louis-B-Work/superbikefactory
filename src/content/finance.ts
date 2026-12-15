export interface Faq {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

/** Bike finance page FAQs (also the default set for any FAQ section). */
export const faqs: Faq[] = [
  {
    q: "Can I get motorbike finance with bad credit?",
    a: "Yes, you could. We work with a panel of lenders, and some specialise in helping people with less-than-perfect credit. Every application is assessed based on your individual circumstances, affordability and credit history. Credit is subject to status and eligibility.",
    link: { label: "Bad credit motorbike finance", href: "/bad-credit-finance" },
  },
  {
    q: "Will getting a quote affect my credit score?",
    a: "No. Your quote starts with a soft search, which doesn't affect your credit score. If you proceed, a hard search will be conducted, which may impact your credit score.",
  },
  {
    q: "Do I need a deposit?",
    a: "Not always. Several lenders offer no deposit motorbike finance. Putting down a deposit lowers the amount you borrow, so your monthly repayments and total interest paid can be lower too.",
  },
  {
    q: "Can I buy a bike from any dealer?",
    a: "In most cases, yes. The lenders on our panel can finance used bikes from reputable UK dealers. Our team will confirm what's possible when we take you through your options.",
  },
  {
    q: "Are you a lender?",
    a: "No. SuperBike Factory is a credit broker, not a lender. We introduce you to lenders on our panel who may be able to offer you finance. We may receive a commission from the lender for this introduction, and it won't affect the amount you pay.",
  },
];

/** Home page FAQs. */
export const homeFaqs: Faq[] = [
  {
    q: "Can I get motorbike finance with bad credit?",
    a: "Yes, you could. We work with a panel of lenders, some of whom specialise in helping people with less-than-perfect credit. Every application is assessed on your individual circumstances, affordability and credit history.",
    link: { label: "Bad credit motorbike finance", href: "/bad-credit-finance" },
  },
  {
    q: "Will getting a quote affect my credit score?",
    a: "No. Getting a quote and checking your eligibility uses a soft search, which lenders can't see and which won't affect your credit score. If you proceed, a hard search will be conducted which may impact your credit score.",
  },
  {
    q: "Do I need a deposit?",
    a: "Not always. Many of our lenders offer no deposit motorbike finance. Putting down a deposit reduces the amount you borrow, so your monthly repayments and the total interest will usually be lower.",
  },
  {
    q: "Can I buy a bike from any dealer?",
    a: "In most cases, yes. The lenders on our panel can finance used bikes from reputable UK dealers. Our team will confirm what's possible when we take you through your options.",
  },
];

export interface FinanceType {
  name: string;
  short: "HP" | "PCP";
  summary: string;
  /** Wording for the home page finance finder, where it differs from the guide. */
  finderSummary?: string;
  bestFor: string;
  /** How a rider would describe this need, used as an answer in the finance finder. */
  goal: string;
  goalHint: string;
  points: string[];
}

export const financeTypes: FinanceType[] = [
  {
    name: "Hire Purchase",
    short: "HP",
    summary:
      "Split the cost of your bike into fixed monthly payments. When the last payment is made (plus any admin fees), the bike is all yours.",
    finderSummary:
      "Split the full cost of your bike into fixed monthly payments. When the last payment is made (plus any admin fees), the bike is yours.",
    bestFor: "Owning your bike",
    goal: "Owning the bike at the end",
    goalHint: "Pay it off and it's yours",
    points: [
      "Fixed monthly payments",
      "You own the bike at the end",
      "No mileage limits",
      "Optional deposit",
    ],
  },
  {
    name: "Personal Contract Purchase",
    short: "PCP",
    summary:
      "Split the cost of your bike into lower monthly payments plus an optional final 'balloon' payment. At the end of the agreement, you can pay the balloon to keep the bike, hand it back, or use any positive equity in a part-exchange.",
    finderSummary:
      "Lower monthly payments with an optional final 'balloon' payment. At the end you can pay it and keep the bike, hand the bike back, or use any positive equity in part-exchange.",
    bestFor: "Lower monthly payments",
    goal: "The lowest monthly payments",
    goalHint: "Keep more of your money each month",
    points: [
      "Lower monthly payments than HP",
      "Choose what happens at the end",
      "Agreed annual mileage",
      "Great for changing bikes regularly",
    ],
  },
];

export interface Step {
  title: string;
  body: string;
}

export const steps: Step[] = [
  {
    title: "Get Approved",
    body: "Answer a few quick questions to get your personalised motorbike finance decision and approval in principle in minutes.",
  },
  {
    title: "Choose your bike",
    body: "Whether you're after a sleek 125cc or a heavyweight 1000cc, find and buy your dream bike from any dealership.",
  },
  {
    title: "Ride away",
    body: "We sort the paperwork with the dealer and lender. You just turn up and ride away.",
  },
];
