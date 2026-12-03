import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { CtaBand } from "@/components/sections";
import { UtilityHero } from "@/components/UtilityHero";
import { Section } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the SuperBike Factory team about motorbike finance, an existing application or anything else.",
};

export default function ContactPage() {
  const { phone, email, hours } = site.contact;
  const { companyName, companyNumber, registeredAddress, fcaFrn } = site.compliance;

  const details = [
    { icon: PhoneIcon, label: "Call us", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    { icon: MailIcon, label: "Email us", value: email, href: `mailto:${email}` },
    { icon: ClockIcon, label: "Opening hours", value: hours },
  ];

  return (
    <>
      <UtilityHero
        title="Contact us"
        intro="Speak to real people with a real passion for bikes. No jargon, no pressure; just straight answers."
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-5">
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
            </ul>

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

            <div className="rounded-2xl bg-theme-soft p-5 text-sm leading-relaxed text-theme-body/70">
              <p className="font-semibold text-theme-ink">{companyName}</p>
              <p className="mt-1">Company number {companyNumber}.</p>
              <p>Registered office: {registeredAddress}</p>
              <p>FCA firm reference number: {fcaFrn}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>

      <CtaBand image="/images/mountain-ride.jpg" objectPosition="60% 65%" mirror={false} />
    </>
  );
}
