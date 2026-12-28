import fs from 'node:fs'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {createServer} from 'vite'

const root=path.resolve('..','docs','phase-2-4')
const inventory=JSON.parse(fs.readFileSync(path.join(root,'inventory.json'),'utf8'))
const records=inventory.records.filter(x=>!['none','editorial'].includes(x.composition))
const slugs={
  'Home':'home','Future Civilization':'future-civilization','Global Movement':'global-movement',
  'Humanity & Global Peace':'humanity-global-peace','Educational Programmes':'educational-programmes',
  'Knowledge Library':'learning-centre-knowledge-library','Schools':'schools','Teachers':'teachers',
  'Healthcare Professionals':'healthcare-professionals','Corporates':'corporates','Youth':'youth',
  'Communities':'communities','Club':'clubs','Educator':'educators','Partnerships':'partnerships',
  'Recognition':'recognition-awards-certification','Get Involved':'get-involved','Membership':'join-membership',
  'Contact':'contact','Volunteer Network':'volunteers','Programmes':'programmes','About':'about',
  'Founder’s Message':'founders-message','Human Development':'human-development'
}
const widths=[320,375,390,768,1440]
const locales=['en','ta']
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const output=path.join(root,'phase-2-4a-capture-manifest.json')
const manifest={date:new Date().toISOString(),viewportHeight:900,deviceScaleFactor:1,format:'JPEG quality 87',pages:records.length,expectedCombinations:records.length*locales.length*widths.length,captures:[],failures:[]}
if(fs.existsSync(output)){
  try{const previous=JSON.parse(fs.readFileSync(output,'utf8'));manifest.captures=(previous.captures||[]).map(x=>({...x,routeCorrect:x.path===x.route||x.locale==='ta'&&x.path===(x.route==='/'?'/':'/ta'+x.route)}))}catch{}
}

if(records.length!==24)throw new Error(`Expected 24 hero implementations, found ${records.length}`)
for(const record of records)if(!slugs[record.name])throw new Error(`No screenshot slug for ${record.name}`)

