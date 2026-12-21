import React, { useEffect } from "react";
import { ExternalLink, Smartphone, X, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG, GOBASH_WEB_APP_URL } from "../config/brand";
import { AutomatedInstallOutcome, buildAndroidChromeIntentUrl } from "../hooks/usePWAInstall";

interface DownloadToastProps {
  show: boolean;
  mode?: AutomatedInstallOutcome;
  onClose: () => void;
}

export const DownloadToast: React.FC<DownloadToastProps> = ({
  show,
  mode = "chrome_android",
  onClose,
}) => {
  useEffect(() => {
    if (!show) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [show, onClose]);

  if (!show) return null;

  const isIos = mode === "ios_guide";
  const isDesktop = mode === "chrome_desktop";
  const isAndroid = mode === "chrome_android" || mode === "chrome_intent";
  const useChromeIntent = mode === "chrome_intent";
  const chromeIntentUrl = buildAndroidChromeIntentUrl(GOBASH_WEB_APP_URL);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-[#141414] border border-[#242424] rounded-t-2xl sm:rounded-2xl p-5 sm:p-6 shadow-elegant space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#242424]">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONFIG.logoWebp96}
              alt={BRAND_CONFIG.brandName}
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-contain ring-1 ring-[#D7B050]/40 shrink-0"
            />
            <div>
              <h3
                id="install-guide-title"
                className="text-sm sm:text-base font-bold text-[#FFFFFF] tracking-tight"
              >
                {isIos ? `Install ${BRAND_CONFIG.brandName} on iPhone` : `Install Standalone ${BRAND_CONFIG.brandName} App`}
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D7B050] shrink-0" />
                <span>Opens full-screen · No browser URL bar</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-[#A1A1AA] hover:text-[#FFFFFF] hover:bg-[#1B1B1B] flex items-center justify-center transition-colors shrink-0"
            aria-label="Close install dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIos ? (
          <ol className="space-y-2.5 text-xs text-[#E4E4E7]">
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">1.</span>
              Tap <strong className="text-[#FFFFFF]">Open {BRAND_CONFIG.brandName} in Safari</strong> below.
            </li>
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">2.</span>
              Tap Safari&apos;s <strong className="text-[#FFFFFF]">Share → Add to Home Screen → Add</strong> so {BRAND_CONFIG.brandName} launches as a standalone full-screen app.
            </li>
          </ol>
        ) : isDesktop ? (
          <ol className="space-y-2.5 text-xs text-[#E4E4E7]">
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">1.</span>
              Click <strong className="text-[#FFFFFF]">Continue to Chrome &amp; Install</strong> below to open {BRAND_CONFIG.brandName}.
            </li>
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">2.</span>
              Click <strong className="text-[#FFFFFF]">Install App</strong> in {BRAND_CONFIG.brandName}&apos;s top bar (or Chrome&apos;s{" "}
              <strong className="text-[#FFFFFF]">Install ⊕</strong> icon in the address bar) and confirm{" "}
              <strong className="text-[#FFFFFF]">Install</strong> — never <em>Create shortcut</em>.
            </li>
          </ol>
        ) : (
          <ol className="space-y-2.5 text-xs text-[#E4E4E7]">
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">1.</span>
              Tap <strong className="text-[#FFFFFF]">Continue to Google Chrome</strong> below so {BRAND_CONFIG.brandName} opens directly inside Chrome.
            </li>
            <li className="p-3 rounded-xl bg-[#080808] border border-[#242424] leading-relaxed">
              <span className="font-bold text-[#D7B050] mr-1.5">2.</span>
              Tap <strong className="text-[#FFFFFF]">Install</strong> at the top of {BRAND_CONFIG.brandName} (or Chrome{" "}
              <strong className="text-[#FFFFFF]">⋮ → Add to home screen → Install</strong>, not{" "}
              <em>Create shortcut</em>) to install the real standalone app with no URL bar.
            </li>
          </ol>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
          <a
            href={useChromeIntent ? chromeIntentUrl : GOBASH_WEB_APP_URL}
            target={useChromeIntent ? undefined : "_blank"}
            rel={useChromeIntent ? undefined : "noopener noreferrer"}
            onClick={onClose}
            className="flex-1 px-5 py-3.5 min-h-[46px] rounded-full bg-[#D7B050] text-[#080808] text-xs font-bold tracking-tight glow-gold hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {isAndroid ? (
              <Smartphone className="w-4 h-4 stroke-[2.25]" />
            ) : (
              <ExternalLink className="w-4 h-4 stroke-[2.25]" />
            )}
            <span>
              {isIos
                ? `Open ${BRAND_CONFIG.brandName} in Safari`
                : isAndroid
                ? "Continue to Google Chrome"
                : "Continue to Chrome & Install"}
            </span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 min-h-[44px] rounded-full bg-[#080808] border border-[#242424] hover:border-[#363636] text-[#E4E4E7] text-xs font-semibold transition-all inline-flex items-center justify-center"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
