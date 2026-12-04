"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FIRM_INFO } from "@/content/firm";
import { RESOURCES_CONTENT, type ResourceChecklist } from "@/content/resources";
import { ArrowRightIcon, CheckIcon, DownloadIcon, FileTextIcon } from "./Icons";
import { RichCopy } from "./RichCopy";
import { useLanguage } from "./LanguageProvider";

function downloadChecklist(checklist: ResourceChecklist) {
  const lines = [
    "PZ LAW FIRM — INFORMATIONAL CHECKLIST",
    checklist.title.toUpperCase(),
    `Category: ${checklist.category}`,
    checklist.statusNote,
    "",
    ...checklist.items.map((item, idx) => `${idx + 1}. [ ] ${item}`),
    "",
    "---",
    "Disclaimer: This checklist is for general information only and does not constitute legal advice.",
    "PZ Law Firm | Office No. 13, Second Floor, Zaki Center, I-8 Markaz, Islamabad | Tel: 0333-2722414",
  ];
  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = checklist.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ResourcesView() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const copy = isUr ? RESOURCES_CONTENT.ur : RESOURCES_CONTENT.en;

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(
    RESOURCES_CONTENT.checklists[0]?.id ?? null
  );

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMessage(copy.emailSignup.emailError);
      setStatus("error");
      return;
    }

    if (!consent) {
      setErrorMessage(copy.emailSignup.consentError);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const formData = new FormData(event.currentTarget);
      formData.append("access_key", FIRM_INFO.web3formsAccessKey);
      formData.append(
        "subject",
        "Checklist & Legal Updates Signup — PZ Law Firm"
      );
      formData.append("from_name", "PZ Law Firm Website");
      formData.set("informational_consent", "Yes");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || copy.emailSignup.genericError);
      }

      setStatus("success");
      setEmail("");
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : copy.emailSignup.genericError
      );
    }
  }

  return (
    <div className="space-y-14">
      <div className="grid gap-6 md:grid-cols-2">
        {RESOURCES_CONTENT.checklists.map((checklist) => {
          const isExpanded = expandedId === checklist.id;
          return (
            <article
              key={checklist.id}
              className="flex flex-col justify-between rounded-[1.75rem] glass-panel-strong p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-accent-50 px-2.5 py-1 font-medium text-accent-700">
                    {checklist.category}
                  </span>
                  <FileTextIcon className="h-4 w-4 text-accent-600" />
                </div>

                <h2 className="mt-4 text-xl font-semibold text-ink-900">
                  {checklist.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {checklist.description}
                </p>

                <p className="mt-3 text-xs text-stone-600">
                  <RichCopy text={checklist.statusNote} />
                </p>

                {isExpanded ? (
                  <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-700">
                    {checklist.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4">
                <button
                  type="button"
                  onClick={() => downloadChecklist(checklist)}
                  className="btn-pill inline-flex items-center gap-2 bg-ink-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink-800"
                >
                  <DownloadIcon className="h-3.5 w-3.5 text-accent-300" />
                  <span>{copy.downloadChecklist}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : checklist.id)
                  }
                  className="text-xs font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
                >
                  {isExpanded ? copy.hidePreview : copy.previewItems}
                </button>

                <Link
                  href={`/practice-areas/${checklist.practiceAreaSlug}`}
                  className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-ink-900"
                >
                  <span>{copy.relatedService}</span>
                  <ArrowRightIcon
                    className={`h-3 w-3 ${isUr ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section
        aria-labelledby="resource-signup-heading"
        className="rounded-[1.75rem] bg-ink-900 p-7 text-white sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2.5 lg:col-span-6">
            <h2
              id="resource-signup-heading"
              className="text-2xl font-semibold text-white sm:text-3xl"
            >
              {copy.emailSignup.heading}
            </h2>
            <p className="text-sm leading-relaxed text-ink-100/90 sm:text-base">
              {copy.emailSignup.description}
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === "success" ? (
              <div
                role="status"
                className="rounded-sm border border-accent-400/50 bg-ink-800 p-5 text-sm leading-relaxed text-accent-100"
              >
                {copy.emailSignup.successMessage}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="resource-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-accent-300"
                  >
                    {copy.emailSignup.emailLabel}
                  </label>
                  <input
                    id="resource-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailSignup.emailPlaceholder}
                    className="mt-1.5 w-full rounded-sm border border-white/25 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-stone-400"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-100/85">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-xs border-white/40 accent-orange-500"
                  />
                  <span>{copy.emailSignup.consentLabel}</span>
                </label>

                {status === "error" && errorMessage ? (
                  <p
                    role="alert"
                    className="text-xs font-medium text-accent-300"
                  >
                    {errorMessage}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-pill inline-flex items-center gap-2 bg-accent-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-accent-400 disabled:opacity-60"
                >
                  <span>
                    {status === "submitting"
                      ? copy.emailSignup.submitting
                      : copy.emailSignup.buttonText}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
