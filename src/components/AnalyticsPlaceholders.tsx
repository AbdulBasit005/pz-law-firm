import Script from "next/script";
import { FIRM_INFO } from "@/content/firm";

/**
 * Google Analytics (GA4) placeholder loader.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.local to activate live tracking.
 * Search Console verification meta tag is configured in src/app/layout.tsx metadata.verification.
 */
export function AnalyticsPlaceholders() {
  const gaId = FIRM_INFO.googleAnalyticsId;
  const isConfigured = Boolean(gaId && gaId !== "G-XXXXXXXXXX");

  if (!isConfigured) {
    return (
      <Script id="ga-placeholder-config" strategy="afterInteractive">
        {`/* Google Analytics placeholder: set NEXT_PUBLIC_GA_MEASUREMENT_ID (currently ${gaId}) to enable GA4. */`}
      </Script>
    );
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