const server=await createServer({configLoader:'runner',server:{host:'127.0.0.1',port:5191}})
await server.listen()
const temp=fs.mkdtempSync(path.join(process.env.TEMP,'lip24a-'))
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',[
  '--headless=new','--no-first-run','--disable-gpu','--remote-debugging-port=0',
  '--user-data-dir='+temp,'about:blank'
],{windowsHide:true,stdio:'ignore'})
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
let ws,sequence=0,callbacks={},runtimeErrors=[]
try{
  for(let i=0;i<120&&!fs.existsSync(path.join(temp,'DevToolsActivePort'));i++)await delay(100)
  const devtoolsPort=Number(fs.readFileSync(path.join(temp,'DevToolsActivePort'),'utf8').split(/\s+/)[0])
  const targets=await(await fetch(`http://127.0.0.1:${devtoolsPort}/json`)).json()
  ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl)
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject})
  ws.onmessage=event=>{
    const message=JSON.parse(event.data)
    if(message.id)callbacks[message.id]?.(message.result||message.error)
    if(message.method==='Runtime.exceptionThrown'||message.method==='Log.entryAdded'&&message.params.entry.level==='error')runtimeErrors.push(JSON.stringify(message.params).slice(0,300))
  }
  const send=(method,params={})=>new Promise(resolve=>{const id=++sequence;callbacks[id]=resolve;ws.send(JSON.stringify({id,method,params}))})
  const evaluate=async expression=>{
    const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
    if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception.description)
    return result.result?.value
  }
  const setWidth=width=>send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false})
  const waitFor=async expression=>{for(let i=0;i<150;i++){try{if(await evaluate(expression))return true}catch{}await delay(80)}return false}
  const baseUrl=server.resolvedUrls.local[0].replace(/\/$/,'')
  await send('Runtime.enable');await send('Log.enable');await send('Page.enable')
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
  fs.writeFileSync(output,JSON.stringify(manifest,null,2))

  for(const record of records){
    const slug=slugs[record.name]
    await setWidth(1440)
    await send('Page.navigate',{url:baseUrl+record.route})
    if(!await waitFor("document.readyState==='complete'&&!!document.querySelector('main h1')&&!!document.querySelector('.site-footer')"))throw new Error(`English route did not settle: ${record.route}`)
    await evaluate('document.fonts.ready.then(()=>true)')
    if(await evaluate('document.documentElement.lang')!=='en')throw new Error(`Expected English on ${record.route}`)

    for(const locale of locales){
      if(locale==='ta'){
        const changed=await evaluate("(()=>{const b=document.querySelector('button.language-label');if(!b)return false;b.click();return true})()")
        if(!changed||!await waitFor("document.documentElement.lang==='ta'&&!!document.querySelector('main h1')"))throw new Error(`Tamil switch failed: ${record.route}`)
      }
      const routeState=await evaluate(`({lang:document.documentElement.lang,path:location.pathname,h1:document.querySelectorAll('main h1').length})`)
      if(routeState.lang!==locale||routeState.h1!==1)throw new Error(`Route/locale mismatch ${record.route} ${locale}: ${JSON.stringify(routeState)}`)
      const routeCorrect=routeState.path===record.route||locale==='ta'&&routeState.path===(record.route==='/'?'/':'/ta'+record.route)
      if(!routeCorrect)throw new Error(`Unexpected localized path ${record.route} ${locale}: ${routeState.path}`)

      for(const width of widths){
        const filename=`${slug}-${locale}-${width}.jpg`
        const destination=path.join(root,'after',filename)
        if(fs.existsSync(destination))continue
        await setWidth(width)
        await evaluate('document.fonts.ready.then(()=>true)')
        const assets=await evaluate(`(async()=>{
          const heading=document.querySelector('main h1'),hero=heading?.closest('header,section');
          if(!hero)return {ok:false,reason:'hero container not found'};
          const imageNodes=[...hero.querySelectorAll('img')].map(img=>({src:img.currentSrc||img.src,width:img.naturalWidth,height:img.naturalHeight,complete:img.complete}));
          const cssUrls=new Set();
          for(const node of [hero,...hero.querySelectorAll('*')])for(const pseudo of [null,'::before','::after']){
            const value=getComputedStyle(node,pseudo).backgroundImage;
            for(const match of value.matchAll(/url\\([\"']?(.*?)[\"']?\\)/g))if(match[1])cssUrls.add(new URL(match[1],location.href).href);
          }
          const backgrounds=[];
          for(const src of cssUrls){const img=new Image();img.src=src;try{await img.decode();backgrounds.push({src,ok:img.naturalWidth>0,width:img.naturalWidth})}catch{backgrounds.push({src,ok:false,width:img.naturalWidth})}}
          await Promise.all([...hero.querySelectorAll('img')].map(img=>img.decode().catch(()=>null)));
          const r=hero.getBoundingClientRect();
          return {ok:imageNodes.every(img=>img.complete&&img.width>0)&&backgrounds.every(img=>img.ok),lang:document.documentElement.lang,path:location.pathname,h1:document.querySelectorAll('main h1').length,heroHeight:Math.round(r.height),imageNodes,backgrounds};
        })()`)
        if(!assets.ok||assets.lang!==locale||assets.h1!==1)throw new Error(`Capture preflight failed ${record.route} ${locale} ${width}: ${JSON.stringify(assets)}`)
        await delay(120)
        const state=await evaluate(`(()=>{const h=document.querySelector('main h1'),e=h.closest('header,section').getBoundingClientRect();return {scrollWidth:document.documentElement.scrollWidth,width:innerWidth,heroTop:e.top,heroHeight:e.height}})()`)
        const clipHeight=Math.min(3000,Math.ceil(state.heroTop+state.heroHeight+(record.route==='/'?120:24)))
        const screenshot=await send('Page.captureScreenshot',{format:'jpeg',quality:87,captureBeyondViewport:true,clip:{x:0,y:0,width,height:clipHeight,scale:1}})
        fs.writeFileSync(destination,Buffer.from(screenshot.data,'base64'))
        const browserErrors=runtimeErrors.splice(0)
        const entry={page:record.name,route:record.route,locale,width,height:900,path:assets.path,routeCorrect,oneH1:assets.h1===1,imagesLoaded:assets.ok,documentOverflow:state.scrollWidth>state.width,heroHeight:Math.round(state.heroHeight),screenshot:`after/${filename}`,backgroundCount:assets.backgrounds.length,imageCount:assets.imageNodes.length,browserErrors}
        manifest.captures.push(entry)
        if(entry.documentOverflow||browserErrors.length)manifest.failures.push(entry)
        fs.writeFileSync(output,JSON.stringify(manifest,null,2))
        console.log(`captured ${record.name} ${locale} ${width}`)
      }
    }
  }
  const measurements=JSON.parse(fs.readFileSync('.after24.json','utf8'))
  const known=new Set(manifest.captures.map(x=>x.screenshot))
  const existing=[]
  const missing=[]
  for(const record of records)for(const locale of locales)for(const width of widths){
    const filename=`${slugs[record.name]}-${locale}-${width}.jpg`
    const screenshot=`after/${filename}`
    if(known.has(screenshot))continue
    if(!fs.existsSync(path.join(root,screenshot))){missing.push({page:record.name,route:record.route,locale,width,screenshot});continue}
    const measured=measurements.find(x=>x.url===record.route&&x.lang===locale&&x.width===width)
    const routeCorrect=!!measured&&(measured.path===record.route||locale==='ta'&&measured.path===(record.route==='/'?'/':'/ta'+record.route))
    existing.push({page:record.name,route:record.route,locale,width,screenshot,path:measured?.path,routeCorrect,source:'existing screenshot and Phase 2.4 responsive measurement',measurementFound:!!measured,oneH1:measured?.h1===1,documentOverflow:measured?.overflow??null,imagesLoaded:!!measured&&!measured.errors.length&&!measured.imgs.some(img=>!img[1])})
  }
  manifest.existingCombinations=existing.length
  manifest.newlyCapturedCombinations=manifest.captures.length
  manifest.verifiedCombinations=existing.length+manifest.captures.length
  manifest.remainingMissingCombinations=missing.length
  manifest.existing=existing
  manifest.missing=missing
  if(existing.some(x=>!x.measurementFound||!x.routeCorrect||!x.oneH1||x.documentOverflow||!x.imagesLoaded))manifest.failures.push(...existing.filter(x=>!x.measurementFound||!x.routeCorrect||!x.oneH1||x.documentOverflow||!x.imagesLoaded))
  fs.writeFileSync(output,JSON.stringify(manifest,null,2))
}catch(error){
  manifest.error=error.stack||String(error)
  fs.writeFileSync(output,JSON.stringify(manifest,null,2))
  console.error(error)
  process.exitCode=1
}finally{
  if(ws?.readyState===WebSocket.OPEN){try{ws.send(JSON.stringify({id:++sequence,method:'Browser.close',params:{}}))}catch{}ws.close()}
  await server.close()
  if(!chrome.killed)chrome.kill()
}
