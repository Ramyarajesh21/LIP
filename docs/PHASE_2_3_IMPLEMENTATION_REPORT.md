# LIVE IN PEACE GLOBAL — Phase 2.3 implementation report

28 December 2026 · **PARTIAL PASS**

The shared foundation, three missing H1s, three carried overflow corrections and production build passed the checks below. Small deep-gold text on white remains a contrast concern. Tamil Home needs visual approval for increased line spacing. No route, locale logic, copy, media, animation definitions, dependency, SEO or backend changes. Phase 2.4 has not started.

## Architecture and integration

Extended the existing tokens.css → site.css/global.css cascade and CSS Modules. No framework or parallel theme. The audit sections B and F informed the baseline and integration. Phase 2.1 responsive exceptions and Phase 2.2 URL language state remain in place.

All 30 page implementations receive the shared document font, locale rules, focus treatment and layout shell. Integration depth varies by role. Home uses the original responsive display and section hierarchy. About uses the editorial page scale and corrected headings. Human Development uses shared width and Tamil fallbacks. Programmes uses shared display, wrapping and shell isolation. Get Involved uses shared widths, type and card primitives. Contact uses the shared display and palette. Learning Centre and Global Vision retain specialised layouts with shared tokens and document rules. The route table and shared React header and footer were retained.

### Type inventory

CSS properties below use the indicated prefixes.

| Role | Token and reference |
|---|---|
| Display | --type-display clamp(2.9rem, 4.15vw, 4.5rem), --type-display-tablet and --type-display-mobile preserve Home overrides |
| Page and section | --type-page 1.95–3.4rem, --type-section 2–3.1rem, --type-section-large 2–3.25rem |
| Subsection and card | --type-subsection 1.45–1.85rem, --type-card 1.2rem |
| Lead, paragraph, small | --type-lead 1.1–1.5rem, --type-body .96rem, --type-small .82rem |
| Labels | --type-eyebrow .72rem, --type-button .87rem, --type-nav .61–.74rem, --type-footer .75rem, --type-label .79rem |
| Weights | --weight-heading 600, --weight-strong 700, --weight-action 800 |
| Leading | --leading-display .97, --leading-section 1.06, --leading-card 1.12, --leading-body 1.65 |
| Tracking | --tracking-display −.038em, --tracking-section −.035em, --tracking-heading −.025em, --tracking-eyebrow .24em |

English uses Iowan Old Style, Palatino Linotype, Book Antiqua, Georgia, serif and Inter, Segoe UI, Arial, sans-serif. The Georgia editorial token preserves local secondary treatments. The existing LocaleProvider sets HTML lang. Tamil adds local Noto Sans Tamil, Nirmala UI, Latha and generic sans-serif fallbacks after Latin faces, normalises heading tracking and allows emergency wrapping. Tamil display, heading and reading leading tokens are 1.3, 1.5 and 1.8. Some modules retain specific leading. Chrome reported Nirmala UI Bold for 46 glyphs on the Tamil Home H1. No fonts were downloaded. Other operating systems were not tested.

### Layout, palette and components

- --container 1320px, --container-reading 780px, --container-compact 1160px, --container-wide 1440px. Shared .page-container, .reading-container, .wide-container, .full-bleed and .split-content utilities. Full and wide measures use --content-width and --wide-width. Standard gutter 1.5rem across breakpoints, compact 1rem where required.
- --section-pad clamp(4.5rem, 7vw, 7rem), --section-pad-mobile 3.7rem, --heading-gap .9rem, --paragraph-gap 1rem, --grid-gap 1.5rem, --card-pad 1.05rem 3.1rem 1.2rem 1.1rem for the framework card, --cta-gap 1.6rem and --split-gap 2–5rem.
- Reused navy #17324D, #08253B, #244C68, greens #398A3B, #23672E, #EDF4EC, golds #C6A15B, #A67820, #E8B94D, ivory #F7F8F5, text #182536, muted #586471 and border #E4E5DF. Added gold hover #F2CB67 and footer #041D30 / #D2DCE2.
- Primary, outline, text link, card border, focus ring, 1.5rem icon and .2s action tokens complement the existing 180ms transition, radii 10/18/999px and card/elevated shadows 0 8px 24px at 8% and 0 16px 38px at 10%.
- Calculated solid-colour contrast against white for text 15.48:1, muted 6.04:1, navy 13.13:1 and dark green 6.88:1. Deep navy on bright gold 8.58:1. Footer pair 12.32:1. Deep gold on white is 3.94:1, below 4.5:1 for small regular text. Preserved approved Home colours. Review eyebrow use on light surfaces. No blanket contrast claim for image overlays, gradients or interactive states.

