import type { Metadata } from "next";
import { HOME_CONTENT } from "@/content/home";
import { buildLegalServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: HOME_CONTENT.seo.title,
  description: HOME_CONTENT.seo.description,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildLegalServiceSchema()} />
      <HomeClient />
    </>
  );
}
