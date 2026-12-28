import {createServer} from 'vite'
import fs from 'node:fs'
import {spawn} from 'node:child_process'
const mode=process.argv[2],after=mode=='after',base=mode=='before',routes=mode=='routes'
const pause=ms=>new Promise(r=>setTimeout(r,ms)),dir=fs.mkdtempSync(process.env.TEMP+'/lip24-')
const v=await createServer({configLoader:'runner',server:{host:'127.0.0.1',port:5191}})
await v.listen()
const app=fs.readFileSync('src/App.jsx','utf8')
let paths=[...app.split('<LocaleProvider>')[1].matchAll(/path="([^"]+)"|'(\/[^']+)'/g)].map(m=>m[1]||m[2])
let skip=['/global-vision/future-civilization','/global-vision/global-movement','/global-vision','/humanity-global-peace/','/learning-centre','/learning-centre/learning-resources','/live-in-peace-club','/live-in-peace-educator','/get-involved/recognition','/get-involved/membership','/partnerships','/volunteer-network','/preview/healthcare-professionals']
let ignored=['/',...paths.filter(p=>p!='/'&&!skip.includes(p.replace(/\/$/,'')=='/humanity-global-peace'?p:p.replace(/\/$/,''))&&!p.startsWith('/ta/')&&!paths.includes(p.replace(/\/$/,''))||false)]
let pages=[...new Set(['/',...paths.filter(p=>!skip.includes(p)&&!skip.includes(p.replace(/\/$/,''))&&!p.startsWith('/ta/')&&(!p.endsWith('/')||!paths.includes(p.slice(0,-1))))])]
console.log(pages.length,paths.length)
let ch=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{windowsHide:true,stdio:'ignore'})
for(let i=0;i<100&&!fs.existsSync(dir+'/DevToolsActivePort');i++)await pause(100)
let port=parseInt(fs.readFileSync(dir+'/DevToolsActivePort','utf8'))
let ws=new WebSocket((await (await fetch('http://127.0.0.1:'+port+'/json')).json()).find(t=>t.type=='page').webSocketDebuggerUrl)
await new Promise(r=>ws.onopen=r)
let seq=0,cb={},errors=[]
ws.onmessage=e=>{let m=JSON.parse(e.data);cb[m.id]?.(m.result||m.error);if(m.method=='Runtime.exceptionThrown'||m.method=='Runtime.consoleAPICalled'&&m.params.type=='error'||m.method=='Log.entryAdded'&&m.params.entry.level=='error')errors.push(JSON.stringify(m.params).slice(0,240))}
const send=(method,params={})=>new Promise(r=>{cb[++seq]=r;ws.send(JSON.stringify({id:seq,method,params}))})
const ev=async expression=>{let a=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(a.exceptionDetails)throw Error(a.exceptionDetails.exception.description);return a.result?.value}
const resize=width=>send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false})
async function wait(expr){for(let i=0;i<100;i++){try{if(await ev(expr))return true}catch{}await pause(80)}return false}
const load=async url=>{await send('Page.navigate',{url:v.resolvedUrls.local[0].replace(/\/$/,'')+url});await pause(160);if(!await wait("!!document.querySelector('main h1') && !!document.querySelector('.site-footer')"))throw Error('load '+url);await pause(160)}
async function measure(){
let q=s=>document.querySelector(s),h=q('main h1'),hero=h.closest('header,section'),all=s=>[...hero.querySelectorAll(s)],r=e=>e.getBoundingClientRect(),s=e=>getComputedStyle(e),n=x=>+x.toFixed(2)
await document.fonts.ready
await Promise.all(all('img').map(i=>i.decode().catch(()=>{})))
let imgs=all('img').map(i=>[i.getAttribute('src'),i.naturalWidth,i.naturalHeight,s(i).objectFit,s(i).objectPosition,i.getAttribute('alt'),n(r(i).width),n(r(i).height)])
let bg=[]
for(let e of [hero,...all('.hero__slide')])for(let ps of [null,'::before','::after']){let z=getComputedStyle(e,ps);if(z.backgroundImage.includes('url('))bg.push([z.backgroundImage.replaceAll(location.origin,''),z.backgroundSize,z.backgroundPosition,z.backgroundRepeat])}
let text=all('h1,h2,h3,p,a,button,strong,em,span').filter(e=>r(e).width&&e.innerText.trim()&&(!e.closest('h1,h2')||e.matches('h1,h2,em'))).map(e=>[e.localName,e.className.toString().replace(/_[a-z0-9]+_\d+/g,''),e.innerText.trim().slice(0,30),s(e).fontSize,s(e).fontWeight,s(e).lineHeight,s(e).letterSpacing,n(r(e).x),n(r(e).width),n(r(e).height),s(e).color,s(e).marginBlock])
let bad=[],over=[],cuts=[]
for(let e of all('h1,h2,h3,p,a,button,li,article')){
if(!e.clientWidth||e.closest('.sr-only')||!e.innerText.trim())continue
if(e.scrollWidth>e.clientWidth+1)bad.push([e.localName,e.innerText.slice(0,12),e.scrollWidth-e.clientWidth])
let t=document.createRange();t.selectNodeContents(e)
for(let b of t.getClientRects()){if(!b.width||!b.height)continue
if(b.left< -2||b.right>innerWidth+1||b.top<r(hero).top-3||b.bottom>r(hero).bottom+4&& !e.closest('.why-feature-section')){cuts.push(e.innerText.slice(0,15));break}}
let f=e.nextElementSibling;if(f?.matches('h1,h2,h3,p,a,button')&&r(f).height&&r(e).bottom>r(f).top+2&&r(e).left<r(f).right-1&&r(e).right>r(f).left+1)over.push(e.innerText.slice(0,15))
}
let shell=['.site-header','.site-footer'].map(x=>[n(r(q(x)).height),s(q(x)).fontFamily,s(q(x)).lineHeight])
return {path:location.pathname,lang:document.documentElement.lang,title:document.title,desc:q('meta[name=description]')?.content,h1:document.querySelectorAll('h1').length,heading:h.innerText,copy:hero.textContent,links:all('a').map(e=>e.getAttribute('href')),width:innerWidth,height:n(r(hero).height),top:n(r(hero).top),gap:n(r(hero).top-r(q('.site-header')).bottom),pad:s(hero).padding,min:s(hero).minHeight,max:s(hero).maxHeight,align:s(h).textAlign,family:s(h).fontFamily,structure:[hero,...all('div,article,figure,picture')].slice(0,14).map(e=>e.className),text,imgs,bg,bad,cuts,over,shell,overflow:document.documentElement.scrollWidth>innerWidth,focus:all('a,button').map(e=>e.tabIndex)}
}
const review=mode=='review'
const out='../docs/phase-2-4/'+mode
if(!routes)fs.mkdirSync(out,{recursive:true})
﻿function getAreas(){
let h=document.querySelector('main h1'),hero=h.closest('section,header'),top=hero.getBoundingClientRect().top,areas=[],tree=document.createTreeWalker(hero,NodeFilter.SHOW_TEXT)
while(tree.nextNode()){
let t=tree.currentNode,e=t.parentElement,z=getComputedStyle(e)
if(!t.textContent.trim()||e.closest('svg,.sr-only,.why-feature-section')||!e.getClientRects().length)continue
let r=document.createRange();r.selectNodeContents(t)
for(let b of r.getClientRects())if(b.width>1&&b.height>1)areas.push([b.left,b.top-top,b.right,b.bottom-top,z.color,t.textContent.trim().slice(0,13),parseFloat(z.fontSize)>=(+z.fontWeight>=700?18.67:24)?3:4.5])
}
return areas
}
async function pixels(src,areas){
let im=new Image;im.src='data:image/png;base64,'+src;await im.decode()
let canvas=document.createElement('canvas');canvas.width=im.width;canvas.height=im.height
let c=canvas.getContext('2d');c.drawImage(im,0,0)
let d=c.getImageData(0,0,im.width,im.height).data
function lum(rgb){return rgb.reduce((a,x,i)=>a+[.2126,.7152,.0722][i]*(x<=10?x/3294.6:((x/255+.055)/1.055)**2.4),.05)}
return areas.map(([l,t,r,b,color,label,limit])=>{
let f=lum(color.match(/\d+/g).slice(0,3).map(Number)),min=22
for(let y=Math.max(0,Math.round((t*.8+b*.2)/2));y<Math.min(im.height,(t*.2+b*.8)/2);y++)for(let x=Math.max(0,Math.round(l/2)+1);x<Math.min(im.width,r/2-1);x++){
let i=(y*im.width+x)*4,L=lum([d[i],d[i+1],d[i+2]])
min=Math.min(min,Math.max(f/L,L/f))}
return [label,+min.toFixed(2),limit]})
}
async function contrast(m){
let a=await ev('('+getAreas.toString()+')()')
await ev("var style24=document.createElement('style');style24.textContent='main *{-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}';document.head.append(style24);true")
let img=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:m.top,width:m.width,height:m.height,scale:.5}})
await ev('style24.remove()')
return ev('('+pixels.toString()+')("'+img.data+'",'+JSON.stringify(a)+')')
}

