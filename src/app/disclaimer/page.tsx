import type { Metadata } from "next";
import { LEGAL_CONTENT } from "@/content/legal";
import { LegalPageTemplate } from "@/components/LegalPageTemplate";

export const metadata: Metadata = {
  title: LEGAL_CONTENT.disclaimerPage.seo.title,
  description: LEGAL_CONTENT.disclaimerPage.seo.description,
};

export default function DisclaimerPage() {
  return <LegalPageTemplate pageKey="disclaimerPage" />;
}
