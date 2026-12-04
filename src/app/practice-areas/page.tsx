import type { Metadata } from "next";
import { PracticeAreasIndexClient } from "@/components/PracticeAreasIndexClient";

export const metadata: Metadata = {
  title: "Practice Areas | Tax and Corporate Law | PZ Law Firm",
  description:
    "Explore income tax, sales tax, company incorporation, business setup, trusts, trademarks and AML compliance services in Islamabad.",
};

export default function PracticeAreasPage() {
  return <PracticeAreasIndexClient />;
}
