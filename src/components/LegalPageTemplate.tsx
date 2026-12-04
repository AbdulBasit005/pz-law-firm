"use client";

import Link from "next/link";
import { Hero } from "./Hero";
import { LEGAL_LINKS } from "@/content/firm";
import { LEGAL_CONTENT } from "@/content/legal";
import { UI } from "@/content/ui";
import { useLanguage } from "./LanguageProvider";

type LegalPageKey = "disclaimerPage" | "privacyPolicyPage" | "termsPage";

interface LegalPageTemplateProps {
  pageKey: LegalPageKey;
}

export function LegalPageTemplate({ pageKey }: LegalPageTemplateProps) {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";
  const page = LEGAL_CONTENT[pageKey];
  const title = isUr ? page.h1Ur : page.h1;
  const sections = isUr ? page.sectionsUr : page.sections;

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={
          isUr
            ? LEGAL_CONTENT.legalInfoEyebrowUr
            : LEGAL_CONTENT.legalInfoEyebrow
        }
        title={title}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: title },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="glass-panel-strong space-y-8 rounded-[2rem] p-7 sm:p-10 lg:col-span-8">
            <p className="text-xs uppercase tracking-wider text-stone-600">
              {ui.lastReviewed}: {page.lastUpdated}
            </p>

            {sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold tracking-tight text-ink-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-stone-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="glass-panel space-y-3 rounded-[1.75rem] p-6">
              <h2 className="text-lg font-bold text-ink-900">
                {isUr
                  ? LEGAL_CONTENT.legalPagesHeadingUr
                  : LEGAL_CONTENT.legalPagesHeading}
              </h2>
              <ul className="space-y-2 text-sm">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-medium text-ink-800 underline decoration-accent-500/60 underline-offset-4 hover:text-accent-600"
                    >
                      {isUr ? item.labelUr : item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
