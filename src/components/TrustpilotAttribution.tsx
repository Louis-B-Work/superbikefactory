import { site } from "@/config/site";
import { cn } from "./ui";

/** Plain link to our Trustpilot profile. No rating or review count is shown, as those can't be verified here. */
export function TrustpilotAttribution({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <a
      href={site.trustpilot.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "link-underline inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-80",
        onDark ? "text-white" : "text-theme-ink",
        className,
      )}
    >
      Read our reviews on Trustpilot
      <span aria-hidden>↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
