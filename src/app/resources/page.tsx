import type { Metadata } from "next";
import { RESOURCES_CONTENT } from "@/content/resources";
import { ResourcesClient } from "@/components/ResourcesClient";

export const metadata: Metadata = {
  title: RESOURCES_CONTENT.seo.title,
  description: RESOURCES_CONTENT.seo.description,
};

export default function ResourcesPage() {
  return <ResourcesClient />;
}
