# Build, publish and restore

## Existing production settings

- Repository: `BehzadErfanian/behzaderfanian`
- Pages source: **Deploy from a branch**, `main`, `/ (root)` (observed 2026-12-03).
- Custom domain: `behzaderfanian.ir`; **Enforce HTTPS** enabled.
- Original production commit: `db5c450a8f78f069aa5df950571f24354a8ccdc1`.
- Backup tag: `pre-v2-2026-12-03` points to the original production commit.
- Expansion rollback tag: `pre-portfolio-expansion-2026-12-04` retains the first V2 release before the full project/education expansion.
- No DNS or Pages source change is needed for this release.

## Edit and preview

Use Node.js 24 or later. Run `npm ci`, then `npm run dev -- --host 127.0.0.1`.

Content lives in `src/data/site.ts`, bilingual articles in `src/content/fa` and `src/content/en`, page presentation in `src/components/Page.astro`, and shared styles in `src/styles/global.css`. Keep translated slugs aligned. Do not edit generated root HTML directly.

The expanded project catalog is in `src/data/portfolio.ts`; professional roles, education, courses and grouped skills are in `src/data/career.ts`. The 23 catalog entries include both individual projects and bodies of work, not 23 independently completed commercial deployments. Seven experience areas group the catalog, with three featured cases. All original project URLs remain available; grouped details are accessible without JavaScript.

`npm run build` prepares optimized assets and builds static pages in `dist`. `npm run verify` checks generated routes, links, language pairs and WhatsApp message targets. `npm run release` builds, verifies and copies only generated output to the existing root publishing location. Commit the generated output with its source. `.release-files.json` tracks generated files so stale files can be removed safely on subsequent releases. Keep `.nojekyll` and `CNAME` in the publishing output.

GitHub's branch-based Pages build publishes root files. The validation workflow checks builds but does not deploy, change DNS or change hosting settings.

## Content rules

- Professional biography derives from the original site and README.
- Sadr Scales Integration project attribution and technical description derive from its public README, inspected 2026-12-03. Avoid hard-coding changing release status.
- Do not add customer names, dates, numerical outcomes or employer-confidential work without supporting material and publication permission.
- WhatsApp uses the already-public site number. Configure it centrally in `src/data/site.ts`; keep visible contact text in sync.
- No contact form, backend, database, cookies or analytics SDK. WhatsApp clicks cannot establish that a message was sent. Do not claim leads have been recorded.
- New editorial guides are general practical guidance, not customer case studies or claims of measured results.

## Expanded portfolio provenance

The owner requested a complete project-focused profile including physical product design, PCB design and embedded programming, and explicitly requested GitHub and LinkedIn research. The LinkedIn profile, experience, five education entries, 19 course/certificate entries and skills were inspected through the owner's signed-in browser. Use the explicit role dates rather than conflicting older prose in the profile About section. The owner's later supplied certificates supersede stale LinkedIn education statuses: MBA and the University of Tehran data science course are complete. Only AI master's studies remain listed as ongoing. MBA is a 300-hour executive continuing education program, not an academic master's degree; the Tehran course is 350 hours, with a completion certificate issued 10 March 2025.

GitHub READMEs were reviewed to distinguish products, internal tools, previews and development projects. Public pages summarize business purpose, role and scope only. Private source, protocol layouts, payment frames, credentials, configuration, production records and internal acceptance details are not part of the published content. The empty umbrella repository and the internal repository-management notes are not advertised as delivered projects. Legacy and current SDK work is grouped rather than counted as separate public products.

The SDK image is the owner's public `SadrPosScaleSDK/docs/images/v0.1.5/07-floating-display.png` and is clearly labeled as a historical 0.1.5 screenshot. LinkedIn product-media captions were readable, but their images did not load; no substitute product or PCB photographs have been invented. Some old credential-image links on the profile point to files not present in this repository, so course entries link to the actual LinkedIn certifications section rather than nonexistent local images.

## Restore

The release retains existing Pages configuration. To undo V2, revert the V2 production commit(s) on `main` and let the existing Pages deployment finish. Prefer `git revert` over rewriting public history. Confirm root `index.html`, `style.css`, the original images, `CNAME` and the publishing settings match the intended baseline. V2 introduces `.nojekyll`; reverting the complete release also removes it. If future work changes Pages settings, restoring files alone will not restore those settings.

After publish/restore, inspect the Pages run, HTTPS, both home pages, one service route, the 404 page, images, sitemap and the WhatsApp draft link. Do not send test messages to the owner.

## Supplied certificates (4 December 2026)

Reviewed the owner-supplied MBA Persian/English PDFs, Tehran data science PDF, T-SQL PDF, Mahan digital marketing PDF and six course images. Added T-SQL as the twentieth course; enriched seven existing entries with documented hours, dates and grades where applicable. The two MBA certificates are one program. Ministry wording is scoped to the specific course authorization or institution license stated in each document, not generalized accreditation. Raw scans containing identity data are not included in public assets or Git. Public pages and the printable resume carry professional metadata only.

