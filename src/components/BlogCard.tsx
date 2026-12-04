"use client";

import Link from "next/link";
import type { BlogPost } from "@/content/posts";
import { BLOG_CATEGORY_LABELS_UR } from "@/content/posts";
import { UI } from "@/content/ui";
import { ArrowRightIcon } from "./Icons";
import { RichCopy } from "./RichCopy";
import { useLanguage } from "./LanguageProvider";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;
  const categoryLabel = isUr
    ? BLOG_CATEGORY_LABELS_UR[post.category]
    : post.category;

  return (
    <article className="glass-panel-strong flex flex-col justify-between rounded-[1.75rem] p-6 transition-transform hover:-translate-y-0.5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-accent-50 px-3 py-1 font-medium text-accent-700">
            {categoryLabel}
          </span>
          <span className="text-stone-600">{post.readingTime}</span>
        </div>

        <h3 className="mt-4 text-xl font-bold leading-snug text-ink-900">
          <Link
            href={`/insights/${post.slug}`}
            className="transition-colors hover:text-accent-600"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-700">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-6 space-y-3 border-t border-surface-200 pt-4">
        <p className="text-xs text-stone-600">
          <span className="font-medium text-stone-700">{ui.lawCovered}:</span>{" "}
          {post.lawCovered}
        </p>
        <div className="flex items-center justify-between text-xs text-stone-600">
          <span>
            {ui.lastReviewed}: <RichCopy text={post.lastReviewed} />
          </span>
          <Link
            href={`/insights/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-ink-900 transition-colors hover:text-accent-600"
          >
            <span>{ui.readArticle}</span>
            <ArrowRightIcon
              className={`h-3.5 w-3.5 text-accent-500 ${isUr ? "rotate-180" : ""}`}
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
