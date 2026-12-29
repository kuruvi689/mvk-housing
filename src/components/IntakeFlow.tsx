"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Selector } from "@astryxdesign/core/Selector";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useLanguage } from "@/i18n/LanguageProvider";
import { isPhone } from "@/lib/phone";
import { whatsappHref } from "@/lib/whatsapp";
import Breadcrumbs from "./Breadcrumbs";
import { WhatsAppIcon } from "./WhatsAppButton";

type Kind = "buyer" | "seller";
type Values = Record<string, string>;

interface Field {
  id: string;
  /** Dictionary key. */
  label: string;
  type?: "tel" | "textarea";
  required?: boolean;
  /** English answers: they go to WhatsApp as they are, and the visitor sees them in their own language. */
  options?: string[];
  hint?: string;
}

const fields: Record<Kind, Field[]> = {
  buyer: [
    { id: "name", label: "fName", required: true },
    { id: "phone", label: "fPhone", type: "tel", required: true },
    {
      id: "needType",
      label: "fNeed",
      required: true,
      options: ["A house", "Land", "Construction on my own land", "Renovation of my house", "Consulting"],
    },
    { id: "location", label: "fPlace" },
    { id: "budget", label: "fBudget", hint: "fBudgetHint" },
    { id: "expectations", label: "fExpect", type: "textarea" },
  ],
  seller: [
    { id: "name", label: "fName", required: true },
    { id: "phone", label: "fPhone", type: "tel", required: true },
    {
      id: "propertyType",
      label: "fType",
      required: true,
      options: ["Independent house", "Villa", "Apartment / flat", "Land / plot", "Commercial"],
    },
    { id: "address", label: "fAddress", required: true },
    { id: "location", label: "fArea" },
    { id: "configuration", label: "fConfig" },
    { id: "area", label: "fSize" },
    { id: "furnishing", label: "fFurnish", options: ["Furnished", "Semi-furnished", "Unfurnished", "Not applicable (land)"] },
    { id: "price", label: "fPrice" },
    { id: "docsReady", label: "fDocs", options: ["Yes, all ready", "Partly", "Not yet"] },
  ],
};

const pageText = {
  buyer: { path: "/buy", crumb: "navBuy", title: "buyPageTitle", lead: "buyPageText", form: "buyFormTitle", image: "/images/buy.webp" },
  seller: { path: "/sell", crumb: "navSell", title: "sellPageTitle", lead: "sellPageText", form: "sellFormTitle", image: "/images/sell.webp" },
};

/** Dictionary key of what is wrong with a field, or "" when it is fine. */
function problem(field: Field, value = ""): string {
  if (field.required && !value.trim()) return field.options ? "fMissingChoice" : "fMissing";
  if (field.type === "tel" && !isPhone(value.trim())) return "fBadPhone";
  return "";
}

function whatsappMessage(type: Kind, v: Values): string {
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

/** The whole first screen of the Buy and Sell pages: what we offer on the left, the short form on the right. */
export default function IntakeFlow({ type }: { type: Kind }) {
  const { t } = useLanguage();
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [submitting, setSubmitting] = useState(false);
  const text = pageText[type];

  // A service link on the home page opens this form with its answer already chosen.
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (type === "buyer" && need && fields.buyer[2].options!.includes(need)) setValues((prev) => ({ ...prev, needType: need }));
  }, [type]);

  const set = (id: string, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };
  const check = (field: Field) => {
    const message = problem(field, values[field.id]);
    setErrors((prev) => ({ ...prev, [field.id]: message }));
    return message;
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    const invalid = fields[type].filter(check);
    if (invalid.length > 0) {
      const first = document.getElementById(invalid[0].id);
      first?.focus();
      // The messages push the form down as they appear, so bring the field back into view after that.
      requestAnimationFrame(() => first?.scrollIntoView({ block: "center" }));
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
    window.location.href = whatsappHref(whatsappMessage(type, values));
  }

  const renderField = (field: Field) => {
    const error = errors[field.id];
    // No html name: a submit before the script loads would put the details in the page address.
    const shared = {
      id: field.id,
      label: t(field.label),
      description: field.hint && t(field.hint),
      // Not isRequired: every field on show is needed, so writing "Required" on each one is noise.
      "aria-required": field.required,
      value: values[field.id] ?? "",
      onChange: (value: string) => set(field.id, value),
      status: error ? { type: "error" as const, message: t(error) } : undefined,
      width: "100%",
    };
    if (field.options) {
      return (
        <Selector
          key={field.id}
          {...shared}
          placeholder={t("fSelect")}
          options={field.options.map((value) => ({ value, label: t(value) }))}
        />
      );
    }
    // Only after something was typed: tabbing past an empty field is not a mistake yet.
    const onBlur = () => {
      if (values[field.id]) check(field);
    };
    return field.type === "textarea" ? (
      <TextArea key={field.id} {...shared} rows={3} onBlur={onBlur} />
    ) : (
      <TextInput
        key={field.id}
        {...shared}
        type={field.type ?? "text"}
        autoComplete={field.type === "tel" ? "tel" : field.id === "name" ? "name" : undefined}
        onBlur={onBlur}
      />
    );
  };

  return (
    <section className="grid lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-2">
      <div className="night relative isolate flex flex-col justify-between gap-16 overflow-hidden px-5 pb-10 pt-8 md:p-10 lg:gap-24">
        <Image src={text.image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/50" />
        <Breadcrumbs items={[{ name: text.crumb, path: text.path }]} />
        <div>
          <h1 className="max-w-xl font-display text-4xl leading-[1.1] md:text-6xl">{t(text.title)}</h1>
          <p className="mt-4 max-w-md text-lg text-cream/85">{t(text.lead)}</p>
        </div>
      </div>

      <form noValidate onSubmit={handleSubmit} className="mx-auto flex w-full min-w-0 max-w-xl flex-col justify-center gap-6 px-5 py-12 md:px-10 md:py-16">
        <h2 className="font-display text-3xl">{t(text.form)}</h2>
        {fields[type].filter((f) => f.required).map(renderField)}

        {/* Optional questions stay folded, so the form looks as short as it is. */}
        <Collapsible trigger={t("fMore")} defaultIsOpen={false} className="border-y border-ink/15">
          <div className="flex flex-col gap-6 pb-4 pt-4">{fields[type].filter((f) => !f.required).map(renderField)}</div>
        </Collapsible>

        {/* Hidden from people. Only a bot fills it, and then nothing is saved. */}
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          value={values.website ?? ""}
          onChange={(e) => set("website", e.target.value)}
          className="absolute h-0 w-0 opacity-0"
        />

        <Button
          type="submit"
          variant="primary"
          label={submitting ? t("fSending") : t("fSend")}
          isDisabled={submitting}
          icon={<WhatsAppIcon className="h-5 w-5" />}
          data-testid="intake-submit"
          className="main-action big w-full"
        />
        <p className="text-sm text-ink/75">{t("fPrivacy")}</p>
      </form>
    </section>
  );
}
