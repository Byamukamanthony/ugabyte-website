/**
 * Centralized Configuration for UgaByte Inc.
 * Source of truth for URLs, Supabase connection, social links, and app metadata.
 */

export const UGABYTE_APK_URL =
  import.meta.env.VITE_UGABYTE_APK_URL ||
  "https://ugabyte.vercel.app/";

export const UGABYTE_WEB_APP_URL =
  import.meta.env.VITE_UGABYTE_WEB_APP_URL || "https://ugabyte.vercel.app/";

const rawBaseAppUrl = (
  import.meta.env.VITE_UGABYTE_WEB_APP_URL || "https://ugabyte.vercel.app"
).replace(/\/$/, "");

export const UGABYTE_APP_LINKS = {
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

export const UGABYTE_HANDLE = "@ugabyteinc";

export const UGABYTE_PLATFORMS = [
  {
    name: "X (Twitter)",
    handle: "@ugabyteinc",
    url: "https://x.com/ugabyteinc",
    id: "twitter",
  },
  {
    name: "Instagram",
    handle: "@ugabyteinc",
    url: "https://instagram.com/ugabyteinc",
    id: "instagram",
  },
  {
    name: "TikTok",
    handle: "@ugabyteinc",
    url: "https://tiktok.com/@ugabyteinc",
    id: "tiktok",
  },
  {
    name: "Facebook",
    handle: "@ugabyteinc",
    url: "https://facebook.com/ugabyteinc",
    id: "facebook",
  },
] as const;

export const UGABYTE_SOCIALS = {
  twitter: "https://x.com/ugabyteinc",
  instagram: "https://instagram.com/ugabyteinc",
  tiktok: "https://tiktok.com/@ugabyteinc",
  facebook: "https://facebook.com/ugabyteinc",
} as const;

export const UGABYTE_APP_META = {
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
  icon: "/assets/aistudio/ugabyte_icon_29c10976.png",
  logo: "/assets/aistudio/ugabyte_icon_29c10976.png",
} as const;
