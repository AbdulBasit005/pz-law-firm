"use client";

import Link from "next/link";
import type { PracticeArea } from "@/content/practiceAreas";
import { PRACTICE_AREAS } from "@/content/practiceAreas";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { FaqAccordion } from "./FaqAccordion";
import { CtaBanner } from "./CtaBanner";
import { ArrowRightIcon, CheckIcon } from "./Icons";

interface PracticeAreaTemplateProps {
  area: PracticeArea;
}

export function PracticeAreaTemplate({ area }: PracticeAreaTemplateProps) {
  const { language, setLanguage } = useLanguage();
  const isUr = language === "ur";
  const dir = isUr ? "rtl" : "ltr";

  const otherAreas = PRACTICE_AREAS.filter((item) => item.slug !== area.slug);

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={isUr ? area.urdu.categoryTag : area.categoryTag}
        title={isUr ? area.urdu.name : area.name}
        subtitle={isUr ? area.urdu.intro : area.intro}
        breadcrumb={[
          { label: isUr ? "صفحہ اول" : "Home", href: "/" },
          {
            label: isUr ? "شعبہ ہائے قانون" : "Practice Areas",
            href: "/practice-areas",
          },
          { label: isUr ? area.urdu.name : area.name },
        ]}
        primaryCta={{
          label: isUr ? "مشاورت کی درخواست کریں" : "Contact us about this service",
          href: `/contact?service=${encodeURIComponent(area.slug)}`,
        }}
        dir={dir}
        lang={language}
        compact
      />

      <div className="border-y border-surface-200/80 bg-white/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-stone-600 sm:px-6 lg:px-8">
          <span>
            {isUr
              ? "آپ یہ صفحہ اردو میں دیکھ رہے ہیں۔"
              : "This page is available in English and Urdu."}
          </span>
          <button
            type="button"
            onClick={() => setLanguage(isUr ? "en" : "ur")}
            className="font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
          >
            {isUr ? "Read in English" : "اردو میں پڑھیں"}
          </button>
        </div>
      </div>

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {isUr ? area.urdu.helpHeading : "How we can help"}
              </h2>
              <ul className="mt-6 space-y-3.5">
                {(isUr ? area.urdu.helpItems : area.helpItems).map(
                  (item, idx) => (
                    <li
                      key={idx}
                      className="glass-panel flex items-start gap-3 rounded-2xl p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-accent-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-base text-stone-800">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {isUr ? area.urdu.questionsHeading : "Common questions"}
              </h2>
              <div className="mt-6">
                <FaqAccordion
                  items={
                    isUr ? area.urdu.commonQuestions : area.commonQuestions
                  }
                  dir={dir}
                  lang={language}
                  defaultOpenIndex={0}
                />
              </div>
            </div>

            <div className="glass-panel-strong rounded-[1.75rem] border-l-4 border-l-accent-500 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-ink-900">
                {isUr ? area.urdu.contactHeading : "Discuss your matter"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700 sm:text-base">
                {isUr
                  ? area.urdu.contactText
                  : "Send us a short summary of your matter or notice, and we will respond within one working day."}
              </p>
              <div className="mt-5">
                <Link
                  href={`/contact?service=${encodeURIComponent(area.slug)}`}
                  className="btn-pill inline-flex items-center gap-2 bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600"
                >
                  <span>
                    {isUr ? area.urdu.contactButton : "Request a consultation"}
                  </span>
                  <ArrowRightIcon
                    className={`h-4 w-4 ${isUr ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="glass-panel-strong rounded-[1.75rem] p-6">
              <h2 className="text-lg font-bold text-ink-900">
                {isUr ? "دیگر قانونی شعبے" : "All Practice Areas"}
              </h2>
              <ul className="mt-4 divide-y divide-surface-200">
                {otherAreas.map((other) => (
                  <li key={other.slug} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={`/practice-areas/${other.slug}`}
                      className="group flex items-center justify-between gap-2 text-sm font-medium text-stone-700 hover:text-ink-900"
                    >
                      <span>{isUr ? other.urdu.name : other.name}</span>
                      <ArrowRightIcon
                        className={`h-3.5 w-3.5 shrink-0 text-accent-500 transition-transform group-hover:translate-x-0.5 ${
                          isUr
                            ? "rotate-180 group-hover:-translate-x-0.5"
                            : ""
                        }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        heading={isUr ? area.urdu.contactHeading : "Request a consultation"}
        text={
          isUr
            ? area.urdu.contactText
            : "Have a notice, a filing deadline or a new venture? Send us a message, and we will respond within one working day."
        }
        buttonLabel={isUr ? area.urdu.contactButton : "Request a consultation"}
        buttonHref={`/contact?service=${encodeURIComponent(area.slug)}`}
        dir={dir}
        lang={language}
      />
    </div>
  );
}
