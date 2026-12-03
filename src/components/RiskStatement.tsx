import { site } from "@/config/site";
import { cn } from "./ui";

/**
 * Regulatory risk wording that sits with a "Get a quote" button.
 * All figures and the company name are placeholders in site config until Risk supply the approved text.
 *
 * - `short`: the line under a quote button.
 * - `full`: the full representative example, used below the calculator.
 */
export function RiskStatement({
  variant = "short",
  onDark = false,
  className,
}: {
  variant?: "short" | "full";
  onDark?: boolean;
  className?: string;
}) {
  const { riskStatement, companyName } = site.compliance;
  const brokerLine = `${companyName} is a credit broker, not a lender.`;

  return (
    <p
      className={cn(
        "text-xs leading-relaxed",
        onDark ? "text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]" : "text-theme-muted-60",
        variant === "full" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {variant === "short" ? (
        <>
          {riskStatement.short} {brokerLine}
        </>
      ) : (
        <>
          {riskStatement.representativeExample} {brokerLine}
          <br />
          {riskStatement.status}
        </>
      )}
    </p>
  );
}
