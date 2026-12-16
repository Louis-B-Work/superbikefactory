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
    { label: "Motorbike Finance", href: "/bike-finance" },
    { label: "Finance Calculator", href: "/calculator" },
    { label: "Bad Credit Motorbike Finance", href: "/bad-credit-finance" },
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
    phone: "0333 247 1247",
    /** Opening hours, as shown in the footer and on the contact page. Same as Car Finance 247. */
    hours: [
      { days: "Monday – Thursday", time: "9am – 7pm" },
      { days: "Friday", time: "9am – 7pm" },
      { days: "Saturday", time: "9am – 6pm" },
      { days: "Sunday", time: "10am – 6pm" },
    ],
    /** One-line version for tight spaces. */
    hoursSummary: "Mon – Fri 9am – 7pm · Sat 9am – 6pm · Sun 10am – 6pm",
    /** Contact form submissions are POSTed here as JSON. While empty, the form just shows its confirmation. [PLACEHOLDER] */
    formEndpoint: "" as string,
  },

  legalLinks: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Cookie policy", href: "/cookies" },
    { label: "Complaints", href: "/complaints" },
  ],

  compliance: {
    companyName: "Car Finance 247 Limited",
    tradingName: "SuperBike Factory",
    companyNumber: "06035525",
    registeredAddress: "Universal Square, Devonshire Street North, Manchester, M12 6JH",
    fcaFrn: "653019",
    icoNumber: "Z1897658",
    /** Footer legal paragraphs, in order. The last paragraph links to the cookie policy (see Footer). */
    footerParagraphs: [
      "SuperBike Factory is a trading name of Car Finance 247 Limited.",
      "Registered office: Universal Square, Devonshire Street North, Manchester, M12 6JH. Registered in England. (Registration Number 06035525).",
      "Car Finance 247 Limited is authorised and regulated by the Financial Conduct Authority for insurance distribution and credit broking (Firm Reference Number: 653019). Car Finance 247 Limited is registered with the ICO (Registration Number Z1897658).",
      "Finance is subject to status and is only available to UK residents aged 18 and over. Written quotations are available on request.",
    ],
    /**
     * Risk wording shown with every "Get a quote" button (see RiskStatement).
     * [PLACEHOLDER] Figures supplied by Risk are car-based and will change for bikes.
     */
    riskStatement: {
      short: "Representative 19.5% APR.",
      status: "Credit is subject to status.",
      brokerLine: "SuperBike Factory is a trading name of Car Finance 247 Limited, a credit broker, not a lender.",
      representativeExample:
        "Rates from 8.9% APR. Representative Example: Borrow £12,000 over 5 years with a £0 deposit. Representative 19.5% APR fixed rate. Monthly payment: £304.38. Option to purchase fee £10 payable. Total cost of credit: £6,272.80. Total amount repayable: £18,272.80.",
    },
    /** Same example, as figures for the Bike Finance page card. [PLACEHOLDER] Car-based; update for bikes. */
    representativeExample: {
      apr: 19.5,
      amountOfCredit: 12000,
      termMonths: 60,
      deposit: 0,
      monthlyPayment: "£304.38",
      optionFee: "£10",
      totalCostOfCredit: "£6,272.80",
      totalRepayable: "£18,272.80",
    },
  },

  calculator: {
    /** Illustrative APR used by the on-site calculator. [PLACEHOLDER] */
    illustrativeApr: 19.5,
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
    badCreditIllustrativeApr: 19.5,
  },
} as const;

export type NavItem = (typeof site.nav)[number];
