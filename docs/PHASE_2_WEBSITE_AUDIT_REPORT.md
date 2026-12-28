# LIVE IN PEACE GLOBAL

## Phase 2 — Complete Website UI/UX, Design Consistency & Frontend Integration Audit

Audit verdict: FAIL — Significant frontend consistency and integration corrections required.

The website has a strong visual foundation, substantial bilingual content and a reusable shared layout. The principal problems are independently implemented design rules, inconsistent hero proportions, broken footer destinations, incomplete language integration and several responsive and image-delivery defects.

Audit only completed. No project files were modified.

———

# A. Executive summary

## A1. Verified audit coverage

| Audit metric | Result |
|---|---:|
| Registered public route entries | 59 |
| Distinct page implementations | 30 |
| English/default route entries | 48 |
| Explicit Tamil route entries | 11 |
| Distinct pages with explicit Tamil routes | 7 |
| Redirect entries | 3 |
| Photographic or illustrated hero pages | 24 |
| Text-led introductory hero pages | 3 |
| Pages without a conventional hero | 3 |
| Registered routes browser-tested | 59/59 |
| Representative viewport widths | 8 |
| Route and viewport combinations checked | 472 |
| Distinct image paths collected | 315 |
| Missing referenced image files confirmed | 1 |
| Pages affected by that missing image | 2 |
| Pages missing a primary H1 | 3 |
| Page implementations using shared header | 30/30 |
| Page implementations using shared footer | 30/30 |
| Installed dependencies | 0 |
| Application files modified | 0 |

Route counts include aliases, trailing-slash registrations and redirects. They do not represent 59 independently designed pages.

## A2. Consolidated issue register

The findings have been grouped into 24 independently actionable issue groups. Repeated manifestations across different pages are counted once per underlying problem.

| Priority | Issue groups | Main concerns |
|---|---:|---|
| P0 — Critical | 4 | Broken footer navigation, invalid enquiry CTAs, missing imagery, Tamil content overflow |
| P1 — High | 9 | Language persistence, hero inconsistency, resolution, typography, accessibility |
| P2 — Medium | 8 | Spacing, components, animations, delivery and interaction consistency |
| P3 — Low | 3 | Decorative refinement, metadata consistency, CSS maintenance |
| Total | 24 |  |

## A3. Verification methodology

- Runtime: Microsoft Edge through Playwright.
- Source inspection: React components, route configuration, shared navigation, page CSS modules and global styles.
- Image inspection: Local asset existence, native dimensions, file sizes, rendered geometry and CSS fitting.
- Content verification: Existing page content and targeted checks, including previously verified Contact content.
- Desktop widths: 1920, 1440, 1280 and 1024px.
- Tablet: 768px.
- Mobile: 390, 375 and 320px.

### Evidence limitations

The approved screenshot field contained a placeholder rather than an attached image. The existing Home Page implementation was therefore used as the authoritative visual reference.

Automated rendered-layout measurements were completed across all registered routes. Individual photographic sharpness, facial cropping, compression artefacts and the artistic quality of every composition have not been independently visually certified.

No external network testing, production submissions or full production build were performed.

———

# B. Home Page master design baseline

## B1. Reference files

All following paths are relative to frontend/src/.

| Reference | File |
|---|---|
| Home Page | pages/Home/HomePage.jsx |
| Home-specific responsive overrides | pages/Home/HomePage.module.css |
| Hero component | components/home/Hero.jsx |
| Shared design variables | styles/tokens.css |
| Global typography and buttons | styles/global.css |
| Home and shared layout styling | styles/site.css |
| Header | components/layout/SiteHeader.jsx |
| Footer | components/layout/SiteFooter.jsx |

## B2. Actual computed typography

Desktop measurements use 1440px, tablet uses 768px and mobile uses 390px.

| Design Property | Actual Home Page Value | Desktop | Tablet | Mobile | Source File |
|---|---|---:|---:|---:|---|
| Primary heading family | Iowan Old Style, Palatino Linotype, Book Antiqua, Georgia, serif | Same | Same | Same | tokens.css |
| Body family | Inter, Segoe UI, Arial, sans-serif | Same | Same | Same | tokens.css |
| Hero H1 size | Responsive serif | 59.76px | 53.76px | 39px | site.css, Home module |
| Hero H1 weight | Semibold | 600 | 600 | 600 | site.css |
| Hero H1 line height | 0.97 | 57.97px | 52.15px | 37.83px | site.css |
| Hero H1 letter spacing | −0.038em | −2.27px | −2.04px | −1.48px | site.css |
| Hero eyebrow | Uppercase, weight 800 | 11.52px | 11.52px | 11.52px | global.css |
| Eyebrow letter spacing | 0.24em | 2.76px | 2.76px | 2.76px | global.css |
| Supporting headline | Weight 700 | 22.32px | 17.6px | 17.28px | site.css |
| Hero description | Weight 400 | 15.36px | 15.36px | 14.24px | site.css |
| Description line height | 1.65 | 25.34px | 25.34px | 23.5px | site.css |
| Welcome section H2 | Serif, weight 600 | 43.2px | 32px | 35.1px | global.css, site.css |
| Framework card H3 | Serif, weight 700 | 19.2px | 19.2px | 17.28px | site.css |
| Welcome paragraph | Sans-serif | 14.56px | 14.56px | 14.56px | site.css |
| Framework card paragraph | Sans-serif | 12.48px | 12.48px | Page-specific | site.css |
| Primary CTA text | Weight 800 | 13.92px | 13.92px | 12.16px | global.css, site.css |
| Navigation | Weight 750 | 12.24px | 14.4px mobile menu | 14.4px mobile menu | site.css |
| Footer links | Sans-serif | 12px | 12px | 12px | site.css |
| Copyright | Sans-serif | 11.68px | 11.68px | 11.68px | site.css |

### Font-loading finding

The design relies on declared font-family stacks. The computed CSS family does not establish that the first named font is installed on every visitor's device.

No common Tamil typography token equivalent to the English serif and sans-serif stacks was established.

Existing Tamil fallback declarations include:

- Noto Sans Tamil
- Nirmala UI
- Latha
- System sans-serif fallbacks

These are applied independently on selected pages.

Recommendation: Establish centrally controlled English and Tamil font stacks and verify actual font availability before changing typography.

## B3. Layout and spacing

| Design Property | Actual Home Page Value | Desktop | Tablet | Mobile | Source File |
|---|---|---:|---:|---:|---|
| Master container maximum | 1320px | 1320px | 720px | 342px | tokens.css, global.css |
| Horizontal content offset | Centred container | 60px | 24px | 24px | global.css |
| Hero height | Content-responsive | 562px | 493px | 467px | site.css, Home module |
| Hero copy width | Responsive | 581px | 672px | 342px | site.css |
| Hero top padding | Responsive | 48px | 48px | 32px | site.css, Home module |
| Hero bottom padding | Responsive | 67.2px | 67.2px | 32px | Same |
| Hero copy internal padding | Block padding | 9.6px | 9.6px | 9.6px | site.css |
| Eyebrow bottom margin | 1rem | 16px | 16px | 16px | site.css |
| Supporting headline top margin | Responsive | 20.8px | 20.8px | 17.6px | site.css |
| Supporting headline bottom margin | 0.3rem | 4.8px | 4.8px | 4.8px | site.css |
| Description maximum width | 38rem | 608px maximum | 608px | Available width | site.css |
| CTA top margin | 1.6rem | 25.6px | 25.6px | 25.6px | site.css |
| CTA gap | Responsive | 12.8px | 12.8px | 9.6px | site.css |
| CTA height | Minimum height | 46.4px | 46.4px | 44px | global.css, site.css |
| Framework grid gap | Responsive | 17.6px | 17.6px | 13.6px | site.css |
| Framework card body padding | Top/right/bottom/left | 16.8/49.6/19.2/17.6px | Same | 14.4/48/14.4/16px | site.css |
| Header total height | Responsive | 117px | 106px | 105px | site.css |
| Header logo | Responsive | 218×73px | 196×65px | 174×58px | site.css |
| Footer height | Content-responsive | 314px | 450px | 553px | site.css |

