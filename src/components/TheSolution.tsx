import React, { useState } from "react";
import {
  MapPin,
  ExternalLink,
  Share2,
  Check,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { LiveFeedPayload, EMPTY_LIVE_FEED } from "../services/liveFeed";
import { UGABYTE_APP_LINKS } from "../config/ugabyte";
import { CategoryRouteSlug, SITE_ORIGIN } from "../data/seoPages";
import { shareUgaByteContent } from "../utils/share";
import topDealImg from "../assets/real/pillar-rolex.jpg";
import topProductImg from "../assets/real/pillar-headphones.jpg";
import topEventImg from "../assets/real/pillar-event-uganda.jpg";
import topGigImg from "../assets/real/pillar-gigs-laptop.jpg";

interface TheSolutionProps {
  onClaimDrop?: () => void;
  onOpenWebApp?: () => void;
  onNavigateCategory?: (slug: CategoryRouteSlug, e?: React.MouseEvent) => void;
  feed?: LiveFeedPayload;
}

interface PillarImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  label: string;
}

const PillarImage: React.FC<PillarImageProps> = ({
  src,
  fallbackSrc,
  alt,
  label,
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1B1B1B] via-[#141414] to-[#080808] flex flex-col items-center justify-center p-4 text-center">
        <MapPin className="w-6 h-6 text-[#cef11c] mb-1.5" />
        <span className="text-xs font-bold text-[#FFFFFF]">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
      loading="lazy"
    />
  );
};