## Measurements and verification

Headless local Chrome via Node DevTools protocol against Vite development server, 900px height, reduced motion. Widths 1920, 1440, 1280, 1024, 768, 390, 375 and 320 CSS px. Captured pre-edit baseline. Used 1280 for the 59-entry sweep, including aliases and three redirects, and eight widths for targeted pages. The sweep preceded final targeted refinements. Affected implementations were rechecked separately. No claim of a complete route × language × width matrix.

| Check | Evidence |
|---|---|
| Home English | H1 unchanged 59.76/53.76/39px at 1440/768/390. At 1440 lead 22.32, description 15.36, section H2 43.2, card H3 19.2, eyebrow 11.52px. These match the historical type references. First viewport PNG hashes matched before and after at 1440 and 390. Body height and sampled type/padding unchanged across eight widths. |
| Layout differences | Home left offset 52.5px at 1440 with 15px scrollbar, equivalent to 60px without scrollbar. Mobile 24px. Welcome top padding 79.2px at 1440 and 41.6px at 390 uses its own rule. Header retains wider 1440px measure. |
| Home Tamil | At 1440 H1 size stayed 59.76px, leading 57.97 → 77.69px. Body height 6833 → 7103px. No document overflow or journey heading regression in the eight-width checks. Tamil is not pixel-identical. |
| Display adoption | At 1280 before edits Teachers 67.2px, Communities 64px, Clubs 66.56px, Educators 65.28px, Volunteers 66.56px, Founder 69.12px, Contact 71.68px, Membership 76.8px. All eight now use 53.12px at 1280 and 59.76px/600 at 1440. Bilingual checks across eight widths included Membership. Mobile module overrides retained. |
| Heading structure | Roadmap, Transparency & Governance and Impact went from zero to one H1. Subordinate levels promoted with matching selectors. At 1440 titles stayed 54.4px and all three document heights matched baseline. All 59 entries rendered one H1. |
| Shell | Teachers and Healthcare inherited 26.4px line height before isolation. English footer height 317.625 → 314.234px at 1280. Sampled font, tracking, line height and dimensions matched within each language across all 59 entries, including Contact and Membership. Tamil footer 328.5px. |
| Tamil Get Involved | 1280 baseline 11 articles, one paragraph and one H3 exceeded client width by 3–26px. After shared wrapping and flex child constraints, zero excess above 1px. Standardised 1360px wrap to 1320px. |
| English Recognition | 320 H2 8 → 0px excess with targeted tracking and wrapping. At 768 three process cards had 9px excess each, now zero. Right-pointing decorative arrows belong to receiving cards. Preserved vertical mobile arrows. |
| Additional wrapping | Corporates H3 at 1280, Teachers Tamil model paragraphs at 768/1024, Communities focus card and Volunteers closing heading at 320 corrected and rechecked. |
| Navigation | All 59 entries loaded and switched language both ways. Four return checks missed the initial 120ms wait and passed with 850ms. Home dropdown expanded and hero slide 2 reported pressed. No exhaustive interaction, form submission, history, keyboard, production hosting or SEO test. |
| Build | PASS. One npm.cmd run build -- --outDir with fresh temporary output, 13.13s. Existing Vite warning above 500kB, main bundle 1638.71kB. Git diff --check passed with Windows line-ending warnings. |

No positive document width excess in the sweep. Targeted checks sampled main H1–H3, paragraphs and articles for internal excess, clipped height and adjacent text box intersections. Roadmap initially flagged a 3px intersection during an invisible reveal. Settled checks at eight widths cleared it. Home's visually hidden Why heading and deliberate English display spans exceed their own narrow boxes as before. No new overflow hiding added. Measurements do not establish full glyph, animation, diagram, card or device coverage.

## Decisions and exceptions

Kept separate wide navigation, editorial and compact measures, artwork palettes, diagrams, certificates, portrait composition, mobile card exceptions and local secondary typography. Used the Home desktop scale on eight audit examples and preserved their composition and mobile overrides. Chose a distinct Tamil display rhythm to improve readability. Reused installed Chrome and temporary tooling without installing packages. No modifications to prior reports.

## Outstanding translation register

- Home body, journey and community copy. About invitations. Programme headings and introductions.
- Communities purpose, summaries, participation, impact and closing copy.
- Shared navigation, footer, accessibility labels, Back to top, form, validation and image labels still need approved equivalents or review.

No translations added. Publication remains dependent on approved copy.

## Phase 2.4 readiness

