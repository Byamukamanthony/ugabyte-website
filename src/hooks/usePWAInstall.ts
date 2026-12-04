import { useEffect, useState, useCallback } from "react";
import { UGABYTE_WEB_APP_URL } from "../config/ugabyte";

export type AutomatedInstallOutcome =
  | "chrome_intent"
  | "ios_guide"
  | "launched";

function openTargetInBrowser(href: string, openInNewTab: boolean) {
  if (typeof window === "undefined") return;
  if (openInNewTab) {
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    if (opened) return;
  }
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
  const isChrome =
    /chrome|crios/i.test(ua) &&
    !/edga|edg\/|opr|samsungbrowser|ucbrowser|miuibrowser|duckduckgo|firefox|fxios|huaweibrowser|heytapbrowser|vivobrowser|oppobrowser|yabrowser/i.test(
      ua
    );
  const isInAppWebView =
    /; wv\)|fbav|fban|instagram|tiktok|bytedance|musical_ly|snapchat|whatsapp|line\//i.test(ua);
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

    // On Android inside WebViews or third-party browsers, hand off directly to Google Chrome
    // via Chrome Intent so Chrome opens UgaByte and installs it as a standalone app (not a shortcut).
    if (isTopLevel && isAndroid && !isAndroidGoogleChrome(ua)) {
      const intentUrl = buildAndroidChromeIntentUrl(UGABYTE_WEB_APP_URL);
      openTargetInBrowser(intentUrl, false);
      return "chrome_intent";
    }

    // Inside Chrome or Safari: open the standalone manifest-backed UgaByte app directly.
    openTargetInBrowser(UGABYTE_WEB_APP_URL, true);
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
