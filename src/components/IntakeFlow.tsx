"use client";

import { useState } from "react";
import { whatsappHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppButton";

/** 10 to 15 digits, with spaces, dashes, brackets or a leading plus allowed. */
const PHONE = /^\+?(?:[\s()-]*[0-9]){10,15}[\s)]*$/;

/** What is wrong with a field and how to fix it, or "" when it is fine. */
function problem(field: IntakeField, value = ""): string {
  if (field.required && !value.trim()) return field.type === "select" ? "Choose one option" : "Fill in this field";
  if (field.type === "tel" && !PHONE.test(value.trim())) return "Enter a phone number with at least 10 digits";
  return "";
}

export interface IntakeField {
  name: string;
  label: string;
  type: "text" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

function buildWhatsAppMessage(type: "buyer" | "seller", v: Record<string, string>): string {
  const lines =
    type === "buyer"
      ? [
          "New buyer enquiry, MVK Housing website",
          `Name: ${v.name}`,
          `Phone: ${v.phone}`,
          `Looking for: ${v.needType || "-"}`,
          `Location: ${v.location || "-"}`,
          `Budget: ${v.budget || "-"}`,
          `Expectations: ${v.expectations || "-"}`,
        ]
      : [
          "New seller enquiry, MVK Housing website",
          `Name: ${v.name}`,
          `Phone: ${v.phone}`,
          `Property type: ${v.propertyType || "-"}`,
          `Property address: ${v.address}`,
          `Location: ${v.location || "-"}`,
          `Configuration: ${v.configuration || "-"}`,
          `Area: ${v.area ? `${v.area} sq.ft` : "-"}`,
          `Furnishing: ${v.furnishing || "-"}`,
          `Expected price: ${v.price || "-"}`,
          `Documents ready: ${v.docsReady || "-"}`,
        ];
  return lines.join("\n");
}

export default function IntakeFlow({
  type,
  title,
  blurb,
  fields,
  ctaLabel,
}: {
  type: "buyer" | "seller";
  title: string;
  blurb: string;
  fields: IntakeField[];
  ctaLabel: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function check(field: IntakeField): string {
    const message = problem(field, values[field.name]);
    setErrors((prev) => ({ ...prev, [field.name]: message }));
    return message;
  }

  function setField(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const invalid = fields.filter((field) => check(field));
    if (invalid.length > 0) {
      document.getElementById(invalid[0].name)?.focus();
      return;
    }
    setSubmitting(true);

    // The WhatsApp message is the lead. The backup log is best-effort only:
    // a slow or failed log must never stop the visitor from reaching WhatsApp.
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...values }),
        signal: controller.signal,
        keepalive: true,
      });
    } catch {
      // ignore: the WhatsApp redirect below still carries every detail
    } finally {
      window.clearTimeout(timer);
    }

    window.location.href = whatsappHref(buildWhatsAppMessage(type, values));
  }

  const control =
    "w-full rounded-[10px] border bg-cream-card px-4 py-3 text-base focus:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique";

  const renderField = (field: IntakeField) => {
    const error = errors[field.name];
    const shared = {
      id: field.name,
      // No name attribute: a submit before the script loads would put the details in the page address.
      "aria-required": field.required,
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? `${field.name}-error` : undefined,
      // Only after something was typed: tabbing past an empty field is not a mistake yet.
      onBlur: () => values[field.name] && check(field),
      value: values[field.name] ?? "",
      onChange: (e: { target: { value: string } }) => setField(field.name, e.target.value),
      className: `${control} ${error ? "border-red-700" : "border-ink/25"}`,
    };
    return (
      <div key={field.name}>
        <label htmlFor={field.name} className="mb-2 block font-medium">
          {field.label}
        </label>
        {field.type === "select" ? (
          <select {...shared}>
            <option value="" disabled>
              Select
            </option>
            {field.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : field.type === "textarea" ? (
          <textarea {...shared} placeholder={field.placeholder} rows={3} />
        ) : (
          <input
            {...shared}
            type={field.type}
            placeholder={field.placeholder}
            autoComplete={field.type === "tel" ? "tel" : field.name === "name" ? "name" : undefined}
          />
        )}
        {error && (
          <p id={`${field.name}-error`} role="alert" className="mt-2 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
      <div className="lg:col-span-2">
        <h2 className="font-display text-3xl font-medium leading-tight md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-md text-lg text-ink/75">{blurb}</p>
        <p className="mt-4 max-w-md text-ink/75">Mahendran replies himself, the same day.</p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="space-y-5 lg:col-span-3">
        {fields.filter((f) => f.required).map(renderField)}

        {/* Optional questions stay folded, so the form looks as short as it is. */}
        <details className="border-y border-ink/15">
          <summary className="cursor-pointer py-4 font-medium">Add more details (optional)</summary>
          <div className="space-y-5 pb-6 pt-2">{fields.filter((f) => !f.required).map(renderField)}</div>
        </details>

        <button type="submit" disabled={submitting} data-testid="intake-submit" className="btn btn-primary btn-large w-full">
          <WhatsAppIcon className="h-5 w-5" />
          {submitting ? "Opening WhatsApp…" : ctaLabel}
        </button>
        <p className="text-sm text-ink/75">
          Your details go to MVK Housing on WhatsApp and are also saved in its enquiry list.
        </p>
      </form>
    </div>
  );
}
