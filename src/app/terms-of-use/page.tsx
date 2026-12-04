import type { Metadata } from "next";
import { LEGAL_CONTENT } from "@/content/legal";
import { LegalPageTemplate } from "@/components/LegalPageTemplate";

export const metadata: Metadata = {
  title: LEGAL_CONTENT.termsPage.seo.title,
  description: LEGAL_CONTENT.termsPage.seo.description,
};

export default function TermsOfUsePage() {
  return <LegalPageTemplate pageKey="termsPage" />;
}
