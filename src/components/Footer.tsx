"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FIRM_INFO,
  LEGAL_LINKS,
  NAVIGATION_ITEMS,
  SECONDARY_NAV_ITEMS,
} from "@/content/firm";
import { PRACTICE_AREAS } from "@/content/practiceAreas";
import { LEGAL_CONTENT } from "@/content/legal";
import { UI } from "@/content/ui";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;

  return (
    <footer
      dir={isUr ? "rtl" : "ltr"}
      lang={language}
      className="mt-8 border-t border-surface-200/80 bg-ink-950 text-ink-100"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-block rounded-lg bg-white px-3 py-2"
              >
                <Image
                  src="/images/pz-logo.webp"
                  alt={isUr ? FIRM_INFO.nameUr : "PZ Law Firm — Tax and Corporate"}
                  width={200}
                  height={58}
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-accent-300">
                {isUr ? FIRM_INFO.principalUr : FIRM_INFO.principal}
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-ink-100/75">
              {ui.footerBlurb}
            </p>

            <ul className="space-y-2.5 text-sm text-ink-100/85">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-accent-400" />
                <span>{isUr ? FIRM_INFO.addressUr : FIRM_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={FIRM_INFO.phoneHref}
                  className="transition-colors hover:text-accent-300"
                >
                  {FIRM_INFO.phoneDisplay} {ui.telephoneWhatsApp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={FIRM_INFO.emailHref}
                  className="transition-colors hover:text-accent-300"
                >
                  {FIRM_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>{isUr ? FIRM_INFO.hoursUr : FIRM_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <h2 className="text-base font-semibold text-white">
              {ui.practiceAreas}
            </h2>
            <ul className="space-y-2 text-sm text-ink-100/75">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="transition-colors hover:text-accent-300"
                  >
                    {isUr ? area.urdu.name : area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-3">
            <div className="space-y-3">
              <h2 className="text-base font-semibold text-white">{ui.firm}</h2>
              <ul className="space-y-2 text-sm text-ink-100/75">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent-300"
                    >
                      {isUr ? item.labelUr : item.label}
                    </Link>
                  </li>
                ))}
                {SECONDARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent-300"
                    >
                      {isUr ? item.labelUr : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-semibold text-white">{ui.legal}</h2>
              <ul className="space-y-2 text-sm text-ink-100/75">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-accent-300"
                    >
                      {isUr ? item.labelUr : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-ink-100/65">
            <strong className="font-semibold text-accent-300">
              {ui.disclaimer}:
            </strong>{" "}
            {isUr
              ? LEGAL_CONTENT.shortDisclaimerUr
              : LEGAL_CONTENT.shortDisclaimer}
          </p>
          <div className="flex flex-col gap-2 text-xs text-ink-100/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 {isUr ? FIRM_INFO.nameUr : FIRM_INFO.name}. {ui.allRights}
            </p>
            <p>
              <Link
                href="/sitemap.xml"
                className="underline underline-offset-4 hover:text-accent-300"
              >
                {ui.sitemap}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
