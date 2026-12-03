"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import { contactTopics, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { buttonClass, cn } from "./ui";

const empty: ContactInput = { name: "", email: "", phone: "", topic: "", message: "", consent: false };

const inputClass =
  "h-12 w-full rounded-xl border border-theme-control-line bg-theme-surface px-4 text-[15px] text-theme-ink outline-none transition focus:border-theme-ink focus-visible:ring-3 focus-visible:ring-brand-yellow aria-[invalid=true]:border-theme-error";

function Field({
  label,
  name,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-theme-body/80">
        {label}
        {optional && <span className="font-normal text-theme-muted-50"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-theme-error">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Contact form. Posts to `site.contact.formEndpoint` when it's set; until then it validates and shows
 * the confirmation, so the design can be reviewed without a backend.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const set = <K extends keyof ContactInput>(key: K, value: ContactInput[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const field = (name: keyof ContactInput) => ({
    id: name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    const endpoint = site.contact.formEndpoint;
    if (!endpoint) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-theme-line bg-theme-card p-8 sm:p-10">
        <span aria-hidden className="block h-1 w-12 rounded-full bg-brand-yellow" />
        <h2 className="mt-5 text-2xl font-bold text-theme-ink">Thanks, we&apos;ve got your message</h2>
        <p className="mt-3 leading-relaxed text-theme-body/75">
          A member of our team will come back to you as soon as they can. If it&apos;s urgent, give us a call on{" "}
          {site.contact.phone}.
        </p>
        <button
          type="button"
          className={buttonClass("secondary", "mt-6")}
          onClick={() => {
            setValues(empty);
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Send us a message"
      className="rounded-2xl border border-theme-line bg-theme-card p-6 sm:p-8"
    >
      <h2 className="text-2xl font-bold text-theme-ink">Send us a message</h2>
      <p className="mt-2 text-theme-body/70">Tell us how we can help and we&apos;ll get back to you.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input
            {...field("name")}
            type="text"
            autoComplete="name"
            className={inputClass}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            className={inputClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
        <Field label="Phone" name="phone" error={errors.phone} optional>
          <input
            {...field("phone")}
            type="tel"
            autoComplete="tel"
            className={inputClass}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </Field>
        <Field label="What's it about?" name="topic" error={errors.topic}>
          <select
            {...field("topic")}
            className={inputClass}
            value={values.topic}
            onChange={(e) => set("topic", e.target.value)}
          >
            <option value="">Choose a topic</option>
            {contactTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Message" name="message" error={errors.message} className="sm:col-span-2">
          <textarea
            {...field("message")}
            rows={5}
            className={cn(inputClass, "h-auto min-h-32 resize-y py-3")}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </Field>
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-theme-body/75">
          <input
            {...field("consent")}
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand-yellow)]"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
          />
          <span>
            I&apos;m happy for SuperBike Factory to contact me about my message. See our{" "}
            <Link href="/privacy" className="font-bold text-theme-ink underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 text-sm text-theme-error">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "failed" && (
        <p role="alert" className="mt-5 text-sm text-theme-error">
          Sorry, we couldn&apos;t send your message. Please try again, or call us on {site.contact.phone}.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "mt-6 w-full sm:w-auto")}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