The general shared section-padding rule is clamp(4.5rem, 7vw, 7rem). Individual Home sections also use composition-specific adjustments.

The master baseline should preserve this flexibility.

## B4. Brand colours and visual styling

| Design role | Existing value | Usage |
|---|---|---|
| Primary navy | #17324D | Section headings |
| Deep navy | #08253B | Dark backgrounds and button text |
| Secondary navy | #244C68 | Supporting elements |
| Peace green | #398A3B | Icons and accents |
| Dark green | #23672E | Links and active states |
| Light green | #EDF4EC | Supporting backgrounds |
| Warm gold | #C6A15B | Brand accent and focus |
| Deep gold | #A67820 | Light-background eyebrow labels |
| Bright gold | #E8B94D | Hero emphasis and primary buttons |
| Gold hover | #F2CB67 | Primary hover state |
| Ivory | #F7F8F5 | Section backgrounds |
| Body text | #182536 | General text |
| Muted text | #586471 | Supporting paragraphs |
| Borders | #E4E5DF | Dividers and cards |
| Footer navy | #041D30 | Shared footer |
| Footer text | #D2DCE2 | Secondary footer content |

### Shared component styling

| Property | Existing Home standard |
|---|---|
| Small radius | 10px |
| Card radius | 18px |
| Button radius | 999px |
| Card shadow | 0 8px 24px rgb(17 38 53 / 8%) |
| Elevated shadow | 0 16px 38px rgb(17 38 53 / 10%) |
| Primary button | Bright gold with deep navy text |
| Secondary button | Transparent with gold border and white text |
| Desktop button padding | 12px vertical, 17.6px horizontal |
| CTA icon size | 17px |
| CTA icon stroke | 2px |
| Standard transition token | 180ms ease |

### Hero overlay

The actual Home hero uses a horizontal navy gradient with approximately:

- 94% opacity at the left edge.
- 82% opacity at 31%.
- 42% opacity at 55%.
- 4% opacity at 78%.

A secondary vertical gradient adds depth toward the bottom.

This is an appropriate starting point for photographic heroes with left-aligned copy.

Important mobile exception: The Home implementation intentionally hides slideshow photographs and pagination at widths of 767px and below. It retains the dark gradient composition. Other mobile heroes should be evaluated individually before applying that approach.

## B5. Motion baseline

| Interaction | Actual implementation |
|---|---|
| Hero entrance | CSS hero-arrive, 650ms |
| Entrance movement | 10px upward with opacity transition |
| Stagger delays | 80, 140, 200, 260 and 320ms |
| Hero photograph rotation | 6500ms |
| Slide opacity transition | 900ms ease |
| Hero image scale transition | 7 seconds ease |
| Section heading reveal | 500ms ease |
| Animated heading letters | 520ms cubic-bezier(.2,.75,.25,1) |
| Letter stagger | 16ms |
| Card hover | Translate upward 3px |
| Card transition | 200ms ease |
| Card photograph hover | Scale 1.045 over 550ms |
| Button transition | 200ms ease |
| Reduced motion | Global short-duration override and hero-specific suppression |

Runtime testing confirmed that Home's reduced-motion mode suppresses the hero entrance and effectively removes slide transition duration.

The inspected implementation primarily uses React state, CSS transitions, CSS keyframes and reveal utilities. An additional animation library is unnecessary.

———

# C. Complete page-by-page audit matrix

## C1. Route inventory

The following inventory includes every registered public entry.

Notation:

- [ / ] indicates both the trailing-slash and non-trailing-slash forms are explicitly registered.
- T indicates an explicit Tamil URL.
- R indicates a redirect.
- Full indicates a photographic or illustrated hero.
- Intro indicates a text-led introductory composition.
- None indicates an intentional section-based page without a conventional hero.

| ID | Page | Registered route(s) | Hero |
|---|---|---|---|
| 01 | Home | / | Full |
| 02 | About Us | /about | Full |
| 03 | Founder's Message | /about/founders-message | Full |
| 04 | Roadmap | /about/roadmap | None |
| 05 | Transparency & Governance | /about/transparency-governance | None |
| 06 | Impact | /about/impact | None |
| 07 | Human Development | /human-development | Full |
| 08 | Lifelong Journey | /human-development/lifelong-journey | Intro |
| 09 | Individuals | /human-development/individuals | Intro |
| 10 | Families & Parenthood | /human-development/families | Intro |
| 11 | Programmes | /programmes | Full |
| 12 | Schools | /programmes/schools | Full |
| 13 | Teachers | /programmes/teachers | Full |
| 14 | Healthcare Professionals | /programmes/healthcare-professionals, /preview/healthcare-professionals | Full |
| 15 | Corporates | /programmes/corporates | Full |
| 16 | Youth | /programmes/youth | Full |
| 17 | Communities | /programmes/communities | Full |
| 18 | LIVE IN PEACE Club | /programmes/clubs, /live-in-peace-club | Full |
| 19 | LIVE IN PEACE Educator | /programmes/educators, /live-in-peace-educator | Full |
| 20 | Volunteer Network | /programmes/volunteers, /volunteer-network | Full |
| 21 | Get Involved | /get-involved[/], T /ta/get-involved[/] | Full |
| 22 | Membership | /get-involved/membership, /join-membership[/], T /ta/join-membership[/] | Full |
| 23 | Partnerships | /get-involved/partnerships, /partnerships | Full |
| 24 | Recognition | /recognition-awards-certification[/], /get-involved/recognition[/], T /ta/recognition-awards-certification[/] | Full |
| 25 | Learning Resources | /learning-centre, /learning-centre/learning-resources, /learning-centre-knowledge-library/, T /ta/learning-centre-knowledge-library/ | Full |
| 26 | Educational Programmes | /learning-centre/educational-programmes | Full |
| 27 | Humanity & Global Peace | /global-vision/humanity-global-peace, /humanity-global-peace/, R /global-vision | Full |
| 28 | Global Movement | /global-movement/, T /ta/global-movement/, R /global-vision/global-movement | Full |
| 29 | Future Civilization | /future-civilization/, T /ta/future-civilization/, R /global-vision/future-civilization | Full |
| 30 | Contact, FAQ and Legal Support | /contact[/], T /ta/contact[/] | Full |

### Routing findings

- All 30 page implementations were reachable.
- No unexpected blank registered route was confirmed.
- No distinct implementation was established as completely orphaned.
- Several route aliases point to the same component.
- Healthcare retains a public preview alias.
- The navigation data contains About subpage URLs that are resolved by the header into valid in-page anchors.
- The Global Vision redirects resolve to their existing registered destinations.
- FAQ and Legal Support correctly remain within Contact.

The registration structure would benefit from centralised route metadata and consistent alias handling.

## C2. Page-by-page quality matrix

Legend: P = PASS · △ = PARTIAL · F = FAIL · — = NOT APPLICABLE · U = UNVERIFIED.

Image ratings indicate measured delivery and geometry findings. Photographic artistic quality remains subject to visual approval.

