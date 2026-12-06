import { useEffect, useState, useCallback } from "react";
import { UGABYTE_WEB_APP_URL } from "../config/ugabyte";

export type AutomatedInstallOutcome =
  | "chrome_intent"
  | "chrome_android"
  | "chrome_desktop"
  | "ios_guide";

export function buildAndroidChromeIntentUrl(targetUrl: string): string {
  try {
    const parsed = new URL(targetUrl);
    const hostAndPath = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const scheme = parsed.protocol.replace(":", "") || "https";
    const encodedFallback = encodeURIComponent(targetUrl);
    return `intent://${hostAndPath}#Intent;scheme=${scheme};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.android.chrome;S.browser_fallback_url=${encodedFallback};end`;
  } catch {
    return targetUrl;
  }
}

function isAndroidGoogleChrome(ua: string): boolean {
  const isChrome =
    /chrome|crios/i.test(ua) &&
    !/edga|edg\/|opr|samsungbrowser|ucbrowser|miuibrowser|duckduckgo|firefox|fxios|huaweibrowser|heytapbrowser|vivobrowser|oppobrowser|yabrowser|brave/i.test(
      ua
    );
  const isInAppWebView =
    /; wv\)|fbav|fban|instagram|tiktok|bytedance|musical_ly|snapchat|whatsapp|line\/|gsa\//i.test(
      ua
    );
  const launchedFromAndroidApp =
    typeof document !== "undefined" &&
    document.referrer.toLowerCase().startsWith("android-app://");

  return isChrome && !isInAppWebView && !launchedFromAndroidApp;
}

export function detectInstallOutcome(): AutomatedInstallOutcome {
  if (typeof window === "undefined") return "chrome_desktop";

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

  if (isAndroid && !isAndroidGoogleChrome(ua) && isTopLevel) {
    return "chrome_intent";
  }

  if (isIOS) return "ios_guide";
  return isAndroid ? "chrome_android" : "chrome_desktop";
}

export function usePWAInstall() {
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkStandalone = () => {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(standalone);
    };
    checkStandalone();

    const mq = window.matchMedia("(display-mode: standalone)");
    mq.addEventListener?.("change", checkStandalone);
    return () => mq.removeEventListener?.("change", checkStandalone);
  }, []);

  const triggerAutomatedInstall = useCallback((): AutomatedInstallOutcome => {
    return detectInstallOutcome();
  }, []);

  const chromeIntentUrl = buildAndroidChromeIntentUrl(UGABYTE_WEB_APP_URL);

  return {
    isInstallable: true,
    isInstalled,
    chromeIntentUrl,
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