async function keyboard(){
let code="document.querySelector('main h1').closest('section,header')"
return ev(`(()=>{let hero=${code};return [...hero.querySelectorAll('a,button')].filter(e=>e.getBoundingClientRect().width).map(e=>{e.focus({preventScroll:true});let z=getComputedStyle(e),a=[document.activeElement===e,z.outlineStyle,z.outlineWidth,e.tabIndex];e.blur();return a})})()`)
}
let data=[]
try{
await send('Runtime.enable');await send('Log.enable')
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
for(let [i,url] of (routes?paths:pages).entries()){
if(review&&[23,24,25,26,27,28].includes(i))continue
if(mode=='sample'&&![0,2,5,6,17,21,22].includes(i))continue
await resize(1440);await load(url)
for(let l of routes?['direct']:['en','ta']){
if(l=='ta'){await ev("document.querySelector('button.language-label').click()");await wait("document.documentElement.lang=='ta'&&!!document.querySelector('main h1')");await pause(200)}
let rep=/^\/$|founders|schools|teachers|healthcare|^\/about$|^\/contact$|^\/get-involved$|^\/human-development$|^\/join-membership$|knowledge-library|global-movement/.test(url)
let none=/roadmap|transparency|impact/.test(url)
for(let w of routes?[1440]:review?[1440,390]:after?[1440,1920,1280,1024,768,390,375,320]:[1440,768,390,320]){
let shot=review?(l=='en'&&w==1440||l=='ta'&&w==390):(!routes)&&(!none||w==1440&&l=='en')&&(w==1440&&l=='en'||w==390&&(l=='ta'||rep)||w==768&&rep&&l=='en'||w==1440&&rep&&l=='ta'||url=='/'&&w==768)
await resize(w);await pause(shot?310:80)
let m=await ev('('+measure.toString()+')()');m.url=url;m.i=i;m.errors=errors.splice(0)
if(shot){let name=(url.split('/').filter(Boolean).at(-1)||'home')+'-'+l+'-'+w+'.jpg'
let height=Math.min(3000,Math.ceil(m.top+m.height+(url=='/'?120:24)))
let png=await send('Page.captureScreenshot',{format:'jpeg',quality:87,captureBeyondViewport:true,clip:{x:0,y:0,width:w,height,scale:1}})
fs.writeFileSync(out+'/'+name,Buffer.from(png.data,'base64'));m.shot=name}
if(!routes&&i<23||!routes&&i==29){
if((w==1440||w==390&&l=='ta'||w==768&&l=='en'&&[0,6,17,21].includes(i)))m.ratios=await contrast(m)
}
if(after&&w==1440){
m.focused=await keyboard()
m.geometry=await ev("(()=>{let h=document.querySelector('main h1'),d=h.parentElement,z=getComputedStyle(d),a=document.querySelector('main .hero__actions a');return [z.padding,z.maxWidth,z.width,getComputedStyle(h).maxWidth,a&&[getComputedStyle(a).padding,getComputedStyle(a).borderRadius,getComputedStyle(a).transition]]})()")
}
if(routes){
m.targets=await ev(`[...document.querySelector('main h1').closest('section,header').querySelectorAll('a')].map(a=>[a.getAttribute('href'),a.hash&&a.pathname==location.pathname?!!document.getElementById(a.hash.slice(1)):null])`)
if(m.focus.length){
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
m.keyboard=await ev(`(async()=>{let a=[];for(let e of document.querySelector('main h1').closest('section,header').querySelectorAll('a,button')){if(!e.getBoundingClientRect().width)continue;e.focus({preventScroll:true});await new Promise(r=>setTimeout(r,45));let z=getComputedStyle(e);a.push([document.activeElement==e,e.matches(':focus-visible'),z.outlineStyle,z.outlineWidth,e.tabIndex]);e.blur()}return a})()`)
}
if(url=='/'){
m.home=await ev(`(async()=>{let q=s=>document.querySelector(s);q('.nav-arrow-toggle').click();q('.hero__pagination button:nth-child(2)').click();await new Promise(r=>setTimeout(r,200));return [q('.nav-arrow-toggle').ariaExpanded,q('.hero__pagination button:nth-child(2)').ariaPressed,getComputedStyle(q('.eyebrow:not(.eyebrow--gold)')).color]})()`)
}
let initial=m.lang
await ev("document.querySelector('button.language-label').click()")
m.switched=await wait("document.documentElement.lang!='"+initial+"' && !!document.querySelector('main h1')")
await ev("document.querySelector('button.language-label').click()")
m.returned=await wait("document.documentElement.lang=='"+initial+"'&& !!document.querySelector('main h1')")
if(['/','/programmes/schools','/contact','/join-membership','/global-movement/','/get-involved','/learning-centre-knowledge-library/'].includes(url)){
await pause(220)
let dest=await ev("(()=>{let a=document.querySelector('main h1').closest('section,header').querySelector('a');if(!a)return '';let d=a.href;a.focus();return d})()")
if(dest){
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13})
await pause(450)
m.activate=[dest,await ev('location.href'),await ev('location.hash?!!document.getElementById(location.hash.slice(1)):!!document.querySelector("main h1")')]
}}

}
data.push(m)
}
}
fs.writeFileSync('.'+mode+'24.json',JSON.stringify(data))
if(i%5==0)console.log(i,url)
}
}catch(e){console.error(e)}finally{await send('Browser.close');await v.close();process.exit()}
