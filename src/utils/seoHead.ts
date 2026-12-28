import { BRAND_CONFIG, GOBASH_HANDLE, GOBASH_PLATFORMS, GOBASH_WEB_APP_URL } from "../config/brand";
import { HOMEPAGE_SEO, SITE_ORIGIN } from "../data/seoPages";

export interface SeoFaqItem {
  q: string;
  a: string;
}

export interface SeoHeadOptions {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: string;
  navLabel?: string;
  faqs?: SeoFaqItem[];
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  if (typeof document === "undefined") return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function setAlternateLink(hreflang: string, href: string) {
  if (typeof document === "undefined") return;
  let link = document.head.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${hreflang}"]`
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function setStructuredJsonLd(options: SeoHeadOptions) {
  if (typeof document === "undefined") return;
  const el =
    document.getElementById("gobash-jsonld") ||
    document.getElementById("ugabyte-jsonld");
  if (!el) return;

  const isHome = options.canonicalUrl === `${SITE_ORIGIN}/`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: BRAND_CONFIG.brandName,
      alternateName: ["GoBash Inc", "GoBash Uganda", "gobashinc.com"],
      url: `${SITE_ORIGIN}/`,
      inLanguage: "en-UG",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      description: HOMEPAGE_SEO.metaDescription,
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: BRAND_CONFIG.brandName,
      alternateName: ["GoBash Inc", "GoBash Uganda"],
      url: `${SITE_ORIGIN}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon.png?v=gobash2026`,
        width: 192,
        height: 192,
      },
      image: `${SITE_ORIGIN}/android-chrome-512x512.png?v=gobash2026`,
      areaServed: { "@type": "Country", name: "Uganda" },
      sameAs: GOBASH_PLATFORMS.map((p) => p.url),
    },
  ];

  if (!isHome && options.navLabel) {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${options.canonicalUrl}#webpage`,
      url: options.canonicalUrl,
      name: options.title,
      description: options.description,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": `${SITE_ORIGIN}/#organization` },
      inLanguage: "en-UG",
    });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${options.canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND_CONFIG.brandName, item: `${SITE_ORIGIN}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: options.navLabel,
          item: options.canonicalUrl,
        },
      ],
    });
  } else {
    graph.push({
      "@type": "WebPage",
      "@id": `${SITE_ORIGIN}/#webpage`,
      url: `${SITE_ORIGIN}/`,
      name: options.title,
      description: options.description,
      inLanguage: "en-UG",
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": `${SITE_ORIGIN}/#organization` },
    });
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${SITE_ORIGIN}/#software`,
      name: BRAND_CONFIG.brandName,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web, Android, iOS",
      url: GOBASH_WEB_APP_URL,
      installUrl: GOBASH_WEB_APP_URL,
      softwareVersion: "1.0.0",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      description: HOMEPAGE_SEO.metaDescription,
      offers: { "@type": "Offer", price: "0", priceCurrency: "UGX" },
    });
  }

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${options.canonicalUrl}#faq`,
      mainEntity: options.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  el.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

/**
 * Keeps document title, canonical URL, Open Graph, Twitter Card, robots meta,
 * and Schema.org JSON-LD synchronized during client-side SPA navigation.
 */
export function updateDocumentSeo({
  title,
  description,
  canonicalUrl,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  navLabel,
  faqs,
}: SeoHeadOptions) {
  if (typeof document === "undefined") return;

  document.title = title;
  setCanonicalLink(canonicalUrl);
  setAlternateLink("en-UG", canonicalUrl);
  setAlternateLink("x-default", canonicalUrl);
  setMetaTag("name", "description", description);
  setMetaTag("name", "robots", robots);

  setMetaTag("property", "og:type", "website");
  setMetaTag("property", "og:locale", "en_UG");
  setMetaTag("property", "og:site_name", BRAND_CONFIG.brandName);
  setMetaTag("property", "og:title", title);
  setMetaTag("property", "og:description", description);
  setMetaTag("property", "og:url", canonicalUrl);
  setMetaTag("property", "og:image", HOMEPAGE_SEO.ogImage);
  setMetaTag("property", "og:image:secure_url", HOMEPAGE_SEO.ogImage);
  setMetaTag("property", "og:image:width", "1200");
  setMetaTag("property", "og:image:height", "630");
  setMetaTag("property", "og:image:type", "image/png");
  setMetaTag("property", "og:image:alt", title);

  setMetaTag("name", "twitter:card", "summary_large_image");
  setMetaTag("name", "twitter:site", GOBASH_HANDLE);
  setMetaTag("name", "twitter:creator", GOBASH_HANDLE);
  setMetaTag("name", "twitter:title", title);
  setMetaTag("name", "twitter:description", description);
  setMetaTag("name", "twitter:image", HOMEPAGE_SEO.ogImage);
  setMetaTag("name", "twitter:image:alt", title);

  setStructuredJsonLd({ title, description, canonicalUrl, robots, navLabel, faqs });
}
