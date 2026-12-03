import Link from "next/link";
import { site } from "@/config/site";
import { Container } from "./ui";
import { ThemeControl } from "./ThemeControl";
import { ThemeLogo } from "./ThemeLogo";

export function Footer() {
  const { compliance, contact } = site;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-theme-line bg-theme-surface text-sm text-theme-body/70">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-6">
          <Link href="/" aria-label={`${site.name} home`}>
            <ThemeLogo className="h-6" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed">
            Motorbike finance, but make it super.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="mb-4 font-semibold text-theme-ink">Explore</h2>
          <ul className="space-y-0.5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline inline-block py-1.5 transition-colors duration-300 hover:text-theme-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 lg:col-span-3">
          <h2 className="mb-4 font-semibold text-theme-ink">Contact</h2>
          <ul className="space-y-2.5 wrap-anywhere">
            <li>{contact.phone}</li>
            <li>
              <ul className="space-y-0.5">
                {contact.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="shrink-0">{h.time}</span>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="space-y-4 border-t border-theme-line py-8 text-xs leading-relaxed text-theme-muted-55">
        {compliance.footerParagraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>
          This site uses cookies so that we can provide you with the best user experience. By continuing to use the
          site you are consenting for cookies to be used. Further information on cookies and how you can disable them
          is available on our{" "}
          <Link href="/cookies" className="inline-block py-1 underline hover:text-theme-ink">
            cookie policy
          </Link>
          .
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-0">
            {site.legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline inline-block py-1.5 transition-colors duration-300 hover:text-theme-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <ThemeControl />
          </ul>
        </div>
      </Container>
    </footer>
  );
}
