/**
 * Central site configuration.
 *
 * Anything wrapped in [PLACEHOLDER: ...] MUST be replaced with real, approved
 * details before the site goes live. Finance promotions are regulated by the
 * FCA (CONC 3), so representative examples and APRs must reflect genuine
 * lender figures.
 */

export const site = {
  name: "SuperBike Factory",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://superbikefactory.co.uk",
  tagline: "Superbike. Super Finance.",
  description:
    "Motorbike finance for riders ready to hit the road. We compare options from our panel of lenders to find finance that fits your budget and circumstances.",

  // Home is reached via the logo, so it isn't listed here.
  nav: [
    { label: "Bike Finance", href: "/bike-finance" },
    { label: "Calculator", href: "/calculator" },
    { label: "Bad Credit Finance", href: "/bad-credit-finance" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  trustpilot: {
    url: "https://uk.trustpilot.com/review/superbikefactory.co.uk",
    rating: 4.6,
    reviewCount: 19186,
  },

  /**
   * Quote CTAs send visitors to an external partner site.
   * While `url` is empty, clicking a quote CTA shows a notice explaining this instead.
   */
  primaryCta: {
    label: "Get a quote",
    url: "" as string, // [PLACEHOLDER] e.g. "https://partner.example.com/apply?ref=superbikefactory"
  },

  contact: {
    phone: "[PLACEHOLDER: 0000 000 0000]",
    email: "[PLACEHOLDER: finance@superbikefactory.co.uk]",
    hours: "[PLACEHOLDER: Mon–Fri 9am–6pm, Sat 9am–5pm]",
    /** Contact form submissions are POSTed here as JSON. While empty, the form just shows its confirmation. [PLACEHOLDER] */
    formEndpoint: "" as string,
  },

  legalLinks: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Cookie policy", href: "/cookies" },
    { label: "Complaints", href: "/complaints" },
  ],

  compliance: {
    companyName: "[PLACEHOLDER: SuperBike Factory Ltd]",
    companyNumber: "[PLACEHOLDER: 00000000]",
    registeredAddress: "[PLACEHOLDER: Registered office address]",
    fcaFrn: "[PLACEHOLDER: 000000]",
    brokerStatement:
      "[PLACEHOLDER: SuperBike Factory Ltd] is authorised and regulated by the Financial Conduct Authority (FRN [PLACEHOLDER: 000000]). We are a credit broker, not a lender. We work with a select panel of lenders and may receive a commission or fee from them for introducing you. This will not affect the amount you pay. Finance is subject to status and affordability; terms and conditions apply. Applicants must be 18+ and UK residents.",
    /**
     * Risk wording shown with every "Get a quote" button (see RiskStatement).
     * [PLACEHOLDER] Replace every bracketed figure with the approved text from Risk.
     */
    riskStatement: {
      short: "Rates from [PLACEHOLDER: 0.0]% APR. Representative [PLACEHOLDER: 0.0]% APR.",
      representativeExample:
        "Rates from [PLACEHOLDER: 0.0]% APR. Representative Example: Borrow £[PLACEHOLDER: 0,000] over [PLACEHOLDER: 0] years with a £[PLACEHOLDER: 0] deposit. Representative [PLACEHOLDER: 0.0]% APR fixed rate. Monthly payment: £[PLACEHOLDER: 000.00]. Option to purchase fee £[PLACEHOLDER: 00] payable. Total cost of credit: £[PLACEHOLDER: 0,000.00]. Total amount repayable: £[PLACEHOLDER: 00,000.00].",
      status: "Credit is subject to status.",
    },
    representativeExample: {
      // [PLACEHOLDER] Illustrative figures only – replace with an approved lender representative example.
      apr: 14.9,
      amountOfCredit: 8000,
      termMonths: 48,
      deposit: 0,
    },
  },

  calculator: {
    /** Illustrative APR used by the on-site calculator. [PLACEHOLDER] */
    illustrativeApr: 14.9,
    minPrice: 1500,
    maxPrice: 30000,
    /** Amount each +/- button press moves the price by. */
    priceStep: 500,
    defaultPrice: 8000,
    defaultDeposit: 500,
    /** Amount each +/- button press moves the deposit by. */
    depositStep: 250,
    terms: [12, 24, 36, 48, 60],
    defaultTerm: 48,
    /**
     * Illustrative APR for the bad credit page calculator. Specialist lenders usually charge more. [PLACEHOLDER]
     */
    badCreditIllustrativeApr: 29.9,
  },
} as const;

export type NavItem = (typeof site.nav)[number];
