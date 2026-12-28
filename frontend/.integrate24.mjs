import fs from 'node:fs'
const dir='src/pages/'
const sample=['GlobalMovement','SchoolsPage','MembershipPage','FounderMessage','LearningResources','AboutPage']
for(let f of fs.readdirSync(dir,{recursive:true}).filter(x=>x.endsWith('.jsx'))){
let name=f.split(/[\\/]/).at(-1).slice(0,-4),s=fs.readFileSync(dir+f,'utf8')
if(process.argv[2]=='sample'&&!sample.includes(name))continue
let type=/GlobalVision|LearningCentre/.test(f)?'panorama':name=='FounderMessage'?'portrait':name=='AboutPage'||name=='HumanDevelopmentPage'?'scenic':/Healthcare/.test(name)?'clinical':/Corporates|Communities|Youth/.test(name)?'split':/Club|Volunteer|EducatorPage|Membership|Contact|Partnerships/.test(name)?'story':'photo'
let m=s.match(/<section className=\{\w+\.hero\}[^>]*>[\s\S]*?<\/section>/)
if(!m)continue
let part=m[0].replace('<section ', '<section data-hero="'+type+'" ').replace(/<div className=\{(\w+\.(?:heroShade|heroOverlay|shade))\}/,'<div data-hero-shade="" className={$1}')
s=s.replace(m[0],()=>part)
fs.writeFileSync(dir+f,s)
console.log(name,type)
}
