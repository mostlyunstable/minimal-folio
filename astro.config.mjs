import { defineConfig } from 'astro/config';

// Set SITE_URL when you deploy so canonical + Open Graph URLs are absolute.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});
