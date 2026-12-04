"use client";

import { EDITORIAL_CALENDAR } from "@/content/posts";
import { UI } from "@/content/ui";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { InsightsCatalog } from "./InsightsCatalog";
import { CtaBanner } from "./CtaBanner";

export function InsightsClient() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={ui.insightsEyebrow}
        title={ui.insightsH1}
        subtitle={ui.insightsIntro}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: ui.insights },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-stone-600">{ui.articlesInEnglishNote}</p>

          <InsightsCatalog />

          <details className="glass-panel-strong rounded-[1.75rem] p-5">
            <summary className="cursor-pointer text-base font-semibold text-ink-900">
              {ui.editorialPlanTitle}
            </summary>
            <p className="mt-2 text-xs text-stone-600">{ui.editorialPlanNote}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full divide-y divide-stone-200 text-left text-xs sm:text-sm">
                <thead className="bg-ink-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      {ui.month}
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      {ui.postA}
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      {ui.postB}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {EDITORIAL_CALENDAR.map((row) => (
                    <tr
                      key={row.month}
                      className="odd:bg-white even:bg-stone-50"
                    >
                      <td className="whitespace-nowrap px-4 py-2.5 font-medium text-ink-900">
                        {row.month}
                      </td>
                      <td className="px-4 py-2.5 text-stone-700">{row.postA}</td>
                      <td className="px-4 py-2.5 text-stone-700">{row.postB}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <CtaBanner
        heading={ui.insightsCtaHeading}
        text={ui.insightsCtaText}
        buttonLabel={ui.requestConsultation}
        dir={dir}
        lang={language}
      />
    </div>
  );
}