| Page | Hero | Typography | Alignment | Images | Animation | Header/Footer | Responsive | Language | Overall |
|---|---|---|---|---|---|---|---|---|---|
| Home | P | △ | P | P | P | P | △ | F | PARTIAL |
| About Us | △ | △ | △ | P | P | P | △ | F | PARTIAL |
| Founder's Message | △ | △ | △ | P | △ | F | △ | △ | PARTIAL |
| Roadmap | — | F | △ | — | △ | F | P | △ | PARTIAL |
| Governance | — | F | △ | — | △ | F | P | △ | PARTIAL |
| Impact | — | F | △ | — | △ | F | P | △ | PARTIAL |
| Human Development | P | △ | P | △ | P | P | P | △ | PARTIAL |
| Lifelong Journey | △ | △ | △ | — | △ | F | △ | △ | PARTIAL |
| Individuals | △ | △ | △ | — | △ | F | △ | △ | PARTIAL |
| Families | △ | △ | △ | — | △ | F | △ | △ | PARTIAL |
| Programmes | P | △ | P | F | P | F | P | F | FAIL |
| Schools | △ | △ | △ | △ | P | F | △ | F | PARTIAL |
| Teachers | △ | △ | △ | △ | P | F | △ | F | PARTIAL |
| Healthcare | △ | △ | △ | △ | P | F | △ | △ | PARTIAL |
| Corporates | △ | △ | △ | P | △ | F | △ | △ | PARTIAL |
| Youth | △ | △ | △ | F | △ | F | △ | F | FAIL |
| Communities | △ | △ | △ | △ | △ | F | △ | F | PARTIAL |
| Club | F | △ | F | △ | △ | F | △ | F | FAIL |
| Educator | F | △ | F | △ | △ | F | △ | △ | FAIL |
| Volunteer Network | F | △ | F | △ | △ | F | △ | △ | FAIL |
| Get Involved | △ | △ | △ | △ | △ | F | F | F | FAIL |
| Membership | F | F | F | F | △ | F | F | F | FAIL |
| Partnerships | F | △ | F | F | △ | F | △ | F | FAIL |
| Recognition | △ | △ | △ | △ | △ | F | F | F | FAIL |
| Learning Resources | △ | △ | △ | △ | △ | P | △ | △ | PARTIAL |
| Educational Programmes | △ | △ | △ | △ | △ | P | △ | △ | PARTIAL |
| Humanity & Global Peace | △ | △ | △ | △ | △ | P | △ | △ | PARTIAL |
| Global Movement | △ | △ | △ | △ | △ | P | △ | △ | PARTIAL |
| Future Civilization | △ | △ | △ | P | △ | F | △ | △ | PARTIAL |
| Contact | F | △ | F | F | △ | F | △ | △ | FAIL |

The Header/Footer column includes navigation functionality. A failed rating generally indicates broken shared footer links rather than missing footer markup.

———

# D. Hero section discrepancies

## D1. Measured hero comparison

The following are actual measured English hero heights and H1 positions. Desktop values use a 1440px viewport.

| Page | Desktop height | Tablet height | Mobile height | Desktop left offset | Desktop H1 | Mobile H1 |
|---|---:|---:|---:|---:|---:|---:|
| Home baseline | 562 | 493 | 467 | 60 | 59.76 | 39 |
| About | 576 | 420 | 452 | 100 | 59.76 | 41.73 |
| Founder | 706 | 706 | 796 | 100 | 76.8 | 39 |
| Human Development | 576 | 451 | 430 | 60 | 59.76 | 39 |
| Lifelong Journey | 816 | 729 | 1025 | 345 | 54.4 | 31.2 |
| Individuals | 689 | 564 | 858 | 345 | 54.4 | 31.2 |
| Families | 553 | 502 | 742 | 345 | 54.4 | 31.2 |
| Programmes | 576 | 420 | 430 | 60 | 59.76 | 41.73 |
| Schools | 612 | 514 | 539 | 60 | 59.76 | 41.73 |
| Teachers | 562 | 410 | 480 | 60 | 75.6 | 44.8 |
| Healthcare | 605 | 460 | 521 | 60 | 72 | 40 |
| Corporates | 739 | 624 | 938 | 80 | 60.48 | 34.4 |
| Youth | 612 | 838 | 771 | 72 | 52.56 | 32 |
| Communities | 662 | 510 | 643 | 80 | 72 | 39 |
| Club | 895 | 701 | 1029 | 140 | 74.88 | 37.6 |
| Educator | 974 | 784 | 1114 | 140 | 73.44 | 37.6 |
| Volunteer Network | 948 | 728 | 1145 | 140 | 74.88 | 37.6 |
| Get Involved | 531 | 452 | 736 | 40 | 56.8 | 35.2 |
| Membership | 675 | 658 | 906 | 130 | 86.4 | 42.4 |
| Partnerships | 842 | 754 | 1087 | 140 | 76.32 | 37.6 |
| Recognition | 632 | 430 | 756 | 60 | 56.8 | 35.1 |
| Learning Resources | 451 | 750 | 561 | 86 | 57.6 | 33.93 |
| Educational Programmes | 418 | 648 | 545 | 86 | 51.12 | 30.42 |
| Humanity & Global Peace | 454 | 638 | 580 | 108 | 60.48 | 40 |
| Global Movement | 337 | 572 | 590 | 108 | 59.76 | 32 |
| Future Civilization | 432 | 544 | 507 | 86 | 58.32 | 33.6 |
| Contact | 736 | 630 | 952 | 140 | 73.6 | 40 |

All measurements are in CSS pixels.

### Principal findings

- English desktop hero heights range from 337px to 974px.
- Desktop hero H1 sizes range from approximately 51px to 86px.
- Conventional left-aligned photographic heroes use horizontal offsets ranging from 40px to 140px.
- Several equivalent hero sections begin 80px farther inward than Home.
- Eight implementations use Georgia directly for major hero headings instead of the shared serif stack.
- Tamil content substantially increases the height of several already large heroes.

The central issue is independently defined layout and typography rules.

## D2. Required hero corrections

All filenames below are within frontend/src/pages/.

| Page | Current Issue | Home Page Standard | Actual Current Value | Recommended Correction | Source File |
|---|---|---|---|---|---|
| About | Container starts farther inward | 60px | 100px | Align equivalent copy with shared container | About/AboutPage.module.css |
| Founder | Oversized title | 59.76px | 76.8px | Use shared display scale while preserving portrait composition | About/sections/FounderMessage.module.css |
| Human Development subpages | Long centred introductions | Concise hero | Up to 1025px mobile | Preserve centred editorial treatment, move extended material beneath intro | HumanDevelopment/DevelopmentContent.module.css |
| Teachers | Large H1 | Weight 600, 59.76px | Weight 700, 75.6px | Consolidate heading scale | Programmes/TeachersPage.module.css |
| Healthcare | Large heading and different inherited typography | Shared serif | 72px | Preserve split photograph and standardise heading | Programmes/HealthcareProfessionalsPage.module.css |
| Corporates | Excessive responsive height | Content-responsive | 938px mobile | Review content spacing and illustration allocation | Programmes/CorporatesPage.module.css |
| Youth | Tablet hero exceeds desktop substantially | 493px tablet reference | 838px | Correct tablet composition and spacing | Programmes/YouthPage.module.css |
| Communities | Large title | 59.76px | 72px | Adopt common scale | Programmes/CommunitiesPage.module.css |
| Club | Tall hero and narrow container | 562px, 60px offset | 895px, 140px | Consolidate wrapper and redistribute additional introduction | Programmes/ClubPage.module.css |
| Educator | Tallest English desktop hero | 562px | 974px | Reduce surplus vertical spacing and move extended copy below | Programmes/EducatorPage.module.css |
| Volunteer | Oversized hero | 562px | 948px | Apply shared hero styles | Programmes/VolunteerNetworkPage.module.css |
| Get Involved | Wider-than-baseline container | 60px offset | 40px | Follow shared maximum width | GetInvolved/GetInvolvedPage.module.css |
| Membership | Largest desktop H1 | 59.76px | 86.4px | Restore shared responsive scale | GetInvolved/MembershipPage.module.css |
| Partnerships | Large hero and 140px offset | 562px, 60px | 842px, 140px | Consolidate content wrapper | GetInvolved/PartnershipsPage.module.css |
| Recognition | Tamil wrapping and mobile gutter | 24px mobile gutter | 11.2px | Allow safe wrapping and standardise gutters | GetInvolved/RecognitionPage.module.css |
| Learning Centre | Inconsistent tablet proportions | 493px | 648–750px | Preserve split illustrations and adjust spacing | LearningCentre/LearningResources.module.css, EducationalProgrammes.module.css |
| Global Vision | Different container system | 60px offset | 86–108px | Share alignment rules while retaining panoramic imagery | Global Vision CSS modules |
| Contact | Long introductory copy inside hero | Concise introduction | 736px English, 1158px Tamil desktop | Move secondary original paragraphs into an immediately following introductory block | Contact/ContactPage.jsx, ContactPage.module.css |

