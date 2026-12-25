# Homepage reference map

The PAGE 01 Word document remains authoritative for section order and mandatory content. The attached Homepage.png guides layout and approved framework-card descriptions. All 21 image paths below are relative to `frontend/public/assets/images/home/`; the three recently added images retain their actual filenames and formats.

| Homepage area | Content / visual reference | Integrated image asset | Original dimensions | Treatment |
| --- | --- | --- | --- | --- |
| Homepage hero | Homepage.png desktop hero | `hero-family.png` | 1672 x 941 (PNG) | Desktop CSS background at 1024px and wider, with left-weighted navy gradient. No image element or preload at mobile widths. |
| Who We Are | PAGE 01 introduction; Homepage.png | `who we are.png` | 1448 x 1086 (PNG) | Responsive organic leaf clip, landscape crop, botanical SVG details; lazy-loaded. |
| Vision and Mission | PAGE 01 vision and mission; Homepage.png | `globe.png` | 2172 x 724 (PNG) | Proportional right-aligned image blended into navy banner; responsive low-contrast backdrop on narrow screens. |
| Human Development Framework | PAGE 01 Section 4; Homepage.png framework cards | `peaceoftree.jpg` - Peace Tree&trade; | 900 x 506 | Complete image shown with `object-fit: contain`; landscape card image area. |
| Human Development Framework | Homepage.png framework cards | `wheelofhumandevelopement.jpg` - Wheel of Human Development&trade; | 659 x 440 | Complete wheel illustration shown with `object-fit: contain`. |
| Human Development Framework | Homepage.png framework cards | `wheelofhealth.jpg` - Wheel of Health&trade; | 1201 x 631 | Complete illustration shown with `object-fit: contain`. |
| Human Development Framework | Homepage.png framework cards | `Civilization Framework.jpg` - Civilization Framework&trade; | 640 x 360 | Complete framework illustration shown with `object-fit: contain`. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `earlychildhood.jpg` - Early Childhood | 3000 x 1996 | Circular crop; face-centered object position. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `schoolchildren.jpg` - School Children | 1024 x 1024 | Circular crop; face-centered object position. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `adolescent.jpg` - Adolescents | 800 x 800 | Circular crop; face-centered object position. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `youth.jpg` - Youth | 1365 x 2048 | Circular crop; portrait position set toward the face. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `adults.jpg` - Adults | 1365 x 2048 | Circular crop; portrait position set toward the face. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `seniorcitizen.jpg` - Senior Citizens | 2048 x 1366 | Circular crop; face-centered object position. |
| Lifelong Learning Journey | PAGE 01 Section 5; Homepage.png stage timeline | `families.jpg` - Families | 1200 x 1200 | Circular crop; family group kept near the center. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Human Development Education.jpg` | 1760 x 1760 | Landscape card image area with per-image object position. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Family Learning.jpg` | 750 x 500 | Landscape card image area. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Educator Development.jpg` | 1000 x 667 | Landscape card image area. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Community Participation.jpg` | 3000 x 2108 | Landscape card image area. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Workplace Wellbeing.jpg` | 1290 x 860 | Landscape card image area. |
| Learning Programmes | PAGE 01 Section 7; Homepage.png programme cards | `Environmental Responsibility.jpg` | 2048 x 1365 | Landscape card image area. |
| Be Part of the Movement | PAGE 01 Sections 10 and 12; Homepage.png movement banner | `Wide mountain landscape with sunrise.jpg` | 2048 x 941 | Full-width background image with a readable overlay; lazy-loaded below the fold. |

The standalone hero, Who We Are landscape and Vision/Mission Earth images are now integrated above. The separate `families.jpg` photograph remains assigned to the Lifelong Learning Journey; the mountain landscape remains assigned to the movement banner.

## Image and performance notes

- Framework illustrations preserve their full composition with `object-fit: contain`.
- Stage portraits use circular masks, thin gold borders and individual object positions. The seven desktop nodes follow a custom SVG gold curve; the responsive narrow layout uses a vertical SVG connector.
- Programme images use controlled 16:9 landscape wrappers so intrinsic dimensions cannot expand cards. Below-the-fold informative photos use lazy loading, async decoding, descriptive alt text and intrinsic dimensions.
- The desktop hero photo is applied only by the `min-width: 1024px` CSS rule. No hero image element or preload is used, so viewport widths through 767px do not request it.
- No external image URLs are used. Asset names and extension case match the files on disk.

## Other reference notes

- The official transparent and white logo exports and supplied favicon are in `frontend/public/assets/logos/`.
- The logo pack README identifies navy `#17324D`, green `#398A3B`, gold `#C6A15B` and ivory `#F7F8F5`.
- No standalone photos, official domain, verified contact details, social URLs, or Tamil homepage copy are present in the supplied references.
