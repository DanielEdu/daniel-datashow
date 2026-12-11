// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com',
  integrations: [mdx(), sitemap()],

  // Código con dos temas: el sitio usa el oscuro por defecto (sin cambios para el blog)
  // y la sección /certificaciones cambia a las variables --shiki-light en su tema claro.
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'dark',
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
