import fs from 'node:fs'
function edit(f,fn){let p='src/'+f;let x=fs.readFileSync(p,'utf8');fs.writeFileSync(p,fn(x))}
edit('pages/GlobalVision/FutureCivilization.module.css',s=>s.replace(/^\.page>section:first-child>div \{padding-left:6vw\}\r?\n/m,''))
edit('pages/Contact/ContactPage.module.css',s=>s.replace(/^  \.contact:lang\(ta\) \.hero h1 \{ font-size:clamp\(1.65rem,7vw,3rem\) \}\r?\n/m,'').replace('.hero>img{object-fit:cover;object-position:center 42%}', '.hero>img{object-fit:cover;object-position:center 15%}'))
edit('pages/GetInvolved/MembershipPage.module.css',s=>s.replace('object-position:center 43%','object-position:center 15%'))
edit('pages/Programmes/Schools/SchoolsPage.jsx',s=>s.replace('fill="var(--paper)"','fill="var(--school-paper)"'))
edit('pages/Programmes/TeachersPage.jsx',s=>s.replace('fill="var(--paper)"','fill="#fcf9f1"'))
edit('pages/Programmes/CommunitiesPage.jsx',s=>s.replace('<p lang="en" className={s.heroLead}>','<p data-hero-lead="" lang="en" className={s.heroLead}>'))
edit('pages/Programmes/ProgrammesPage.module.css',s=>s.replace('.hero .button { font-size: .95rem; }',''))
edit('pages/About/AboutPage.module.css',s=>s.replace('.hero { --hero-landscape:', '.hero { --hero-landscape-height: 56.25vw; --hero-landscape:'))
edit('pages/HumanDevelopment/HumanDevelopmentPage.module.css',s=>s.replace('.hero { --hero-landscape:', '.hero { --hero-landscape-height: 42.85vw; --hero-landscape:'))
edit('styles/heroes.css',s=>s.replace('main section[data-hero] > div:has(> h1) {','main section[data-hero]:not([data-hero="portrait"]) > div:has(> h1) {').replace('    padding-top: var(--hero-media);','    --hero-media: var(--hero-landscape-height);\n    padding-top: var(--hero-media);').replace('100% var(--hero-media), auto var(--hero-media)','100% var(--hero-media), 100% auto').replace('main section[data-hero="split"] { --hero-surface: #073b32; }','main section[data-hero="split"] { --hero-surface: #073b32; padding: 0; }').replace('mask-image: linear-gradient(90deg, transparent, #000 25%);','mask-image: linear-gradient(90deg, transparent 12%, #000 30%);').replace('main section[data-hero="split"] > div:has(> h1) > br { display: none; }\n','').replace('main section[data-hero="split"] > div:has(> h1) > div:has(a) { justify-content: flex-start; }\n','').replace('main section[data-hero] div:has(> h1) > div:has(a) { align-items: flex-start; justify-content: flex-start; }\n','').replace('  align-items: center;\n  flex-wrap:', '  align-items: flex-start;\n  justify-content: flex-start;\n  flex-wrap:').replace('  white-space: normal;', '  white-space: normal;').replace('@media (max-width: 1024px)',`/* Keep the subject group visible when translated copy outgrows a wide photo. */
@media (min-width: 821px) {
  main section[data-hero="panorama"]:lang(ta) > img,
  main section[data-hero="split"]:lang(ta) > img {
    max-height: 43vw;
    top: 50%;
    transform: translateY(-50%);
    mask-image: linear-gradient(90deg, transparent 12%, #000 30%),
                linear-gradient(transparent, #000 16%, #000 84%, transparent);
    mask-composite: intersect;
  }
  main section[data-hero="photo"]:lang(ta) > img {
    max-height: 58vw;
    mask-image: linear-gradient(#000 75%, transparent);
  }
}
@media (max-width: 1024px)`))
