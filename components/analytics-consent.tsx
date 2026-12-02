"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "jd-analytics-consent";

type Consent = "accepted" | "declined" | null;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

function loadAnalytics() {
  const scriptUrl = process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

  if (!scriptUrl || !domain) return;
  if (document.querySelector("script[data-jd-analytics]")) return;

  const script = document.createElement("script");
  script.defer = true;
  script.src = scriptUrl;
  script.setAttribute("data-domain", domain);
  script.setAttribute("data-jd-analytics", "true");
  document.head.appendChild(script);
}

export function AnalyticsConsent() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL &&
      process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN
  );
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!configured) return;

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted") {
      loadAnalytics();
      setConsent("accepted");
    } else if (stored === "declined") {
      setConsent("declined");
    }

    setReady(true);
  }, [configured]);

  if (!configured || !ready || consent) return null;

  const choose = (value: Exclude<Consent, null>) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
    if (value === "accepted") loadAnalytics();
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-[560px] rounded-xl border border-line bg-surface p-4 shadow-[0_24px_80px_-30px_rgba(18,19,17,0.45)] sm:left-5 sm:right-auto sm:bottom-5 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] leading-relaxed text-muted">
          I use privacy-friendly analytics to understand which pages are useful. You can decline
          and still use the site normally.{" "}
          <Link href="/privacy" className="underline decoration-line underline-offset-2 hover:text-ink">
            Privacy details
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="rounded-full border border-line px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors hover:border-ink"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-ink px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-surface transition-colors hover:bg-cobalt"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export function trackEnquiryConversion() {
  if (typeof window === "undefined") return;
  if (window.localStorage.getItem(STORAGE_KEY) !== "accepted") return;

  window.plausible?.("Enquiry submitted", {
    props: {
      source: "contact_form"
    }
  });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "enquiry_submitted" });
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}
