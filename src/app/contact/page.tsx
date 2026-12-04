import type { Metadata } from "next";
import { buildLegalServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact PZ Law Firm | Request a Consultation, Islamabad",
  description:
    "Contact PZ Law Firm in I-8 Markaz, Islamabad for income tax, sales tax, company law, trusts or trademark advice.",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildLegalServiceSchema()} />
      <ContactClient />
    </>
  );
}