### Content preservation requirement

No heading, educational explanation, safeguarding instruction or original paragraph should be removed to achieve shorter hero sections.

The preferred solution is to preserve the headline, primary supporting statement and relevant CTAs in the hero, with extended source material continuing naturally below.

## D3. Selective keyword emphasis

Home uses bright gold italic emphasis on “With Us.”

Potential existing phrases for later design approval include:

| Page | Existing phrase suitable for consideration |
|---|---|
| Founder | “Peace Begins” |
| Get Involved | “Positive Change” |
| Recognition | “Inspiring Humanity.” |
| Learning Resources | “Understand. Grow.” |
| Contact | “Hear From You.” |

These are optional visual treatments. The original headings should remain unchanged, and emphasis should retain equivalent meaning in Tamil.

———

# E. Image quality and alignment report

## E1. Measured image inventory

| Finding | Result |
|---|---:|
| Distinct collected local image paths | 315 |
| Missing file path | 1 |
| Confirmed affected implementations | 2 |
| Files exceeding 1,000,000 bytes | 27 |
| Additional byte-identical asset entries | 13 |
| Missing alt attributes in collected image markup | 0 |

An existing but empty alternative-text attribute still requires semantic review when the photograph conveys meaningful information.

## E2. Priority image defects

Image paths are relative to /assets/images/.

| Page | Image Path | Native Dimensions | Rendered Dimensions | Issue | Recommended Action |
|---|---|---|---|---|---|
| Programmes | Program/liveinpeace club.png | Missing | 197×232 | Browser decode failed | Restore approved original asset or correct existing reference |
| Youth | Program/liveinpeace club.png | Missing | 504×595 | Same broken asset | Correct shared reference |
| Membership | Get involved/Membership/membership-hero-photo.png | 882×538 | 1920×675 | Significant source enlargement | Higher-quality source required |
| Contact | Get involved/Membership/membership-hero-photo.png | 882×538 | 1920×736 | Significant enlargement and repeated hero usage | Higher-quality version of existing photograph |
| Partnerships | Get involved/Partnership/corporate.jpg | 1024×1024 | 1920×937 | Horizontal enlargement and substantial cover cropping | Higher-quality source and responsive crop correction |
| Club | Program/Live-in-peace-club/hero.png | 1672×941 | 1920×916 | Moderate desktop enlargement | Higher-quality source for large displays |
| Educator | Program/LIVE IN PEACE Educator/hero-background.png | 1672×941 | 1920×1008 | Enlargement and tall mobile crop | Responsive crop correction |
| Volunteer | Program/Volunteer-network/Hero-image.png | 1672×941 | 1920×969 | Enlargement and tall mobile crop | Responsive crop correction |
| Get Involved | Get involved/get-involved-hero.png | 1717×916 | 1920×531 | Moderate enlargement | Review large-screen delivery |
| Teachers | Program/Teachers&educators/hero image.webp | 1774×887 | 1920×570 | Slight enlargement | Review responsive asset selection |
| Recognition | Get involved/recognition-awards-certification/recognition-hero.png | 1752×897 | 1920px-wide hero | Moderate enlargement | Review delivery after layout consolidation |
| Home | home/who we are.png | 1448×1086 | Approximately 647×481 | 2.84MB section photograph | Image delivery optimisation |
| Global Movement | global vision/globalmovement/hero.png | 2172×724 | 1210×402 | Approximately 2.74MB | Image delivery optimisation |
| Humanity & Global Peace | global vision/humanity global peace/hero.png | 2172×724 | 1248×567 | Approximately 2.78MB | Delivery optimisation and focal review |
| Schools | Program/Schools/hero.png | 1983×793 | 1920×669 | Approximately 2.44MB | Image delivery optimisation |
| Communities | Program/communities/community-hero.png | 1774×887 | 1248×680 | Approximately 2.36MB | Image delivery optimisation |
| Educational Programmes | Learning centre/Educational programs/hero.png | 1774×887 | 1248×566 | Approximately 2.33MB | Image delivery optimisation |

### Confirmed missing programme image

The missing file is referenced by:

- frontend/src/pages/Programmes/content.js
- frontend/src/pages/Programmes/YouthPage.jsx

The browser reported a completed image element with naturalWidth = 0. Local filesystem checks also confirmed the referenced filename is absent.

This is a verified defect.

## E3. Other hero image observations

| Page | Native asset | 1920px viewport allocation | Assessment |
|---|---:|---:|---|
| Home slide 1 | 1920×1080 | 1920×576 | Appropriate 1× desktop source, additional density variant configured |
| Home slide 2 | 1920×960 | Full-width | Appropriate source selection |
| About | 3344×1882 | 1920×585 | Sufficient native resolution |
| Founder | 1000×1000 | 400×400 | Appropriate portrait resolution |
| Human Development | 1916×821 | 1920×585 | Near-native desktop delivery |
| Programmes | 1983×793 | 1920×585 | Appropriate dimensions |
| Healthcare | 980×671 | 820×561 | Appropriate for current contained layout |
| Corporates | 1774×887 | 1382×778 | Sufficient dimensions |
| Youth | 1774×887 | 1690×740 | Sufficient dimensions |
| Learning Resources | 1774×887 | 1248×544 | Sufficient dimensions |
| Future Civilization | 2100×700 | 1229×535 | Sufficient dimensions |

The existing cover and contain strategies serve different purposes and should remain available.

## E4. Mobile cropping risks

| Page | Measured mobile image box | Risk |
|---|---:|---|
| Membership | 390×906 | Severe horizontal crop from landscape source |
| Contact | 390×952 | Significant subject visibility risk |
| Partnerships | 390×1087 | Strong crop from square source |
| Club | 390×700 | Landscape-to-portrait crop |
| Educator | 390×757 | Landscape-to-portrait crop |
| Volunteer | 390×767 | Landscape-to-portrait crop |
| Get Involved | 390×736 | Significant horizontal crop |
| Youth | 390×195 | Existing separate mobile image composition |
| Future Civilization | 390×130 | Existing panoramic composition |
| Healthcare | 390×267 | Preserved image ratio |

These are mathematical crop risks established through rendered dimensions. Actual face cropping and specific subject loss remain unverified.

### Recommended image correction order

1. Restore the missing approved Club image.
2. Correct hero sizing and excessive vertical space.
3. Re-evaluate focal positions using the corrected containers.
4. Obtain original higher-resolution versions where enlargement remains necessary.
5. Optimise delivery and responsive variants without changing photographic content.

