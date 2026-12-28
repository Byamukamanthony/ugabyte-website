/**
 * Centralized Brand & Platform Configuration for GoBash.
 * Single source of truth for brand identity, official supplied assets,
 * URLs, Supabase connection, social links, and app metadata.
 */

export const BRAND_CONFIG = {
  brandName: "GoBash",
  shortName: "GoBash",
  tagline: "Your World. One Place.",
  seoTitle: "GoBash — Discover, Shop, Explore.",
  description:
    "GoBash makes it easier to discover great deals, shop products, explore events, find opportunities, and connect with what’s happening around you.",
  logo: "/gobash-icon.png",
  logoWebp96: "/gobash-logo-96.webp",
  logoWebp192: "/gobash-logo-192.webp",
  icon: "/gobash-icon.png",
  symbol: "/gobash-mark.png",
  sourceArtwork: "/assets/aistudio/848F20FD-A77D-4963-918F-B9FA5F5E5378_a51bdced.jpeg",
  favicon: "/favicon.ico",
  ogImage: "/og-image.png",
  themeColorDark: "#080808",
  themeColorLight: "#FAFAF8",
  accentGold: "#D7B050",
  themeStorageKey: "gobash_theme_user",
  legacyThemeStorageKey: "ugabyte_theme_user",
} as const;

export const GOBASH_APK_URL =
  import.meta.env.VITE_GOBASH_APK_URL ||
  import.meta.env.VITE_UGABYTE_APK_URL ||
  "https://app.gobashinc.com/";

export const GOBASH_WEB_APP_URL =
  import.meta.env.VITE_GOBASH_WEB_APP_URL ||
  import.meta.env.VITE_UGABYTE_WEB_APP_URL ||
  "https://app.gobashinc.com/";

const rawBaseAppUrl = (
  import.meta.env.VITE_GOBASH_WEB_APP_URL ||
  import.meta.env.VITE_UGABYTE_WEB_APP_URL ||
  "https://app.gobashinc.com"
).replace(/\/$/, "");

export const GOBASH_APP_LINKS = {
  home: `${rawBaseAppUrl}/`,
  deals: `${rawBaseAppUrl}/campus-deals`,
  marketplace: `${rawBaseAppUrl}/marketplace`,
  events: `${rawBaseAppUrl}/events`,
  opportunities: `${rawBaseAppUrl}/opportunities`,
} as const;

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://kojhndxcclkwrxulwfsk.supabase.co";

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvamhuZHhjY2xrd3J4dWx3ZnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NjAyOTAsImV4cCI6MjA5NjUzNjI5MH0.oNbW4niZFedxsWC6xYFoLMOwJDWAnppeCmvflkCrUCU";

export const GOBASH_HANDLE = "@gobashinc";

export const GOBASH_PLATFORMS = [
  {
    name: "X (Twitter)",
    handle: "@gobashinc",
    url: "https://x.com/gobashinc",
    id: "twitter",
  },
  {
    name: "Instagram",
    handle: "@gobashinc",
    url: "https://instagram.com/gobashinc",
    id: "instagram",
  },
  {
    name: "TikTok",
    handle: "@gobashinc",
    url: "https://tiktok.com/@gobashinc",
    id: "tiktok",
  },
  {
    name: "Facebook",
    handle: "@gobashinc",
    url: "https://facebook.com/gobashinc",
    id: "facebook",
  },
] as const;

export const GOBASH_SOCIALS = {
  twitter: "https://x.com/gobashinc",
  instagram: "https://instagram.com/gobashinc",
  tiktok: "https://tiktok.com/@gobashinc",
  facebook: "https://facebook.com/gobashinc",
} as const;

export const GOBASH_APP_META = {
  fileName: "app-release.apk",
  version: "v1.0.0",
  versionCode: 3,
  fileSize: "6.4 MB",
  fileSizeBytes: 6380243,
  sha256: "fdee5f18c01c6b80e53249113e69080817f9c40d3e8ce5161c81e53dafedbdfe",
  sha1: "4aa556d2f970bd105c99a9d52b9e25044c961009",
  packageName: "co.median.android.mbjrbra",
  targetSdk: "Android 36 (Android 16)",
  minSdk: "Android 26 (Android 8.0+)",
  releaseDate: "October 25, 2026",
  hubs: ["Makerere University (Main & Kikoni)", "MUBS Nakawa", "Kyambogo University"],
  upcomingHubs: ["Uganda Christian University (UCU)", "Mbarara University (MUST)"],
} as const;

export const BRAND_ASSETS = {
  icon: BRAND_CONFIG.icon,
  logo: BRAND_CONFIG.logo,
  symbol: BRAND_CONFIG.symbol,
  logoWebp96: BRAND_CONFIG.logoWebp96,
  logoWebp192: BRAND_CONFIG.logoWebp192,
  sourceArtwork: BRAND_CONFIG.sourceArtwork,
} as const;
