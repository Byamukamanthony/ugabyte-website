import React, { useState, useRef } from "react";
import { ExternalLink, Store } from "lucide-react";
import { UGABYTE_APP_LINKS } from "../config/ugabyte";
import merchantBackdropImg from "../assets/real/merchants-kampala.webp";
import merchantBackdropMobileImg from "../assets/real/merchants-kampala-sm.webp";

interface ForBusinessesProps {
  onOpenPartnerModal?: () => void;
}

export const ForBusinesses: React.FC<ForBusinessesProps> = ({
  onOpenPartnerModal,
}) => {
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setSpot({ x, y });
  };

  const maskValue = `radial-gradient(circle 340px at ${spot.x.toFixed(1)}% ${spot.y.toFixed(1)}%, black 0%, black 36%, transparent 74%)`;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="photo-band relative overflow-hidden py-20 sm:py-28 scroll-mt-20 w-full bg-[#080808] border-b border-[#242424] cursor-crosshair"
      id="sellers"
    >
      {/* Background Photograph Layer 1: High-Contrast Grayscale Kiosk Scene */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={merchantBackdropImg}
          srcSet={`${merchantBackdropMobileImg} 768w, ${merchantBackdropImg} 1200w`}
          sizes="100vw"
          width={1200}
          height={800}
          loading="eager"
          decoding="async"
          fetchPriority="low"
          alt="Local merchants and storefront marketplace in Kampala, Uganda"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center grayscale contrast-125 brightness-[0.4]"
        />
      </div>

      {/* Background Photograph Layer 2: Interactive Cursor Spotlight Color Reveal */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{
          maskImage: maskValue,
          WebkitMaskImage: maskValue,
        }}
      >
        <img
          src={merchantBackdropImg}
          srcSet={`${merchantBackdropMobileImg} 768w, ${merchantBackdropImg} 1200w`}
          sizes="100vw"
          width={1200}
          height={800}
          loading="eager"
          decoding="async"
          fetchPriority="low"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center saturate-125 brightness-75"
        />
      </div>

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-black/75 via-black/55 to-black/85"
      />

      <div className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold text-[#cef11c] photo-band-accent uppercase tracking-widest block">
            Merchants &amp; Sellers
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] photo-band-title tracking-tight leading-tight text-balance">
            Reach 10,000+ Local Buyers.
          </h2>
          <p className="text-xs sm:text-sm text-[#E4E4E7] photo-band-muted max-w-md mx-auto leading-relaxed">
            Connect with everyday shoppers and university students across Kampala, Ntinda, Entebbe, and Makerere with zero middleman cut.
          </p>
        </div>

        {/* Hairline-divided metrics */}
        <div className="grid grid-cols-3 divide-x divide-white/25 photo-band-divide py-4 border-y border-white/25 photo-band-border">
          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#cef11c] photo-band-accent tabular-nums">
              0%
            </div>
            <p className="text-[11px] sm:text-xs text-[#E4E4E7] photo-band-muted mt-1 font-medium">
              Commission
            </p>
          </div>

          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#FFFFFF] photo-band-title tabular-nums">
              2 min
            </div>
            <p className="text-[11px] sm:text-xs text-[#E4E4E7] photo-band-muted mt-1 font-medium">
              Setup
            </p>
          </div>

          <div className="px-2 py-1 text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-[#cef11c] photo-band-accent tabular-nums">
              Direct
            </div>
            <p className="text-[11px] sm:text-xs text-[#E4E4E7] photo-band-muted mt-1 font-medium">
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
            className="photo-band-btn-secondary w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-black/50 backdrop-blur-sm hover:bg-white/15 border border-white/40 hover:border-white text-[#FFFFFF] text-sm font-semibold tracking-tight active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cef11c] inline-flex items-center justify-center gap-2"
            title="Post an offer directly in the UgaByte Web App"
          >
            <span>Post in Web App</span>
            <ExternalLink className="w-4 h-4 text-[#cef11c] photo-band-accent" />
          </a>
        </div>
      </div>
    </section>
  );
};
