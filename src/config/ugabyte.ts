/**
 * Backwards-compatibility shim forwarding to the centralized GoBash brand config.
 * Prefer importing from "../config/brand" in new or updated modules.
 */
export * from "./brand";
export {
  GOBASH_APK_URL as UGABYTE_APK_URL,
  GOBASH_WEB_APP_URL as UGABYTE_WEB_APP_URL,
  GOBASH_APP_LINKS as UGABYTE_APP_LINKS,
  GOBASH_HANDLE as UGABYTE_HANDLE,
  GOBASH_PLATFORMS as UGABYTE_PLATFORMS,
  GOBASH_SOCIALS as UGABYTE_SOCIALS,
  GOBASH_APP_META as UGABYTE_APP_META,
} from "./brand";
