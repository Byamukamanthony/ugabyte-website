import React, { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { UGABYTE_WEB_APP_URL } from "../config/ugabyte";

interface DownloadToastProps {
  show: boolean;
  mode?: "chrome" | "ios";
  onClose: () => void;
}

export const DownloadToast: React.FC<DownloadToastProps> = ({
  show,
  mode = "chrome",
  onClose,
}) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 6500);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const isIosMode = mode === "ios";

  return (
    <div
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-5 sm:bottom-5 z-50 sm:max-w-xs bg-[#141414] border border-[#cef11c]/40 rounded-2xl p-4 shadow-elegant flex items-start gap-3"
      role="status"
      aria-live="polite"
    >
      <div className="w-8 h-8 rounded-lg bg-[#cef11c] text-[#080808] flex items-center justify-center shrink-0 mt-0.5">
        <Download className="w-4 h-4 stroke-[2.5]" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-bold text-[#FFFFFF]">
            {isIosMode ? "Install Standalone App" : "Install Standalone App in Chrome"}
          </h4>
          <button
            type="button"
            onClick={onClose}
            className="text-[#A1A1AA] hover:text-[#FFFFFF] p-0.5"
            aria-label="Dismiss alert"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-[11px] text-[#A1A1AA] mt-0.5 leading-snug">
          {isIosMode
            ? "In the opened tab, tap Share → Add to Home Screen so UgaByte opens full-screen."
            : "In Chrome on the UgaByte tab, tap Install (or ⋮ → Add to Home screen → Install, not Create shortcut) for a full-screen app."}
        </p>

        <a
          href={UGABYTE_WEB_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#cef11c] font-semibold hover:underline"
        >
          <span>Open UgaByte App</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
