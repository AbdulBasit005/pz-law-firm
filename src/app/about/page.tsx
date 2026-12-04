import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/content/about";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: ABOUT_CONTENT.seo.title,
  description: ABOUT_CONTENT.seo.description,
};

export default function AboutPage() {
  return <AboutClient />;
}
