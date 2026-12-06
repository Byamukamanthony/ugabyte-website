import React from "react";
import { ShieldCheck, MapPin, Banknote, Users } from "lucide-react";

export const CampusTrustProof: React.FC = () => {
  const trustStandards = [
    {
      icon: ShieldCheck,
      title: "Verified Local Merchants",
      detail: "Partner restaurants, electronics shops, and local businesses are reviewed before appearing in live deal feeds.",
    },
    {
      icon: MapPin,
      title: "Public Hub Meetups",
      detail: "Recommended daylight handover points at Acacia Mall, Garden City, Ntinda Complex, Makerere Gate, and Kyambogo.",
    },
    {
      icon: Banknote,
      title: "Inspect Before Paying",
      detail: "Buyers inspect electronics, textbooks, fashion, and home items in person before paying Cash or Mobile Money.",
    },
    {
      icon: Users,
      title: "UGX 0 Platform Cut",
      detail: "No listing fees or hidden transaction commissions on peer-to-peer local trades.",
    },
  ];

  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]"
      id="trust"
    >
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16 space-y-2">
        <span className="text-[11px] font-bold text-[#cef11c] uppercase tracking-widest">
          Trust &amp; Safety
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight text-balance">
          Safe Local Trading
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          Clear safety standards for everyday buyers, uni students, and merchants across Uganda.
        </p>
      </div>

      {/* Unboxed Campus Safety Standards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {trustStandards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="pt-5 border-t border-[#242424] flex flex-col gap-2.5"
            >
              <Icon className="w-5 h-5 text-[#cef11c]" />
              <h3 className="text-sm sm:text-base font-bold text-[#FFFFFF] tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
