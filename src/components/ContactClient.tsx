"use client";

import { Suspense } from "react";
import { FIRM_INFO } from "@/content/firm";
import { CONTACT_CONTENT } from "@/content/contact";
import { UI } from "@/content/ui";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { ContactForm } from "./ContactForm";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

export function ContactClient() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const copy = isUr ? CONTACT_CONTENT.ur : CONTACT_CONTENT.en;
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";
  const mapEmbedUrl = `https://www.google.com/maps?q=${FIRM_INFO.googleMapsQuery}&output=embed`;

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={copy.eyebrow}
        title={copy.h1}
        subtitle={copy.subtitle}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: ui.contact },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-accent-200 bg-accent-50 px-4 py-3 text-xs leading-relaxed text-ink-900">
              {ui.responseCommitment}:{" "}
              {isUr
                ? FIRM_INFO.responseTimePromiseUr
                : FIRM_INFO.responseTimePromise}
              . {ui.responseCommitmentNote}
            </div>
            <Suspense
              fallback={
                <div className="glass-panel-strong rounded-[1.75rem] p-8 text-sm text-stone-600">
                  {ui.loadingForm}
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="glass-panel-strong space-y-5 rounded-[1.75rem] p-6">
              <h2 className="text-xl font-semibold text-ink-900">
                {isUr ? FIRM_INFO.nameUr : FIRM_INFO.name}
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">
                {isUr ? FIRM_INFO.principalUr : FIRM_INFO.principal}
              </p>

              <ul className="space-y-3.5 text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                  <span>{isUr ? FIRM_INFO.addressUr : FIRM_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-accent-600" />
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="font-medium text-ink-900 underline underline-offset-4 hover:text-accent-700"
                  >
                    {FIRM_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon className="h-4 w-4 shrink-0 text-accent-600" />
                  <a
                    href={FIRM_INFO.emailHref}
                    className="font-medium text-ink-900 underline underline-offset-4 hover:text-accent-700"
                  >
                    {FIRM_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                  <div className="space-y-1.5">
                    <p className="font-medium text-ink-900">{ui.workingHours}</p>
                    <p className="text-xs text-stone-700">
                      {isUr ? FIRM_INFO.hoursUr : FIRM_INFO.hours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href={FIRM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill inline-flex w-full items-center justify-center gap-2 bg-ink-900 px-4 py-3 text-sm font-semibold text-white hover:bg-ink-800"
                >
                  <WhatsAppIcon className="h-4 w-4 text-accent-300" />
                  <span>
                    {ui.messageWhatsApp} ({FIRM_INFO.phoneDisplay})
                  </span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] glass-panel-strong">
              <div className="border-b border-surface-200 px-5 py-3">
                <h2 className="text-base font-semibold text-ink-900">
                  {ui.officeLocation}
                </h2>
              </div>
              <div className="aspect-[4/3] w-full bg-stone-100">
                <iframe
                  title="Map showing Zaki Center, I-8 Markaz, Islamabad"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
