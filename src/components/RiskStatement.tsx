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
  className,
}: {
  variant?: "short" | "full";
  onDark?: boolean;
  className?: string;
}) {
  const { riskStatement } = site.compliance;
  const brokerLine = riskStatement.brokerLine;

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
        </>
      )}
    </p>
  );
}
