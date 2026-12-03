import {copyFile} from 'node:fs/promises';
// Keep the original sitemap URL working for existing search-engine registrations.
await copyFile('dist/sitemap-0.xml','dist/sitemap.xml');
