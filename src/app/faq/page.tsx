import type { Metadata } from "next";
import { FAQ_CONTENT } from "@/content/faq";
import { buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FaqClient } from "@/components/FaqClient";

export const metadata: Metadata = {
  title: FAQ_CONTENT.seo.title,
  description: FAQ_CONTENT.seo.description,
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(FAQ_CONTENT.en.items)} />
      <FaqClient />
    </>
  );
}