For genuinely full-width 1920px heroes, a native source capable of covering the final 1920px-wide composition at 1× density is the initial target. Tall mobile compositions may require additional source height.

Simple enlargement of an existing low-resolution file will not recover original detail.

———

# F. Typography, spacing and CSS architecture discrepancies

## F1. Typography and spacing

| Page or Component | Property | Expected Baseline | Actual Value | Source File | Recommended Correction |
|---|---|---|---|---|---|
| Membership | Hero H1 | 59.76px/600 | 86.4px/700 | MembershipPage.module.css | Shared display scale |
| Founder | Hero H1 | 59.76px/600 | 76.8px/600 | FounderMessage.module.css | Shared scale with portrait exception |
| Teachers | H1 | Shared serif/600 | 75.6px/700 | TeachersPage.module.css | Standardise weight and size |
| Communities | H1 | Shared serif/600 | 72px/700 | CommunitiesPage.module.css | Consolidate responsive typography |
| Club, Educator, Volunteer | H1 family | Shared serif stack | Georgia directly | Respective CSS modules | Use shared typography |
| Contact | H1 | Shared master scale | Georgia 73.6px/700 | ContactPage.module.css | Shared display family and scale |
| Global Movement | First H2 role | Role-specific hierarchy | 22.04px | GlobalMovement.module.css | Distinguish supporting headline from standard section heading |
| Learning Resources Tamil | H1 | Readable bilingual hierarchy | 28px desktop, 20px tablet/mobile | LearningResources.module.css | Review Tamil scale and available width |
| Roadmap, Governance, Impact | Primary heading | One H1 | H2 used without H1 | About section JSX files | Restore semantic H1 without redesign |
| Contact and programme pages | Content width | 1320px maximum | 1160–1180px | Page CSS modules | Consolidate equivalent wrappers |
| Get Involved | Content width | 1320px maximum | 1360px | GetInvolvedPage.module.css | Align container |
| Global Vision | Content width | 1320px maximum | 1240–1250px | Global Vision CSS modules | Shared container with layout variants |
| Multiple mobile pages | Gutters | Home 24px | Approximately 11.2–20px | Page CSS modules | Standardise responsive gutters |
| Teachers and Healthcare | Shared footer typography | Home inherited styling | Different footer heights | Page root CSS | Prevent page inheritance affecting shared layout |

## F2. CSS architecture findings

The existing application already contains useful global tokens. The inconsistency arises because many page modules define their own equivalents.

### Verified examples

| Property | Existing variations |
|---|---|
| Container widths | 1000, 1050, 1080, 1100, 1150, 1160, 1180, 1240, 1250, 1320, 1360px |
| Hero heading families | Shared serif stack, Georgia and Tamil-specific stacks |
| Hero weights | 600, 650, 700 |
| CTA border radii | 18px, 40px, 999px |
| CTA transitions | None, 180ms, 200ms, 220ms and longer reveal transitions |
| Responsive breakpoints | 420, 430, 680, 700, 720, 760, 820, 900, 980, 1000, 1050, 1100px and others |
| Page stylesheet !important occurrences | 95 |
| Most frequent local maximum-width breakpoint | 760px, appearing 16 times |

The !important count includes legitimate reduced-motion rules. It should not automatically be interpreted as 95 defects.

## F3. Component duplication

| Component | Finding | Priority |
|---|---|---|
| Hero sections | Independent typography, spacing, overlay and layout rules | P1 |
| CTA buttons | Repeated local pill styles and different interaction rules | P2 |
| Cards | Independent padding, shadows and hover effects | P2 |
| Section wrappers | Conflicting maximum widths | P1 |
| Section titles | Multiple independent H2 scales | P1 |
| Forms | Different disabled, error and availability treatments | P2 |
| Search controls | Contact and Learning Centre use separate styling systems | P2 |
| Accordions | Different visual and behavioural conventions | P2 |
| Animation | Home utilities coexist with local implementations | P2 |
| Shared footer | Correct reuse with insufficient route-aware configuration | P0 |

### Root cause

Individual page development has produced several internally coherent page designs, each with its own local interpretation of the brand.

The highest-value architectural improvement is to consolidate equivalent design roles through existing shared styles while leaving specialised page structures intact.

———

# G. Shared header and footer report

## G1. Header architecture

| Check | Result |
|---|---|
| Shared header implementations | 1 |
| Distinct pages using shared header | 30/30 |
| Desktop navigation | Present |
| Sticky header | Confirmed |
| Desktop submenu keyboard activation | Passed |
| Escape closes submenu | Passed |
| Mobile menu | Passed |
| Mobile primary navigation items | 8 |
| Mobile submenu expansion | Passed |
| Global search | Explicitly unavailable |
| Consistent bilingual navigation | Failed |
| Accurate active navigation across aliases | Partial |

### Header issues

1. Hardcoded English navigation

   The Tamil Contact mobile navigation still displayed Home, About Us, Human Development, Programmes, Get Involved, Learning Centre, Global Vision and Contact in English.
2. Incomplete language selector availability

   Home, About and Communities do not provide the same functioning header language switch as bilingual pages.
3. Active navigation inconsistencies

   Recognition and several alternate route entries do not produce the expected active navigation styling.
4. Join destination

   The global Join CTA uses /#join, which reaches the Home invitation section. The existing membership registration route is separate.
5. Search

   The search control deliberately uses a disabled state. This is an incomplete planned feature.
6. Manual navigation configuration

   A manually maintained existingRoutes list, section mappings and active-path transformations duplicate routing knowledge.

### Required files

- components/layout/SiteHeader.jsx
- data/navigation.js
- styles/site.css
- App.jsx for future route metadata consolidation only.

## G2. Footer architecture

| Check | Result |
|---|---|
| Shared footer implementations | 1 |
| Shared footer rendered across page implementations | 30/30 |
| Separate independently designed global footers | 0 confirmed |
| Missing global footer | 0 confirmed |
| Page-specific closing footer markup | Founder Message |
| Broken shared footer destinations | Confirmed |
| Tamil footer translation | Missing |
| Policy navigation | Incomplete |
| Social navigation | Unavailable in current shared footer |

The Founder page includes an additional semantic <footer> for its closing content. The actual global footer remains present below it.

Contact and Membership apply local footer-margin overrides. Teachers and Healthcare demonstrate inherited typography differences that change shared layout dimensions.

### Measured footer variation

| Page | Desktop | Mobile |
|---|---:|---:|
| Home | 314px | 553px |
| Most pages | 314px | 553px |
| Teachers | 318px | 575px |
| Healthcare | 318px | 589px |

These variations indicate that shared layout styling is insufficiently isolated from page-level CSS.

## G3. Critical footer navigation defect

Source: components/layout/SiteFooter.jsx

The footer generates local fragment links for many pages even when those identifiers exist only on Home.

Confirmed invalid destinations include:

| Link | Current fragment | Problem |
|---|---|---|
| Footer logo | #home | Missing on numerous internal pages |
| About Us | #about | Local target absent |
| Vision & Mission | #vision | Local target absent |
| Human Development | #framework | Local target absent |
| Learning Programmes | #programmes | Local target absent |
| Educator Network | #educators | Local target absent |
| Clubs | #clubs | Local target absent |
| Join | #join | Local target absent |
| Volunteer | #join | Incorrect shared destination |
| Institutional collaboration | #join | Incorrect shared destination |
| Our Commitment | #commitment | Local target absent |
| Future Civilization back-to-top | #movement | Wrong page identifier |

### Affected page implementations

