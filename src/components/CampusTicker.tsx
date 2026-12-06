import React from "react";

export const CampusTicker: React.FC = () => {
  const spots = [
    "Kampala Central",
    "Kololo",
    "Ntinda",
    "Makerere",
    "MUBS Nakawa",
    "Kyambogo",
    "Bugolobi",
    "Entebbe",
  ];

  return (
    <div className="w-full border-b border-[#242424] bg-[#0F0F0F] py-3 overflow-hidden select-none relative">
      {/* Edge gradient masks */}
      <div className="ticker-mask-left absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
      <div className="ticker-mask-right absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0F0F0F] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex items-center">
        <div className="overflow-hidden relative flex-1">
          <div className="animate-marquee flex items-center gap-6 sm:gap-8 whitespace-nowrap">
            {[...spots, ...spots, ...spots].map((spot, idx) => (
              <div
                key={`${spot}-${idx}`}
                className="inline-flex items-center gap-6 sm:gap-8 text-xs font-medium tracking-wide text-[#A1A1AA]"
              >
                <span className="text-[#E4E4E7]">{spot}</span>
                <span aria-hidden="true" className="text-[#A1A1AA]/40">
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
