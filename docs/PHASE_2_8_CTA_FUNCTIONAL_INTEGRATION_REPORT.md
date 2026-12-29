# Phase 2.8 ? CTA functional integration

**Technical PARTIAL PASS ? Manual Visual Approval PENDING**

| Metric | Result |
|---|---:|
| Unique page implementations inspected | 30 |
| CTA instances | 203 |
| Already functional | 100 |
| Incorrect or unavailable before integration | 103 |
| Corrected | 95 |
| Verified PASS | 195 |
| Verified FAIL | 0 |
| Blocked | 8 |
| Not tested | 0 |
| Functional coverage | 195 / 203 = 96.06% |

## Scope and evidence

The inventory counts placements, including repeated hero and closing actions. English and Tamil versions share one row. Shared header and footer actions count once. The scan included Home, About and its four sections, Human Development and its three subpages, Programmes and nine subpages, Get Involved and three subpages, both Learning pages, three Global Vision pages and Contact. Founder, Roadmap, Governance, Lifelong Journey, Individuals and Families had no additional page CTAs. Menu navigation, skip links, language controls, filters, carousels, tabs and accordion controls are excluded.

- Chrome automation on Vite development activated each available placement at 1440px in English and 375px in Tamil. The batch used DOM activation, reduced motion and substitute image responses. Checks covered visibility, actionable state, URL, unique fragment and position, heading, language, document continuity, loading DOM, console and runtime errors. Targeted reruns resolved a search-state reset timeout and two scroll timing flags. Stage links selected their corresponding stage. Share used an intercepted Web Share call. Library search used a sample query.
- Representative real-image checks used keyboard Enter and mobile touch on cards, shared links, hero and volunteer controls. The sticky header now supplies the actual scroll offset. The Learning Centre and Global Vision regression used immediate Home and About links, history traversal and a loading observer. Zero loading insertions, blank main frames, shell remounts or browser errors in those checks.
- One production build passed with 2,373 modules. Main JS was 1,892.32 kB raw and 441.66 kB gzip. Vite retained the existing large-chunk advisory. Phase 2.7G.3 static imports and layout are unchanged.
- No information was submitted, uploaded or shared externally. Eight blocked controls are listed below. The site has no enabled site-wide search, membership registration, certificate verification, contact submission or attachment upload. Get Involved and Partnerships explicitly report submission unavailable. Partnership document upload is disabled. No service was invented or bypassed.
- A navigation PASS means the existing guidance, preview or form opened. It does not certify registration, nomination, donation or service delivery. Educator, volunteer and club interest links lead to existing steps or the general participation enquiry preview. The health and environmental cards use the relevant Future Civilization topics. A separate Wheel of Health page was unavailable.

## Files changed

Paths are relative to frontend. This report is the only documentation change.

- `src/components/home/CommunitySections.jsx`
- `src/components/home/FrameworkSection.jsx`
- `src/components/home/Hero.jsx`
- `src/components/home/PhilosophyProgrammes.jsx`
- `src/components/layout/SiteFooter.jsx`
- `src/components/layout/SiteHeader.jsx`
- `src/locale.jsx`
- `src/pages/About/AboutPage.jsx`
- `src/pages/About/sections/Impact.jsx`
- `src/pages/GetInvolved/MembershipPage.jsx`
- `src/pages/GlobalVision/FutureCivilization.jsx`
- `src/pages/GlobalVision/HumanityPeace.jsx`
- `src/pages/HumanDevelopment/HumanDevelopmentPage.jsx`
- `src/pages/Programmes/ClubPage.jsx`
- `src/pages/Programmes/CommunitiesPage.jsx`
- `src/pages/Programmes/CorporatesPage.jsx`
- `src/pages/Programmes/EducatorPage.jsx`
- `src/pages/Programmes/Schools/SchoolsPage.jsx`
- `src/pages/Programmes/VolunteerNetworkPage.jsx`
- `src/styles/global.css`

## Destination mapping

Kept and Fixed both passed in English and Tamil. Same means the previous action matched the destination. Document link means the same target now uses client-side navigation. Rows follow page order. English paths represent the matching localized routes. Tamil uses /ta/ aliases for Contact, Get Involved, Membership, Recognition, Learning Resources, Global Movement and Future Civilization, and lang=ta elsewhere. Fragments and stage parameters are retained.

