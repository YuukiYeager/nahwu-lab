import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.svg', 'pwa-192.png', 'pwa-512.png'],
      manifest: {
        name: 'Nahwu Lab — Ensiklopedia Nahwu Interaktif',
        short_name: 'Nahwu Lab',
        description:
          'Belajar Ilmu Nahwu, Sharaf, Kitab Gundul, Khilaf Mazhab, dan I’rab Al-Qur’an interaktif (offline-ready).',
        theme_color: '#4F46E5',
        background_color: '#F8F7F4',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['**/vendor-ocr*.js'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/everyayah\.com\/data\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'quran-qari-audio-cache',
              expiration: {
                maxEntries: 120,
                maxAgeSeconds: 60 * 60 * 24 * 180,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/ts-fsrs')) {
            return 'vendor-fsrs';
          }
          if (id.includes('node_modules/tesseract.js')) {
            return 'vendor-ocr';
          }
          if (id.includes('src/data/arbainNawawi')) return 'data-arbain';
          if (
            id.includes('src/data/arabicRootsLexicon') ||
            id.includes('src/data/alMiftahCases') ||
            id.includes('src/data/gradedStories') ||
            id.includes('src/data/dualPaneTexts') ||
            id.includes('src/data/speedDrillBank') ||
            id.includes('src/data/syawahidPoetry')
          ) {
            return 'data-wave2';
          }
          if (id.includes('src/data/deepLevel1')) return 'data-deep1';
          if (id.includes('src/data/deepLevel2')) return 'data-deep2';
          if (id.includes('src/data/deepLevel3')) return 'data-deep3';
          if (id.includes('src/data/mughniParticles')) return 'data-mughni';
          if (id.includes('src/data/level1')) return 'data-level1';
          if (id.includes('src/data/level2')) return 'data-level2';
          if (id.includes('src/data/level3')) return 'data-level3';
          if (
            id.includes('src/data/soroganTexts') ||
            id.includes('src/data/juzAmmaIrab') ||
            id.includes('src/data/alfiyyahVerses')
          ) {
            return 'data-studio';
          }
          if (id.includes('src/data/shamelaLibrary') || id.includes('src/data/khilafIssues')) {
            return 'data-reference';
          }
          return undefined;
        },
      },
    },
  },
});
