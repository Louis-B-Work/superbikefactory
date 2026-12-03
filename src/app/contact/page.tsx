import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ArrowRightIcon, ClockIcon, PhoneIcon } from "@/components/icons";
import { QuoteCta } from "@/components/QuoteCta";
import { RiskStatement } from "@/components/RiskStatement";
import { CtaBand } from "@/components/sections";
import { UtilityHero } from "@/components/UtilityHero";
import { buttonClass, Section } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the SuperBike Factory team about motorbike finance, an existing application or anything else.",
};

export default function ContactPage() {
  const { phone, hours, formEndpoint } = site.contact;
  const { companyName, tradingName, companyNumber, registeredAddress, fcaFrn } = site.compliance;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  // The message form only appears once there's somewhere to send it; until then, visitors are given a phone number and email.
  const formLive = Boolean(formEndpoint);

  const details = [
    { icon: PhoneIcon, label: "Call us", value: phone, href: phoneHref },
  ];

  const detailCards = (
    <ul className="space-y-4">
      {details.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex items-start gap-4 rounded-2xl border border-theme-line bg-theme-card p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-theme-soft text-theme-ink">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-theme-muted-60">{label}</p>
            {href ? (
              <a href={href} className="link-fill mt-0.5 inline-block text-lg font-bold wrap-anywhere text-theme-ink">
                {value}
              </a>
            ) : (
              <p className="mt-0.5 text-lg font-bold text-theme-ink">{value}</p>
            )}
          </div>
        </li>
      ))}
      <li className="flex items-start gap-4 rounded-2xl border border-theme-line bg-theme-card p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-theme-soft text-theme-ink">
          <ClockIcon className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-theme-muted-60">Opening hours</p>
          <dl className="mt-1 space-y-0.5 text-sm text-theme-ink">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt>{h.days}</dt>
                <dd className="shrink-0 font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </li>
    </ul>
  );

  return (
    <>
      <UtilityHero
        title="Contact us"
        intro="Speak to real people with a real passion for bikes. No jargon, no pressure; just straight answers."
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            {formLive && detailCards}

            <div className="border-l-2 border-brand-yellow pl-5">
              <h2 className="font-bold text-theme-ink">Bought a bike before 20th July 2026?</h2>
              <p className="mt-1 leading-relaxed text-theme-body/70">
                Please send any questions to the administrators at{" "}
                <a href="mailto:SBF@kr8.co.uk" className="font-bold text-theme-ink underline underline-offset-2">
                  SBF@kr8.co.uk
                </a>
              </p>
            </div>

            <div className="border-l-2 border-brand-yellow pl-5">
              <h2 className="font-bold text-theme-ink">Need to make a complaint?</h2>
              <p className="mt-1 leading-relaxed text-theme-body/70">
                We take every complaint seriously. Find out how to raise one on our{" "}
                <Link href="/complaints" className="font-bold text-theme-ink underline underline-offset-2">
                  complaints page
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl bg-theme-soft p-5 text-sm leading-relaxed wrap-anywhere text-theme-body/70">
              <p className="font-semibold text-theme-ink">{tradingName} is a trading name of {companyName}.</p>
              <p className="mt-1">Company number {companyNumber}.</p>
              <p>Registered office: {registeredAddress}</p>
              <p>FCA firm reference number: {fcaFrn}</p>
            </div>
          </div>

          <div className="order-first min-w-0 lg:order-none lg:col-span-7">
            {formLive ? (
              <ContactForm />
            ) : (
              <div className="rounded-2xl border border-theme-line bg-theme-card p-6 sm:p-8">
                <span aria-hidden className="block h-1 w-12 rounded-full bg-brand-yellow" />
                <h2 className="mt-5 text-2xl font-bold text-theme-ink">Call us</h2>
                <p className="mt-2 leading-relaxed text-theme-body/70">
                  Speak to our team about motorbike finance. We&apos;re open seven days a week.
                </p>

                <div className="mt-6">{detailCards}</div>

                <div className="mt-6">
                  <a href={phoneHref} className={buttonClass("primary", "w-full sm:w-auto")}>
                    <PhoneIcon className="h-4 w-4" /> Call us
                  </a>
                </div>

                <div className="mt-8 border-t border-theme-line pt-6">
                  <h3 className="font-bold text-theme-ink">Looking for finance?</h3>
                  <p className="mt-1 leading-relaxed text-theme-body/70">
                    Skip the call. A personalised quote takes a matter of minutes.
                  </p>
                  <QuoteCta className="mt-4">
                    Get my quote <ArrowRightIcon className="h-4 w-4" />
                  </QuoteCta>
                  <RiskStatement className="mt-3" />
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