| Page | CTA label | Previous action | Destination or blocker | Status |
|---|---|---|---|---|
| Header | Search | Unavailable | Site search disabled, no site-wide search destination | BLOCKED |
| Header | Join LIVE IN PEACE | Document link | /join-membership | Fixed |
| Home | Join LIVE IN PEACE | #join | /join-membership | Fixed |
| Home | Explore Our Mission | Same | #vision | Kept |
| Home | Explore Our Mission | Same | #vision | Kept |
| Home | Peace Tree™ | Inert card | /human-development#peace-tree | Fixed |
| Home | Wheel of Human Development™ | Inert card | /human-development#framework | Fixed |
| Home | Wheel of Health™ | /future-civilization/#health | Exact framework destination unavailable | BLOCKED (2.8.2) |
| Home | Civilization Framework™ | Inert card | /future-civilization/#civilization-framework | Fixed |
| Home | Human Development Education | Inert card | /human-development | Fixed |
| Home | Family Learning | Inert card | /human-development/families | Fixed |
| Home | Educator Development | Inert card | /programmes/educators | Fixed |
| Home | Community Participation | Inert card | /programmes/communities | Fixed |
| Home | Workplace Wellbeing | Inert card | /programmes/corporates | Fixed |
| Home | Environmental Responsibility | Inert card | /future-civilization/#nature-environment | Fixed |
| Home | Join LIVE IN PEACE | #join | /programmes/clubs#membership | Fixed |
| Home | Become a LIVE IN PEACE Educator | #join | /programmes/educators#application | Fixed |
| Home | Become a member. | Inert card | /join-membership | Fixed |
| Home | Volunteer your time. | Inert card | /programmes/volunteers | Fixed |
| Home | Share your professional knowledge. | Inert card | /get-involved#involved-enquiry | Fixed |
| Home | Participate in a local club. | Inert card | /programmes/clubs#membership | Fixed |
| Home | Collaborate as an institution. | Inert card | /get-involved/partnerships | Fixed |
| Home | Support educational and community initiatives. | Inert card | /get-involved#participation-pathways | Fixed |
| Footer | LIVE IN PEACE GLOBAL Home | Document link | / | Fixed |
| Footer | About Us | Document link | /about | Fixed |
| Footer | Vision & Mission | Document link | /#vision | Fixed |
| Footer | Human Development | Document link | /human-development | Fixed |
| Footer | Learning Programmes | Document link | /programmes | Fixed |
| Footer | Educator Network | Document link | /programmes/educators | Fixed |
| Footer | LIVE IN PEACE Clubs | Document link | /programmes/clubs | Fixed |
| Footer | Join LIVE IN PEACE | Document link | /join-membership | Fixed |
| Footer | Volunteer your time. | Document link | /programmes/volunteers | Fixed |
| Footer | Collaborate as an institution. | Document link | /get-involved/partnerships | Fixed |
| Footer | Our Commitment | Document link | /#commitment | Fixed |
| Footer | Back to top | Same | #root | Kept |
| About | Explore Our Purpose | Same | #purpose | Kept |
| About | Join LIVE IN PEACE | /#join | /join-membership | Fixed |
| About | Become a Member | /#join | /join-membership | Fixed |
| About | Volunteer | /#join | /programmes/volunteers | Fixed |
| About | Become an Educator | /#join | /programmes/educators | Fixed |
| About | Partner With Us | /#join | /get-involved/partnerships | Fixed |
| Human Development | Explore Our Framework | Same | #framework | Kept |
| Human Development | Explore the ten dimensions | Same | #dimensions | Kept |
| Human Development | Join LIVE IN PEACE | /#join | /join-membership | Fixed |
| Programmes | Explore Programmes | Same | #programme-list | Kept |
| Programmes | Explore Programme (schools) | Same | /programmes/schools | Kept |
| Programmes | Explore Programme (teachers) | Same | /programmes/teachers | Kept |
| Programmes | Explore Programme (healthcare-professionals) | Same | /programmes/healthcare-professionals | Kept |
| Programmes | Explore Programme (corporates) | Same | /programmes/corporates | Kept |
| Programmes | Explore Programme (communities) | Same | /programmes/communities | Kept |
| Programmes | Explore Programme (youth) | Same | /programmes/youth | Kept |
| Programmes | Explore Programme (clubs) | Same | /programmes/clubs | Kept |
| Programmes | Explore Programme (educators) | Same | /programmes/educators | Kept |
| Programmes | Explore Programme (volunteers) | Same | /programmes/volunteers | Kept |
| Programmes | Explore Programmes | Same | #programme-list | Kept |
| Get Involved | Explore Ways to Participate | Same | #participation-pathways | Kept |
| Get Involved | Contact Our Team | Document link | /contact | Fixed |
| Get Involved | Join Membership | Document link | /join-membership | Fixed |
| Get Involved | Join the Volunteer Network | Document link | /programmes/volunteers | Fixed |
| Get Involved | Contribute Your Expertise | Same | #involved-enquiry | Kept |
| Get Involved | Explore Learning Centre | Document link | /learning-centre-knowledge-library/ | Fixed |
| Get Involved | Explore LIVE IN PEACE Club | Document link | /programmes/clubs | Fixed |
| Get Involved | Explore Community Programmes | Document link | /programmes/communities | Fixed |
| Get Involved | Explore Partnerships | Document link | /get-involved/partnerships | Fixed |
| Get Involved | Donation Enquiry | Same | #involved-enquiry | Kept |
| Get Involved | Submit Enquiry | Unavailable | Public enquiry service and policies unavailable | BLOCKED |
| Get Involved | Join Membership | Document link | /join-membership | Fixed |
| Get Involved | Become a Volunteer | Document link | /programmes/volunteers | Fixed |
| Get Involved | Share Your Expertise | Document link | /contact#contact-form | Fixed |
| Get Involved | Explore Partnerships | Document link | /get-involved/partnerships | Fixed |
| Contact | SEND US A MESSAGE | Same | #contact-form | Kept |
| Contact | EXPLORE WAYS TO GET INVOLVED | Document link | /get-involved | Fixed |
| Contact | FREQUENTLY ASKED QUESTIONS | Same | #faq | Kept |
| Contact | Legal & Policy Support | Same | #policies | Kept |
| Contact | Policy availability | Same | #policies | Kept |
| Contact | SEND MESSAGE | Unavailable | Contact submission disabled | BLOCKED |
| Contact | JOIN LIVE IN PEACE | Document link | /join-membership | Fixed |
| Contact | EXPLORE GET INVOLVED | Document link | /get-involved | Fixed |
| Contact | CONTACT LIVE IN PEACE | Same | #contact-form | Kept |
| Contact | JOIN LIVE IN PEACE | Document link | /join-membership | Fixed |
| Contact | EXPLORE OUR PROGRAMMES | Document link | /programmes | Fixed |
| Learning Resources | Explore Learning Resources | Same | #discovery | Kept |
| Learning Resources | Discover Knowledge LibraryPlanned library · In development | Same | #library | Kept |
| Learning Resources | Start Your Learning Journey ↓ | Same | #pathways | Kept |
| Learning Resources | Search | Same | Search library by q | Kept |
| Learning Resources | Join LIVE IN PEACE ↗ | Same | /join-membership | Kept |
| Learning Resources | Explore Learning Resources | Same | #discovery | Kept |
| Learning Resources | Contribute a Resource ↗ | Same | /contact | Kept |
| Educational Programmes | Explore Educator Training | Same | #training | Kept |
| Educational Programmes | Become an Educator | Same | /programmes/educators#application | Kept |
| Educational Programmes | Individuals | Same | /human-development/individuals | Kept |
| Educational Programmes | Families | Same | /human-development/families | Kept |
| Educational Programmes | Communities | Same | /programmes/communities | Kept |
| Educational Programmes | Educator Application Guidance | Same | /programmes/educators#application | Kept |
| Educational Programmes | Get Programme Details | Same | /programmes/educators | Kept |
| Humanity & Global Peace | Become a Global Peace Supporter | Same | /join-membership | Kept |
| Humanity & Global Peace | Join the Humanity Movement | Same | /get-involved | Kept |
| Humanity & Global Peace | Share the Message of Peace | Share English URL | Share localized URL | Fixed |
| Humanity & Global Peace | Join LIVE IN PEACE | Same | /join-membership | Kept |
| Humanity & Global Peace | Become a Global Peace Supporter | /get-involved | /join-membership | Fixed |
| Humanity & Global Peace | Partner With Us | Same | /get-involved/partnerships | Kept |
| Humanity & Global Peace | Share the Message of Humanity | Share English URL | Share localized URL | Fixed |
| Global Movement | Join the Global Movement | Same | /join-membership | Kept |
| Global Movement | Become a Global Volunteer | Same | /programmes/volunteers | Kept |
| Global Movement | Build a Local LIVE IN PEACE Community | Same | /programmes/clubs | Kept |
| Global Movement | Become a LIVE IN PEACE Member. | Same | /join-membership | Kept |
| Global Movement | Become a Global Volunteer. | Same | /programmes/volunteers | Kept |
| Global Movement | Start a Local LIVE IN PEACE Club. | Same | /programmes/clubs | Kept |
| Global Movement | Become an Institutional Partner. | Same | /get-involved/partnerships | Kept |
| Global Movement | Share Your Knowledge. | Same | /contact | Kept |
| Future Civilization | Explore the Civilization Framework | Fragment dropped query | /future-civilization/#civilization-framework | Fixed |
| Future Civilization | Be Part of Our Future Vision | Same | /join-membership | Kept |
| Future Civilization | 1Parenthood Preparation. | Same | /human-development/lifelong-journey?stage=1#life-stage | Kept |
| Future Civilization | 2Pregnancy and Responsible Parenting. | Same | /human-development/lifelong-journey?stage=2#life-stage | Kept |
| Future Civilization | 3The First 1,000 Days. | Same | /human-development/lifelong-journey?stage=3#life-stage | Kept |
| Future Civilization | 4Early Childhood Development. | Same | /human-development/lifelong-journey?stage=4#life-stage | Kept |
| Future Civilization | 5School-Age Human Development. | Same | /human-development/lifelong-journey?stage=5#life-stage | Kept |
| Future Civilization | 6Adolescence and Character Formation. | Same | /human-development/lifelong-journey?stage=6#life-stage | Kept |
| Future Civilization | 7Youth, Knowledge and Life Skills. | Same | /human-development/lifelong-journey?stage=7#life-stage | Kept |
| Future Civilization | 8Marriage, Family and Relationships. | Same | /human-development/lifelong-journey?stage=8#life-stage | Kept |
| Future Civilization | 9Adult Life, Work and Social Responsibility. | Same | /human-development/lifelong-journey?stage=9#life-stage | Kept |
| Future Civilization | 10Healthy Ageing, Wisdom and Legacy. | Same | /human-development/lifelong-journey?stage=10#life-stage | Kept |
| Future Civilization | The Family | Fragment dropped query | #family | Fixed |
| Future Civilization | Education | Fragment dropped query | #education | Fixed |
| Future Civilization | Health | Fragment dropped query | #health | Fixed |
| Future Civilization | Technology | Fragment dropped query | #technology | Fixed |
| Future Civilization | Economy and Work | Fragment dropped query | #economy-work | Fixed |
| Future Civilization | Nature and Environment | Fragment dropped query | #nature-environment | Fixed |
| Future Civilization | Global Humanity | Fragment dropped query | #global-humanity | Fixed |
| Future Civilization | Become a Member | Same | /join-membership | Kept |
| Future Civilization | Become a Volunteer | Same | /programmes/volunteers | Kept |
| Future Civilization | Start a LIVE IN PEACE Club | Same | /programmes/clubs | Kept |
| Future Civilization | Become an Institutional Partner | Same | /get-involved/partnerships | Kept |
| Future Civilization | Contribute Knowledge | Same | /contact | Kept |
| Impact | Explore Our Impact | Same | #impact-areas | Kept |
| Impact | Our Approach to Measurement | Same | #impact-measurement | Kept |
| Impact | Join Membership | /#join | /join-membership | Fixed |
| Impact | Become a Volunteer | /#join | /programmes/volunteers | Fixed |
| Impact | Explore Our Programmes | /human-development | /programmes | Fixed |
| Impact | Partner With Us | /#join | /get-involved/partnerships | Fixed |
| Membership | Join LIVE IN PEACE — Free Membership | Same | #membership-application | Kept |
| Membership | Explore Membership Benefits | Same | #membership-benefits | Kept |
| Membership | Become a Volunteer | Document navigation, English only | /programmes/volunteers | Fixed |
| Membership | Apply for Free Membership | Unavailable | Membership registration disabled | BLOCKED |
| Membership | Join LIVE IN PEACE — Free Membership | Same | #membership-application | Kept |
| Membership | Explore Our Programmes | Document link | /programmes | Fixed |
| Membership | Become a Volunteer | Document navigation, English only | /programmes/volunteers | Fixed |
| Recognition | Verify Certificate | Unavailable | Certificate verification disabled | BLOCKED |
| Recognition | Explore Recognition Programmes | Same | #recognition-framework | Kept |
| Recognition | Nominate a Contributor | Same | #nomination-note | Kept |
| Recognition | View Certificate Verification | Same | #certificate-verification | Kept |
| Recognition | Contact the Recognition Team | Document link | /contact#contact-form | Fixed |
| Partnerships | Become a Partner | Same | #partnership-enquiry | Kept |
| Partnerships | Explore Partnership Opportunities | Same | #opportunities | Kept |
| Partnerships | Submit Partnership Interest | Same | #partnership-enquiry | Kept |
| Partnerships | Submit Partnership Interest | Unavailable | Partnership submission handler reports unavailable | BLOCKED |
| Partnerships | Become a Partner | Same | #partnership-enquiry | Kept |
| Partnerships | Submit Partnership Interest | Same | #partnership-enquiry | Kept |
| Partnerships | Contact the Partnership Team | Same | #partnership-enquiry | Kept |
| Schools | Explore the School Programme | Same | #schools-content | Kept |
| Schools | Get in Touch for School Partnership | /#join | /get-involved/partnerships | Fixed |
| Teachers | Join the Educator Community | Document link | /programmes/educators | Fixed |
| Healthcare | Get in Touch for Partnership | Document link | /get-involved/partnerships | Fixed |
| Corporates | Partner with LIVE IN PEACE | Same | #corporate-partnerships | Kept |
| Corporates | Introduce LIVE IN PEACE at Your Workplace | Same | #corporate-programmes | Kept |
| Corporates | Become a Corporate Partner | #corporate-partnerships | /get-involved/partnerships | Fixed |
| Corporates | Organise a Workplace Programme | Same | #corporate-programmes | Kept |
| Corporates | Establish a Corporate LIVE IN PEACE Club | #corporate-partnerships | /programmes/clubs#start | Fixed |
| Youth | Join the LIVE IN PEACE Youth Movement | Same | #member | Kept |
| Youth | Become a Youth Volunteer | Same | #volunteer | Kept |
| Youth | Start a Youth Club | Same | #coordinator | Kept |
| Youth | Join as a Youth Member | Same | #member | Kept |
| Youth | Become a Youth Volunteer | Same | #volunteer | Kept |
| Youth | Start a LIVE IN PEACE Youth Club | Same | #coordinator | Kept |
| Youth | Become a Youth Development Partner | Same | #partner | Kept |
| Communities | Join LIVE IN PEACE | /#join | /join-membership | Fixed |
| Communities | Explore community programmes | Same | #community-programmes | Kept |
| Communities | Join LIVE IN PEACE | /#join | /join-membership | Fixed |
| Communities | Join LIVE IN PEACE | /#join | /join-membership | Fixed |
| Club | Become a Club Member | Same | #membership | Kept |
| Club | Start a LIVE IN PEACE Club | /#join | #start | Fixed |
| Club | Volunteer With Us | /#join | /programmes/volunteers | Fixed |
| Club | Start a LIVE IN PEACE Club | /#join | /get-involved#involved-enquiry | Fixed |
| Club | Become a Club Member | /#join | /join-membership | Fixed |
| Club | Volunteer With Us | /#join | /programmes/volunteers | Fixed |
| Club | Join Us. Start a Club. Make a Positive Difference. | Same | #membership | Kept |
| Club | Start a LIVE IN PEACE Club | /#join | #start | Fixed |
| Club | Volunteer With Us | /#join | /programmes/volunteers | Fixed |
| Educators | Become a LIVE IN PEACE Educator | /#join | #application | Fixed |
| Educators | Explore Educator Training | Same | #training | Kept |
| Educators | Partner as an Educational Institution | /#join | /get-involved/partnerships | Fixed |
| Educators | Apply to Become a LIVE IN PEACE Educator | /#join | /get-involved#involved-enquiry | Fixed |
| Educators | Apply to Become a LIVE IN PEACE Educator | /#join | #application | Fixed |
| Volunteers | Become a Volunteer | /#join | #volunteer-steps | Fixed |
| Volunteers | Explore Volunteer Opportunities | Same | #opportunities | Kept |
| Volunteers | Start a Volunteer Team | Same | #team | Kept |
| Volunteers | Become a Volunteer | /#join | /get-involved#involved-enquiry | Fixed |
| Volunteers | Start a Volunteer Team | /#join | /get-involved#involved-enquiry | Fixed |
| Volunteers | Become a Volunteer | /#join | #volunteer-steps | Fixed |
| Volunteers | Start a Volunteer Team | Same | #team | Kept |
| Volunteers | Explore Volunteer Opportunities | Same | #opportunities | Kept |
| Contact | Attachment | Disabled | Attachments explicitly unavailable | BLOCKED |
| Partnerships | Relevant Documents (optional) | Disabled | Secure document upload service unavailable | BLOCKED |

