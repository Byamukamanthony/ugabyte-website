import React, { useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Download,
  Share2,
  Check,
  MapPin,
  ShieldCheck,
  Sparkles,
  Store,
  ChevronRight,
} from "lucide-react";
import {
  CategorySeoPageConfig,
  CATEGORY_PAGE_LIST,
  CategoryRouteSlug,
} from "../data/seoPages";
import { LiveFeedPayload, LiveAppListing } from "../services/liveFeed";
import { shareUgaByteContent } from "../utils/share";

interface CategoryHubPageProps {
  page: CategorySeoPageConfig;
  feed: LiveFeedPayload;
  onNavigateHome: (e?: React.MouseEvent) => void;
  onNavigateCategory: (slug: CategoryRouteSlug, e?: React.MouseEvent) => void;
  onInstallApp: (e?: React.MouseEvent) => void;
  onOpenPartnerModal: () => void;
}

export const CategoryHubPage: React.FC<CategoryHubPageProps> = ({
  page,
  feed,
  onNavigateHome,
  onNavigateCategory,
  onInstallApp,
  onOpenPartnerModal,
}) => {
  const [sharedId, setSharedId] = useState<string | null>(null);

  const listings: LiveAppListing[] = feed[page.feedCategory] || [];
  const otherPages = CATEGORY_PAGE_LIST.filter((p) => p.slug !== page.slug);

  const handleSharePage = async () => {
    const res = await shareUgaByteContent({
      title: page.title,
      text: `${page.h1} on UgaByte`,
      url: page.canonicalUrl,
    });
    if (res === "copied" || res === "shared") {
      setSharedId("page");
      setTimeout(() => setSharedId(null), 2500);
    }
  };

  const handleShareListing = async (item: LiveAppListing) => {
    const res = await shareUgaByteContent({
      title: `${item.title} — UgaByte`,
      text: `${item.title} (${item.price}) at ${item.location} on UgaByte`,
      url: page.canonicalUrl,
    });
    if (res === "copied" || res === "shared") {
      setSharedId(item.id);
      setTimeout(() => setSharedId(null), 2500);
    }
  };

  return (
    <div className="pt-24 md:pt-20 pb-12">
      {/* Breadcrumb & Hero Header */}
      <section className="relative overflow-hidden border-b border-[#242424] py-10 sm:py-16">
        <div className="hero-radial-glow absolute -top-24 left-1/2 -translate-x-1/2 w-[300px] sm:w-[600px] h-[260px] bg-[#cef11c]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#A1A1AA] mb-5"
          >
            <a
              href="/"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 hover:text-[#cef11c] font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#cef11c]" />
              <span>Home</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-[#FFFFFF] font-semibold">{page.navLabel}</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 text-[#cef11c] text-[11px] font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{page.shortBadge}</span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-[#FFFFFF] tracking-tight leading-tight max-w-3xl text-balance">
            {page.h1}
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#A1A1AA] max-w-2xl leading-relaxed">
            {page.subtitle}
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              href={page.appLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 min-h-[48px] rounded-full bg-[#cef11c] text-[#080808] text-xs sm:text-[13px] font-black uppercase tracking-wider glow-lime hover:brightness-105 active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <span>{page.appCtaLabel}</span>
              <ExternalLink className="w-4 h-4 stroke-[2.5]" />
            </a>

            <button
              type="button"
              onClick={onInstallApp}
              className="px-6 py-3.5 min-h-[48px] rounded-full bg-[#141414] hover:bg-[#1B1B1B] border border-[#242424] hover:border-[#363636] text-[#FFFFFF] text-xs sm:text-[13px] font-bold tracking-wider active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-[#cef11c]" />
              <span>Install App</span>
            </button>

            <button
              type="button"
              onClick={handleSharePage}
              className="px-4 py-3 min-h-[44px] text-[#E4E4E7] hover:text-[#cef11c] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors active:scale-95"
            >
              {sharedId === "page" ? (
                <>
                  <Check className="w-4 h-4 text-[#cef11c]" />
                  <span className="text-[#cef11c]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-[#cef11c]" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Live Synced Feed Section (Open Editorial Grid) */}
      <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <span className="text-[11px] font-black text-[#cef11c] uppercase tracking-wider">
              Live Feed
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#FFFFFF] mt-1 tracking-tight">
              Live {page.navLabel}
            </h2>
          </div>
          <a
            href={page.appLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#cef11c] hover:underline"
          >
            <span>Open in Web App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {listings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {listings.slice(0, 6).map((item) => (
              <article
                key={item.id}
                className="border-t-2 border-[#242424] hover:border-[#cef11c]/80 pt-4 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#cef11c]">
                      {item.discount || page.navLabel}
                    </span>
                    <span className="text-[#A1A1AA]">{item.time}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#FFFFFF] leading-snug">
                    {item.title}
                  </h3>

                  {item.desc && (
                    <p className="text-xs text-[#A1A1AA] mt-1.5 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  )}

                  <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA] mt-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#242424]/70 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm sm:text-base font-black text-[#cef11c] tabular-nums">
                      {item.price}
                    </div>
                    {item.originalPrice && (
                      <div className="text-[11px] line-through text-[#A1A1AA] tabular-nums">
                        {item.originalPrice}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleShareListing(item)}
                      className="p-2 text-[#A1A1AA] hover:text-[#cef11c] flex items-center justify-center transition-colors"
                      title="Share listing"
                      aria-label={`Share ${item.title}`}
                    >
                      {sharedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-[#cef11c]" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <a
                      href={item.appUrl || page.appLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 min-h-[36px] rounded-full bg-[#cef11c] text-[#080808] text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1 hover:brightness-105 transition-all"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3 stroke-[2.5]" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-6 border-t border-[#242424] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-[#FFFFFF]">
                Live Campus Feed
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-xl leading-relaxed">
                Browse current {page.navLabel.toLowerCase()} or post for free in the Web App.
              </p>
            </div>
            <a
              href={page.appLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 min-h-[44px] rounded-full bg-[#cef11c] text-[#080808] text-xs font-black uppercase tracking-wider shrink-0 inline-flex items-center gap-1.5"
            >
              <span>{page.appCtaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        )}
      </section>

      {/* Deep Educational & Uganda Context Section (De-boxed Editorial Columns) */}
      <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight">
              {page.overviewTitle}
            </h2>
            {page.overviewParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#242424]">
              {page.highlights.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#cef11c]" />
                  <h3 className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="pt-4 border-t-2 border-[#242424]">
              <h3 className="text-sm sm:text-base font-bold text-[#FFFFFF] mb-4">
                Quick Start
              </h3>
              <div className="space-y-4">
                {page.howToSteps.map((s) => (
                  <div key={s.step} className="flex items-start gap-3">
                    <span className="text-sm font-black text-[#cef11c] tabular-nums shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
                        {s.title}
                      </h4>
                      <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#242424]">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#cef11c] mb-3">
                Campus Zones
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#E4E4E7]">
                {page.campusZones.map((zone) => (
                  <li key={zone} className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#cef11c] shrink-0" />
                    <span>{zone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contributor / Merchant CTA + Category FAQs */}
      <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#242424]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4 pt-4 border-t-2 border-[#cef11c]/60">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-[#cef11c] uppercase tracking-wider">
              <Store className="w-3.5 h-3.5" />
              <span>Contribute</span>
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#FFFFFF] tracking-tight">
              {page.contributorTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              {page.contributorDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {page.slug === "student-deals-uganda" ||
              page.slug === "student-gigs-uganda" ? (
                <button
                  type="button"
                  onClick={onOpenPartnerModal}
                  className="px-5 py-3 min-h-[44px] rounded-full bg-[#cef11c] text-[#080808] text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 hover:brightness-105 transition-all"
                >
                  <Store className="w-4 h-4" />
                  <span>{page.contributorCtaLabel}</span>
                </button>
              ) : null}
              <a
                href={page.appLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 min-h-[44px] rounded-full bg-[#141414] border border-[#242424] hover:border-[#cef11c]/50 text-[#FFFFFF] text-xs font-bold inline-flex items-center gap-2 transition-all"
              >
                <span>Web App</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#cef11c]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#FFFFFF] mb-4">
              FAQ
            </h2>
            <div className="border-y border-[#242424] divide-y divide-[#242424]">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="py-4">
                  <h3 className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
                    {faq.q}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Crawlable Internal Cross-Links to Other UgaByte Hubs */}
      <section className="pt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-base sm:text-lg font-extrabold text-[#FFFFFF] mb-6">
          More Hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {otherPages.map((other) => (
            <a
              key={other.slug}
              href={other.path}
              onClick={(e) => onNavigateCategory(other.slug, e)}
              className="pt-4 border-t border-[#242424] hover:border-[#cef11c]/80 transition-colors group block"
            >
              <span className="text-[10px] font-black uppercase tracking-wider text-[#cef11c]">
                {other.shortBadge}
              </span>
              <h3 className="text-sm font-bold text-[#FFFFFF] group-hover:text-[#cef11c] mt-1 transition-colors">
                {other.navLabel} Guide
              </h3>
              <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">
                {other.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