## Navakhodro CRM case study (December 2026)

The project details and figures (approximately 150 employees, 50+ direct CRM users, 2.5+ years in operation as of December 2026, six lead channels) are owner-reported. The case study describes configuration and process engineering on Ideal CRM, not development of the CRM product itself. Only redacted, approved real screenshots may be added to `public/assets/projects/navakhodro-crm/`. The three expected files are `lead-registration.webp`, `follow-up-dashboard.webp` and `sales-workflow.webp`. The existing release process must be run locally after the assets are in place; do not merge source-only changes or publish incomplete generated output. No workflow or Pages settings changes are required.

## Tozin Sadr PayamGostar experience (December 2026)

The owner described operational use of existing PayamGostar CRM capabilities, customized forms and workflows, product traceability, warranty, after-sales, feedback and automatic transfer of customers, approved quotations and after-sales financial data to Sepidar. Attribute the underlying CRM, form designer, workflow engine and integration capabilities to the vendor; attribute analysis, design of business rules and configuration to the owner. No implementation year, direct user count, independently measured impact or custom connector development is claimed. The four approved-for-review, sanitized gallery filenames under `public/assets/projects/sadr-payamgostar/` are `organizational-forms.webp`, `workflow-designer.webp`, `financial-sync.webp`, `after-sales-form.webp`. Owner must review the redacted screenshots before publishing; no original operational screenshots, IDs, serials, logs or actual customer/service values should be committed. Build and verify locally before publishing.

## Scale product gallery

The five public official product photographs only are allowed, under `public/assets/projects/scale-product-design/`. Run `node scripts/fetch-product-gallery.mjs` explicitly on the owner's computer before the local release. Review every resulting photo and source link; the script does not run during build or CI. If any source is unavailable, obtain the actual official photo in the browser and place the reviewed square 800×800 WebP at the expected path. No internal CAD, mold, prototype, electronics design or production records may be uploaded for this case. Product development roles are owner-reported, official product pages support the public product descriptions only. No quantitative impact is asserted.

## Bespoke operations applications

SadrCosting and SadrProduction public case descriptions are based on their repository README, project status and architecture documentation and project files, plus owner-reported business context. Both directly read Sepidar reference data and maintain independent application databases. Their current main project files target net8.0-windows; the site intentionally uses version-neutral C#/.NET terminology. Do not publish private repository links, actual financial data, schema details or internal documentation. Distinguish operationally exercised features from implemented modules awaiting company acceptance and future roadmap features.

## Software and technology portfolio

Phase 6 public descriptions were expanded from repository README and relevant status/model/architecture documents. Keep source implementation, historical test evidence, published preview, stable releases and actual production acceptance distinct. Public SDK and integration links are retained; do not publish private repository links, security internals, protocol layouts, access information or infrastructure addresses. Navexa main documentation is historical and inconsistent across milestones, so the public description makes no claim about current deployment versions. Existing project routes and the featured Sadr Scales case are unchanged.

## Final acceptance checklist (initial public portfolio)

1. `npm run check` then `npm run release`; confirm 103 pages, 102 canonical URLs in sitemap, bilingual alternatives, unique titles/descriptions, structured data and noindex 404. The legacy sitemap URL and Google verification meta stay unchanged.
2. Preview locally on desktop and mobile (320, 375, 768 and 1280 px recommended), check keyboard navigation, menu, RTL/LTR, all three featured cases and the seven experience areas. Review actual public photos and redacted screenshots. Check the consulting CTA and WhatsApp draft without sending it.
3. Commit source and generated output on the approved branch, merge into main and push; do not edit generated HTML, change DNS or add workflows.
4. Confirm Pages deployment and HTTPS on both language home pages; check sitemap.xml and 404. Measure Lighthouse/Core Web Vitals on the deployed site; investigate real issues rather than claiming an unmeasured score.
5. In the owner's existing Search Console property, check verification, submit or recheck https://behzaderfanian.ir/sitemap.xml, inspect representative FA/EN URLs and monitor indexing. Verification metadata is present but property status and indexed coverage are not established from source. No Analytics SDK or tracking is added without a separate owner decision; WhatsApp remains the sole contact flow.
6. Mark the initial release accepted only after these checks. Keep future content and optimization in ROADMAP rather than creating speculative projects.

### WhatsApp inquiry form

The bilingual inquiry form uses browser-only editable controls and a submit-time message builder. Its sole submitted field is the prepared `text` to the existing WhatsApp number. No account, backend, persistence, analytics or automatic chat send. Without JavaScript the disabled form has a separate working direct WhatsApp link. Acceptance: type Persian/English, multiline text and special characters; continue to WhatsApp and check the draft, without sending it. Check keyboard navigation and mobile. Review privacy wording; WhatsApp receives the prepared text when the user chooses to continue, even before they send a chat message.
