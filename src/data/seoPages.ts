import { BRAND_CONFIG, GOBASH_APP_LINKS, GOBASH_HANDLE } from "../config/brand";

export const SITE_ORIGIN = "https://www.gobashinc.com";

export type CategoryRouteSlug =
  | "deals-uganda"
  | "marketplace-uganda"
  | "events-uganda"
  | "gigs-uganda";

export const LEGACY_CATEGORY_REDIRECTS: Record<string, CategoryRouteSlug> = {
  "student-deals-uganda": "deals-uganda",
  "student-marketplace-uganda": "marketplace-uganda",
  "campus-events-uganda": "events-uganda",
  "student-gigs-uganda": "gigs-uganda",
};

export interface CategorySeoPageConfig {
  slug: CategoryRouteSlug;
  path: `/${CategoryRouteSlug}`;
  canonicalUrl: string;
  navLabel: string;
  shortBadge: string;
  feedCategory: "deals" | "products" | "events" | "gigs";
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  appLink: string;
  appCtaLabel: string;
  highlights: {
    title: string;
    description: string;
  }[];
  howToSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  campusZones: string[];
  contributorTitle: string;
  contributorDescription: string;
  contributorCtaLabel: string;
  faqs: {
    q: string;
    a: string;
  }[];
}

export const HOMEPAGE_SEO = {
  title: BRAND_CONFIG.seoTitle,
  metaDescription: BRAND_CONFIG.description,
  canonicalUrl: `${SITE_ORIGIN}/`,
  ogImage: `${SITE_ORIGIN}/og-image.png?v=gobash2026`,
} as const;

export const HOMEPAGE_FAQS = [
  {
    q: `What is ${BRAND_CONFIG.brandName}?`,
    a: BRAND_CONFIG.description,
  },
  {
    q: "Which areas in Uganda are supported?",
    a: "Live across Greater Kampala—including Central, Kololo, Ntinda, Bugolobi, and uni hubs around Makerere, MUBS Nakawa, and Kyambogo—with Entebbe, Mukono, and Mbarara expanding.",
  },
  {
    q: "Are there marketplace fees?",
    a: "No. Personal peer-to-peer listings cost UGX 0 with 0% commission.",
  },
  {
    q: "How do merchants post offers?",
    a: `Click 'Partner with ${BRAND_CONFIG.brandName}' above to register your business details or publish offers directly inside the Web App.`,
  },
  {
    q: `How do I install the full ${BRAND_CONFIG.brandName} App?`,
    a: `Tap 'Install App' anywhere on this site to open ${BRAND_CONFIG.brandName} directly in Google Chrome, then choose Install (or ⋮ → Add to Home screen → Install, not Create shortcut) so it runs full-screen with no browser bar.`,
  },
  {
    q: `How do I contact ${BRAND_CONFIG.brandName}?`,
    a: `Message ${GOBASH_HANDLE} on X, Instagram, TikTok, or Facebook.`,
  },
];

