"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { site } from "@/config/site";
import { calculateRepayment, formatGBP } from "@/lib/finance";
import { stepAmount, validateCalculatorAmount } from "@/lib/calculator-input";
import { ArrowRightIcon } from "./icons";
import { QuoteCta } from "./QuoteCta";
import { RiskStatement } from "./RiskStatement";
import { cn } from "./ui";

const cfg = site.calculator;
const MIN_BORROW = 1000;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * A − / + button. Tapping steps once; pressing and holding repeats, speeding up, so big changes
 * don't take dozens of taps. Keyboard activation (Enter/Space) steps once per press.
 */
function StepButton({
  label,
  disabled,
  onStep,
  children,
}: {
  label: string;
  disabled: boolean;
  onStep: () => void;
  children: ReactNode;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stepRef = useRef(onStep);
  useEffect(() => {
    stepRef.current = onStep;
  });

  const stop = () => clearTimeout(timer.current);
  useEffect(() => {
    if (disabled) clearTimeout(timer.current);
  }, [disabled]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const startHold = () => {
    stepRef.current();
    let delay = 140;
    const tick = () => {
      stepRef.current();
      delay = Math.max(50, delay * 0.88);
      timer.current = setTimeout(tick, delay);
    };
    timer.current = setTimeout(tick, 420);
  };

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        startHold();
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      // Pointer presses already stepped on pointerdown; detail is 0 only for keyboard activation.
      onClick={(e) => {
        if (e.detail === 0) onStep();
      }}
      onContextMenu={(e) => e.preventDefault()}
      className="flex size-14 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-theme-control-line text-theme-ink transition select-none hover:border-theme-ink active:bg-brand-yellow focus-visible:ring-3 focus-visible:ring-brand-yellow focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-theme-control-line disabled:active:bg-transparent"
    >
      {children}
    </button>
  );
}

const MinusIcon = () => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M5 12h14" />
  </svg>
);
const PlusIcon = () => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

function AmountInput({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  onValidityChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  /** Amount each − / + press moves by. */
  step: number;
  onChange: (value: number) => void;
  onValidityChange: (invalid: boolean) => void;
}) {
  const [draft, setDraft] = useState({ value, text: String(value) });
  const text = draft.value === value ? draft.text : String(value);
  const error = validateCalculatorAmount(text, min, max);

  const move = (delta: number) => {
    onValidityChange(false);
    onChange(stepAmount(value, delta, min, max));
  };

  return (
    <div>
      <label htmlFor={id} className="mb-3 block text-sm font-semibold text-theme-body/70">{label}</label>
      <div className="flex items-stretch gap-2">
        <StepButton label={`Decrease ${label.toLowerCase()}`} disabled={value <= min} onStep={() => move(-step)}>
          <MinusIcon />
        </StepButton>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-theme-control-line px-3 focus-within:border-theme-ink">
          <span aria-hidden className="font-bold text-theme-ink">£</span>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            value={text}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : `${id}-hint`}
            className="min-h-12 w-0 min-w-0 flex-1 bg-transparent py-3 text-xl font-bold text-theme-ink"
            onChange={(event) => {
              const next = event.target.value;
              const invalid = validateCalculatorAmount(next, min, max) !== null;
              const nextValue = invalid ? value : Number(next);
              setDraft({ value: nextValue, text: next });
              onValidityChange(invalid);
              if (!invalid) onChange(nextValue);
            }}
          />
        </div>
        <StepButton label={`Increase ${label.toLowerCase()}`} disabled={value >= max} onStep={() => move(step)}>
          <PlusIcon />
        </StepButton>
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-theme-error">{error}</p>
      ) : (
        <p id={`${id}-hint`} className="mt-2 text-xs text-theme-muted-60">
          {formatGBP(min, true)} to {formatGBP(max, true)}
        </p>
      )}
    </div>
  );
}

