import type { Metadata } from "next";
import { EditorialSection } from "@/components/EditorialSection";
import { FeatureCard } from "@/components/FeatureCard";
import { ArrowRightIcon, ScaleIcon, ShieldIcon, UsersIcon } from "@/components/icons";
import { QuoteCta } from "@/components/QuoteCta";
import { CtaBand, FullBleedHero } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, Container, Gold, Section, SectionHeading, TextLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SuperBike Factory spent years helping thousands of riders across the UK find their next bike. Now, we're building on that knowledge and experience to help you buy it.",
};

const values = [
  {
    icon: UsersIcon,
    title: "By bikers, for bikers",
    body: "We're bike people. We know what finding the right model means and will do everything we can to make it yours.",
  },
  {
    icon: ShieldIcon,
    title: "Honest and upfront",
    body: "Our team are here to answer any questions you might have and talk you through the finance options available before you commit.",
  },
  {
    icon: ScaleIcon,
    title: "Fair for everyone",
    body: "We know your credit score isn't the whole story. Our panel includes lenders who look at the full picture and consider every application on its own merits.",
  },
];

export default function AboutPage() {
  return (
    <>
      <FullBleedHero
        title={
          <>
            The name riders trust, <Gold>now finding you finance</Gold>
          </>
        }
        intro="SuperBike Factory spent years helping thousands of riders across the UK find their next bike. Now, we're building on that knowledge and experience to help you buy it."
        image="/images/hero-about-cruiser.jpg"
        imageAlt="Detail of a black cruiser motorbike with chrome engine and exhaust"
        objectPosition="65% center"
        riskStatement
      >
        <QuoteCta>
          Get a quote <ArrowRightIcon className="h-4 w-4" />
        </QuoteCta>
        <TextLink href="#our-story" onDark>
          Our story
        </TextLink>
      </FullBleedHero>

      <aside aria-label="Help for customers who bought before administration" className="border-y border-brand-yellow/40 bg-brand-yellow/10">
        <Container className="py-4">
          <p className="text-sm leading-relaxed text-theme-body/80">
            <strong className="text-theme-ink">Bought a bike before 20th July 2026?</strong>{" "}
            Please send any questions to the administrators at{" "}
            <a href="mailto:SBF@kr8.co.uk" className="font-bold text-theme-ink underline underline-offset-2">
              SBF@kr8.co.uk
            </a>
          </p>
        </Container>
      </aside>

      <EditorialSection
        id="our-story"
        title={<>Built by bikers, <span className="font-serif font-normal italic">still here for bikers.</span></>}
        image="/images/city-ride.jpg"
        imageAlt="Rider travelling through the city on a black motorbike"
        objectPosition="55% center"
        imageFirst
      >
        <p>
          SuperBike Factory was one of the UK&apos;s best-known names in the used motorbike industry. Riders came to
          us for our huge choice, nationwide delivery and team who lived and breathed motorbikes.
        </p>
        <p>
          But finding the right bike is only half the battle. Paying for it with finance that fits your circumstances
          is just as important.
        </p>
        <p>
          The SuperBike Factory name is now used by Car Finance 247 Limited, a credit broker and is not connected with
          the former company or responsible for its obligations.
        </p>
        <p>
          While we no longer sell bikes, we provide access to a panel of lenders to find an agreement that suits your
          budget so you can get back in the saddle as soon as possible.
        </p>
        <ButtonLink href="/bike-finance" className="mt-5">
          Explore motorbike finance <ArrowRightIcon className="h-4 w-4" />
        </ButtonLink>
      </EditorialSection>

      <Section tone="dark" pattern>
        <SectionHeading title="What isn't changing" intro="New focus, same rider-first approach." />
        <ul className="grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, body }, i) => (
            <li key={title}>
              <Reveal delay={i * 90} className="h-full">
                <FeatureCard icon={Icon} title={title}>
                  <p>{body}</p>
                </FeatureCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              title="We're a broker, not a lender"
            />
            <TextLink href="/bike-finance">
              How motorbike finance works <ArrowRightIcon className="h-4 w-4" />
            </TextLink>
          </div>
          <div className="space-y-8 lg:col-span-7">
            <div className="border-l-2 border-brand-yellow pl-6">
              <h3 className="text-xl font-bold text-theme-ink">We find the finance</h3>
              <p className="mt-3 leading-relaxed text-theme-body/70">
                SuperBike Factory doesn&apos;t lend money. Instead, we introduce you to lenders on our panel who might
                be able to offer you finance. They assess your application and provide the agreement.
              </p>
            </div>
            <div className="border-l-2 border-brand-yellow pl-6">
              <h3 className="text-xl font-bold text-theme-ink">You make the decision</h3>
              <p className="mt-3 leading-relaxed text-theme-body/70">
                No pressure. We move at your pace, and our quotes come with no obligation to proceed. Take time to
                understand the monthly payment amount, APR, and total amount payable before committing.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