| Group | Affected pages |
|---|---|
| About | Founder, Roadmap, Governance, Impact |
| Human Development | Lifelong Journey, Individuals, Families |
| Programmes | Index and all nine programme subpages |
| Get Involved | Index, Membership, Partnerships, Recognition |
| Global Vision | Future Civilization back-to-top |
| Contact | English and Tamil |
| Total | 23 distinct page implementations |

The initial sweep identified 39 affected route entries. Targeted follow-up also confirmed the Recognition implementation after its deferred rendering completed.

### Recommended architecture

Retain the existing shared header and footer components. Introduce consistent route-aware destination resolution and isolate shared layout typography from page wrappers.

No additional global footer should be created.

———

# H. Navigation and functional integration

## H1. Verified issues

| Page | Control or Link | Expected Behaviour | Actual Behaviour | Severity | Source File |
|---|---|---|---|---|---|
| Multiple | Footer navigation | Navigate to valid destinations | Missing local fragments | P0 | components/layout/SiteFooter.jsx |
| Future Civilization | Back to top | Return to current page top | Uses missing #movement | P0 | SiteFooter.jsx |
| Get Involved | Contribute Your Expertise | Reach valid enquiry destination | /contact#involved-enquiry does not exist | P0 | GetInvolvedPage.jsx |
| Get Involved | Explore Learning Centre | Reach Learning Centre | Same invalid Contact anchor | P0 | GetInvolvedPage.jsx |
| Get Involved | Donation Enquiry | Reach relevant enquiry form | Same invalid anchor | P0 | GetInvolvedPage.jsx |
| Programmes | Club photograph | Display approved photograph | Decode failure | P0 | Programmes/content.js |
| Youth | Club photograph | Display approved photograph | Decode failure | P0 | YouthPage.jsx |
| Global | Language selection | Preserve language and page after refresh | State frequently resets | P1 | Shared header and page components |
| Global | Active navigation | Highlight current section | Some aliases and Tamil entries lose active state | P2 | SiteHeader.jsx |
| Global | Search | Search site | Explicitly disabled | Planned dependency | SiteHeader.jsx |
| Home | Hero pagination | Easily operable controls | Approximately 8×8px inactive target | P1 | Hero.jsx, site.css |
| Global | Join CTA | Consistent participation destination | Leads to Home invitation rather than direct membership | P2 | SiteHeader.jsx |

The Get Involved page itself contains id="involved-enquiry". Its affected links incorrectly combine that identifier with the Contact route.

## H2. Functional smoke-test results

| Function | Verification | Result |
|---|---|---|
| Home hero slide selection | Browser click and selected state | PASS |
| Hero reduced-motion behaviour | Browser-computed animation and transition | PASS |
| Desktop submenu | Keyboard activation | PASS |
| Submenu Escape handling | Keyboard | PASS |
| Mobile navigation | Browser interaction | PASS |
| Mobile About dropdown | Keyboard activation and destination inspection | PASS |
| Human Development Wheel | Selection changed displayed content | PASS |
| Lifelong Journey stage selection | Selection changed displayed content | PASS |
| Future Civilization framework | Selection changed content and URL fragment | PASS |
| Schools interactive cards | Content changed on selection | PASS |
| Recognition certificates | Keyboard selection changed content and selected state | PASS |
| Learning resource keyword search | English and Tamil input submission | PASS |
| Learning category filtering | Filter reflected in URL | PASS |
| Learning search positive matches | Empty published catalogue | UNVERIFIED |
| Contact FAQ search | Previously completed focused browser tests | PASS |
| Contact FAQ filters | Previously completed focused browser tests | PASS |
| Contact FAQ keyboard controls | Previously completed focused browser tests | PASS |
| Contact required-field validation | Previously completed focused browser tests | PASS |
| Global website search | Deliberately unavailable | NOT APPLICABLE |
| Other modal flows | No additional identifiable modal workflow verified | UNVERIFIED |

### Learning Centre finding

Search and category selection are functional.

Runtime checks confirmed that English and Tamil searches generated appropriate query parameters and displayed the corresponding zero-results messages.

The resource data source contains an empty collection.

File: pages/LearningCentre/resources.js

The library correctly discloses that it is planned and in development. Successful searches against published resources cannot yet be verified.

## H3. Forms and operational dependencies

| Form | Observed implementation | Classification |
|---|---|---|
| Contact | Submission and attachments disabled, validation present | Known operational dependency |
| Membership | Application button and 11 inspected inputs disabled | Known unavailable workflow |
| Get Involved | Inputs and submission button available, handler prevents submission and reports unavailability | Operational dependency |
| Partnerships | Submission handler reports unavailable status | Operational dependency |
| Recognition | Certificate interaction works | Frontend interaction verified |

Get Involved and Partnerships should provide consistent upfront availability feedback so visitors understand the limitations before entering personal information.

No actual form submission was made.

———

# I. Responsive design and bilingual consistency

## I1. Exact viewport coverage

| Width | Registered routes checked | Document-wide horizontal overflow |
|---|---:|---|
| 1920px | 59 | None detected |
| 1440px | 59 | None detected |
| 1280px | 59 | None detected |
| 1024px | 59 | None detected |
| 768px | 59 | None detected |
| 390px | 59 | None detected |
| 375px | 59 | None detected |
| 320px | 59 | None detected |
| Total | 472 | 0 document-wide failures detected |

The absence of document-wide scrolling does not establish that every individual text element fits. Several page wrappers clip overflowing content internally.

## I2. Confirmed responsive defects

| Page | Language | Viewport | Observed Issue | Recommended Correction |
|---|---|---:|---|---|
| Membership | Tamil | 320px | H1 requires 394px inside 298px | Allow safe Tamil word wrapping and responsive sizing |
| Membership | Tamil | 375px | 394px text width inside 353px | Correct heading width |
| Membership | Tamil | 390px | 394px text width inside 368px | Correct heading width |
| Recognition | Tamil | 320px | H1 requires 372px inside 298px | Correct text wrapping |
| Recognition | Tamil | 375px | 373px inside 353px | Correct heading width |
| Recognition | Tamil | 390px | 388px inside 368px | Correct heading width |
| Get Involved | Tamil | 320px | H1 requires 340px inside 298px | Correct responsive heading |
| Get Involved | Tamil | 320px | Additional H2 and H3 overflow | Review card and heading wrapping |
| Membership | Tamil | 320px | Multiple card headings exceed available columns | Increase usable card width or stack earlier |
| About | English | 320px | Some internal headings and paragraphs exceed narrow boxes | Inspect card layout and decorative constraints |
| Home | English | 320px | H1 exceeds its own declared box, remains within viewport | Review intentional no-wrap behaviour |
| Recognition | English | 320px | Minor local H2 overflow | Permit wrapping |
| Volunteer | English | 320px | Minor local H2 overflow | Review narrow-screen gutters |
| Contact | Tamil | 390px | Hero height reaches 1356px | Redistribute extended source paragraphs |
| Youth | English | 768px | Hero expands to 838px | Rebalance tablet layout |

### Tamil hero height comparison

| Page | English desktop | Tamil desktop | English mobile | Tamil mobile |
|---|---:|---:|---:|---:|
| Future Civilization | 432 | 587 | 507 | 742 |
| Global Movement | 337 | 478 | 590 | 814 |
| Learning Resources | 451 | 492 | 561 | 633 |
| Recognition | 632 | 854 | 756 | 923 |
| Get Involved | 531 | 708 | 736 | 1003 |
| Membership | 675 | 809 | 906 | 1023 |
| Contact | 736 | 1158 | 952 | 1356 |

Tamil should retain natural readability. The corrective approach should prioritise safe wrapping, appropriate available width, sensible line height and content distribution.

## I3. Language switching and refresh persistence

### Directly verified browser results

