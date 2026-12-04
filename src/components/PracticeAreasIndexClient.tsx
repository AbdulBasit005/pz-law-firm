"use client";

import Link from "next/link";
import { PRACTICE_AREAS } from "@/content/practiceAreas";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { CtaBanner } from "./CtaBanner";
import { ArrowRightIcon } from "./Icons";

export function PracticeAreasIndexClient() {
  const { language, setLanguage } = useLanguage();
  const isUr = language === "ur";
  const dir = isUr ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={isUr ? "قانونی خدمات" : "Legal Services"}
        title={isUr ? "شعبہ ہائے قانون" : "Practice Areas"}
        subtitle={
          isUr
            ? "ٹیکس، کمپنی قانون، کاروباری تشکیل، یو کے کمپنی و ایل ایل سی، ٹرسٹ، ٹریڈ مارکس اور ریگولیٹری تعمیل کے آٹھ مخصوص شعبوں میں مشاورت اور نمائندگی۔"
            : "Focused legal advice and representation across eight core areas of tax, corporate, UK company and LLC formation, trust, trademark and regulatory law."
        }
        breadcrumb={[
          { label: isUr ? "صفحہ اول" : "Home", href: "/" },
          { label: isUr ? "شعبہ ہائے قانون" : "Practice Areas" },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      <div className="border-y border-surface-200/80 bg-white/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-stone-600 sm:px-6 lg:px-8">
          <span>
            {isUr
              ? "آپ شعبہ ہائے قانون کا صفحہ اردو میں دیکھ رہے ہیں۔"
              : `All ${PRACTICE_AREAS.length} practice area pages are available in English and Urdu.`}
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.map((area) => (
              <article
                key={area.slug}
                className="glass-panel-strong flex flex-col justify-between rounded-[1.75rem] p-6 transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                    {isUr ? area.urdu.categoryTag : area.categoryTag}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-ink-900">
                    <Link
                      href={`/practice-areas/${area.slug}`}
                      className="transition-colors hover:text-accent-600"
                    >
                      {isUr ? area.urdu.name : area.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {isUr ? area.urdu.intro : area.intro}
                  </p>
                </div>

                <div className="mt-6 border-t border-surface-200 pt-4">
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 transition-colors hover:text-accent-600"
                  >
                    <span>
                      {isUr ? "تفصیلات دیکھیں" : "View practice area"}
                    </span>
                    <ArrowRightIcon
                      className={`h-4 w-4 text-accent-500 ${
                        isUr ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading={isUr ? "مشاورت کی درخواست کریں" : "Request a consultation"}
        text={
          isUr
            ? "اگر آپ کو کسی ٹیکس نوٹس، کارپوریٹ فائلنگ یا نئے کاروبار پر مشورہ درکار ہو تو رابطہ کریں۔ ہم ایک کاروباری دن میں جواب دیں گے۔"
            : "Have a notice, a filing deadline or a new venture? Send us a message, and we will respond within one working day."
        }
        buttonLabel={isUr ? "مشاورت کی درخواست کریں" : "Request a consultation"}
        dir={dir}
        lang={language}
      />
    </div>
  );
}
