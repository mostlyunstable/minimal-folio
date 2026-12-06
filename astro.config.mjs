import { defineConfig } from 'astro/config';

// The live address, used for canonical and link-preview URLs. SITE_URL overrides it.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.mayankspace.in',
  trailingSlash: 'never', // /work, not /work/ (matches the links)
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});