The foundation is available for review. Confirm Tamil Home spacing and the light-surface gold treatment before visual sign-off. Phase 2.4 requires separate approval.

## Exact modified files
- frontend/src/pages/About/AboutPage.module.css
- frontend/src/pages/About/sections/FounderMessage.module.css
- frontend/src/pages/About/sections/Governance.jsx
- frontend/src/pages/About/sections/Governance.module.css
- frontend/src/pages/About/sections/Impact.jsx
- frontend/src/pages/About/sections/Impact.module.css
- frontend/src/pages/About/sections/Roadmap.jsx
- frontend/src/pages/About/sections/Roadmap.module.css
- frontend/src/pages/Contact/ContactPage.module.css
- frontend/src/pages/GetInvolved/GetInvolvedPage.module.css
- frontend/src/pages/GetInvolved/MembershipPage.module.css
- frontend/src/pages/GetInvolved/PartnershipsPage.module.css
- frontend/src/pages/GetInvolved/RecognitionPage.module.css
- frontend/src/pages/GlobalVision/FutureCivilization.module.css
- frontend/src/pages/GlobalVision/GlobalMovement.module.css
- frontend/src/pages/GlobalVision/HumanityPeace.module.css
- frontend/src/pages/Home/HomePage.module.css
- frontend/src/pages/HumanDevelopment/HumanDevelopmentPage.module.css
- frontend/src/pages/LearningCentre/LearningResources.module.css
- frontend/src/pages/Programmes/ClubPage.module.css
- frontend/src/pages/Programmes/CommunitiesPage.module.css
- frontend/src/pages/Programmes/CorporatesPage.module.css
- frontend/src/pages/Programmes/EducatorPage.module.css
- frontend/src/pages/Programmes/HealthcareProfessionalsPage.module.css
- frontend/src/pages/Programmes/HealthcareProfessionalsPreview.module.css
- frontend/src/pages/Programmes/ProgrammesPage.module.css
- frontend/src/pages/Programmes/Schools/Schools.module.css
- frontend/src/pages/Programmes/TeachersPage.module.css
- frontend/src/pages/Programmes/VolunteerNetworkPage.module.css
- frontend/src/pages/Programmes/YouthPage.module.css
- frontend/src/styles/global.css
- frontend/src/styles/site.css
- frontend/src/styles/tokens.css
- docs/PHASE_2_3_IMPLEMENTATION_REPORT.md

## Final Closure — 28 December 2026

**Technical verdict — PASS for the targeted closure checks.** Manual visual approval is pending. Translation approval remains separate. This section updates the earlier verdict and retains its original findings above.

### Tamil Home height and readability

Measured in local headless Chrome at 1440 × 900, device scale 1, reduced motion and loaded fonts. Served Home styles from Git 22e0308 in an isolated Vite comparison, including both nested CSS imports, without checking out or reverting files. Reproduced both recorded heights. No historical Tamil full-page screenshot was available for a pixel comparison. Reviewed the new full-page captures and compared the available English desktop screenshots.

| Section, CSS px | Git baseline | Before closure | Final |
|---|---:|---:|---:|
| Hero | 945.95 | 1123.42 | 1123.42 |
| Welcome | 795.59 | 841.38 | 841.38 |
| Educator | 375.84 | 415.52 | 375.84 |
| Commitment | 325.45 | 333.11 | 325.45 |
| Document, rounded | 6833 | 7103 | 7056 |

Every other top-level section retained its baseline height, including the 116.80px header and 314.23px footer. Section padding and measured paragraph margins did not account for the increase. Hero, Join and footer content align at x=52.5px with 1320px width and a 15px scrollbar. The wider navigation starts at 24px.

- Hero added 177.47px. The Tamil H1 retained nine lines at 59.76px. Line height rose from 57.97 to 77.69px, giving the glyphs more room. Its box grew from 521.72 to 699.19px.
- Welcome added 45.79px. Removing negative tracking let the Tamil H2 wrap from five to six lines at 43.2px with 45.79px leading. Retained both Tamil changes. The final 223px increase supports readability.
- Two English fallback titles inherited Tamil tracking. Explicit English language metadata restores English tracking on those titles only. Educator returned from three lines to two. Commitment returned from two to one, with its neighbouring list limiting the section change to 7.66px. This removed 47px overall without altering copy, Tamil sizes or leading.

### Responsive visual correction and screenshots