| Page | Switch result | Refresh result | Status |
|---|---|---|---|
| Contact | Changes to /ta/contact/ | Tamil preserved | PASS |
| Learning Resources | Changes to Tamil library URL | Tamil preserved | PASS |
| Future Civilization | Changes to Tamil URL and preserves selected framework fragment | Tamil preserved | PASS |
| Global Movement | Changes to Tamil URL | Tamil preserved | PASS |
| Get Involved | Tamil displayed on English URL | Reverts to English | FAIL |
| Membership | Tamil displayed on English URL | Reverts to English | FAIL |
| Recognition | English displayed on Tamil URL | Reload restores Tamil | FAIL |
| Schools | Tamil displayed on English URL | Reverts to English | FAIL |
| Teachers | Tamil displayed on English URL | Reverts to English | FAIL |
| Youth | Tamil displayed on English URL | Reverts to English | FAIL |
| Club | Tamil displayed on English URL | Reverts to English | FAIL |
| Partnerships | Tamil displayed on English URL | Reverts to English | FAIL |
| Programmes | Only selected labels switch | English heading and paragraphs remain | FAIL |
| Communities | No functional header language toggle | No Tamil route | FAIL |
| Home | Static English language label | No Tamil route | FAIL |
| About | Static English language label | No Tamil route | FAIL |

Additional programme pages provide local language switching, but refresh persistence was not independently established for every implementation.

## I4. Bilingual root causes

1. Some pages derive language from the URL.
2. Some pages initialise language from the URL and subsequently change only React state.
3. Others always initialise in English.
4. Several pages implement their own internal language buttons.
5. The shared header accepts an optional language callback.
6. The shared footer remains English.
7. English navigation labels persist on Tamil routes.
8. Several pages update local lang attributes while the root document remains English.
9. Shared destinations frequently discard the selected language.
10. The Programmes index contains partially translated interface elements alongside English content.

A single language-management approach is necessary for predictable bilingual navigation.

## I5. Content integrity

### Confirmed findings

- Roadmap, Governance and Impact render their primary titles as H2 elements without an H1.
- Programmes retains substantial English content after selecting Tamil.
- Tamil overflow risks conceal portions of meaningful headings.
- The previously corrected Contact page preserves 72 comprehensive FAQ entries and seven Contact-specific entries per language.
- Disabled production-dependent Contact functionality remains accurately represented.

### Unverified

A complete comparison between all 30 implementations and their original source documents was outside this design-focused audit. No complete website content-coverage percentage is claimed.

Original educational content, diagrams, disclaimers and approved photographs must remain protected during subsequent corrections.

———

# J. Shared design system recommendations

## J1. Proposed architecture

The current React architecture can support the required improvements incrementally.

| Design system area | Recommended standard | Existing foundation |
|---|---|---|
| Colour tokens | Consolidate equivalent navy, green, gold, ivory and text colours | styles/tokens.css |
| Typography | English and Tamil semantic text roles | Existing font tokens |
| Spacing | Extend existing 8, 16, 24, 32 and 48px spacing scale | Existing spacing tokens |
| Container | 1320px default maximum with approved narrow editorial variants | .page-container |
| Section wrapper | Shared spacing presets and optional visual variants | .section-pad |
| Hero | Common responsive styling with photographic, split and editorial variants | Home hero |
| Buttons | Gold primary, outlined secondary and accessible text links | Existing .button styles |
| Cards | Shared radii, shadows, padding and hover behaviour | Framework cards |
| Forms | Shared field, error, consent and availability treatments | Existing Contact form |
| Accordion | Consistent native keyboard-accessible controls | Contact FAQ |
| Animation | Reusable entrance, reveal and hover presets | Existing Home CSS |
| Global layout | Single route-aware header and footer | Current shared components |
| Language | Central route and locale resolution | Working Contact and Learning implementations |
| Navigation | Authoritative route metadata and alias mapping | App.jsx, navigation data |

## J2. Recommended hero variants

| Variant | Applicable pages | Direction |
|---|---|---|
| Primary photographic | Home, About, Human Development, Programmes, Schools | Follow the existing Home hierarchy and alignment |
| Extended photographic | Club, Educator, Volunteer, Membership, Partnerships, Contact | Use common typography with extended introductory content below |
| Split photograph | Healthcare, Corporates, Communities, Youth | Preserve approved subject positioning and image columns |
| Panoramic | Learning Centre and Global Vision | Preserve wide imagery and composition-specific proportions |
| Portrait editorial | Founder | Preserve portrait and message hierarchy |
| Centred educational introduction | Journey, Individuals, Families | Preserve editorial composition with shared typography roles |
| Section-led | Roadmap, Governance, Impact | Retain existing structure without adding artificial heroes |

### Responsive sizing direction

- Use Home's responsive, content-driven sizing as the starting point.
- Avoid mandatory viewport-height heroes.
- Allow longer Tamil content to expand safely.
- Keep image focal points independent from text alignment.
- Use consistent maximum content width and horizontal gutters.
- Preserve compact compositions where they serve the page's purpose.

## J3. Accessibility priorities

| Finding | Evidence | Recommendation |
|---|---|---|
| Missing H1 | Three section-based pages | Provide one semantic primary title |
| Small carousel controls | Inactive target approximately 8×8px | Increase clickable area while preserving visual dots |
| Navigation focus | Existing 3px gold focus outline verified | Retain and apply consistently |
| Gold eyebrow contrast | 3.94:1 on white | Improve contrast for small text |
| Framework eyebrow contrast | 3.70:1 on ivory | Select a suitable existing darker treatment or approve an accessible adjustment |
| Tamil overflow | Multiple measured failures | Correct wrapping before reducing font size |
| Reduced motion | Home successfully suppresses animations | Apply equivalent behaviour to independent components |
| Footer language | English content on Tamil pages | Use approved bilingual strings |
| Header language | English navigation on Tamil routes | Centralise translated navigation content |
| Image alternatives | Attributes present, some empty | Review meaningful versus decorative use |

The Home Page is the visual reference, but its measured accessibility weaknesses should also be addressed during the correction phase.

## J4. Performance recommendations

- Optimise the 27 identified assets exceeding one million bytes.
- Review the 13 additional byte-identical image files before any asset consolidation.
- Preserve existing high-priority hero loading.
- Verify lazy loading for below-the-fold photographs.
- Retain explicit image dimensions or aspect-ratio reservations.
- Review density-aware asset selection for large photographic backgrounds.
- Avoid unnecessary hero downloads where the mobile design hides the photograph.
- Preserve the existing lightweight motion implementation.

The audit did not establish measured Lighthouse scores, cumulative layout shift values, real-user loading performance or production Core Web Vitals.

———

# K. Prioritised correction roadmap

## K1. P0 — Critical corrections

Recommended first implementation phase.

| ID | Root cause | Affected pages | Exact files | Proposed correction | Shared fix | Risk | Validation |
|---|---|---|---|---|---|---|---|
| P0-01 | Footer fragment generation assumes Home anchors | 23 implementations | components/layout/SiteFooter.jsx | Introduce valid route-aware links and back-to-top targets | Yes | High | All 59 registered entries, footer link resolution |
| P0-02 | Incorrect destination array | Get Involved | pages/GetInvolved/GetInvolvedPage.jsx | Correct expertise, learning and donation destinations | Local | Low | English and Tamil CTA navigation |
| P0-03 | Missing approved Club photograph | Programmes, Youth | pages/Programmes/content.js, pages/Programmes/YouthPage.jsx, associated public asset | Restore approved file or correct path | Yes | Low | Decode and responsive image loading |
| P0-04 | Tamil headings exceed clipped containers | Membership, Recognition, Get Involved | MembershipPage.module.css, RecognitionPage.module.css, GetInvolvedPage.module.css | Correct wrapping, available width and responsive columns | Partly | Medium | Tamil at 320, 375, 390 and 768px |

