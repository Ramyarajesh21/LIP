import fs from 'node:fs'
let f='.qa24.mjs',s=fs.readFileSync(f,'utf8')
s=s.replace('let pages=[\'/\',...paths.filter','let ignored=[\'/\',...paths.filter').replace('pages=[...new Set','let pages=[...new Set')
s=s.replace('for(let e of [hero,...all(\'*\')])','for(let e of [hero,...all(\'.hero__slide\')])')
s=s.replace('let data=[]',`async function keyboard(){
let code="document.querySelector('main h1').closest('section,header')"
return ev(` + "`" + `(()=>{let hero=\${code};return [...hero.querySelectorAll('a,button')].filter(e=>e.getBoundingClientRect().width).map(e=>{e.focus({preventScroll:true});let z=getComputedStyle(e),a=[document.activeElement===e,z.outlineStyle,z.outlineWidth,e.tabIndex];e.blur();return a})})()` + "`" + `)
}
let data=[]`)
s=s.replace('if(routes){',`if(after&&w==1440){
m.focused=await keyboard()
m.geometry=await ev("(()=>{let h=document.querySelector('main h1'),d=h.parentElement,z=getComputedStyle(d),a=document.querySelector('main .hero__actions a');return [z.padding,z.maxWidth,z.width,getComputedStyle(h).maxWidth,a&&[getComputedStyle(a).padding,getComputedStyle(a).borderRadius,getComputedStyle(a).transition]]})()")
}
if(routes){`)
s=s.replace('if((w==1440&&l==\'en\'||w==390&&l==\'ta\')&&i!=22)m.ratios=await contrast(m)',"if((w==1440||w==390&&l=='ta'||w==768&&l=='en'&&[0,6,17,21].includes(i)))m.ratios=await contrast(m)")
s=s.replace('if(mode==\'sample\'', "if(mode=='sample'").replace('await pause(shot?245:70)','await pause(shot?310:80)')
s=s.replace('if(routes){\nlet initial',`if(routes){
if(url=='/'){
m.home=await ev(\`(async()=>{let q=s=>document.querySelector(s);q('.nav-arrow-toggle').click();q('.hero__pagination button:nth-child(2)').click();await new Promise(r=>setTimeout(r,200));return [q('.nav-arrow-toggle').ariaExpanded,q('.hero__pagination button:nth-child(2)').ariaPressed,getComputedStyle(q('.eyebrow:not(.eyebrow--gold)')).color]})()\`)
}
let initial`)
fs.writeFileSync(f,s)
