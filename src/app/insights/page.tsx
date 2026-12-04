import type { Metadata } from "next";
import { InsightsClient } from "@/components/InsightsClient";

export const metadata: Metadata = {
  title: "Insights | Tax & Corporate Law Articles | PZ Law Firm",
  description:
    "Plain-language legal guides on FBR notices, business structures, SECP compliance, trusts and trademark objections in Pakistan.",
};

export default function InsightsPage() {
  return <InsightsClient />;
}
