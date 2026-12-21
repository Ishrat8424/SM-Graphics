# SM Graphics 2.0 — focused delivery

Scope: the main improvements from the transformation brief, following the user's request to minimize credits and unnecessary work. No dependencies installed, no agents spawned, no deployment or push.

## Completed checklist
- [x] Inspect repository, logo, data, CSS, dependencies and deployment configuration.
- [x] Baseline production build; preserve pre-existing package-lock.json modification.
- [x] Stronger editorial hero and product discovery CTA; retain logo and brand red.
- [x] Shared native-dialog previews for all 13 services and 12 products.
- [x] Gallery viewer with previous/next buttons and arrow-key support.
- [x] Separate About navigation anchor and four-step How It Works section.
- [x] Mobile menu keyboard loop, Escape dismissal and focus restoration.
- [x] Dialog scroll lock, native focus containment, Escape and trigger focus restoration.
- [x] Skip link, visible focus styles, correctly labelled filter button groups.
- [x] Correct duplicated country code in telephone links; retain encoded WhatsApp enquiries.
- [x] Image failure fallback; label imagery as illustrative.
- [x] Local search title, social text metadata and LocalBusiness structured data using existing repository details.
- [x] Build and focused Chromium regression; desktop/mobile screenshot review.
- [x] Apply brand theme palette (#FFD600 primary yellow, #121212 charcoal black, #F8F7F2 off-white) in CSS variables.
- [x] Product card click opens details popup directly with dynamic customisation form (quantity +/- controls, occasion, product-specific fields, optional delivery date, additional requirements, WhatsApp message generation).
- [x] Extend `customisationFields` in `src/data.js` to cover all 12 products and all 13 services (including Signage & branding).
- [x] Production build verified (`vite build`: 3.57s, JS 430.63 kB / 140.44 kB gzip; CSS 31.27 kB / 7.40 kB gzip).
- [x] Coordinated motion & accessibility upgrade: tab-visibility pause (`html.tab-hidden`), user pause-motion toggle button (`aria-pressed`), pointer-only spotlight glow (`--mx`/`--my`), subtle holographic highlight on featured card, hero slice reveal, button squash & animated underlines, safe-area insets, and reduced-motion guards.

## Design comparison
Before: memories-and-gifts headline, full-bleed stock hero, enquiry-only cards, combined About/Contact navigation, gallery without a viewer.
After: Print/Create/Make it personal headline, arched image frame, reusable previews, separate About anchor, gallery viewing controls, and a four-step enquiry journey. Existing catalogue, filters, search, animations, contact details and Vite base path remain.
Palette retains logo red #c8101e and dark red #9e0b16, ink #111, paper #f7f7f5, white and muted grey. Existing DM Sans and Space Grotesk retained. Responsive boundaries use existing CSS media queries; CSS variables are not usable as media-query breakpoints.

## Actual checks
Baseline build: passed, JS 421.59 kB / 136.94 kB gzip; CSS 24.75 kB / 5.99 kB gzip.
Final build: passed, 1.70 seconds; JS 426.33 kB / 138.99 kB gzip; CSS 29.05 kB / 7.03 kB gzip.
Git diff whitespace check: passed (only repository line-ending warning).
Python Playwright Chromium checks passed: 13/12 catalogue counts, product and service previews, Escape dismissal, trigger focus restoration, apparel filter (5 items), empty search, gallery next image, telephone destinations, mobile menu navigation.
No horizontal overflow at widths 320, 360, 375, 390, 430, 768, 1024, 1440 and 1920. No captured JavaScript page errors. Checks used reduced-motion emulation.
Existing development server reused at http://localhost:5173/SM-Graphics/.
External photographs failed to load during testing; only the two local logo image instances loaded. Fallbacks rendered. External image availability is NOT certified.
Screenshots: artifacts/desktop.png (1440x1000), artifacts/mobile.png (390x844). These show fallback imagery. No before screenshots were captured.
Lighthouse, LCP, CLS, INP and automated WCAG scores were not measured. Full keyboard/screen-reader, contrast, touch swipe and cross-browser audits remain outstanding. Do not infer a WCAG certification from focused checks.

## Files
Modified: src/App.jsx, src/components/Motion.jsx, src/styles.css, index.html.
Created: src/components/QuickView.jsx, artifacts-check.py, artifacts/desktop.png, artifacts/mobile.png, PROJECT_PROGRESS.md.
Existing package-lock.json changes were preserved without editing that file.

## Missing assets and follow-up
Only public/sm-logo.svg existed locally. No product or customer-work photography was available.
Supply approved WebP assets, for example public/images/hero/studio-print-gifts.webp, public/images/products/sublimation-mug.webp, public/images/services/large-format-printing.webp, and public/images/gallery/approved-project-name.webp. Keep existing image URLs until real replacement assets exist. Confirm customer-project publication rights and descriptions.
Confirm deployed domain before canonical, sitemap, robots and absolute social image URLs. Supply a social sharing image and verified hours if desired. Existing map search is an area search, not a verified business pin.
Retained existing decorative motion and dependencies to avoid unrelated refactoring. No swipe feature or modal exit animation added; modal entrance animation respects reduced motion.

## Readiness and running
Core changes are ready for local review. Commercial launch remains conditional on approved imagery and real-device/performance/accessibility review; no claim of meeting Lighthouse targets.
Run: npm install (only if dependencies are absent), npm run dev, then visit the Vite URL with /SM-Graphics/.
Build: npm run build. Preview: npm run preview.
Regression: python artifacts-check.py with the dev server running and Python Playwright available in this environment.
Current phase: focused implementation complete; asset replacement and launch validation pending.
