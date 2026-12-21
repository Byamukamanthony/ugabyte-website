import React from "react";
import { BRAND_CONFIG } from "../config/brand";

interface GoBashLogoProps {
  className?: string;
  size?: number | string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
  variant?: "tile" | "symbol";
}

export const GoBashLogo: React.FC<GoBashLogoProps> = ({
  className = "h-8",
  size,
  showWordmark = true,
  wordmarkClassName = "text-xl font-black tracking-tight",
  variant = "tile",
}) => {
  const isSymbol = variant === "symbol";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Supplied GoBash Emblem */}
      <img
        src={isSymbol ? BRAND_CONFIG.symbol : BRAND_CONFIG.logoWebp96}
        srcSet={
          isSymbol
            ? undefined
            : `${BRAND_CONFIG.logoWebp96} 96w, ${BRAND_CONFIG.logoWebp192} 192w, ${BRAND_CONFIG.icon} 192w`
        }
        sizes={isSymbol ? undefined : "40px"}
        width={isSymbol ? 64 : 36}
        height={36}
        alt={BRAND_CONFIG.brandName}
        className={
          isSymbol
            ? "h-full w-auto shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(215,176,80,0.28)]"
            : "h-full w-auto aspect-square shrink-0 object-contain rounded-[22%] ring-1 ring-[#D7B050]/30 drop-shadow-[0_2px_10px_rgba(215,176,80,0.26)]"
        }
        style={size ? { width: size, height: isSymbol ? "auto" : size } : undefined}
        loading="eager"
        decoding="async"
      />

      {/* Official GoBash Wordmark */}
      {showWordmark && (
        <span className={wordmarkClassName}>
          <span className="text-[#FFFFFF]">Go</span>
          <span className="text-[#D7B050] logo-accent">Bash</span>
        </span>
      )}
    </div>
  );
};

// Backwards-compatible alias for any external imports
export const UgaByteLogo = GoBashLogo;
