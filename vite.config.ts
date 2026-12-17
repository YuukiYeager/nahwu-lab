import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
          if (id.includes('src/data/deepLevel1')) return 'data-deep1';
          if (id.includes('src/data/deepLevel2')) return 'data-deep2';
          if (id.includes('src/data/deepLevel3')) return 'data-deep3';
          if (id.includes('src/data/mughniParticles')) return 'data-mughni';
          if (id.includes('src/data/level1')) return 'data-level1';
          if (id.includes('src/data/level2')) return 'data-level2';
          if (id.includes('src/data/level3')) return 'data-level3';
          if (id.includes('src/data/shamelaLibrary') || id.includes('src/data/khilafIssues')) {
            return 'data-reference';
          }
          return undefined;
        },
      },
    },
  },
});
