import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {DOI_CANONICO, DOI_URL, OSF_PROJETO_URL} from './src/config/doiConfig.ts';

function injectCanonicalDoiPlugin() {
  return {
    name: 'inject-canonical-doi',
    transformIndexHtml(html: string) {
      return html
        .replaceAll('%NOVA_DOI_CANONICO%', DOI_CANONICO)
        .replaceAll('%NOVA_DOI_URL%', DOI_URL)
        .replaceAll('%NOVA_OSF_PROJETO_URL%', OSF_PROJETO_URL);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), injectCanonicalDoiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: false,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
