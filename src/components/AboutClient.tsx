"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/content/about";
import { FIRM_INFO } from "@/content/firm";
import { UI } from "@/content/ui";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { CtaBanner } from "./CtaBanner";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ScalesIcon,
} from "./Icons";

export function AboutClient() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const copy = isUr ? ABOUT_CONTENT.ur : ABOUT_CONTENT.en;
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";
  const [openBio, setOpenBio] = useState<string | null>(
    ABOUT_CONTENT.teamMembers[0]?.name ?? null
  );

  const leadParagraphs = copy.paragraphs.slice(0, 2);
  const moreParagraphs = copy.paragraphs.slice(2);

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={copy.eyebrow}
        title={copy.h1}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: ui.about },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      {/* Experience — Advmarc-style asymmetrical layout */}
      <section className="relative overflow-hidden pb-6 pt-4 sm:pb-10 sm:pt-6">
        <div
          aria-hidden="true"
          className="hero-blob -left-24 top-20 h-72 w-72 bg-accent-500/10"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left decorative column */}
            <div className="relative flex flex-col items-center lg:col-span-4 lg:items-start">
              <p
                className="font-serif text-[5.5rem] leading-none tracking-tight text-ink-900/90 sm:text-[7rem]"
                aria-hidden="true"
              >
                8+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">
                {isUr ? "سال تجربہ" : "Years experience"}
              </p>

              <div className="relative mt-8 w-full max-w-[280px]">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent-500/15 to-transparent blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/50 p-6 shadow-glass backdrop-blur-xl">
                  <Image
                    src="/images/lady-justice.webp"
                    alt=""
                    width={420}
                    height={520}
                    className="lady-justice-balance mx-auto h-auto w-full object-contain"
                    priority
                  />
                  <div className="mt-4 flex items-center justify-center gap-2 text-accent-600">
                    <ScalesIcon className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {isUr ? "انصاف اور مشاورت" : "Counsel & advocacy"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right content column */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                <span className="block">{copy.experienceLead}</span>
                <span className="mt-1 block font-serif text-[1.05em] font-normal italic text-accent-600">
                  {copy.experienceAccent}
                </span>
              </h2>

              <div className="mt-6 max-w-2xl space-y-4">
                {leadParagraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-base leading-relaxed text-stone-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {copy.highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white shadow-sm">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Stats + feature imagery */}
              <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
                  {copy.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center text-center"
                    >
                      <div
                        className="about-stat-ring flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-full sm:h-[5.5rem] sm:w-[5.5rem]"
                        style={{ animationDelay: `${index * 120}ms` }}
                      >
                        <span className="font-serif text-xl font-semibold text-ink-900 sm:text-2xl">
                          {stat.value}
                        </span>
                      </div>
                      <p className="mt-2 max-w-[7.5rem] text-[0.7rem] font-medium leading-snug text-stone-600 sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="relative flex justify-end gap-3 lg:col-span-5">
                  <div className="glass-panel-strong absolute -top-3 left-0 z-10 hidden w-[7.5rem] -rotate-3 overflow-hidden rounded-2xl p-2 sm:block lg:left-2">
                    <div className="rounded-xl bg-ink-900 px-3 py-4 text-center text-white">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-accent-300">
                        {copy.featureBadge}
                      </p>
                      <p className="mt-2 text-[0.65rem] leading-snug text-white/80">
                        {copy.featureNote}
                      </p>
                    </div>
                  </div>
                  <div className="relative h-40 w-full overflow-hidden rounded-[1.5rem] shadow-soft sm:h-44 sm:w-[85%] sm:ms-auto">
                    <Image
                      src={FIRM_INFO.principalPhoto}
                      alt={
                        isUr ? FIRM_INFO.principalUr : FIRM_INFO.principal
                      }
                      fill
                      sizes="320px"
                      className="object-cover object-[center_20%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
                  </div>
                </div>
              </div>

              {moreParagraphs.length > 0 ? (
                <div className="mt-8 max-w-3xl space-y-3 border-t border-surface-200/80 pt-6">
                  {moreParagraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-sm leading-relaxed text-stone-700"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}

              <div className="mt-8">
                <a
                  href="#our-advocates"
                  className="group glass-panel-strong inline-flex w-full max-w-xl items-center justify-between gap-4 rounded-full px-5 py-3.5 text-sm font-semibold text-ink-900 transition-shadow hover:shadow-soft sm:px-6"
                >
                  <span>{copy.discoverTeam}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    <ArrowRightIcon
                      className={`h-4 w-4 ${isUr ? "rotate-180" : ""}`}
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach chips */}
      <section className="pb-6 pt-2 sm:pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">
            {copy.approachHeading}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.approachItems.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.25rem] border border-surface-200/80 bg-white/60 px-4 py-4 backdrop-blur-md"
              >
                <p className="text-sm font-bold text-ink-900">{item.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team portraits */}
      <section
        id="our-advocates"
        className="scroll-mt-24 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {copy.teamHeading}
            </h2>
            <p className="mt-2 text-sm text-stone-600">{copy.teamNote}</p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 lg:gap-8">
            {ABOUT_CONTENT.teamMembers.map((member) => {
              const isOpen = openBio === member.name;
              return (
                <article
                  key={member.name}
                  className="w-full max-w-[280px] overflow-hidden rounded-[1.5rem] bg-white shadow-soft ring-1 ring-surface-200/70 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-ink-900">
                    <Image
                      src={member.photo}
                      alt={isUr ? member.nameUr : member.name}
                      fill
                      sizes="280px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="bg-ink-900 px-4 pb-4 pt-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <h3 className="text-sm font-semibold text-accent-300 sm:text-base">
                        {isUr ? member.nameUr : member.name}
                      </h3>
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15 text-white">
                        <CheckIcon className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white/70">
                      {isUr ? member.roleUr : member.role}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-white/55">
                      {isUr ? member.focusUr : member.focus}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenBio(isOpen ? null : member.name)
                      }
                      className="mt-3 text-xs font-semibold text-accent-300 underline decoration-accent-500/50 underline-offset-4 hover:text-accent-200"
                    >
                      {isOpen ? copy.hideBio : copy.readBio}
                    </button>
                  </div>
                  {isOpen ? (
                    <div className="border-t border-surface-200 bg-white px-4 py-4 text-start">
                      <p className="text-xs leading-relaxed text-stone-700 sm:text-sm">
                        {isUr ? member.credentialsUr : member.credentials}
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Office strip */}
      <section className="pb-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel grid gap-5 rounded-[1.75rem] p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  {ui.islamabadOffice}
                </p>
                <p className="mt-1 text-sm text-stone-700">
                  {isUr ? FIRM_INFO.addressUr : FIRM_INFO.address}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <PhoneIcon className="h-4 w-4 shrink-0 text-accent-600" />
              <a
                href={FIRM_INFO.phoneHref}
                className="text-sm font-medium text-ink-900 underline underline-offset-4 hover:text-accent-700"
              >
                {FIRM_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MailIcon className="h-4 w-4 shrink-0 text-accent-600" />
              <a
                href={FIRM_INFO.emailHref}
                className="truncate text-sm font-medium text-ink-900 underline underline-offset-4 hover:text-accent-700"
              >
                {FIRM_INFO.email}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  {ui.workingHours}
                </p>
                <p className="mt-1 text-sm text-stone-700">
                  {isUr ? FIRM_INFO.hoursUr : FIRM_INFO.hours}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <Link
              href="/contact"
              className="text-sm font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
            >
              {ui.contactUs}
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        heading={copy.ctaHeading}
        text={copy.ctaText}
        buttonLabel={copy.ctaButton}
        dir={dir}
        lang={language}
      />
    </div>
  );
}