## Phase 2.8.1 — Blocked CTA resolution

**Technical PARTIAL PASS · Manual Visual Approval PENDING**

195 previously verified + 1 newly resolved = **196/203 functional (96.55%)**. Seven backend-dependent actions remain blocked. The original inventory above records the Phase 2.8 baseline.

| Blocked CTA and component | Root cause | Fix applied | Current status | Remaining dependency |
|---|---|---|---|---|
| Header Search · SiteHeader | Disabled trigger | Search 33 existing navigation entries by English or Tamil labels and aliases, then follow localized router links | PASS | None for page and section lookup |
| Submit Enquiry · GetInvolvedPage | Handler validates but prevents submission | Retained form and notice | BLOCKED | Enquiry creation API and queue for identity, location, email, age group, language, interests, skills, availability, message and consent. Approve intake and review ownership. |
| SEND MESSAGE · ContactPage | Submit disabled | Retained contact fields and validation | BLOCKED | Message creation API and inbox for name, email, country, language, subject, message, optional phone and organisation. Approve routing and privacy notice. |
| Apply for Free Membership · MembershipPage | Registration offline | Retained application preview | BLOCKED | Application creation API and member database for identity, age, guardian if applicable, location, language, contact, category, interests and consent. Approve eligibility, guardian checks, email verification and duplicate handling. |
| Verify Certificate · RecognitionPage | No authoritative records | Retained number field and disabled verification | BLOCKED | Verification lookup by certificate number against issuer records with validity and revocation status. Approve public disclosure fields and issuer access. |
| Submit Partnership Interest · PartnershipsPage | Handler reports unavailable | Retained proposal form and notice | BLOCKED | Proposal creation API and review queue for organisation, type, location, representative, role, contact, area, proposal, support and consent. Approve reviewers and validation rules. |
| Attachment · ContactPage | Upload disabled | Retained optional file control | BLOCKED | Secure upload operation bound to a contact message. Approve file types, size and retention. |
| Relevant Documents · PartnershipsPage | No secure upload service | Retained optional document control | BLOCKED | Same upload service bound to a proposal. Approve document types, limits and reviewer permissions. |

