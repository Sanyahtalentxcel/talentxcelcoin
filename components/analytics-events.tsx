"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    posthog?: { capture: (event: string, props?: Record<string, unknown>) => void };
  }
}

function capture(event: string, props?: Record<string, unknown>) {
  window.gtag?.("event", event, props);
  window.fbq?.("trackCustom", event, props);
  window.posthog?.capture(event, props);

  const payload = JSON.stringify({
    event,
    source: "client",
    sessionId: getSessionId(),
    path: window.location.pathname,
    ...props
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([payload], { type: "application/json" }));
  } else {
    fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, keepalive: true }).catch(() => undefined);
  }
}

function getSessionId() {
  const key = "talentxcel_session_id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(key, id);
  }
  return id;
}

export function AnalyticsEvents() {
  useEffect(() => {
    const startedAt = Date.now();
    const fired = new Set<string>();

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a");
      const button = target?.closest("button");
      if (link) capture("click_link", { href: link.href, text: link.textContent?.slice(0, 80) });
      if (button) capture("click_button", { text: button.textContent?.slice(0, 80) });
    }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const depth = Math.round((window.scrollY / max) * 100);
      [25, 50, 75, 90].forEach((mark) => {
        const key = `scroll_${mark}`;
        if (depth >= mark && !fired.has(key)) {
          fired.add(key);
          capture("scroll_depth", { depth: mark });
        }
      });
    }

    function onBeforeUnload() {
      capture("engaged_time", { seconds: Math.round((Date.now() - startedAt) / 1000) });
    }

    document.addEventListener("click", onClick);
    document.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("beforeunload", onBeforeUnload);
    capture("page_ready", { path: window.location.pathname, utm: window.location.search });

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, []);

  return null;
}