Initial screenshots exposed a two-row feature strip covering CTA buttons and the following section. At 768px it overlapped the Tamil actions by 33.3px and Welcome copy by 43.7px. At 390px it overlapped the actions by 60.8px and the artwork box by 20.5px. The same issue reproduced in English. Through 820px the strip now reserves its natural height in the layout with a 4rem overlap across the section boundary. At both target widths the Tamil actions have 21.6px clearance and the nearest Welcome content has 24px. The desktop composition is unchanged.

Full-page PNGs for manual review, captured after scrolling to load content and allowing the images to paint:

- [1440 × 7056](phase-2-3/tamil-home-1440.png) — docs/phase-2-3/tamil-home-1440.png
- [768 × 7609](phase-2-3/tamil-home-768.png) — docs/phase-2-3/tamil-home-768.png
- [390 × 9997](phase-2-3/tamil-home-390.png) — docs/phase-2-3/tamil-home-390.png

### Gold text contrast

Kept --gold-deep #A67820 for decorative rules, borders, icons, markers, shadows and existing outlines. Added --gold-text #8C631A for seven Home eyebrows and numbered labels on Communities (7), Teachers (3) and Corporates (5). Chrome returned rgb(166, 120, 32) before and rgb(140, 99, 26) after. Ratios use relative luminance of the computed solid colour pairs.

| Background and use | Original | Corrected |
|---|---:|---:|
| #FFFFFF, Welcome, Journey, learning programmes and Educator | 3.94:1 | 5.36:1 |
| #F7F8F5, Framework and Corporates | 3.70:1 | 5.03:1 |
| #F8F8F5, Commitment | 3.70:1 | 5.04:1 |
| #FFFDF7, Communities and Teachers | 3.87:1 | 5.27:1 |
| Join, previously a photo over #E9EEE0, now a small opaque #F7F8F5 backing | variable | 5.03:1 |

The former Join fallback alone gave 3.33:1. It did not represent every image pixel. The backing keeps the ratio independent of the crop. Checked the first numbered label on each affected programme page under pointer hover. Computed text and background colours remained unchanged. None of the affected labels was a link, button or keyboard focus target. Existing interactive focus styling was left intact. No site-wide accessibility certification is implied.

### Regression evidence and build

- Measured English and Tamil Home at 1440, 820, 768, 601, 390 and 320px. No document overflow, sampled text crossing clipping ancestors or adjacent heading/paragraph overlaps. All Home images loaded in the final checks. The English display spans still extend beyond their own narrow H1 box without clipping. At 1440 English Home stayed 6090px tall with identical section heights. Comparison of the saved pre-closure and closure 1440 × 900 English screenshots found 574 changed pixels confined to rows 766–774 at the Welcome label. The intended small-screen spacing correction changes mobile geometry.
- Verified Home language switching Tamil → English → Tamil → English. Checked shared heading sizes, spacing, shell measurements and the new colour token. The 1440px Tamil H1, header and footer dimensions remained stable through closure.
- Targeted text and card width checks passed on Tamil Get Involved at 1280px, English Recognition at 320 and 768px, Tamil Membership at 320 and 1440px and English Membership at 320px. No positive document overflow or sampled clipping on those loads. These were targeted checks, without a full lazy-image sweep on non-Home routes. All 30 implementations and 59 route entries remain in place. No routing changes or repeated full route audit.
- One production build to a fresh temporary directory passed in 10.11s. Vite still warns about chunks above 500kB. Main JavaScript was 1638.76kB minified, 382.57kB gzip. No bundle changes attempted. Git diff --check passed with line-ending warnings.

### Files changed in this closure only

- frontend/src/components/common/SectionHeading.jsx
- frontend/src/components/home/CommunitySections.jsx
- frontend/src/pages/Home/HomePage.module.css
- frontend/src/pages/Programmes/CommunitiesPage.module.css
- frontend/src/pages/Programmes/CorporatesPage.module.css
- frontend/src/pages/Programmes/TeachersPage.module.css
- frontend/src/styles/global.css
- frontend/src/styles/site.css
- frontend/src/styles/tokens.css
- docs/PHASE_2_3_IMPLEMENTATION_REPORT.md
- docs/phase-2-3/tamil-home-1440.png
- docs/phase-2-3/tamil-home-768.png
- docs/phase-2-3/tamil-home-390.png

### Approval and remaining work

The outstanding translation register above remains unchanged. Home, About, Programmes, Communities, shared labels and accessibility, form and image copy still need approved content or review. No translations generated. Manual approval remains with the user for Tamil line breaks, the mobile feature strip and the gold treatment. The existing chunk warning remains. Browser coverage was local Chrome only. Phase 2.4 is technically ready for consideration and has not started. Separate explicit approval is required.
