import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pastelguesthouse.co.za',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  vite: {
    css: { devSourcemap: true },
  },
});
