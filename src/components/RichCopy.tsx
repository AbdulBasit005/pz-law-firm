import Link from "next/link";

interface RichCopyProps {
  text: string;
  tone?: "light" | "dark";
  linkContactPlaceholder?: boolean;
}

/**
 * Renders copy while keeping bracketed items [like this] visibly editable.
 * Optionally turns [contact us] or [Contact us] into a clickable link to /contact.
 */
export function RichCopy({
  text,
  tone = "light",
  linkContactPlaceholder = false,
}: RichCopyProps) {
  const parts = text.split(/(\[[^\]]+\])/g);

  const badgeClass =
    tone === "dark"
      ? "inline-block rounded-md border-b border-dashed border-accent-300/80 bg-white/10 px-1.5 py-0.5 font-medium text-accent-100"
      : "inline-block rounded-md border-b border-dashed border-accent-600/70 bg-accent-50 px-1.5 py-0.5 font-medium text-ink-900";

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("[") && part.endsWith("]")) {
          if (
            linkContactPlaceholder &&
            part.toLowerCase() === "[contact us]"
          ) {
            return (
              <Link
                key={index}
                href="/contact"
                className={`${badgeClass} underline decoration-accent-600/60 underline-offset-4 transition-colors hover:bg-accent-100`}
              >
                {part}
              </Link>
            );
          }
          return (
            <span
              key={index}
              title="Editable placeholder — confirm or replace before publishing"
              className={badgeClass}
            >
              {part}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
