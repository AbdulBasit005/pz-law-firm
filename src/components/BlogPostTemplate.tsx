"use client";

import Link from "next/link";
import type { BlogPost } from "@/content/posts";
import { BLOG_CATEGORY_LABELS_UR } from "@/content/posts";
import type { PracticeArea } from "@/content/practiceAreas";
import { LEGAL_CONTENT } from "@/content/legal";
import { UI } from "@/content/ui";
import { ArrowRightIcon, FileTextIcon } from "./Icons";
import { RichCopy } from "./RichCopy";
import { BlogCard } from "./BlogCard";
import { useLanguage } from "./LanguageProvider";

interface BlogPostTemplateProps {
  post: BlogPost;
  practiceArea: PracticeArea;
  relatedPost: BlogPost;
}

export function BlogPostTemplate({
  post,
  practiceArea,
  relatedPost,
}: BlogPostTemplateProps) {
  const { language } = useLanguage();
  const isUr = language === "ur";
  const ui = isUr ? UI.ur : UI.en;
  const dir = isUr ? "rtl" : "ltr";
  const categoryLabel = isUr
    ? BLOG_CATEGORY_LABELS_UR[post.category]
    : post.category;
  const practiceName = isUr ? practiceArea.urdu.name : practiceArea.name;

  return (
    <article dir={dir} lang={language}>
      <header className="relative overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="hero-blob -right-10 top-0 h-64 w-64 bg-accent-500/15"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel-strong rounded-[2rem] p-7 sm:p-10">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-600"
            >
              <Link href="/" className="transition-colors hover:text-accent-600">
                {ui.home}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/insights"
                className="transition-colors hover:text-accent-600"
              >
                {ui.insights}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-ink-900">{categoryLabel}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-accent-50 px-3 py-1 font-medium text-accent-700">
                {categoryLabel}
              </span>
              <span className="text-stone-600">{post.readingTime}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-3 text-sm text-stone-600">
              {ui.articlesInEnglishNote}
            </p>

            <dl className="mt-6 grid gap-3 border-t border-surface-200 pt-5 text-xs text-stone-700 sm:grid-cols-3">
              <div>
                <dt className="uppercase tracking-wider text-stone-500">
                  {ui.published}
                </dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <RichCopy text={post.publishedDate} />
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-stone-500">
                  {ui.lastReviewed}
                </dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <RichCopy text={post.lastReviewed} />
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider text-stone-500">
                  {ui.lawCovered}
                </dt>
                <dd className="mt-1 font-medium text-ink-900">
                  {post.lawCovered}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-accent-200 bg-accent-50 p-4 text-xs leading-relaxed text-ink-900">
          <FileTextIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
          <p>
            <RichCopy text={post.placeholderNotice} />
          </p>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-stone-800" dir="ltr" lang="en">
          {post.blocks.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="pt-4 text-2xl font-bold tracking-tight text-ink-900"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "paragraph") {
              return <p key={index}>{block.text}</p>;
            }

            if (block.type === "italicNote") {
              return (
                <p
                  key={index}
                  className="rounded-2xl border-l-4 border-accent-500 bg-white/70 px-4 py-3 text-sm italic text-stone-700"
                >
                  {block.text}
                </p>
              );
            }

            if (block.type === "ul") {
              return (
                <ul
                  key={index}
                  className="list-disc space-y-2 pl-6 text-stone-800 marker:text-accent-500"
                >
                  {block.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              );
            }

            if (block.type === "ol") {
              return (
                <ol
                  key={index}
                  className="list-decimal space-y-2 pl-6 text-stone-800 marker:font-semibold marker:text-ink-900"
                >
                  {block.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ol>
              );
            }

            if (block.type === "table") {
              return (
                <div
                  key={index}
                  className="my-6 overflow-x-auto rounded-2xl border border-surface-200"
                >
                  <table className="min-w-full divide-y divide-surface-200 text-left text-sm">
                    <thead className="bg-ink-900 text-white">
                      <tr>
                        {block.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            scope="col"
                            className="px-4 py-3 font-semibold"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-200 bg-white/80">
                      {block.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            rIdx % 2 === 1 ? "bg-surface-50/70" : "bg-white/80"
                          }
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? "font-medium text-ink-900"
                                  : "text-stone-700"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }

            return null;
          })}
        </div>

        <section
          aria-labelledby="how-we-can-help"
          className="glass-panel-strong mt-12 rounded-[1.75rem] border-l-4 border-l-accent-500 p-6 sm:p-8"
        >
          <h2
            id="how-we-can-help"
            className="text-2xl font-bold tracking-tight text-ink-900"
          >
            {ui.howWeCanHelp}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-700" dir="ltr" lang="en">
            <RichCopy text={post.howWeCanHelp} linkContactPlaceholder />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/practice-areas/${practiceArea.slug}`}
              className="btn-pill inline-flex items-center gap-2 bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-800"
            >
              <span>
                {ui.practiceAreaLabel}: {practiceName}
              </span>
              <ArrowRightIcon
                className={`h-4 w-4 text-accent-300 ${isUr ? "rotate-180" : ""}`}
              />
            </Link>
            <Link
              href={`/contact?service=${encodeURIComponent(practiceArea.slug)}`}
              className="btn-pill inline-flex items-center gap-2 border border-ink-900 bg-white/80 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-white"
            >
              <span>{ui.requestConsultation}</span>
            </Link>
          </div>
        </section>

        <div className="mt-8 space-y-1 border-t border-surface-200 pt-5 text-xs italic text-stone-600">
          <p>
            {isUr
              ? LEGAL_CONTENT.blogPostDisclaimerUr
              : LEGAL_CONTENT.blogPostDisclaimer}
          </p>
          <p>
            {isUr
              ? LEGAL_CONTENT.shortDisclaimerUr
              : LEGAL_CONTENT.shortDisclaimer}
          </p>
        </div>

        <section
          aria-labelledby="related-post-heading"
          className="mt-12 border-t border-surface-200 pt-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="related-post-heading"
              className="text-2xl font-bold tracking-tight text-ink-900"
            >
              {ui.relatedArticle}
            </h2>
            <Link
              href="/insights"
              className="text-sm font-medium text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
            >
              {ui.allInsights}
            </Link>
          </div>
          <div className="mt-5 max-w-xl">
            <BlogCard post={relatedPost} />
          </div>
        </section>
      </div>
    </article>
  );
}
