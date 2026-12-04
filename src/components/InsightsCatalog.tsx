"use client";

import { useState } from "react";
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_LABELS_UR,
  BLOG_POSTS,
  type BlogCategory,
} from "@/content/posts";
import { UI } from "@/content/ui";
import { BlogCard } from "./BlogCard";
import { useLanguage } from "./LanguageProvider";

export function InsightsCatalog() {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  function categoryLabel(category: BlogCategory) {
    return isUr ? BLOG_CATEGORY_LABELS_UR[category] : category;
  }

  return (
    <div className="space-y-8">
      <div
        role="region"
        aria-label={ui.filterByCategory}
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          aria-pressed={selectedCategory === "All"}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            selectedCategory === "All"
              ? "border-ink-900 bg-ink-900 text-white"
              : "border-surface-300 bg-white/80 text-stone-700 hover:border-ink-700 hover:text-ink-900"
          }`}
        >
          {ui.allCategories} ({BLOG_POSTS.length})
        </button>

        {BLOG_CATEGORIES.map((category) => {
          const count = BLOG_POSTS.filter(
            (post) => post.category === category
          ).length;
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-surface-300 bg-white/80 text-stone-700 hover:border-ink-700 hover:text-ink-900"
              }`}
            >
              {categoryLabel(category)} ({count})
            </button>
          );
        })}
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-[1.75rem] border border-dashed border-surface-300 p-8 text-center">
          <p className="text-lg font-bold text-ink-900">
            {ui.noArticlesInCategory}
          </p>
          <p className="mt-2 text-sm text-stone-600">{ui.noArticlesHint}</p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="btn-pill mt-4 bg-ink-900 px-4 py-2 text-xs font-semibold text-white hover:bg-ink-800"
          >
            {ui.viewAllArticles}
          </button>
        </div>
      )}
    </div>
  );
}
