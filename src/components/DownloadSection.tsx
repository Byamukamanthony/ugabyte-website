import React from "react";
import { BRAND_CONFIG, GOBASH_WEB_APP_URL } from "../config/brand";
import { Download, Globe } from "lucide-react";

interface DownloadSectionProps {
  onInstallApp: (e?: React.MouseEvent) => void;
  onOpenWebApp: (e?: React.MouseEvent) => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  onInstallApp,
  onOpenWebApp,
}) => {
  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]"
      id="download"
    >
      <div className="text-center max-w-xl mx-auto space-y-5">
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-[#D7B050] uppercase tracking-widest">
            Web &amp; Mobile
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight text-balance">
            Get {BRAND_CONFIG.brandName} Anywhere
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
          Open immediately in your browser or install the full <span className="text-[#E4E4E7] font-medium">{BRAND_CONFIG.brandName} App</span> via Google Chrome with no browser bar.
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href={GOBASH_WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpenWebApp}
            className="w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-[#D7B050] text-[#080808] text-sm font-bold tracking-tight glow-gold hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050] order-1"
          >
            <Globe className="w-4 h-4 stroke-[2.25]" />
            <span>Launch Web App</span>
          </a>

          <button
            type="button"
            onClick={onInstallApp}
            className="w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-transparent border border-[#242424] hover:border-[#363636] text-[#FFFFFF] text-sm font-semibold tracking-tight hover:bg-[#1B1B1B] active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050] order-2"
          >
            <Download className="w-4 h-4 text-[#D7B050]" />
            <span>Install App</span>
          </button>
        </div>

        {/* Quiet Platform Metadata */}
        <p className="pt-5 border-t border-[#242424] text-xs text-[#A1A1AA] font-medium max-w-xs mx-auto">
          Web App <span aria-hidden="true">·</span> Android &amp; iOS
        </p>
      </div>
    </section>
  );
};
