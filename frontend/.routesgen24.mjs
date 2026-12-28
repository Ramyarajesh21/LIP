import fs from 'node:fs'
let s=fs.readFileSync('.qa24.mjs','utf8')
s=s.replace("if(routes){\nif(url",`if(routes){
m.targets=await ev(\`[...document.querySelector('main h1').closest('section,header').querySelectorAll('a')].map(a=>[a.getAttribute('href'),a.hash&&a.pathname==location.pathname?!!document.getElementById(a.hash.slice(1)):null])\`)
if(m.focus.length){
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
m.keyboard=await ev(\`(async()=>{let a=[];for(let e of document.querySelector('main h1').closest('section,header').querySelectorAll('a,button')){if(!e.getBoundingClientRect().width)continue;e.focus({preventScroll:true});await new Promise(r=>setTimeout(r,45));let z=getComputedStyle(e);a.push([document.activeElement==e,e.matches(':focus-visible'),z.outlineStyle,z.outlineWidth,e.tabIndex]);e.blur()}return a})()\`)
}
if(url`).replace("m.returned=await wait(\"document.documentElement.lang=='\"+initial+\"'&& !!document.querySelector('main h1')\")",`m.returned=await wait("document.documentElement.lang=='"+initial+"'&& !!document.querySelector('main h1')")
if(['/','/programmes/schools','/contact','/join-membership','/global-movement/','/get-involved','/learning-centre-knowledge-library/'].includes(url)){
await pause(220)
let dest=await ev("(()=>{let a=document.querySelector('main h1').closest('section,header').querySelector('a');if(!a)return '';let d=a.href;a.focus();return d})()")
if(dest){
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13})
await pause(450)
m.activate=[dest,await ev('location.href'),await ev('location.hash?!!document.getElementById(location.hash.slice(1)):!!document.querySelector("main h1")')]
}}
`)
fs.writeFileSync('.routes24.mjs',s)