export const TheSolution: React.FC<TheSolutionProps> = ({
  onNavigateCategory,
  feed = EMPTY_LIVE_FEED,
}) => {
  const [sharedKey, setSharedKey] = useState<string | null>(null);

  const featuredDeal = feed.deals[0];
  const topProducts = feed.products.slice(0, 3);
  const featuredEvent = feed.events[0];
  const topGigs = feed.gigs.slice(0, 2);

  const handleShareItem = async (
    key: string,
    title: string,
    text: string,
    slug: CategoryRouteSlug
  ) => {
    const res = await shareUgaByteContent({
      title,
      text,
      url: `${SITE_ORIGIN}/${slug}`,
    });
    if (res === "copied" || res === "shared") {
      setSharedKey(key);
      setTimeout(() => setSharedKey(null), 2500);
    }
  };

  return (
    <section
      className="py-16 sm:py-24 scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]"
      id="features"
    >
      {/* Original Centered Section Header */}
      <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16 space-y-2">
        <span className="text-[11px] font-bold text-[#cef11c] uppercase tracking-widest">
          Campus Ecosystem
        </span>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight text-balance">
          Four Core Pillars
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          Save money, trade safely, attend events, and earn across campus.
        </p>
      </div>

      {/* Organized 2x2 Gallery Exhibition Grid (Clean sharp frames + structured typography underneath) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 sm:gap-y-16 items-start">
        {/* Pillar 01: Deals & Food */}
        <article className="group flex flex-col">
          <div className="overflow-hidden border border-[#242424] bg-[#141414] mb-5">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <PillarImage
                src={featuredDeal?.image || topDealImg}
                fallbackSrc={topDealImg}
                alt={featuredDeal?.title || "Top Campus Meal Drop on UgaByte"}
                label="Student Deals & Campus Food"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-2">
            <span>
              01 <span aria-hidden="true" className="mx-1 opacity-50">·</span> Flash Drops &amp; Food
            </span>
            <span className="text-[#cef11c] font-bold">
              {featuredDeal?.discount || "42% OFF DROP"}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-tight">
              Student Deals &amp; Campus Food
            </h3>
            <span className="text-sm sm:text-base font-extrabold text-[#cef11c] tabular-nums shrink-0">
              {featuredDeal?.price || "UGX 3,500"}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#FFFFFF]/90 font-medium mb-1 truncate">
            {featuredDeal?.title || "Double Rolex & Fresh Passion Juice"} — {featuredDeal?.location || "Kikoni Gate · Makerere"}
          </p>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-5">
            Verified meal drops, café combos, printing discounts, and hostel offers near campus.
          </p>

          <div className="pt-4 border-t border-[#242424] flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href={UGABYTE_APP_LINKS.deals}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#cef11c] pb-0.5 text-xs font-bold text-[#FFFFFF] hover:text-[#cef11c] transition-colors inline-flex items-center gap-1.5"
                title="Claim Deal in UgaByte App"
              >
                <span>View in App</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#cef11c]" />
              </a>
              <button
                type="button"
                onClick={() =>
                  handleShareItem(
                    `deal-${featuredDeal?.id || "top"}`,
                    `${featuredDeal?.title || "Double Rolex & Fresh Passion Juice"} — UgaByte Deal`,
                    `${featuredDeal?.title || "Double Rolex & Fresh Passion Juice"} on UgaByte`,
                    "student-deals-uganda"
                  )
                }
                className="text-[#A1A1AA] hover:text-[#cef11c] transition-colors inline-flex items-center gap-1 text-xs"
                title="Share this deal"
                aria-label="Share this deal"
              >
                {sharedKey === `deal-${featuredDeal?.id || "top"}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#cef11c]" />
                    <span className="text-[#cef11c]">Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <a
              href="/student-deals-uganda"
              onClick={(e) => onNavigateCategory?.("student-deals-uganda", e)}
              className="group/guide text-[#E4E4E7] hover:text-[#cef11c] text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
              <span>Deals Guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/guide:translate-x-0.5" />
            </a>
          </div>
        </article>

        {/* Pillar 02: Peer Marketplace */}
        <article className="group flex flex-col">
          <div className="overflow-hidden border border-[#242424] bg-[#141414] mb-5">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <PillarImage
                src={topProducts[0]?.image || topProductImg}
                fallbackSrc={topProductImg}
                alt={topProducts[0]?.title || "Top Student Listing on UgaByte"}
                label="Zero-Fee Campus Marketplace"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-2">
            <span>
              02 <span aria-hidden="true" className="mx-1 opacity-50">·</span> Zero-Fee Trading
            </span>
            <span className="text-[#cef11c] font-bold">0% Commission</span>
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-tight">
              Peer Marketplace
            </h3>
            <span className="text-sm sm:text-base font-extrabold text-[#cef11c] tabular-nums shrink-0">
              {topProducts[0]?.price || "UGX 85,000"}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#FFFFFF]/90 font-medium mb-1 truncate">
            {topProducts[0]?.title || "Wireless Studio ANC Headphones"} — {topProducts[0]?.location || "Makerere Main Campus"}
          </p>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-5">
            Buy and sell laptops, calculators, books, and hostel gear directly with students near you.
          </p>

          <div className="pt-4 border-t border-[#242424] flex items-center justify-between gap-4">
            <a
              href={UGABYTE_APP_LINKS.marketplace}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#cef11c] pb-0.5 text-xs font-bold text-[#FFFFFF] hover:text-[#cef11c] transition-colors inline-flex items-center gap-1.5"
              title="Browse Marketplace in Web App"
            >
              <span>View in App</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#cef11c]" />
            </a>

            <a
              href="/student-marketplace-uganda"
              onClick={(e) => onNavigateCategory?.("student-marketplace-uganda", e)}
              className="group/guide text-[#E4E4E7] hover:text-[#cef11c] text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
              <span>Market Guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/guide:translate-x-0.5" />
            </a>
          </div>
        </article>

        {/* Pillar 03: Campus Events */}
        <article className="group flex flex-col">
          <div className="overflow-hidden border border-[#242424] bg-[#141414] mb-5">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <PillarImage
                src={featuredEvent?.image || topEventImg}
                fallbackSrc={topEventImg}
                alt={featuredEvent?.title || "Top Campus Event on UgaByte"}
                label="Campus Events & Hubs"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-2">
            <span>
              03 <span aria-hidden="true" className="mx-1 opacity-50">·</span> Campus Events
            </span>
            <span className="text-[#cef11c] font-bold">Verified Schedule</span>
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-tight">
              Campus Events &amp; Hubs
            </h3>
            <span className="text-sm sm:text-base font-extrabold text-[#cef11c] tabular-nums shrink-0">
              {featuredEvent?.price || "FREE ENTRY"}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#FFFFFF]/90 font-medium mb-1 truncate">
            {featuredEvent?.title || "Makerere Tech Hackathon & Demo Day"} —{" "}
            {featuredEvent
              ? `${featuredEvent.location} · ${featuredEvent.time}`
              : "Guild Auditorium · Sat 6:00 PM"}
          </p>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-5">
            Hackathons, career fairs, guild nights, and inter-university sports across Uganda.
          </p>

          <div className="pt-4 border-t border-[#242424] flex items-center justify-between gap-4">
            <a
              href={UGABYTE_APP_LINKS.events}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#cef11c] pb-0.5 text-xs font-bold text-[#FFFFFF] hover:text-[#cef11c] transition-colors inline-flex items-center gap-1.5"
              title="Explore Events in Web App"
            >
              <span>View in App</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#cef11c]" />
            </a>

            <a
              href="/campus-events-uganda"
              onClick={(e) => onNavigateCategory?.("campus-events-uganda", e)}
              className="group/guide text-[#E4E4E7] hover:text-[#cef11c] text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
              <span>Events Guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/guide:translate-x-0.5" />
            </a>
          </div>
        </article>

        {/* Pillar 04: Gigs & Internships */}
        <article className="group flex flex-col">
          <div className="overflow-hidden border border-[#242424] bg-[#141414] mb-5">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <PillarImage
                src={topGigs[0]?.image || topGigImg}
                fallbackSrc={topGigImg}
                alt={topGigs[0]?.title || "Top Campus Gig on UgaByte"}
                label="Student Gigs & Internships"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-2">
            <span>
              04 <span aria-hidden="true" className="mx-1 opacity-50">·</span> Gigs &amp; Freelance
            </span>
            <span className="text-[#cef11c] font-bold">
              {topGigs[0]?.discount || "PAID WORK"}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-tight">
              Gigs &amp; Student Internships
            </h3>
            <span className="text-sm sm:text-base font-extrabold text-[#cef11c] tabular-nums shrink-0">
              {topGigs[0]?.price || "UGX 150,000"}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#FFFFFF]/90 font-medium mb-1 truncate">
            {topGigs[0]?.title || "Campus Brand Identity & Poster Design"} —{" "}
            {topGigs[0]?.location || "Makerere Innovation Hub"}
          </p>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-5">
            Paid campus gigs, freelance student services, and verified internships built for student schedules.
          </p>

          <div className="pt-4 border-t border-[#242424] flex items-center justify-between gap-4">
            <a
              href={UGABYTE_APP_LINKS.opportunities}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#cef11c] pb-0.5 text-xs font-bold text-[#FFFFFF] hover:text-[#cef11c] transition-colors inline-flex items-center gap-1.5"
              title="Explore Gigs in Web App"
            >
              <span>View in App</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#cef11c]" />
            </a>

            <a
              href="/student-gigs-uganda"
              onClick={(e) => onNavigateCategory?.("student-gigs-uganda", e)}
              className="group/guide text-[#E4E4E7] hover:text-[#cef11c] text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
              <span>Gigs Guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/guide:translate-x-0.5" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};
