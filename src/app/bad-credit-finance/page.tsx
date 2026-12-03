import type { Metadata } from "next";
import { EditorialSection } from "@/components/EditorialSection";
import { FeatureCard } from "@/components/FeatureCard";
import { FinanceCalculator } from "@/components/FinanceCalculator";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { QuoteCta } from "@/components/QuoteCta";
import { Reveal } from "@/components/Reveal";
import { CtaBand, FaqSection, FullBleedHero, Reviews } from "@/components/sections";
import { Gold, Section, SectionHeading, TextLink } from "@/components/ui";
import { site } from "@/config/site";
import { approvalTips, badCreditFaqs, badCreditSteps, creditIssues, lenderChecks } from "@/content/badCredit";

export const metadata: Metadata = {
  title: "Bad Credit Motorbike Finance",
  description:
    "Less-than-perfect credit? We work with specialist lenders who look beyond your credit score to evaluate your entire situation. Missed payments, defaults and CCJs considered.",
};

const eligibility = [
  "Be aged 18 or over",
  "Be a UK resident",
  "Have a regular income (employed, self-employed or retired)",
  "Have a full UK, EU, International or provisional licence",
  "Have a UK bank account",
];

export default function BadCreditFinancePage() {
  return (
    <>
      <FullBleedHero
        title={
          <>
            Bad credit <Gold>motorbike finance</Gold>
          </>
        }
        intro="Less-than-perfect credit? We work with specialist lenders who look beyond your credit score to evaluate your entire situation."
        points={["Missed payments, defaults and CCJs considered"]}
        image="/images/hero-bad-credit.jpg"
        imageAlt="Rider's view over the handlebars of a motorbike on a tree-lined country road"
        objectPosition="center 65%"
        riskStatement
      >
        <QuoteCta>
          Check my eligibility <ArrowRightIcon className="h-4 w-4" />
        </QuoteCta>
        <TextLink href="#calculator" onDark>
          Calculate payments
        </TextLink>
      </FullBleedHero>

      <Section pattern>
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              title="What is bad credit motorbike finance?"
            />
            <div className="-mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-theme-body/70">
              <p>
                Bad credit motorbike finance refers to agreements that could be available to riders who have a
                less-than-perfect credit history, which may make mainstream borrowing more challenging.
              </p>
              <p>
                The underlying agreement is still{" "}
                <TextLink href="/bike-finance">motorbike finance</TextLink>. You borrow towards the cost of a bike
                and repay under the lender&apos;s terms. What changes is the lender&apos;s approach to your application:
                specialists will consider the wider picture including your income, existing debts and recent
                financial history.
              </p>
              <p>
                We know that your score alone doesn&apos;t tell the whole story. Missed payments, limited credit
                history, and debt problems in the past are all different situations that deserve to be considered in
                context.
              </p>
              <p>
                We&apos;re a broker, not a lender; we take your application to our panel of lenders, and they decide
                whether they can offer you an affordable finance agreement.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-theme-line bg-theme-soft p-8 lg:col-span-5">
            <h3 className="text-lg font-bold text-theme-ink">&ldquo;Bad credit&rdquo; can mean:</h3>
            <ul className="mt-5 space-y-3">
              {creditIssues.map((issue) => (
                <li key={issue} className="flex items-start gap-3 text-theme-body/80">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-theme-ink" strokeWidth={2.5} />
                  {issue}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-theme-line pt-5 text-sm text-theme-muted-60">
              If one or more of these apply to you, that doesn&apos;t necessarily mean you won&apos;t be able to find finance.
            </p>
          </div>
        </div>
      </Section>

      <Section id="calculator" tone="soft" className="scroll-mt-24 border-t border-theme-line">
        <SectionHeading
          title="Bad credit motorbike finance calculator"
          intro="Enter a bike price, deposit and repayment term to explore an illustrative monthly cost. This is a budgeting tool, not a personalised quote."
        />
        <div className="mx-auto max-w-5xl">
          <FinanceCalculator apr={site.calculator.badCreditIllustrativeApr} editableAmounts />
          <p className="mt-5 text-center text-sm leading-relaxed text-theme-muted-60">
            Rates for applicants with credit problems can be higher. This estimate uses our placeholder
            illustrative APR, not a lender offer or a rate based on your credit profile. The calculator leaves
            at least £1,000 to borrow; this is a tool limit, not a statement of lender eligibility.
          </p>
        </div>
      </Section>

      <EditorialSection
        title={<>The right bike, <span className="font-serif font-normal italic">a realistic budget.</span></>}
        image="/images/hero-about-cruiser.jpg"
        imageAlt="Black cruiser motorbike with chrome details in warm evening light"
        objectPosition="60% center"
        tone="soft"
        imageFirst
      >
        <p>
          Specialist bad credit motorbike finance usually comes with a higher interest rate. Before buying a bike,
          think about what you can comfortably afford to pay each month while keeping up with your existing bills.
        </p>
        <p>
          You can take steps to make the agreement more affordable. A deposit would reduce the amount you need to
          borrow. A longer term may lower the monthly payment but usually increases the interest you pay overall.
          That&apos;s why it&apos;s important to look at the total cost of finance as well as the monthly repayment
          amount.
        </p>
        <p>
          Our calculator can serve as a guide, not a guarantee. Your eligibility and interest rate will depend on the
          lender&apos;s independent assessment of your circumstances and affordability.
        </p>
        <TextLink href="#calculator" className="mt-3">
          Work out your budget <ArrowRightIcon className="h-4 w-4" />
        </TextLink>
      </EditorialSection>

      <Section tone="dark" pattern>
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              title="Who can apply?"
              intro="Most riders can. You'll usually need to:"
            />
            <ul className="-mt-6 space-y-3">
              {eligibility.map((e) => (
                <li key={e} className="flex items-start gap-3 text-white/80">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={2.5} />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-white/60">
              Lender requirements vary. Meeting these criteria doesn&apos;t guarantee acceptance, and you should
              only borrow what you can afford to repay.
            </p>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              title="More than a credit score"
              intro="What specialist lenders look at when they assess your application."
            />
            <ul className="-mt-6 grid gap-5 sm:grid-cols-2">
              {lenderChecks.map((c, i) => (
                <li key={c.title}>
                  <Reveal delay={(i % 2) * 90} className="h-full">
                    <FeatureCard number={i + 1} title={c.title}>
                      <p>{c.body}</p>
                    </FeatureCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="From enquiry to agreement"
          intro="Understand the checks and decisions involved before you hit apply."
        />
        <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {badCreditSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={(i % 2) * 90} className="h-full">
                <FeatureCard number={i + 1} title={step.title}>
                  <p>{step.body}</p>
                </FeatureCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-theme-line">
        <SectionHeading
          title="Tips to improve your chances of approval"
          intro="Approval is never guaranteed, but these six simple steps could help:"
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {approvalTips.map((tip, i) => (
            <li key={tip.title}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <FeatureCard number={i + 1} title={tip.title}>
                  <p>{tip.body}</p>
                </FeatureCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Reviews />
      <FaqSection items={badCreditFaqs} />
      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
