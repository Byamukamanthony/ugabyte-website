import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = "https://www.gobashinc.com";
const WEB_APP_ORIGIN = "https://app.gobashinc.com";

const ROUTES = [
  {
    slug: "deals-uganda",
    navLabel: "Deals",
    title: "GoBash Deals — Local Food & Store Offers in Uganda",
    description:
      "Explore verified restaurant deals, café combos, and student-friendly local offers across Kampala, Kololo, Ntinda, and Uganda on GoBash.",
    h1: "Local Deals & Dining in Uganda",
    intro:
      "Verified meal drops, café combos, and everyday offers for Kampala locals and university students.",
    paragraphs: [
      "GoBash partners with restaurants, cafés, retail shops, and neighborhood spots across Kampala and Uganda to share real-time verified discounts.",
      "Every deal shows transparent UGX pricing, neighborhood and uni-hub proximity, and instant access in the Web App or installed phone app at zero cost.",
    ],
    bullets: [
      "Lunch specials and café offers across Central Kampala, Kololo, Ntinda, and Wandegeya.",
      "Discounts on salons, hostel essentials, laundry, printing, repairs, and daily needs.",
      "Trusted local storefronts with clear pickup neighborhoods.",
    ],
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
    appUrl: `${WEB_APP_ORIGIN}/campus-deals`,
    appCta: "Open Deals",
  },
  {
    slug: "marketplace-uganda",
    navLabel: "Marketplace",
    title: "GoBash Marketplace — Buy & Sell in Uganda (0% Fee)",
    description:
      "Buy and sell phones, laptops, textbooks, and electronics peer-to-peer across Kampala, uni hubs, and Uganda with 0% fees on GoBash.",
    h1: "Direct Marketplace in Uganda",
    intro:
      "Buy and sell phones, electronics, fashion, and uni essentials directly with people near you at 0% commission.",
    paragraphs: [
      "Connect directly with neighbors and university students nearby so tech gear, fashion, textbooks, and household items stay affordable and easy to inspect in person.",
      "Personal listings carry UGX 0 fees. Meet in busy public malls or city and uni hubs during daylight to inspect items before paying.",
    ],
    bullets: [
      "UGX 0 listing fee and 0% commission on peer-to-peer sales.",
      "Trade phones, laptops, textbooks, audio gear, fashion, and home items.",
      "Daylight meetups at public malls and city or uni hubs across Kampala and Entebbe.",
    ],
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
    appUrl: `${WEB_APP_ORIGIN}/marketplace`,
    appCta: "Open Marketplace",
  },
  {
    slug: "events-uganda",
    navLabel: "Events",
    title: "GoBash Events — Concerts, Shows & Meetups in Uganda",
    description:
      "Find concerts, live shows, tech meetups, university festivals, and pop-up markets happening across Kampala and Uganda on GoBash.",
    h1: "Live Events & Hubs in Uganda",
    intro:
      "Concerts, tech meetups, university festivals, pop-up markets, and sports fixtures in one live feed.",
    paragraphs: [
      "Skip scattered flyers and outdated posts—discover verified event dates, venues, and ticket details across Kampala, uni neighborhoods, and Uganda.",
      "Event organizers, venues, and community hosts can publish free or ticketed listings directly in the GoBash Web App.",
    ],
    bullets: [
      "Live concerts, festivals, comedy shows, and rooftop sessions.",
      "Developer meetups, hackathons, startup pitch nights, and workshops.",
      "Weekend pop-up markets, cultural showcases, and sports fixtures.",
    ],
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
    appUrl: `${WEB_APP_ORIGIN}/events`,
    appCta: "Open Events",
  },
  {
    slug: "gigs-uganda",
    navLabel: "Gigs",
    title: "GoBash Gigs — Freelance Work & Jobs in Uganda",
    description:
      "Browse paid freelance gigs, creative contracts, student internships, and local roles across Kampala and Uganda with zero fees on GoBash.",
    h1: "Gigs & Opportunities in Uganda",
    intro:
      "Paid local contracts, freelance services, and flexible roles built for professionals and uni students.",
    paragraphs: [
      "GoBash connects businesses and clients across Uganda with vetted short-term contracts, creative projects, student internships, and open roles.",
      "Freelancers offering software engineering, design, photography, video, or consulting can showcase their services directly in the Web App.",
    ],
    bullets: [
      "Paid event staffing, field campaigns, content production, and short-term hires.",
      "Graduate programs, entry roles, uni internships, and local fellowships.",
      "Freelance showcase for coding, design, media production, and consulting.",
    ],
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
    appUrl: `${WEB_APP_ORIGIN}/opportunities`,
    appCta: "Open Gigs",
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("Prerender error: dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, "utf8");

for (const route of ROUTES) {
  const canonicalUrl = `${SITE_ORIGIN}/${route.slug}`;
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "GoBash",
        alternateName: ["GoBash Inc", "GoBash Uganda", "gobashinc.com"],
        url: `${SITE_ORIGIN}/`,
        inLanguage: "en-UG",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "GoBash",
        alternateName: ["GoBash Inc", "GoBash Uganda"],
        url: `${SITE_ORIGIN}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/favicon.png?v=gobash2026`,
          width: 192,
          height: 192,
        },
        image: `${SITE_ORIGIN}/android-chrome-512x512.png?v=gobash2026`,
        areaServed: {
          "@type": "Country",
          name: "Uganda",
        },
        sameAs: [
          "https://x.com/gobashinc",
          "https://instagram.com/gobashinc",
          "https://tiktok.com/@gobashinc",
          "https://facebook.com/gobashinc",
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: route.title,
        description: route.description,
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        inLanguage: "en-UG",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "GoBash",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: route.navLabel,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: route.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  const otherLinksHtml = ROUTES.filter((r) => r.slug !== route.slug)
    .map(
      (r) =>
        `<li><a href="/${r.slug}" class="text-[#D7B050] underline">${escapeHtml(r.h1)}</a></li>`
    )
    .join("\n            ");

  const faqsHtml = route.faqs
    .map(
      (f) =>
        `<div><dt class="font-semibold text-white">${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd></div>`
    )
    .join("\n            ");

  const bodyShell = `
      <header class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between border-b border-[#242424]">
        <a href="/" class="text-lg font-black text-white">GoBash</a>
        <nav aria-label="Breadcrumb" class="text-xs text-[#A1A1AA]">
          <a href="/" class="hover:underline">Home</a> / <span>${escapeHtml(route.navLabel)}</span>
        </nav>
      </header>
      <main class="max-w-5xl mx-auto px-4 py-12 space-y-8">
        <article class="space-y-4">
          <h1 class="text-3xl sm:text-5xl font-black text-white">${escapeHtml(route.h1)}</h1>
          <p class="text-base text-[#E4E4E7]">${escapeHtml(route.intro)}</p>
          ${route.paragraphs
            .map((p) => `<p class="text-sm text-[#A1A1AA] leading-relaxed">${escapeHtml(p)}</p>`)
            .join("\n          ")}
          <ul class="list-disc pl-5 space-y-1.5 text-sm text-[#E4E4E7]">
            ${route.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n            ")}
          </ul>
          <div class="pt-4 flex flex-wrap gap-3">
            <a href="${route.appUrl}" class="px-6 py-3 rounded-full bg-[#D7B050] text-[#080808] text-xs font-black uppercase">${escapeHtml(route.appCta)}</a>
            <a href="${WEB_APP_ORIGIN}/" class="px-6 py-3 rounded-full border border-[#242424] text-white text-xs font-bold">Install GoBash App</a>
          </div>
          <section class="pt-6 border-t border-[#242424]">
            <h2 class="text-lg font-bold text-white mb-2">Frequently Asked Questions</h2>
            <dl class="space-y-2.5 text-sm text-[#A1A1AA]">
              ${faqsHtml}
            </dl>
          </section>
        </article>
        <nav aria-label="Related GoBash Uganda Pages" class="pt-6 border-t border-[#242424]">
          <h2 class="text-lg font-bold text-white mb-2">Explore More on GoBash</h2>
          <ul class="space-y-1.5 text-sm">
            <li><a href="/" class="text-[#D7B050] underline">GoBash Home</a></li>
            ${otherLinksHtml}
            <li><a href="/#download" class="text-[#D7B050] underline">Install GoBash App</a></li>
          </ul>
        </nav>
      </main>`;

  let pageHtml = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapedDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en-UG"\s+href="[^"]*"\s*\/?>/,
      `<link rel="alternate" hreflang="en-UG" href="${canonicalUrl}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
      `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapedTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${escapedTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapedTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image:alt" content="${escapedTitle}" />`
    )
    .replace(
      /<script type="application\/ld\+json" id="gobash-jsonld">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" id="gobash-jsonld">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`
    )
    .replace(
      /<div id="root">[\s\S]*<\/div>(\s*(?:<script[^>]*><\/script>\s*)*<\/body>)/,
      `<div id="root">${bodyShell}\n    </div>$1`
    );

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), pageHtml, "utf8");
  console.log(`Pre-rendered static SEO HTML: /${route.slug}/index.html`);
}
