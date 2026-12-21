import React, { useState, useRef } from "react";
import { BRAND_CONFIG, GOBASH_WEB_APP_URL } from "../config/brand";
import { HOMEPAGE_SEO } from "../data/seoPages";
import { shareGoBashContent } from "../utils/share";
import heroKampalaImg from "../assets/real/hero-kampala-night.webp";
import heroKampalaMobileImg from "../assets/real/hero-kampala-night-sm.webp";
import {
  Download,
  Globe,
  Share2,
  Check,
} from "lucide-react";

interface HeroProps {
  onInstallApp: (e?: React.MouseEvent) => void;
  onOpenWebApp: (e?: React.MouseEvent) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onInstallApp,
  onOpenWebApp,
}) => {
  const [sharedCopied, setSharedCopied] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 42 });
  const sectionRef = useRef<HTMLElement>(null);

  const updateSpotFromCoords = (clientX: number, clientY: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setSpot({ x, y });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    updateSpotFromCoords(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches[0]) {
      updateSpotFromCoords(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleShareGoBash = async () => {
    const res = await shareGoBashContent({
      title: HOMEPAGE_SEO.title,
      text: `${BRAND_CONFIG.brandName} — ${BRAND_CONFIG.tagline} ${BRAND_CONFIG.description}`,
      url: GOBASH_WEB_APP_URL,
    });
    if (res === "copied" || res === "shared") {
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    }
  };

  const maskValue = `radial-gradient(circle 360px at ${spot.x.toFixed(1)}% ${spot.y.toFixed(1)}%, black 0%, black 38%, transparent 74%)`;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      className="photo-band relative min-h-[82vh] sm:min-h-[86vh] flex items-center justify-center overflow-hidden bg-[#080808] border-b border-[#242424] pt-28 md:pt-28 pb-16 sm:pb-24 cursor-crosshair"
    >
      {/* Layer 1: High-Contrast Monochrome Kampala Aerial Photograph */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src={heroKampalaImg}
          srcSet={`${heroKampalaMobileImg} 768w, ${heroKampalaImg} 1280w`}
          sizes="100vw"
          width={1280}
          height={959}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          alt="Aerial twilight skyline of downtown Kampala and illuminated Nakivubo Stadium in Uganda"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center grayscale contrast-125 brightness-[0.5]"
        />
      </div>

      {/* Layer 2: Interactive Cursor-Revealed Full-Color Kampala Spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none transition-[mask-image] duration-75"
        style={{
          maskImage: maskValue,
          WebkitMaskImage: maskValue,
        }}
      >
        <img
          src={heroKampalaImg}
          srcSet={`${heroKampalaMobileImg} 768w, ${heroKampalaImg} 1280w`}
          sizes="100vw"
          width={1280}
          height={959}
          loading="eager"
          decoding="async"
          fetchPriority="low"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center saturate-125 contrast-105 brightness-90"
        />
      </div>

      {/* Layer 3: Editorial Contrast Scrim for Razor-Sharp Type Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-black/70 via-black/42 to-black/82"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.42)_55%,rgba(0,0,0,0.78)_100%)]"
      />

      {/* Main Hero Container */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center w-full">
        {/* Official Standalone GoBash Symbol */}
        <img
          src={BRAND_CONFIG.symbol}
          alt=""
          aria-hidden="true"
          width={140}
          height={80}
          loading="eager"
          decoding="async"
          className="h-12 sm:h-16 w-auto mb-3 sm:mb-4 object-contain drop-shadow-[0_6px_22px_rgba(215,176,80,0.45)] select-none"
        />

        {/* Display Headline */}
        <h1 className="text-[32px] xs:text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#FFFFFF] photo-band-title max-w-3xl mb-4 sm:mb-5 leading-[1.1] sm:leading-[1.06] text-balance">
          <span className="block text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-tight hero-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FAE389] to-[#D7B050] mb-1.5 sm:mb-2 select-none pb-1 sm:pb-2">
            {BRAND_CONFIG.brandName}
          </span>
          Your World.{" "}
          <br className="hidden sm:inline" />
          <span className="hero-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FAE389] to-[#D7B050]">
            One Place.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#E4E4E7] photo-band-muted max-w-lg mx-auto mb-7 sm:mb-9 leading-relaxed px-2">
          {BRAND_CONFIG.description}
        </p>

        {/* Primary & Secondary Action CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-md sm:max-w-none justify-center mb-5 px-2 sm:px-0">
          <a
            href={GOBASH_WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpenWebApp}
            className="w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-[#D7B050] text-[#080808] text-sm font-bold tracking-tight glow-gold hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D7B050]"
          >
            <Globe className="w-4 h-4 stroke-[2.25]" />
            <span>Open Web App</span>
          </a>

          <button
            type="button"
            onClick={onInstallApp}
            title={`Open ${BRAND_CONFIG.brandName} in Google Chrome and install as a standalone app`}
            className="photo-band-btn-secondary w-full sm:w-auto px-7 py-3.5 min-h-[46px] rounded-full bg-black/50 backdrop-blur-sm hover:bg-white/15 border border-white/40 hover:border-white text-[#FFFFFF] text-sm font-semibold tracking-tight active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
          >
            <Download className="w-4 h-4 text-[#D7B050] photo-band-accent" />
            <span>Install App</span>
          </button>
        </div>

        {/* Quiet Share Action */}
        <div className="mb-10 sm:mb-12">
          <button
            type="button"
            onClick={handleShareGoBash}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-[#E4E4E7] photo-band-muted hover:text-[#D7B050] font-medium transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050] rounded"
            title={`Share ${BRAND_CONFIG.brandName}`}
          >
            {sharedCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D7B050] photo-band-accent" />
                <span className="text-[#D7B050] photo-band-accent">Link copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share {BRAND_CONFIG.brandName}</span>
              </>
            )}
          </button>
        </div>

        {/* Clean Architectural Metric Row */}
        <div className="w-full max-w-2xl pt-6 sm:pt-8 border-t border-white/25 photo-band-border grid grid-cols-3 gap-2 sm:gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-3xl font-extrabold text-[#D7B050] photo-band-accent tracking-tight tabular-nums">
              98%
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#E4E4E7] photo-band-muted mt-1">
              Direct Trust
            </span>
          </div>

          <div className="flex flex-col items-center border-x border-white/25 photo-band-border px-2">
            <span className="text-xl sm:text-3xl font-extrabold text-[#FFFFFF] photo-band-title tracking-tight tabular-nums">
              10+ Hubs
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#E4E4E7] photo-band-muted mt-1 truncate max-w-full">
              Kampala · Uni Hubs · Entebbe
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-3xl font-extrabold text-[#D7B050] photo-band-accent tracking-tight tabular-nums">
              UGX 0
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#E4E4E7] photo-band-muted mt-1">
              Listing Fee
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Interactive Hint (Desktop Spotlight Cue) */}
      <div className="hidden sm:block absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60 photo-band-muted">
        Move cursor to reveal color
      </div>
    </section>
  );
};
