import fs from 'node:fs'
let p='.qa24.mjs',s=fs.readFileSync(p,'utf8').replace('let data=[]',fs.readFileSync('.contrast24.txt','utf8')+'\nlet data=[]').replace('const out=',"const review=mode=='review'\nconst out=").replace("if(!routes)fs.mkdirSync","if(!routes)fs.mkdirSync").replace("for(let l of routes?['direct']:['en','ta'])","for(let l of routes?['direct']:['en','ta'])").replace("routes?[1440]:after?", "routes?[1440]:review?[1440,390]:after?").replace("let shot=(!routes)","let shot=review?(l=='en'&&w==1440||l=='ta'&&w==390):(!routes)").replace('await pause(shot?360:75)','await pause(shot?245:70)').replace("data.push(m)",`if(!routes&&i<23||!routes&&i==29){
if((w==1440&&l=='en'||w==390&&l=='ta')&&i!=22)m.ratios=await contrast(m)
}
if(routes){
let initial=m.lang
await ev("document.querySelector('button.language-label').click()")
m.switched=await wait("document.documentElement.lang!='"+initial+"' && !!document.querySelector('main h1')")
await ev("document.querySelector('button.language-label').click()")
m.returned=await wait("document.documentElement.lang=='"+initial+"'&& !!document.querySelector('main h1')")
}
data.push(m)`).replace("if(mode=='sample'","if(review&&[23,24,25,26,27,28].includes(i))continue\nif(mode=='sample'").replace('let name=(url', 'let name=(url')
fs.writeFileSync(p,s)
