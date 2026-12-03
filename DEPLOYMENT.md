# Build, publish and restore

## Existing production settings

- Repository: `BehzadErfanian/behzaderfanian`
- Pages source: **Deploy from a branch**, `main`, `/ (root)` (observed 2026-12-03).
- Custom domain: `behzaderfanian.ir`; **Enforce HTTPS** enabled.
- Original production commit: `db5c450a8f78f069aa5df950571f24354a8ccdc1`.
- Backup tag: `pre-v2-2026-12-03` points to the original production commit.
- No DNS or Pages source change is needed for this release.

## Edit and preview

Use Node.js 24 or later. Run `npm ci`, then `npm run dev -- --host 127.0.0.1`.

Content lives in `src/data/site.ts`, bilingual articles in `src/content/fa` and `src/content/en`, page presentation in `src/components/Page.astro`, and shared styles in `src/styles/global.css`. Keep translated slugs aligned. Do not edit generated root HTML directly.

`npm run build` prepares optimized assets and builds static pages in `dist`. `npm run verify` checks generated routes, links, language pairs and WhatsApp message targets. `npm run release` builds, verifies and copies only generated output to the existing root publishing location. Commit the generated output with its source. `.release-files.json` tracks generated files so stale files can be removed safely on subsequent releases. Keep `.nojekyll` and `CNAME` in the publishing output.

GitHub's branch-based Pages build publishes root files. The validation workflow checks builds but does not deploy, change DNS or change hosting settings.

## Content rules

- Professional biography derives from the original site and README.
- Sadr Scales Integration project attribution and technical description derive from its public README, inspected 2026-12-03. Avoid hard-coding changing release status.
- Do not add customer names, dates, numerical outcomes or employer-confidential work without supporting material and publication permission.
- WhatsApp uses the already-public site number. Configure it centrally in `src/data/site.ts`; keep visible contact text in sync.
- No contact form, backend, database, cookies or analytics SDK. WhatsApp clicks cannot establish that a message was sent. Do not claim leads have been recorded.
- New editorial guides are general practical guidance, not customer case studies or claims of measured results.

## Restore

The release retains existing Pages configuration. To undo V2, revert the V2 production commit(s) on `main` and let the existing Pages deployment finish. Prefer `git revert` over rewriting public history. Confirm root `index.html`, `style.css`, the original images, `CNAME` and the publishing settings match the intended baseline. V2 introduces `.nojekyll`; reverting the complete release also removes it. If future work changes Pages settings, restoring files alone will not restore those settings.

After publish/restore, inspect the Pages run, HTTPS, both home pages, one service route, the 404 page, images, sitemap and the WhatsApp draft link. Do not send test messages to the owner.