## K2. P1 — High-priority corrections

| ID | Root cause | Affected pages | Files requiring changes | Proposed correction | Risk |
|---|---|---|---|---|---|
| P1-01 | Multiple language-state implementations | Bilingual pages | App.jsx, SiteHeader.jsx, page JSX components | Centralise locale routing and persistence | High |
| P1-02 | Missing or partial translations | Home, About, Communities, Programmes, shared layout | HomePage.jsx, AboutPage.jsx, CommunitiesPage.jsx, ProgrammesPage.jsx, SiteHeader.jsx, SiteFooter.jsx, associated content files | Restore approved bilingual content | High |
| P1-03 | Independent hero sizing | Contact, Club, Educator, Volunteer, Partnerships, Membership | Respective JSX and CSS modules | Consolidate hero dimensions and relocate surplus original introductory copy | High |
| P1-04 | Independent heading scales | All major page groups | styles/tokens.css, styles/global.css, page CSS modules | Establish semantic typography roles | High |
| P1-05 | Conflicting content containers | About, Global Vision, Learning, Get Involved and programme pages | styles/global.css, affected CSS modules | Consolidate equivalent wrapper widths | Medium |
| P1-06 | Insufficient native hero resolution | Contact, Membership, Partnerships and selected programme heroes | Corresponding page JSX and approved public image files | Obtain suitable original high-resolution assets | Medium |
| P1-07 | Uncontrolled mobile crop and tablet layouts | Youth, Corporates, Club, Educator, Volunteer, Contact | Page CSS modules | Responsive focal and composition rules | Medium |
| P1-08 | Incorrect heading hierarchy | Roadmap, Governance, Impact | pages/About/sections/Roadmap.jsx, Governance.jsx, Impact.jsx | Restore primary H1 semantics | Low |
| P1-09 | Small controls and insufficient text contrast | Home and repeated shared components | styles/global.css, styles/site.css, components/home/Hero.jsx | Improve hit areas and accessible small-text contrast | Medium |

Required validation: Repeat the full route and viewport sweep, keyboard interactions, language refresh tests, title and metadata checks, and targeted visual approval of changed heroes.

## K3. P2 — Medium-priority corrections

| ID | Root cause | Affected files | Proposed correction | Shared fix | Risk |
|---|---|---|---|---|---|
| P2-01 | Independent section spacing | styles/global.css, page modules | Shared section spacing presets | Yes | Medium |
| P2-02 | Duplicate button styling | styles/global.css, programme and involvement modules | Consolidate primary and secondary button roles | Yes | Medium |
| P2-03 | Inconsistent cards and controls | Page CSS modules | Shared visual primitives for equivalent components | Yes | Medium |
| P2-04 | Independent animation behaviour | styles/site.css, styles/global.css, page modules | Reuse Home motion presets and reduced-motion handling | Yes | Medium |
| P2-05 | Incorrect active navigation | SiteHeader.jsx, data/navigation.js | Centralise active-path matching | Yes | Medium |
| P2-06 | Page CSS affects shared header/footer | TeachersPage.module.css, HealthcareProfessionalsPage.module.css, Contact and Membership modules | Isolate page styling from shared layout | Yes | Medium |
| P2-07 | Oversized and duplicate images | Existing public image assets and referencing components | Optimise delivery without replacing approved imagery | Partly | Medium |
| P2-08 | Inconsistent form availability messaging | Get Involved, Membership, Partnerships, Contact JSX | Standardise honest unavailable states and validation presentation | Yes | Low |

Required validation: Component states, responsive layouts, hover effects, keyboard navigation, reduced motion, loading behaviour and visual regression checks.

## K4. P3 — Low-priority refinements

| ID | Root cause | Files | Proposed correction | Risk |
|---|---|---|---|---|
| P3-01 | Decorative treatment varies | Hero and section modules | Review selective gold emphasis, dividers and icon alignment | Low |
| P3-02 | Route and metadata duplication | App.jsx, page metadata effects | Standardise alias and language metadata handling | Medium |
| P3-03 | CSS maintenance overhead | styles/, page CSS modules | Review redundant declarations, breakpoints and unused variants | Medium |

## K5. Recommended implementation sequence

| Phase | Scope | Expected outcome |
|---|---|---|
| 2.1 | Critical navigation, missing asset and Tamil clipping | Restore basic usability and accessible content |
| 2.2 | Shared language and layout architecture | Consistent navigation and refresh behaviour |
| 2.3 | Design tokens, typography and containers | Establish one consistent visual foundation |
| 2.4 | Hero standardisation | Align all applicable pages with the approved Home direction |
| 2.5 | Image delivery and focal positioning | Improve visual clarity without changing approved photographs |
| 2.6 | Cards, buttons, spacing and motion | Consolidate repeated interactions |
| 2.7 | Accessibility and responsive regression testing | Verify English and Tamil across registered routes |
| 2.8 | Final release-readiness audit | Document remaining operational dependencies |

### Change control recommendation

The original content files and existing photographs should be treated as protected inputs throughout the correction phase.

Where bilingual content is missing, resolve it using the authoritative source documents. Where hero content is relocated, verify that every original paragraph remains available.

———

# L. Final audit verdict

| Audit category | Verdict | Principal reason |
|---|---|---|
| Visual consistency | FAIL | Independent styling systems produce noticeable differences |
| Hero consistency | FAIL | Excessive variation in height, alignment and heading scale |
| Typography | FAIL | Different display families, weights, sizes and semantic hierarchy |
| Image quality and delivery | PARTIAL PASS | Missing image, confirmed enlargement and oversized assets |
| Shared layout architecture | PARTIAL PASS | Common components exist, but footer destinations and inherited styles require correction |
| Responsive design | FAIL | Confirmed Tamil overflow and excessive hero heights |
| Navigation | FAIL | Invalid shared footer links and enquiry destinations |
| Bilingual consistency | FAIL | Missing translations, inconsistent routing and refresh failures |
| Animation consistency | PARTIAL PASS | Strong Home implementation with inconsistent page-level adoption |
| Frontend functionality | PARTIAL PASS | Core interactions function, with several navigation and language regressions |
| Accessibility | FAIL | Heading hierarchy, contrast, touch targets and clipped text |
| Content integrity | PARTIAL PASS | Meaningful structures preserved, with incomplete bilingual presentation and remaining source-verification limitations |
| Production readiness | FAIL | Frontend defects and known operational dependencies remain |

## Known production dependencies

These remain separate from the unexpected frontend defects.

- Authorised Contact enquiry backend.
- Secure attachment validation and storage.
- Restricted safeguarding and complaints handling.
- Secure personal-data request handling.
- Verified organisational contact information.
- Approved legal and policy documents.
- Membership and partnership submission services.
- Published Learning Centre resources.
- Global website search implementation.
- FAQ feedback persistence and approved review information.

# Final overall verdict: FAIL

The existing website is suitable for an incremental design-system consolidation phase. Its React architecture, shared header and footer, homepage styling foundation, page-specific photographs and interactive educational components can all be retained.

The recommended immediate priority is Phase 2.1 — critical navigation, missing programme imagery and Tamil responsive corrections.

Subsequent improvements should consolidate shared styling and bilingual architecture before making individual page refinements.

———

Audit complete.

- No application or content files modified.
- No photographs generated, replaced or downloaded.
- No dependencies installed.
- No real forms submitted.
- No production data modified.
- No commits or pushes performed.
- Temporary local audit server stopped.

Awaiting your explicit approval before beginning any corrections.
