import { ArrowRightIcon } from "@/components/icons";
import { QuoteCta } from "@/components/QuoteCta";
import { HomeStatement } from "@/components/Statement";
import {
  CtaBand,
  FaqSection,
  FinanceTypes,
  FullBleedHero,
  Reviews,
  WhySuper,
} from "@/components/sections";
import { TrustpilotAttribution } from "@/components/TrustpilotAttribution";
import { Gold, TextLink } from "@/components/ui";
import { homeFaqs } from "@/content/finance";

export default function Home() {
  return (
    <>
      <FullBleedHero
        size="tall"
        title={
          <>
            Superbike. <Gold>Super Finance.</Gold>
          </>
        }
        intro="Motorbike finance for riders ready to hit the road. With our panel of lenders, we're here to help you kick-start your search for finance and try to find a deal that fits your budget."
        image="/images/hero-home-poster.jpg"
        imageAlt="Motorcyclist riding a winding mountain road at golden hour"
        video="/videos/hero-home.mp4"
        videoPortrait="/videos/hero-home-portrait.mp4"
        align="center"
        riskStatement
      >
        <QuoteCta>
          Get my quote <ArrowRightIcon className="h-4 w-4" />
        </QuoteCta>
        <TextLink href="/calculator" onDark>
          Calculate payments
        </TextLink>
        <TrustpilotAttribution onDark />
      </FullBleedHero>

      <HomeStatement />

      <WhySuper />
      <FinanceTypes />
      <Reviews />
      <FaqSection items={homeFaqs} />
      <CtaBand />
    </>
  );
}
