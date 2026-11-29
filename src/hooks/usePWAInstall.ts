import { useEffect, useState, useCallback } from "react";
import { UGABYTE_WEB_APP_URL } from "../config/ugabyte";

export type AutomatedInstallOutcome =
  | "chrome_intent"
  | "ios_guide"
  | "launched";

function triggerLinkNavigation(href: string, openInNewTab: boolean) {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = href;
  if (openInNewTab) {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  }
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function buildAndroidChromeIntentUrl(targetUrl: string): string {
  try {
    const parsed = new URL(targetUrl);
    const hostAndPath = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const scheme = parsed.protocol.replace(":", "") || "https";
    const encodedFallback = encodeURIComponent(targetUrl);
    return `intent://${hostAndPath}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodedFallback};end`;
  } catch {
    return targetUrl;
  }
}

function isAndroidGoogleChrome(ua: string): boolean {
  const isChrome = /chrome/i.test(ua) && !/edga|opr|samsungbrowser|ucbrowser|miuibrowser|duckduckgo/i.test(ua);
  const isInAppWebView = /; wv\)|fbav|fban|instagram|tiktok|bytedance|musical_ly|snapchat|whatsapp|line\//i.test(ua);
  return isChrome && !isInAppWebView;
}

export function usePWAInstall() {
  const triggerAutomatedInstall = useCallback((): AutomatedInstallOutcome => {
    if (typeof window === "undefined") return "launched";

    const isTopLevel = (() => {
      try {
        return window.self === window.top;
      } catch {
        return false;
      }
    })();

    const ua = window.navigator.userAgent || "";
    const isAndroid = /android/i.test(ua);
    const isIOS =
      /iphone|ipad|ipod/i.test(ua) ||
      (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);

    // On Android inside non-Chrome browsers or in-app WebViews (WhatsApp, Instagram, etc.),
    // hand off to Google Chrome via Android Intent so https://ugabyte.vercel.app/ opens in Chrome.
    if (isTopLevel && isAndroid && !isAndroidGoogleChrome(ua)) {
      const intentUrl = buildAndroidChromeIntentUrl(UGABYTE_WEB_APP_URL);
      triggerLinkNavigation(intentUrl, false);
      return "chrome_intent";
    }

    // Already inside Android Google Chrome, Desktop, iOS, or embedded preview:
    // open https://ugabyte.vercel.app/ directly in a browser tab.
    triggerLinkNavigation(UGABYTE_WEB_APP_URL, true);
    return isIOS ? "ios_guide" : "launched";
  }, []);

  return {
    isInstallable: true,
    isInstalled: false,
    triggerAutomatedInstall,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
