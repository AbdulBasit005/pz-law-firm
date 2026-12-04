"use client";

import { FAQ_CONTENT } from "@/content/faq";
import { UI } from "@/content/ui";
import { useLanguage } from "./LanguageProvider";
import { Hero } from "./Hero";
import { FaqAccordion } from "./FaqAccordion";
import { CtaBanner } from "./CtaBanner";

export function FaqClient() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const copy = isUr ? FAQ_CONTENT.ur : FAQ_CONTENT.en;
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={language}>
      <Hero
        eyebrow={copy.eyebrow}
        title={copy.h1}
        subtitle={copy.intro}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: ui.faq },
        ]}
        dir={dir}
        lang={language}
        compact
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            items={copy.items}
            dir={dir}
            lang={language}
            defaultOpenIndex={0}
          />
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