export function FinanceCalculator({
  className,
  apr = cfg.illustrativeApr,
  stacked = false,
  editableAmounts = false,
}: {
  className?: string;
  /** Illustrative APR to calculate with. Defaults to the site-wide figure. */
  apr?: number;
  /** Put the result below the inputs on desktop too, for narrow columns. */
  stacked?: boolean;
  /** Expanded HP breakdown and note for the bad credit guide. */
  editableAmounts?: boolean;
}) {
  const id = useId();
  const [price, setPrice] = useState<number>(cfg.defaultPrice);
  const [deposit, setDeposit] = useState<number>(cfg.defaultDeposit);
  const [term, setTerm] = useState<number>(cfg.defaultTerm);
  const [invalidPrice, setInvalidPrice] = useState(false);
  const [invalidDeposit, setInvalidDeposit] = useState(false);

  const maxDeposit = Math.max(0, price - MIN_BORROW);
  const safeDeposit = clamp(deposit, 0, maxDeposit);
  const borrow = price - safeDeposit;
  const invalid = invalidPrice || invalidDeposit;

  const result = useMemo(
    () => calculateRepayment({ principal: borrow, apr, termMonths: term }),
    [borrow, term, apr],
  );

  return (
    <div className={className}>
      {editableAmounts && (
        <p className="mb-6 rounded-xl border border-theme-line bg-theme-soft p-4 text-sm leading-relaxed text-theme-body/70">
          Illustrative Hire Purchase estimate at {apr}% APR. This calculator spreads the amount borrowed over
          your selected term; it does not calculate PCP or an optional final payment.
        </p>
      )}
      <div className={cn("grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-theme-line bg-theme-card", !stacked && "lg:grid-cols-5")}>
        <div className={cn("min-w-0 space-y-8 p-6 sm:p-10", !stacked && "lg:col-span-3", stacked && "lg:p-8")}>
          <AmountInput
            id={`${id}-price`}
            label="Bike price"
            value={price}
            min={cfg.minPrice}
            max={cfg.maxPrice}
            step={cfg.priceStep}
            onChange={(value) => {
              setPrice(value);
              setDeposit(Math.min(safeDeposit, Math.max(0, value - MIN_BORROW)));
              setInvalidDeposit(false);
            }}
            onValidityChange={setInvalidPrice}
          />
          <AmountInput
            key={price}
            id={`${id}-deposit`}
            label="Deposit"
            value={safeDeposit}
            min={0}
            max={maxDeposit}
            step={cfg.depositStep}
            onChange={setDeposit}
            onValidityChange={setInvalidDeposit}
          />

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-theme-body/70">Term (years)</legend>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {cfg.terms.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`${id}-term`}
                    value={t}
                    aria-label={`${t / 12} year${t > 12 ? "s" : ""}`}
                    checked={term === t}
                    onChange={() => setTerm(t)}
                    className="peer sr-only"
                  />
                  <span className="flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl border border-theme-control-line px-1 py-2 text-center text-sm font-semibold text-theme-muted-60 transition peer-checked:border-theme-ink peer-checked:bg-brand-yellow peer-checked:text-theme-ink peer-checked:ring-1 peer-checked:ring-theme-ink peer-focus-visible:ring-3 peer-focus-visible:ring-brand-yellow hover:border-theme-ink/40">
                    {t / 12}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div
          className={cn(
            "flex min-w-0 flex-col justify-between gap-8 border-t border-theme-line bg-theme-soft p-6 sm:p-10",
            !stacked && "lg:col-span-2 lg:border-t-0 lg:border-l",
            stacked && "lg:p-8",
          )}
        >
          <div aria-live="polite">
            {invalid ? (
              <p className="text-theme-error">Correct the amounts above to see your repayment estimate.</p>
            ) : (
              <>
                <p className="text-sm font-semibold text-theme-muted-60">
                  {editableAmounts ? `${term} estimated monthly payments of` : "Estimated monthly"}
                </p>
                <p className="mt-1 text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-theme-ink">
                  {formatGBP(result.monthlyPayment)}
                </p>
                <dl className="mt-8 space-y-2.5 text-sm">
                  {[
                    ...(editableAmounts ? [
                      ["Bike price", formatGBP(price)],
                      ["Deposit", formatGBP(safeDeposit)],
                      ["Agreement term", `${term} months`],
                    ] : []),
                    ["Amount borrowed", formatGBP(borrow)],
                    ["Total interest", formatGBP(result.totalInterest)],
                    ["Total payable", formatGBP(result.totalPayable + safeDeposit)],
                    ["Representative APR", `${apr}%`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-theme-muted-60">{k}</dt>
                      <dd className="font-semibold text-theme-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>
          {!invalid && (
            <div>
              <QuoteCta className="w-full">
                Get my quote <ArrowRightIcon className="h-4 w-4" />
              </QuoteCta>
              <RiskStatement className="mt-3 text-center" />
            </div>
          )}
        </div>
      </div>
      <p className={cn("mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-theme-muted-50")}>
        For illustration only, based on {apr}% APR (fixed). This is not an offer of finance. The rate
        you&apos;re offered depends on your circumstances and may differ. Total payable includes your deposit. Finance
        is subject to status and affordability.
      </p>
      <RiskStatement variant="full" className="mt-4" />
    </div>
  );
}
