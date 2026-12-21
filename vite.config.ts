import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * Automatically injects <link rel="preload" as="image"> into built HTML for the
 * above-the-fold hero Kampala WebP assets so the browser fetches them immediately
 * before React hydrates.
 */
function heroImagePreloadPlugin(): Plugin {
  return {
    name: 'gobash-hero-image-preload',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const assetFiles = Object.keys(ctx.bundle);
      const desktopHero = assetFiles.find(
        (f) => f.includes('hero-kampala-night-') && !f.includes('hero-kampala-night-sm-') && f.endsWith('.webp')
      );
      const mobileHero = assetFiles.find(
        (f) => f.includes('hero-kampala-night-sm-') && f.endsWith('.webp')
      );
      if (!desktopHero && !mobileHero) return html;

      const href = `/${desktopHero || mobileHero}`;
      const imageSrcSet =
        mobileHero && desktopHero
          ? `/${mobileHero} 768w, /${desktopHero} 1280w`
          : undefined;
      const attrs = [
        'rel="preload"',
        'as="image"',
        'type="image/webp"',
        `href="${href}"`,
        imageSrcSet ? `imagesrcset="${imageSrcSet}" imagesizes="100vw"` : '',
        'fetchpriority="high"',
      ]
        .filter(Boolean)
        .join(' ');

      return html.replace('</head>', `    <link ${attrs} />\n  </head>`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      heroImagePreloadPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: false,
        includeManifestIcons: false,
        workbox: {
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,jpg,jpeg,woff,woff2}'],
          globIgnores: ['**/*.apk', '**/og-image.png', '**/assets/aistudio/**'],
          runtimeCaching: [
            {
              urlPattern: /\/assets\/.*\.(?:webp|png|jpg|jpeg|svg|avif)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gobash-media-cache-v1',
                expiration: {
                  maxEntries: 40,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/@supabase/')) {
              return 'vendor-supabase';
            }
            if (id.includes('node_modules/lucide-react/')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
              return 'vendor-react';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