The backend and database directories contain planning notes only. The affected components have no connected API or configured service client. No endpoint URLs were assumed. Public intake needs server validation, abuse controls, approved consent and retention rules, and authenticated staff access. Verification needs rate limits and minimal output. Uploads require scoped authorization, file signature and size checks, malware screening, private storage and restricted retrieval. No submissions or uploads were made.

Changed `frontend/src/components/layout/SiteHeader.jsx` and `frontend/src/styles/site.css`. Search runs locally over navigation metadata, without indexing article bodies or collecting queries. Chrome checks on development passed in both locales at 375px touch and 1440px keyboard, including input focus, empty results, dismissal and selection. Learning Centre and Global Vision rendered with zero observed loading indicators, document reloads or browser errors. The existing Tamil Join CTA opened `/ta/join-membership`. Remaining unchanged CTA evidence carries forward. One production build passed with the existing large-chunk advisory.

## Phase 2.8.2 — Wheel of Health™

**BLOCKED.** The previous verification accepted a general Health topic as a framework match. In `frontend/src/components/home/FrameworkSection.jsx:6–11,22–28`, the third card uses the shared LocaleAnchor with an indexed destination of `/future-civilization/#health`. The arrow has no separate click handler. FutureCivilization.jsx opens that topic and calls scrollIntoView. The registered routes and approved content provide only the Home card summary for Wheel of Health™, with no dedicated page or exact section to link to.

Chrome clicks on the actual arrows at 375px touch and 1440px desktop in English and Tamil opened “Health – A Foundation for Human Wellbeing” or its Tamil equivalent on all four Wheel of Health attempts. The next-Home-section symptom was not reproduced. All 12 adjacent clicks reached the matching Peace Tree, Wheel of Human Development and Civilization Framework sections. Language persisted with zero loading indicators or blank main frames across 16 activations.

Only this report changed. The incorrect link remains pending an approved destination. No build was needed. **195/203 verified (96.06%), 8 blocked**, including the seven prior service blockers. Manual visual approval pending.
