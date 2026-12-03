import type { Metadata } from "next";
import { EditorialSection } from "@/components/EditorialSection";
import { FeatureCard } from "@/components/FeatureCard";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { RepresentativeExample } from "@/components/RepresentativeExample";
import { QuoteCta } from "@/components/QuoteCta";
import { Reveal } from "@/components/Reveal";
import { CtaBand, FaqSection, FinanceTypes, FullBleedHero, HowItWorks } from "@/components/sections";
import { Gold, Section, SectionHeading, TextLink } from "@/components/ui";
import { financeConsiderations } from "@/content/bikeFinance";

export const metadata: Metadata = {
  title: "Bike Finance",
  description:
    "Cruiser, classic, sports or scooter: we compare options from our panel of lenders to try and find the right motorbike finance for you. Get a quote with no impact on your credit score.",
};

const eligibility = [
  "Be aged 18 or over",
  "Be a UK resident for the last 3 years",
  "Have a regular income (employed, self-employed or retired)",
  "Have a full UK, EU, International or provisional licence",
  "Have a UK bank account",
];

export default function BikeFinancePage() {
  return (
    <>
      <FullBleedHero
        title={
          <>
            Motorbike finance <Gold>made easy</Gold>
          </>
        }
        intro="Cruiser, classic, sports or scooter. No matter the type of bike you want to buy, we'll compare options from our panel of lenders to try and find the right finance for you."
        image="/images/hero-finance.jpg"
        imageAlt="Black and orange electric motorbike parked against a dark tiled wall"
        objectPosition="72% center"
        riskStatement
      >
        <QuoteCta>
          Get a quote <ArrowRightIcon className="h-4 w-4" />
        </QuoteCta>
        <TextLink href="#calculator" onDark>
          Calculate payments
        </TextLink>
      </FullBleedHero>

      <EditorialSection
        title={<>Swap admin <span className="font-serif font-normal italic">for acceleration</span></>}
        image="/images/city-ride.jpg"
        imageAlt="Motorcyclist riding a black sports bike through the city"
        objectPosition="55% center"
      >
        <p>
          Whether you want a bike to liven up the daily commute or turn heads while touring on the weekends, finance
          can help you split the cost of a used motorbike into fixed monthly repayments.
        </p>
        <p>
          We&apos;re a credit broker, not a lender. That means we do the legwork for you; tell us what you need, and
          we&apos;ll look to our lending panel to find options that suit your circumstances.
        </p>
        <p>
          Choose the type of agreement that ticks all your boxes, then work out a budget you&apos;re comfortable with.
          Any offer is subject to your unique situation and affordability.
        </p>
        <TextLink href="#finance-types" className="mt-3">
          Explore your options <ArrowRightIcon className="h-4 w-4" />
        </TextLink>
      </EditorialSection>

      <FinanceTypes detailed />

      <HowItWorks />

      <Section tone="dark" pattern>
        <SectionHeading
          title="The right deal is about more than monthly payments"
          intro="Three things to think about before choosing your motorbike finance."
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {financeConsiderations.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 90} className="h-full">
                <FeatureCard number={i + 1} title={item.title}>
                  <p>{item.body}</p>
                </FeatureCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section pattern>
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              title="Can I apply?"
              intro="Most riders can. You'll usually need to:"
            />
            <ul className="-mt-6 space-y-3">
              {eligibility.map((e) => (
                <li key={e} className="flex items-start gap-3 text-theme-body/80">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-theme-ink" strokeWidth={2.5} />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-theme-body/70">
              Had credit problems in the past? Don&apos;t let that put you off. Some of the lenders on our panel specialise
              in helping riders with less-than-perfect credit.
            </p>
            <TextLink href="/bad-credit-finance" className="mt-4">
              Bad credit motorbike finance <ArrowRightIcon className="h-4 w-4" />
            </TextLink>
            <p className="mt-6 text-sm leading-relaxed text-theme-muted-60">
              Each lender has its own eligibility requirements. Meeting these criteria doesn&apos;t guarantee approval and
              finance is subject to status and affordability.
            </p>
          </div>
          <RepresentativeExample />
        </div>
      </Section>

      <FaqSection />
      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
