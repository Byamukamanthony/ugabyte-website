import React from "react";

interface UgaByteLogoProps {
  className?: string;
  size?: number | string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

export const UgaByteLogo: React.FC<UgaByteLogoProps> = ({
  className = "h-8",
  size,
  showWordmark = true,
  wordmarkClassName = "text-xl font-black tracking-tight",
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Metallic Gold 'U' Emblem */}
      <img
        src="/ugabyte-logo-96.webp"
        srcSet="/ugabyte-logo-96.webp 96w, /ugabyte-logo-192.webp 192w, /ugabyte-icon.png 192w"
        sizes="40px"
        width={36}
        height={36}
        alt="UgaByte Inc."
        className="h-full w-auto aspect-square shrink-0 object-contain rounded-[22%] ring-1 ring-[#D8C84A]/25 drop-shadow-[0_2px_10px_rgba(216,200,74,0.28)]"
        style={size ? { width: size, height: size } : undefined}
        loading="eager"
        decoding="async"
      />

      {/* Brand Name Typography */}
      {showWordmark && (
        <span className={wordmarkClassName}>
          <span className="text-[#FFFFFF]">Uga</span>
          <span className="text-[#D8C84A] logo-accent">Byte</span>
          <span className="text-[#FFFFFF] ml-1">Inc.</span>
        </span>
      )}
    </div>
  );
};
