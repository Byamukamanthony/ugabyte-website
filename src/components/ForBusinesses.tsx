import React from "react";
import { ExternalLink, Store } from "lucide-react";
import { UGABYTE_APP_LINKS } from "../config/ugabyte";

interface ForBusinessesProps {
  onOpenPartnerModal?: () => void;
}

export const ForBusinesses: React.FC<ForBusinessesProps> = ({
  onOpenPartnerModal,
}) => {
  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 w-full bg-[#0F0F0F] border-b border-[#242424]"
      id="sellers"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold text-[#cef11c] uppercase tracking-widest">
            Merchants &amp; Sellers
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight leading-tight text-balance">
            Sell to 10,000+ Students.
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
            Reach students near Makerere, MUBS Nakawa, and Kyambogo directly with zero middleman cut.
          </p>
        </div>

        {/* Hairline-divided metrics directly on the section surface (no card box) */}
        <div className="grid grid-cols-3 divide-x divide-[#242424] py-4 border-y border-[#242424]">
          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#cef11c] tabular-nums">
              0%
            </div>
            <p className="text-[11px] sm:text-xs text-[#A1A1AA] mt-1 font-medium">
              Commission
            </p>
          </div>

          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#FFFFFF] tabular-nums">
              2 min
            </div>
            <p className="text-[11px] sm:text-xs text-[#A1A1AA] mt-1 font-medium">
              Setup
            </p>
          </div>

          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#cef11c] tabular-nums">
              Direct
            </div>
            <p className="text-[11px] sm:text-xs text-[#A1A1AA] mt-1 font-medium">
              Orders
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          {onOpenPartnerModal && (
            <button
              type="button"
              onClick={onOpenPartnerModal}
              className="w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-[#cef11c] text-[#080808] text-sm font-bold tracking-tight glow-lime hover:brightness-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cef11c] inline-flex items-center justify-center gap-2"
              title="Open Merchant Onboarding Form"
            >
              <Store className="w-4 h-4 stroke-[2.25]" />
              <span>Partner with UgaByte</span>
            </button>
          )}

          <a
            href={`${UGABYTE_APP_LINKS.marketplace}#add`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-transparent hover:bg-[#1B1B1B] border border-[#242424] hover:border-[#363636] text-[#FFFFFF] text-sm font-semibold tracking-tight active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cef11c] inline-flex items-center justify-center gap-2"
            title="Post an offer directly in the UgaByte Web App"
          >
            <span>Post in Web App</span>
            <ExternalLink className="w-4 h-4 text-[#cef11c]" />
          </a>
        </div>
      </div>
    </section>
  );
};
