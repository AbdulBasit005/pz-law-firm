"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FIRM_INFO } from "@/content/firm";
import { PRACTICE_AREAS } from "@/content/practiceAreas";
import { LEGAL_CONTENT } from "@/content/legal";
import { CONTACT_CONTENT } from "@/content/contact";
import { UI } from "@/content/ui";
import { CheckIcon } from "./Icons";
import { useLanguage } from "./LanguageProvider";

const fieldClass =
  "mt-1.5 w-full rounded-2xl border border-surface-300 bg-white/90 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-stone-400 focus:border-accent-500";

export function ContactForm() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const form = isUr ? CONTACT_CONTENT.ur.form : CONTACT_CONTENT.en.form;
  const ui = isUr ? UI.ur : UI.en;

  const searchParams = useSearchParams();
  const initialParam = searchParams.get("service");
  const defaultService =
    initialParam && PRACTICE_AREAS.some((area) => area.slug === initialParam)
      ? initialParam
      : PRACTICE_AREAS[0].slug;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setErrorMessage(form.requiredError);
      setStatus("error");
      return;
    }

    if (!acceptedDisclaimer) {
      setErrorMessage(form.disclaimerError);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const selectedArea = PRACTICE_AREAS.find((area) => area.slug === service);

    try {
      const formData = new FormData(event.currentTarget);
      formData.append("access_key", FIRM_INFO.web3formsAccessKey);
      formData.append(
        "subject",
        `Consultation Request (${selectedArea?.name ?? service}) — PZ Law Firm`
      );
      formData.append("from_name", "PZ Law Firm Website");
      formData.set("service", selectedArea?.name ?? service);
      formData.set("accepted_disclaimer", "Yes");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to submit your enquiry.");
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setAcceptedDisclaimer(false);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call or message us on WhatsApp."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="glass-panel-strong space-y-4 rounded-[1.75rem] border-l-4 border-l-accent-500 p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-accent-300">
            <CheckIcon className="h-5 w-5" />
          </span>
          <h2 className="text-2xl font-bold text-ink-900">{form.successTitle}</h2>
        </div>
        <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
          {form.successBodyBefore}{" "}
          {isUr
            ? FIRM_INFO.responseTimePromiseUr
            : FIRM_INFO.responseTimePromise}
          {form.successBodyAfter}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-pill border border-ink-900 px-4 py-2 text-xs font-semibold text-ink-900 hover:bg-white"
        >
          {form.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel-strong space-y-5 rounded-[1.75rem] p-6 sm:p-8"
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ink-900"
          >
            {form.fullName} <span className="text-accent-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={form.namePlaceholder}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-ink-900"
          >
            {form.phone} <span className="text-accent-600">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={form.phonePlaceholder}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink-900"
          >
            {form.email} <span className="text-accent-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={form.emailPlaceholder}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-ink-900"
          >
            {form.service} <span className="text-accent-600">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={fieldClass}
          >
            {PRACTICE_AREAS.map((area) => (
              <option key={area.slug} value={area.slug}>
                {isUr ? area.urdu.name : area.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink-900"
        >
          {form.message} <span className="text-accent-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={form.messagePlaceholder}
          className={fieldClass}
        />
      </div>

      <div className="rounded-2xl border border-surface-200 bg-white/60 p-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-stone-700">
          <input
            type="checkbox"
            checked={acceptedDisclaimer}
            onChange={(e) => setAcceptedDisclaimer(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-stone-400 accent-orange-500"
          />
          <span>
            {form.acceptPrefix}{" "}
            <Link
              href="/disclaimer"
              className="font-semibold text-ink-900 underline decoration-accent-500 underline-offset-2"
            >
              {ui.disclaimer}
            </Link>{" "}
            {form.and}{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-ink-900 underline decoration-accent-500 underline-offset-2"
            >
              {ui.privacyPolicy}
            </Link>
            .{" "}
            {isUr
              ? LEGAL_CONTENT.shortDisclaimerUr
              : LEGAL_CONTENT.shortDisclaimer}
          </span>
        </label>
      </div>

      {status === "error" && errorMessage ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {errorMessage}
        </p>
      ) : null}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-pill inline-flex items-center justify-center bg-accent-500 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-600 disabled:opacity-60"
        >
          {status === "submitting" ? form.submitting : form.submit}
        </button>
      </div>
    </form>
  );
}
