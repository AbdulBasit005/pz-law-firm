import { FIRM_INFO } from "@/content/firm";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50">
      <a
        href={FIRM_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message PZ Law Firm on WhatsApp (${FIRM_INFO.phoneDisplay})`}
        title={`WhatsApp: ${FIRM_INFO.phoneDisplay}`}
        className="btn-pill group inline-flex items-center gap-2.5 border border-white/40 bg-ink-900 px-4 py-3 text-sm font-semibold text-white shadow-soft ring-1 ring-black/10 hover:bg-ink-800"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500/20 text-accent-300 transition-colors group-hover:bg-accent-500/30">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span className="tracking-wide">WhatsApp</span>
      </a>
    </div>
  );
}
