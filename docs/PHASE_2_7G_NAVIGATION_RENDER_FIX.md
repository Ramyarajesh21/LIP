# Phase 2.7G Navigation Render Fix

## Actual root cause

The Learning Centre and Global Vision page components are loaded with `React.lazy`. Their route-level `Suspense` boundaries in `frontend/src/App.jsx` used `fallback={null}`. When a destination chunk was not ready, React replaced the route subtree with nothing. Each affected page owns its `SiteHeader` and `SiteFooter`, so this produced a full blank viewport until the chunk resolved. This is a rendering gap, not a scroll restoration or reveal visibility defect.

The neighboring lazy Recognition route uses a visible fallback, which is consistent with this diagnosis. Phase 2.7E–F reports also confirm the shared reveal observer and animations were validated separately; they were not changed here.

## Affected routes

- Learning Centre: `/learning-centre`, `/learning-centre/learning-resources`, `/learning-centre/educational-programmes`, `/learning-centre-knowledge-library/`, and `/ta/learning-centre-knowledge-library/`.
- Global Vision: `/humanity-global-peace/`, `/global-vision/humanity-global-peace`, `/global-movement/`, `/ta/global-movement/`, `/future-civilization/`, and `/ta/future-civilization/`.
- Existing redirects into these routes continue to use the same loading state.

## Modified files and fix

- `frontend/src/App.jsx`: replaced the five affected null Suspense fallbacks with a shared `NavigationLoading` shell. It renders the existing shared header and footer and a localized, announced loading status.
- `frontend/src/styles/site.css`: added compact loading-state styling and a reduced-motion-safe indicator.

No route definitions, page content, images, reveal components, scroll logic, locale mapping, or dependencies were changed.

## Before and after

- **Before:** when a lazy route suspended, its entire page subtree including header and footer disappeared, leaving an empty viewport until the route chunk rendered.
- **After:** the shared header and footer remain represented and the content area shows a localized loading status until the page is ready. Once loaded, the original page and its approved reveal animations render as before.

## Validation results

- Production build: **PASS**. `npm.cmd run build -- --outDir .phase27g-build` transformed 2,373 modules and completed in 4.22 seconds. The pre-existing large main-chunk advisory remains.
- Direct route loads at 375px: **PASS** for ten Learning Centre and Global Vision English/Tamil paths. Each returned HTTP 200 with one header, one footer, one main region, no broken completed images, no horizontal overflow, and no browser page errors.
- Desktop 1440px reveal check: **PASS** on Learning Centre Educational Programmes, Tamil Future Civilization, and the working Communities comparison page. After scrolling to the bottom, all reveal targets were visible, document scroll width matched the viewport, no completed images were broken, and there were no browser page errors.
- Internal navigation and browser history: **PASS**. At 1440px, opened the Learning Centre navigation dropdown and followed its Educational Programmes link; back returned to Home and forward returned to Educational Programmes. Header and footer were present after navigation.
- Browser refresh: **PASS** on Learning Centre Educational Programmes and Tamil Future Civilization.
- English/Tamil rendering: **PASS** on the available direct routes above.
- No source changes were made to the Communities working comparison page.

## Regression results

The production build passed. The tested routes retained their shared shell, loaded images, locale rendering, and reveal visibility. Targeted browser checks found no runtime page errors or horizontal overflow. No unrelated source files were changed for this phase.

## Remaining issues

- Manual visual approval is **PENDING**.
- The pre-existing Vite large-chunk advisory remains (main bundle 1,644.10 kB raw / 384.68 kB gzip); it is unrelated to this fix.
- No screenshot evidence was captured for this phase. The 2.7F reports and existing evidence remain unchanged.

## Status

**Technical PASS** based on root-cause confirmation, production build, and the targeted route, locale, viewport, history, image, overflow, and reveal checks above.

**Manual Visual Approval: PENDING.**

No commit or push was performed.

## Phase 2.7G.1 — Eliminate the visible loading screen during navigation

### Bottleneck and architecture

The route chunks are genuinely asynchronous: the five page modules remain lazy, and their production JavaScript chunks range from 9.26 kB to 69.25 kB raw (3.38 kB to 15.24 kB gzip). A navigation could suspend while the module and its CSS dependencies loaded. In Phase 2.7G the boundary replaced each page’s own header and footer with the loading shell, so chunk latency became a visible full-page state. Reveals are initialized after their page mounts; they were not the route readiness bottleneck.

### Correction

- Added `frontend/src/routePageImports.js` as the shared set of dynamic import functions. `React.lazy` and the preload path call the same import functions, allowing the module loader to reuse an in-flight or completed request.
- Added route-specific preload on pointer entry and keyboard focus of the Learning Centre and Global Vision navigation items and submenu links. No timers or background prefetch of unrelated routes were added.
- Added a pathless `NavigationLayout` around the affected routes in `frontend/src/App.jsx`. The header and footer now sit outside the route-content Suspense boundary and remain mounted while the page outlet changes. The localized loading fallback remains inside the outlet for genuinely slow first loads.
- Removed the duplicated header/footer markup from the five affected page components. Their page content, metadata, locale behavior, and reveals remain unchanged.

### Before and after behavior

- **Before:** an affected navigation waited on a lazy module and could replace the entire page, header, and footer with the spinner shell. Phase 2.7G did not record a numeric navigation latency baseline, so an exact “before” duration is unavailable.
- **After:** pointer/focus intent starts the relevant lazy imports before activation. Navigation among affected routes keeps the shell mounted; page content replaces only the outlet. A safe localized fallback remains available if the module is still pending.

