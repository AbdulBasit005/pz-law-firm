import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPracticeAreaBySlug, PRACTICE_AREAS } from "@/content/practiceAreas";
import { PracticeAreaTemplate } from "@/components/PracticeAreaTemplate";

interface PracticeAreaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRACTICE_AREAS.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: PracticeAreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) {
    return {
      title: "Practice Area Not Found | PZ Law Firm",
    };
  }
  return {
    title: area.seoTitle,
    description: area.metaDescription,
  };
}

export default async function PracticeAreaDetailPage({
  params,
}: PracticeAreaPageProps) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  return <PracticeAreaTemplate area={area} />;
}
