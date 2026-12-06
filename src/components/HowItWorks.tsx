import React from "react";
import { Globe, MapPin, Handshake } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01.",
      title: "Open or Install in Seconds",
      desc: "Browse live deals, marketplace items, and events on the Web App or install the full UgaByte app straight to your phone via Google Chrome.",
      meta: "Web App · Android & iOS",
      icon: Globe,
    },
    {
      num: "02.",
      title: "Pick Your Area & Category",
      desc: "Filter meal drops, electronics, concerts, and gigs around Kampala Central, Kololo, Ntinda, Entebbe, Makerere, and MUBS Nakawa.",
      meta: "Localized across Ugandan hubs",
      icon: MapPin,
    },
    {
      num: "03.",
      title: "Claim or Trade Directly",
      desc: "Connect peer-to-peer or redeem merchant offers on site. Meet in busy public spots and inspect items before paying.",
      meta: "UGX 0 commission · Cash or Mobile Money",
      icon: Handshake,
    },
  ];

  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]"
      id="how-it-works"
    >
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16 space-y-2">
        <span className="text-[11px] font-bold text-[#cef11c] uppercase tracking-widest">
          How It Works
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight text-balance">
          From Browser to Local Pickup in Minutes
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          Built for fast, low-data discovery across Ugandan cities and university neighborhoods with zero middleman fees.
        </p>
      </div>

      {/* Unboxed 3-Column Progression with Hairline Top Dividers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="flex flex-col justify-between pt-5 border-t-2 border-[#242424] hover:border-[#cef11c]/80 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#cef11c] tabular-nums tracking-tight">
                    {step.num}
                  </span>
                  <Icon className="w-5 h-5 text-[#cef11c]" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#FFFFFF] mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#242424]/60 text-[11px] text-[#A1A1AA] font-medium">
                {step.meta}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
