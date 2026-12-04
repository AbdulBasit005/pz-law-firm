import { FIRM_INFO } from "@/content/firm";
import type { FaqItem } from "@/content/faq";

export function buildLegalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    name: FIRM_INFO.name,
    url: FIRM_INFO.siteUrl,
    telephone: "+92-333-2722414",
    priceRange: "By written agreement",
    description:
      "Tax and corporate law firm in Islamabad, Pakistan, advising individuals and businesses on income tax, sales tax, company law, trusts, trademarks and regulatory compliance.",
    founder: {
      "@type": "Person",
      name: FIRM_INFO.principal,
      jobTitle: "Advocate",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office No. 13, Second Floor, Zaki Center, I-8 Markaz",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    availableLanguage: ["English", "Urdu"],
    email: FIRM_INFO.email,
    openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-18:00"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "18:00",
      },
    ],
  };
}

export function buildFaqSchema(items: ReadonlyArray<FaqItem>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
