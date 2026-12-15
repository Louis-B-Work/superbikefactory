import type { Metadata } from "next";
import { FeatureCard } from "@/components/FeatureCard";
import { FinanceCalculator } from "@/components/FinanceCalculator";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/sections";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Motorbike Finance Calculator",
  description:
    "Find out how much you could borrow. Estimate your monthly and overall motorbike finance repayments with our illustrative calculator.",
};

const steps = [
  {
    title: "Enter how much you'd like to borrow",
    body: "The price of the bike minus any deposit you plan to put down.",
  },
  {
    title: "Decide how long you'd like to pay back the loan",
    body: "A longer term usually means lower monthly payments but more interest overall.",
  },
  {
    title: "Choose your credit rating",
    body: "Your score impacts the rates available.",
  },
  {
    title: "Adjust the figures",
    body: "Change the loan amount and term length until you find a monthly payment that fits.",
  },
];

export default function CalculatorPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold tracking-tight text-theme-ink sm:text-5xl">Motorbike finance calculator</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-theme-body/70">
            Find out how much you could borrow
          </p>
          <FinanceCalculator className="mt-8" stacked />
        </div>
      </Section>

      <Section tone="soft" className="border-t border-theme-line">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-theme-ink sm:text-4xl">How it works</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-theme-body/70">
            <p>
              Find motorbike finance that fits your budget with an estimate of what your monthly and overall
              repayments might be.
            </p>
            <p>
              Enter the amount you want to borrow and how long you want to pay it back. Using these details, the
              calculator will estimate a monthly payment amount based on the representative APR. Move the bike
              price, deposit and term to see how each changes the cost.
            </p>
            <p>
              These rates are examples only and aren&apos;t guaranteed. Your actual interest rate, monthly payment and
              available finance options will depend on your credit profile, affordability and the lender&apos;s
              criteria.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Four simple steps" intro="Get a quick and easy estimate:" />
        <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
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

      <Section tone="soft" className="border-t border-theme-line">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-theme-ink sm:text-4xl">
            Total cost of finance vs. monthly payments
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-theme-body/70">
            <p>
              The repayment figure you&apos;ll find on our motorbike finance calculator is an estimate of what you
              might pay each month.
            </p>
            <p>
              Changing the figures will impact the monthly payment amount and the total amount of interest you pay.
              A longer loan term usually reduces the monthly payment but increases the interest paid. A shorter term
              could do the opposite.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
