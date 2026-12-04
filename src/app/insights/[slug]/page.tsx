import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPostBySlug } from "@/content/posts";
import { getPracticeAreaBySlug, PRACTICE_AREAS } from "@/content/practiceAreas";
import { BlogPostTemplate } from "@/components/BlogPostTemplate";

interface InsightPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: InsightPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | PZ Law Firm" };
  }
  return {
    title: post.seoTitle,
    description: post.metaDescription,
  };
}

export default async function InsightPostPage({
  params,
}: InsightPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const practiceArea =
    getPracticeAreaBySlug(post.practiceAreaSlug) ?? PRACTICE_AREAS[0];
  const relatedPost =
    getPostBySlug(post.relatedPostSlug) ??
    BLOG_POSTS.find((item) => item.slug !== post.slug) ??
    post;

  return (
    <BlogPostTemplate
      post={post}
      practiceArea={practiceArea}
      relatedPost={relatedPost}
    />
  );
}
