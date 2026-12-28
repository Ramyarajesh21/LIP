import fs from 'node:fs'
function edit(f,fn){let s=fs.readFileSync(f,'utf8');fs.writeFileSync(f,fn(s))}
edit('src/styles/heroes.css',s=>s.replace('main section[data-hero]:not([data-hero="portrait"]) {','main section[data-hero]:where(:not([data-hero="portrait"])) {').replace('  line-height: var(--leading-tamil-heading);','  font-size: var(--hero-size);\n  line-height: var(--leading-tamil-heading);').replace('  --hero-measure: 42%;','  --hero-measure: 41%;').replace('  --hero-accent: var(--gold-light);','  --hero-accent: var(--gold-hover);').replace('main section[data-hero="portrait"] { --hero-measure: 100%; }','main section[data-hero="portrait"] { --hero-measure: 100%; }\nmain section[data-hero="portrait"] div > h1 { max-inline-size: min(100%, 15ch); }').replace('  main section[data-hero="scenic"] {','  main section[data-hero="scenic"] {').replace('    padding-top: var(--hero-media);','    padding-top: var(--hero-media);').replace('    background-size: 100% var(--hero-media), auto var(--hero-media);','    background-size: 100% var(--hero-media), auto var(--hero-media);').replace('@media (max-width: 1024px)',`main section[data-hero="panorama"]:lang(ta) {
  --hero-size: clamp(2.1rem, 3.2vw, 3.5rem);
}
main section[data-hero="clinical"] { --hero-measure: 42%; }
main section[data-hero="clinical"] > img {
  position: absolute;
  inset: 0 0 0 auto;
  width: 59%;
  height: 100%;
  object-fit: contain;
  mask-image: linear-gradient(90deg, transparent, #000 25%);
}
main section[data-hero="split"] > div:has(> h1) > br { display: none; }
main section[data-hero="split"] > div:has(> h1) > div:has(a) { justify-content: flex-start; }
main section[data-hero] div > h1:lang(ta) > span { line-height: inherit; }
main section[data-hero] div:has(> h1) > div:has(a) { align-items: flex-start; justify-content: flex-start; }
main section[data-hero] :is(a,button) svg { flex-shrink: 0; }
@media (max-width: 1024px)`).replace('  main section[data-hero="portrait"] > div:has(figure) {','  main section[data-hero="portrait"] > div:has(figure) {').replace('  main section[data-hero] { --hero-size: var(--type-display-mobile); }','  main section[data-hero] { --hero-size: var(--type-display-mobile); }\n  main section[data-hero]:lang(ta) { --hero-size: clamp(2rem, 9vw, 3.35rem); }'))
edit('src/pages/GlobalVision/HumanityPeace.module.css',s=>s.replace('.page:lang(ta) .copy h1 {font-size:2.4rem;max-width:31%}','').replace('.copy h2,.copy p,.page:lang(ta) .copy h1','.copy h2,.copy p'))
edit('src/pages/HumanDevelopment/DevelopmentContent.module.css',s=>s.replace('clamp(1.95rem, 4vw, 3.4rem)','var(--type-page)').replace('.inner header { max-width: 84ch;', '.inner header { overflow-wrap: anywhere; max-width: 84ch;'))
for(let f of fs.readdirSync('src/pages',{recursive:true}).filter(x=>x.endsWith('.jsx'))){
let p='src/pages/'+f,s=fs.readFileSync(p,'utf8')
if(!s.includes('data-hero='))continue
let t=s.replace(/<section data-hero=[\s\S]*?<\/section>/,m=>m.replace(/<p className=\{(\w+\.(?:heroTagline|heroLead|heroSupport))\}/,(_,c)=>m.includes('<h2')?_:'<p data-hero-lead="" className={'+c+'}').replace(/(<\/h1>\s*)<p>/,(_,a)=>/LearningCentre|ProgrammesPage/.test(f)?a+'<p data-hero-lead="">':_))
if(t!=s)fs.writeFileSync(p,t)}
