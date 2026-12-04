import type { Metadata } from "next";
import { LEGAL_CONTENT } from "@/content/legal";
import { LegalPageTemplate } from "@/components/LegalPageTemplate";

export const metadata: Metadata = {
  title: LEGAL_CONTENT.privacyPolicyPage.seo.title,
  description: LEGAL_CONTENT.privacyPolicyPage.seo.description,
};

export default function PrivacyPolicyPage() {
  return <LegalPageTemplate pageKey="privacyPolicyPage" />;
}
