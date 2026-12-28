# Phase 2.4C — Future Civilization leaf correction

**Result:** Scoped correction implemented. **Phase 2.4 technical PASS retained.** Manual visual approval: **PENDING**. Translation approval: **PENDING**.

## Change

The verified issue was on `/future-civilization/` at **1440px**, English and Tamil: the decorative leaf intruded into the copy area. Added one Future Civilization module rule moving that hero’s first direct SVG leaf left, outside the copy measure. The change is limited to [FutureCivilization.module.css](../../frontend/src/pages/GlobalVision/FutureCivilization.module.css). No shared CSS, JSX, copy, image, route, dependency, or other page changed.

The before captures are the existing Phase 2.4A screenshots (the pre-correction state); the new screenshots are in the `phase-2-4c/after/` folder. No pre-correction 1024px captures existed, so that width has a new after capture only.

| Viewport | English before → after | Tamil before → after |
|---:|---|---|
| 320 | [Before](after/future-civilization-en-320.jpg) → [After](phase-2-4c/after/future-civilization-en-320.jpg) | [Before](after/future-civilization-ta-320.jpg) → [After](phase-2-4c/after/future-civilization-ta-320.jpg) |
| 375 | [Before](after/future-civilization-en-375.jpg) → [After](phase-2-4c/after/future-civilization-en-375.jpg) | [Before](after/future-civilization-ta-375.jpg) → [After](phase-2-4c/after/future-civilization-ta-375.jpg) |
| 390 | [Before](after/future-civilization-en-390.jpg) → [After](phase-2-4c/after/future-civilization-en-390.jpg) | [Before](after/future-civilization-ta-390.jpg) → [After](phase-2-4c/after/future-civilization-ta-390.jpg) |
| 768 | [Before](after/future-civilization-en-768.jpg) → [After](phase-2-4c/after/future-civilization-en-768.jpg) | [Before](after/future-civilization-ta-768.jpg) → [After](phase-2-4c/after/future-civilization-ta-768.jpg) |
| 1024 | No prior capture → [After](phase-2-4c/after/future-civilization-en-1024.jpg) | No prior capture → [After](phase-2-4c/after/future-civilization-ta-1024.jpg) |
| 1440 | [Before](after/future-civilization-en-1440.jpg) → [After](phase-2-4c/after/future-civilization-en-1440.jpg) | [Before](after/future-civilization-ta-1440.jpg) → [After](phase-2-4c/after/future-civilization-ta-1440.jpg) |

## Verification

- Targeted browser checks passed for both locale routes at **320, 375, 390, 768, 1024, and 1440px**: correct route and document language, one H1, loaded hero image, no document-width overflow, and the leaf’s right edge outside the copy box at widths where the leaf is shown.
- Captured **12 after screenshots** after fonts and hero image settled. At 1440px, visual comparison confirms the copy area is clear in both locales; the panorama image, wave, text, and CTA layout remain in place.
- `npm.cmd run build` — **PASS** (2,372 modules). Existing Vite warning remains: the main minified JS chunk is about 1,639 kB, above the 500 kB warning threshold. It is unrelated to this change.
- No full-site regression sweep was rerun. The six-width bilingual targeted checks cover the changed route.

## Remaining review

The correction leaves the ornament partly clipped at the far left edge on desktop; a human reviewer should confirm that treatment. No other defect was verified in this scope. **Manual visual approval and translation approval remain PENDING.**
