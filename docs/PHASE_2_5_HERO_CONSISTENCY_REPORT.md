# Phase 2.5 — Hero Consistency Report

**Technical result: PASS.** Manual visual approval: **PENDING**. Translation approval: **PENDING**.

## Work completed

- Reused the Home-derived tokens in `frontend/src/styles/tokens.css`: navy `#17324D`, deep navy `#08253B`, soft navy `#244C68`, display type scale, serif display face, and existing pill CTA radius. Shared behavior is opt-in through `data-hero`; Home’s carousel was not changed.
- Standardized the non-portrait hero frame and type hierarchy. At 320, 375, 390, and 430px, dedicated hero photos and scenic CSS background photos are hidden and the hero uses a deep navy gradient. Tablet and desktop retain their photos and compositions. Founder’s contained portrait remains visible and unchanged.
- Changed the green panorama treatment to navy for the Global Vision panorama family and Learning Resources. Removed the decorative leaf only from `/future-civilization/` and `/learning-centre-knowledge-library/`; their other page-specific imagery and the leaf treatment on unaffected routes remain.
- Converted the split hero surfaces on Corporates, Communities, and Youth to navy, keeping their photographic subjects and layouts.
- Removed excess hero copy while preserving the original strings in existing body sections: Corporates, Club, Educator, Partnerships, Recognition, Get Involved, Membership, Contact, and Volunteer Network. Short existing lead copy and existing CTAs remain in each hero. Repeated mottos were removed from hero display where already represented elsewhere.
- Resolved the duplicate Contact/Membership hero photograph: Membership keeps its membership-branded photo; Contact now uses the existing `frontend/public/assets/images/Program/Volunteer-network/community-members.jpg` project image.

## Validation and evidence

- Browser checks: **240/240** combinations across 24 hero routes, English/Tamil, and 320, 375, 390, 768, and 1440px, plus **48/48** checks at 430px. Verified route locale/path, one H1, hero presence (except the intentionally separate Home master), no document overflow, mobile photo hiding, and desktop/tablet image loading. **0 failures across 288 checks.** The Founder portrait was treated as a portrait composition rather than a background photo.
- After the split-hero color adjustment, a further **30/30** bilingual checks across Corporates, Communities, and Youth passed; **12** tablet/desktop screenshots were refreshed.
- **84** unique Phase 2.5 screenshots cover 14 changed hero routes at 320, 768, and 1440px in both locales. Phase 2.4 baseline screenshots remain available for comparison. Examples: [Contact 320 English before](phase-2-4/after/contact-en-320.jpg) → [after](phase-2-5/screenshots/contact-en-320.jpg); [Contact 1440 English before](phase-2-4/after/contact-en-1440.jpg) → [after](phase-2-5/screenshots/contact-en-1440.jpg); [Knowledge Library 320 Tamil after](phase-2-5/screenshots/knowledge-library-ta-320.jpg); [Future Civilization 1440 Tamil after](phase-2-5/screenshots/future-civilization-ta-1440.jpg); [Corporates 768 Tamil after](phase-2-5/screenshots/corporates-ta-768.jpg).
- [Full route/viewport results](phase-2-5/phase-2-5-check-results.json), [430px results](phase-2-5/phase-2-5-430-check-results.json), and [split-hero follow-up results](phase-2-5/phase-2-5-theme-check-results.json).
- `npm.cmd run build`: **PASS** (2,372 modules). Existing Vite warning remains: the main minified JS chunk is 1,639.11 kB, above the 500 kB warning threshold. This is a bundle warning, not a Phase 2.5 hero defect.

## Files changed in this phase

`frontend/src/styles/heroes.css`; `frontend/src/pages/GlobalVision/{FutureCivilization.jsx,FutureCivilization.module.css,HumanityPeace.module.css}`; `frontend/src/pages/LearningCentre/{LearningResources.jsx,LearningResources.module.css}`; `frontend/src/pages/Contact/ContactPage.jsx`; `frontend/src/pages/GetInvolved/{GetInvolvedPage.jsx,MembershipPage.jsx,MembershipPage.module.css,PartnershipsPage.jsx,RecognitionPage.jsx}`; `frontend/src/pages/Programmes/{ClubPage.jsx,CommunitiesPage.module.css,CorporatesPage.jsx,CorporatesPage.module.css,EducatorPage.jsx,VolunteerNetworkPage.jsx}`.

Other existing uncommitted files were preserved.

## Remaining review

- Human review should compare each route’s 320, 768, and 1440 screenshots with its Phase 2.4 baseline, with particular attention to Tamil title wrapping, CTA stacks, changed Contact image context, and the navy/photography balance on split and panorama compositions.
- Mobile hero photos are visually hidden by CSS. Their source elements remain in the document, so browsers may still request those image resources; no source-level lazy-loading change was made.
- The **Home 768px contrast concern** remains a separate pre-existing finding; Home was not changed to address it. The **320px utility navigation crowding** and **768px Tamil navigation wrapping** are site-chrome findings, outside hero scope.
- Technical PASS does not grant visual or translation approval. Both approvals remain **PENDING**.