export const CATEGORY_SEO_PAGES: Record<CategoryRouteSlug, CategorySeoPageConfig> = {
  "deals-uganda": {
    slug: "deals-uganda",
    path: "/deals-uganda",
    canonicalUrl: `${SITE_ORIGIN}/deals-uganda`,
    navLabel: "Deals",
    shortBadge: "Deals & Dining",
    feedCategory: "deals",
    title: "GoBash Deals — Local Food & Store Offers in Uganda",
    metaDescription:
      "Explore verified restaurant deals, café combos, and student-friendly local offers across Kampala, Kololo, Ntinda, and Uganda on GoBash.",
    h1: "Local Deals & Dining in Uganda",
    subtitle:
      "Verified meal drops, café combos, and everyday offers for Kampala locals and university students.",
    overviewTitle: "How Local Deals Work",
    overviewParagraphs: [
      "GoBash partners with restaurants, cafés, retail shops, and neighborhood spots across Kampala and Uganda to share real-time verified discounts.",
      "Every deal shows transparent UGX pricing, neighborhood and uni-hub proximity, and instant access in the Web App or installed phone app at zero cost.",
    ],
    appLink: GOBASH_APP_LINKS.deals,
    appCtaLabel: "Open Deals",
    highlights: [
      {
        title: "Meals & Dining",
        description: "Lunch specials and café offers across Central Kampala, Kololo, Ntinda, and Wandegeya.",
      },
      {
        title: "Everyday & Hostel Services",
        description: "Discounts on salons, hostel essentials, laundry, printing, repairs, and daily needs.",
      },
      {
        title: "Verified Merchants",
        description: "Trusted local storefronts with clear pickup neighborhoods.",
      },
    ],
    howToSteps: [
      {
        step: "01",
        title: "Browse Drops",
        detail: "Filter live food and lifestyle offers by Kampala neighborhood or hub.",
      },
      {
        step: "02",
        title: "Check Location",
        detail: "Confirm pickup near Central, Kololo, Ntinda, Bugolobi, or Makerere.",
      },
      {
        step: "03",
        title: "Redeem",
        detail: "Claim in the app and pay the merchant directly on site.",
      },
    ],
    campusZones: [
      "Kampala Central",
      "Kololo & Acacia",
      "Ntinda & Bukoto",
      "Bugolobi & Nakawa",
      "Makerere & Wandegeya",
    ],
    contributorTitle: "Run a Local Business?",
    contributorDescription:
      "Publish flash meal deals or store discounts directly to thousands of local buyers across Uganda.",
    contributorCtaLabel: "Partner as Merchant",
    faqs: [
      {
        q: "Are deals free to claim?",
        a: "Yes. Claiming offers is free—you only pay the merchant upon redemption.",
      },
      {
        q: "How can a business post a deal?",
        a: "Submit a partner request or publish offers directly in the GoBash Web App.",
      },
    ],
  },

  "marketplace-uganda": {
    slug: "marketplace-uganda",
    path: "/marketplace-uganda",
    canonicalUrl: `${SITE_ORIGIN}/marketplace-uganda`,
    navLabel: "Marketplace",
    shortBadge: "0% Fee",
    feedCategory: "products",
    title: "GoBash Marketplace — Buy & Sell in Uganda (0% Fee)",
    metaDescription:
      "Buy and sell phones, laptops, textbooks, and electronics peer-to-peer across Kampala, uni hubs, and Uganda with 0% fees on GoBash.",
    h1: "Direct Marketplace in Uganda",
    subtitle:
      "Buy and sell phones, electronics, fashion, and uni essentials directly with people near you at 0% commission.",
    overviewTitle: "Zero-Fee Local Trading",
    overviewParagraphs: [
      "Connect directly with neighbors and university students nearby so tech gear, fashion, textbooks, and household items stay affordable and easy to inspect in person.",
      "Personal listings carry UGX 0 fees. Meet in busy public malls or city and uni hubs during daylight to inspect items before paying.",
    ],
    appLink: GOBASH_APP_LINKS.marketplace,
    appCtaLabel: "Open Marketplace",
    highlights: [
      {
        title: "UGX 0 Commission",
        description: "List items for free and keep 100% of every sale.",
      },
      {
        title: "Public Meetups",
        description: "Inspect electronics in daylight at central malls and public hubs before paying.",
      },
      {
        title: "Low Data",
        description: "Fast-loading listings optimized for mobile bundles across Uganda.",
      },
    ],
    howToSteps: [
      {
        step: "01",
        title: "Filter Area",
        detail: "Search phones, laptops, home gear, or fashion nearby.",
      },
      {
        step: "02",
        title: "Message Seller",
        detail: "Check specs, photos, and pickup point in the Web App.",
      },
      {
        step: "03",
        title: "Inspect & Pay",
        detail: "Test items in person at a public spot before paying.",
      },
    ],
    campusZones: [
      "Kampala Central",
      "Ntinda & Bukoto",
      "Acacia & Kololo",
      "Nakawa & Bugolobi",
      "Entebbe & Wakiso",
    ],
    contributorTitle: "Selling Gadgets or Gear?",
    contributorDescription:
      "Turn unused electronics, fashion, or gear into cash in minutes on GoBash.",
    contributorCtaLabel: "List an Item",
    faqs: [
      {
        q: "Does GoBash take a cut?",
        a: "No. Personal peer-to-peer listings have UGX 0 listing fees and 0% commission.",
      },
      {
        q: "How do buyers stay safe?",
        a: "Meet at public malls or busy city hubs in daylight and test items thoroughly before paying.",
      },
    ],
  },

  "events-uganda": {
    slug: "events-uganda",
    path: "/events-uganda",
    canonicalUrl: `${SITE_ORIGIN}/events-uganda`,
    navLabel: "Events",
    shortBadge: "Events Calendar",
    feedCategory: "events",
    title: "GoBash Events — Concerts, Shows & Meetups in Uganda",
    metaDescription:
      "Find concerts, live shows, tech meetups, university festivals, and pop-up markets happening across Kampala and Uganda on GoBash.",
    h1: "Live Events & Hubs in Uganda",
    subtitle:
      "Concerts, tech meetups, university festivals, pop-up markets, and sports fixtures in one live feed.",
    overviewTitle: "One Live Events Calendar",
    overviewParagraphs: [
      "Skip scattered flyers and outdated posts—discover verified event dates, venues, and ticket details across Kampala, uni neighborhoods, and Uganda.",
      "Event organizers, venues, and community hosts can publish free or ticketed listings directly in the GoBash Web App.",
    ],
    appLink: GOBASH_APP_LINKS.events,
    appCtaLabel: "Open Events",
    highlights: [
      {
        title: "Music & Nightlife",
        description: "Live concerts, festivals, comedy shows, and rooftop sessions.",
      },
      {
        title: "Tech & Networking",
        description: "Developer meetups, hackathons, startup pitch nights, and workshops.",
      },
      {
        title: "Markets & Sports",
        description: "Weekend pop-up markets, cultural showcases, and sports fixtures.",
      },
    ],
    howToSteps: [
      {
        step: "01",
        title: "Check Dates",
        detail: "Browse events happening this week across Kampala and Entebbe.",
      },
      {
        step: "02",
        title: "RSVP",
        detail: "Confirm venue, entry details, or registration inside the app.",
      },
      {
        step: "03",
        title: "Share",
        detail: "Send clean event links to friends and community groups.",
      },
    ],
    campusZones: [
      "Lugogo & Naguru",
      "Kololo & Nakasero",
      "Kampala Tech Hubs",
      "Makerere & Nakawa",
      "Entebbe Waterfront",
    ],
    contributorTitle: "Hosting an Event or Pop-Up?",
    contributorDescription:
      "Share your concert, workshop, or market so people across Uganda can discover and attend.",
    contributorCtaLabel: "Publish Event",
    faqs: [
      {
        q: "Are community events free to list?",
        a: "Yes. Hosts and organizers can publish free or ticketed listings directly on GoBash.",
      },
      {
        q: "Who can attend listed events?",
        a: "Listings clearly note public entry, age rules, or registration details.",
      },
    ],
  },

  "gigs-uganda": {
    slug: "gigs-uganda",
    path: "/gigs-uganda",
    canonicalUrl: `${SITE_ORIGIN}/gigs-uganda`,
    navLabel: "Gigs",
    shortBadge: "Opportunities",
    feedCategory: "gigs",
    title: "GoBash Gigs — Freelance Work & Jobs in Uganda",
    metaDescription:
      "Browse paid freelance gigs, creative contracts, student internships, and local roles across Kampala and Uganda with zero fees on GoBash.",
    h1: "Gigs & Opportunities in Uganda",
    subtitle:
      "Paid local contracts, freelance services, and flexible roles built for professionals and uni students.",
    overviewTitle: "Flexible Work & Local Talent",
    overviewParagraphs: [
      "GoBash connects businesses and clients across Uganda with vetted short-term contracts, creative projects, student internships, and open roles.",
      "Freelancers offering software engineering, design, photography, video, or consulting can showcase their services directly in the Web App.",
    ],
    appLink: GOBASH_APP_LINKS.opportunities,
    appCtaLabel: "Open Gigs",
    highlights: [
      {
        title: "Paid Contracts",
        description: "Event staffing, field campaigns, content production, and short-term hires.",
      },
      {
        title: "Internships & Part-Time",
        description: "Graduate programs, entry roles, uni internships, and local fellowships.",
      },
      {
        title: "Freelance Showcase",
        description: "Offer coding, design, media production, or consulting directly.",
      },
    ],
    howToSteps: [
      {
        step: "01",
        title: "Browse Roles",
        detail: "Explore live gigs, local roles, and freelance service requests.",
      },
      {
        step: "02",
        title: "Check Scope",
        detail: "Review schedule, location, and compensation before applying.",
      },
      {
        step: "03",
        title: "Apply or Post",
        detail: "Connect directly or showcase your service free in the Web App.",
      },
    ],
    campusZones: [
      "Kampala Central",
      "Kololo & Ntinda",
      "Nakawa & Bugolobi",
      "Remote Uganda",
      "Startups & Agencies",
    ],
    contributorTitle: "Hiring Local Talent or Freelancers?",
    contributorDescription:
      "Reach skilled professionals, creators, and graduates across Uganda for contracts or roles.",
    contributorCtaLabel: "Post Opportunity",
    faqs: [
      {
        q: "Do applicants pay to apply?",
        a: "Never. Legitimate roles on GoBash never charge application fees.",
      },
      {
        q: "Can freelancers post their services?",
        a: "Yes. Showcase coding, design, photography, writing, or consulting free in the app.",
      },
    ],
  },
};

export const CATEGORY_PAGE_LIST: CategorySeoPageConfig[] = [
  CATEGORY_SEO_PAGES["deals-uganda"],
  CATEGORY_SEO_PAGES["marketplace-uganda"],
  CATEGORY_SEO_PAGES["events-uganda"],
  CATEGORY_SEO_PAGES["gigs-uganda"],
];