### Bundle and timing evidence

- One final production build passed (2,374 modules, 14.90 seconds). Main bundle changed from the Phase 2.7G build’s 1,644.10 kB raw / 384.68 kB gzip to 1,644.77 kB raw / 384.93 kB gzip: **+0.67 kB raw / +0.25 kB gzip** for the shared loader map and preload wiring.
- The five page chunks remain code-split. Their combined gzip size is about 48.64 kB; those bytes were already separate route chunks before this phase and are not added to the initial main bundle. Chunk size output can vary slightly between builds.
- On the production preview in the local browser, first uncached Global Movement intent-to-chunk completion was **135 ms** from pointer entry to completed chunk response. With the chunk prefetched, submenu click-to-content was **76 ms**. No loading shell was observed during that navigation.
- These are local production-preview measurements without network throttling, not slow-network guarantees. Phase 2.7G has no comparable numeric baseline. On a slow connection, a first direct load or activation before preload completion can still use the retained fallback.

### Validation

- Direct-load coverage: **PASS** for 11 Learning Centre and Global Vision English/Tamil paths at both 375px and 1440px. Every response was HTTP 200; each settled page had one header, one footer, no visible loading shell, no broken completed images, no horizontal overflow, and no browser page errors.
- Internal navigation: **PASS** from Learning Centre to Global Movement. The header and footer DOM nodes remained identical across the route change; the loading shell was never inserted. Repeat navigation uses the already loaded module and stays within the same layout.
- Browser history: **PASS** for back/forward after internal Learning Centre navigation. Direct route loads and refresh were checked in the production preview.
- Reveals: **PASS** at 1440px for Tamil Future Civilization and the Communities working comparison. After scrolling, all reveal targets were visible, with no overflow or broken completed images.
- Console and runtime errors: **none** in the tested route sessions.
- Regression: the Communities comparison page continued to render with one header/footer, no overflow, no broken images, and no page errors. Existing route destinations and the Recognition lazy boundary were not changed.

### Remaining limitations and status

- A direct first load on a genuinely slow network can still display the localized fallback while its page chunk is transferring. Normal pointer/focus-assisted internal navigation on the tested local production preview did not show it.
- Manual Visual Approval remains **PENDING**.

**Phase 2.7G.1 Technical status: PASS** for the measured production-preview environment and listed route checks. No commit or push was performed.

## Phase 2.7G.3 — Final navigation rendering correction

**Reproduction.** Fresh Chrome contexts activated Home header links immediately without hover. Development on port 5173 inserted one loading status each for Learning Centre and Global Vision, zero for About. Global Vision also had one frame without a main region. The older existing production build on port 4183 showed 19 frames without main on each affected click and zero on About. That artifact lacked the newer spinner.

**Cause.** Before this change, `frontend/src/App.jsx:45–63` suspended five lazy routes on the imports in `frontend/src/routePageImports.js:1–5`. Pending modules mounted NavigationLoading and its indicator. About was statically imported. Pointer/focus preloads in `SiteHeader.jsx:56–57,262–272` could lose the race. Redirect-only routes at `App.jsx:78–80` also temporarily omitted the outlet. No nested loading state was found.

**Changes.** Paths below are relative to `frontend/src/`.

- `App.jsx:33–49,82–123` statically imports the five pages, renders aliases immediately alongside URL replacement and shares one header, outlet and footer with Home and About. Recognition retains its lazy boundary. `pages/Home/HomePage.jsx` and `pages/About/AboutPage.jsx` now supply their main content within that layout.
- `components/layout/SiteHeader.jsx` removes speculative imports. `styles/site.css` removes obsolete indicator styles. The pre-existing untracked loader file remains untouched and unused.
- Learning Centre inherited 680px after the loading shell was removed. About and Global Vision also reset restored positions. `App.jsx:55–80` now handles page changes and history by entry key within this layout. Removed competing resets from About and `pages/GlobalVision/{HumanityPeace,GlobalMovement,FutureCivilization}.jsx`, retaining hash handling.

**Build.** One final Vite build succeeded. Compared with the 2.7G.1 report, main JS grew from 1,644.77 to 1,890.60 kB raw and 384.93 to 441.00 kB gzip (+56.07 kB gzip). Main CSS is 71.86 kB gzip. This pays the initial cost to remove five route fetches. The large-chunk warning remains. The historical comparison includes intervening workspace edits.

**Verification.** Chrome through Playwright, 375px touch and 1440px mouse, English and Tamil. Each fresh context clicked one of Learning Resources, Educational Programmes, Humanity & Global Peace, Global Movement or Future Civilization from Home, then About, then the same destination again, followed by Back and Forward. No hover wait. DOM mutation and animation-frame probes ran throughout.

| Server | Scenarios | Affected clicks | Loading insertions | Blank main frames | Shell remounts | Browser errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Development 5173 | 20/20 | 40 | 0 | 0 | 0 | 0 |
| Final preview 4184 | 20/20 | 40 | 0 | 0 | 0 | 0 |

Destination headings appeared, language persisted, reveal checks succeeded and new pages settled at the top. No unexpected jumps observed. Separate scrolled Home/About checks on both servers restored 680px on Back and 450px on Forward. Five additional alias checks per server preserved query and hash. Tests used local Chrome and emulated touch. Shell identity and scroll storage are scoped to this layout. Other layouts retain their existing lifecycle.

**Technical PASS** for the tested navigation matrix. **Manual Visual Approval PENDING** until the user confirms both menus. No commit or push.
