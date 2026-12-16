import { site } from "@/config/site";
import { cn } from "./ui";

/**
 * Regulatory risk wording that sits with a "Get a quote" button.
 * Wording lives in site config (supplied by Risk; figures are car-based and will change for bikes).
 *
 * - `short`: the line under a quote button.
 * - `full`: the full representative example, used below the calculator.
 */
export function RiskStatement({
  variant = "short",
  onDark = false,
  showStatus = false,
  className,
}: {
  variant?: "short" | "full";
  onDark?: boolean;
  /** Adds "Credit is subject to status." under the broker line (short variant). */
  showStatus?: boolean;
  className?: string;
}) {
  const { riskStatement } = site.compliance;
  const brokerLine = riskStatement.brokerLine;

  return (
    <p
      className={cn(
        variant === "short" ? "text-[15px] leading-snug font-bold" : "text-xs leading-relaxed",
        onDark ? "text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]" : "text-theme-muted-60",
        variant === "full" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {variant === "short" ? (
        <>
          {riskStatement.short}
          <br />
          <NoSplitName text={brokerLine} />
          {showStatus && (
            <>
              <br />
              {riskStatement.status}
            </>
          )}
        </>
      ) : (
        <>
          {riskStatement.representativeExample}
        </>
      )}
    </p>
  );
}

/** Keeps the company name on one line so it never wraps across two. */
function NoSplitName({ text }: { text: string }) {
  const name = site.compliance.companyName;
  const i = text.indexOf(name);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="whitespace-nowrap">{name}</span>
      {text.slice(i + name.length)}
    </>
  );
}
