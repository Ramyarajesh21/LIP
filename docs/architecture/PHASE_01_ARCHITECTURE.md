# Phase 01 architecture

- `frontend/src/pages/Home/` owns the homepage composition and page-scoped CSS Module.
- `frontend/src/components/layout/` contains reusable site header and footer.
- `frontend/src/components/home/` contains homepage sections.
- `frontend/src/components/common/` contains shared section presentation.
- `frontend/src/data/homeContent.js` separates editable copy, navigation and SEO text from visual components.
- `frontend/src/styles/` holds global design tokens and responsive shared styles.
- `frontend/public/assets/logos/` holds approved source logo exports and favicon; `images/home`, `icons` and `fonts` are prepared for approved originals.
- `backend/`, `database/` and `deployment/` document future-phase boundaries only.

The sole React Router route is `/`. Header links use real homepage section anchors. Search is visibly unavailable and inert, the language label is English-only, and the join tiles have no fabricated destination.
