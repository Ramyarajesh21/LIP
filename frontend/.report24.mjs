import fs from 'node:fs'
const root='../docs/phase-2-4/'
const json=n=>JSON.parse(fs.readFileSync('.'+n+'24.json','utf8'))
const b=json('before'),a=json('after'),r=json('routes')
const read=(f)=>fs.readFileSync(f,'utf8')
const src=fs.readdirSync('src/pages',{recursive:true}).filter(f=>f.endsWith('.jsx')).map(f=>'frontend/src/pages/'+f.replaceAll('\\','/'))
const files='Hero FutureCivilization GlobalMovement HumanityPeace EducationalProgrammes LearningResources SchoolsPage TeachersPage HealthcareProfessionalsPreview CorporatesPage YouthPage CommunitiesPage ClubPage EducatorPage PartnershipsPage RecognitionPage GetInvolvedPage MembershipPage ContactPage VolunteerNetworkPage ProgrammesPage AboutPage FounderMessage Roadmap Governance Impact LifelongJourney Individuals Families HumanDevelopmentPage'.split(' ').map((k,i)=>i?src.find(f=>f.endsWith('/'+k+'.jsx')):'frontend/src/components/home/Hero.jsx')
const names='Home|Future Civilization|Global Movement|Humanity & Global Peace|Educational Programmes|Knowledge Library|Schools|Teachers|Healthcare Professionals|Corporates|Youth|Communities|Club|Educator|Partnerships|Recognition|Get Involved|Membership|Contact|Volunteer Network|Programmes|About|Founder’s Message|Roadmap|Transparency & Governance|Impact|Lifelong Journey|Individuals|Families|Human Development'.split('|')
const notes=[
'Reference only. Retained carousel, mobile gradient and overlapping feature band.',
'Removed the second left inset and constrained the copy beside the wide group photo.',
'Aligned the slogan and wrapped the three calls to action inside the green panel.',
'Unified slogan and share control. Preserved the decorative wave.',
'Aligned the resource heading and lead. Kept the classroom panorama.',
'Corrected small Tamil display type. Retained the title break and library links.',
'Preserved separate title spans. Isolated the classroom photo on phones. Used school paper for the wave.',
'Relaxed the narrow title measure and separated the mobile portrait. Matched wave fill to the page.',
'Aligned the lead. Retained contained desktop team photo and decorative alt.',
'Replaced local inset and coordinated copy and workplace image. Kept the belief statement.',
'Removed extra section padding. Retained the Youth action group and right-side focal point.',
'Aligned content and lead with the main grid. Kept the community image and English fallback.',
'Expanded the compact wrapper. Preserved both paragraphs, motto and actions in order.',
'Kept the instructor visible above narrow layouts. Retained the complete introduction.',
'Released the fixed minimum and aligned the copy. Kept the meeting photograph and three links.',
'Unified display and supporting lines while retaining gold emphasis and award photography.',
'Aligned paragraph rhythm and wrapped the original calls to action. Preserved the wave.',
'Aligned the wrapper and moved the desktop crop toward the top of the group photo.',
'Removed the small Tamil type override and mobile spacer. Raised the desktop focal point.',
'Removed the large minimum. Retained the three action choices and complete opening copy.',
'Unified the direct CTA and left measure. Retained the intergenerational circle.',
'Removed the 1240px hero cap and kept the existing italic phrase and landscape.',
'Reduced the full-screen minimum. Kept the captioned square portrait and editorial support.',
'No photographic hero. Retained the existing heading, switch and introduction.',
'No photographic hero. Retained the existing heading, switch and introduction.',
'No photographic hero. Retained the existing heading, switch and impact links.',
'Centred text introduction. Reused the page token and allowed long words to wrap.',
'Centred text introduction. Retained the existing first topic in reading order.',
'Centred text introduction. Preserved the family-specific lead and first topic.',
'Kept the butterfly artwork, shared lead and framework link. Separated image and copy on narrow screens.'
]
const key=x=>[x.i,x.lang,x.width].join('-'),by=new Map(a.map(x=>[key(x),x])),eq=(x,y)=>JSON.stringify(x)==JSON.stringify(y),h=x=>x.text.find(t=>t[0]=='h1'),db=b.filter(x=>x.width==1440&&x.lang=='en')
let matrix='',evidence='',records=[]
const counts={}
for(let x of db){
let i=x.i,y=by.get(key(x)),file=files[i],type=i==0?'reference':i>=23&&i<=25?'none':i>=26&&i<=28?'editorial':read(file.slice(9)).match(/data-hero="(\w+)"/)[1]
counts[type]=(counts[type]||0)+1
let tests=a.filter(z=>z.i==i),pair=b.filter(z=>z.i==i),ok=pair.every(z=>['copy','links','title','desc'].every(k=>eq(z[k],by.get(key(z))[k])))
let fails=tests.filter(z=>z.overflow||z.h1!=1||z.imgs.some(im=>!im[1])||z.errors.length||z.cuts.length||z.over.length||z.bad.length&&z.i)
let low=tests.filter(z=>z.ratios?.some(t=>t[1]<t[2]))
let fit=y.imgs.length?y.imgs[0][3]+' '+y.imgs[0][4]:y.bg.length?'CSS cover':'—'
let status=ok&&!fails.length&&!low.length?'PASS':'PARTIAL PASS'
let sign=z=>Math.round(z.height)+' / '+Math.round(h(z)[7])+' / '+h(z)[3].replace('px','')
matrix+='| '+[names[i],' route '.trim()+' '+x.url,type,sign(x)+' → '+sign(y),fit,notes[i],ok?'Same':'Review',tests.length+' · '+status].join(' | ')+' |\n'
let rec={name:names[i],route:x.url,component:file,shared:i>=26&&i<=28?'frontend/src/pages/HumanDevelopment/DevelopmentContent.jsx':undefined,composition:type,action:notes[i],originalText:x.copy,originalLinks:x.links,unchanged:ok,before:{...x,structure:undefined},after:{...y,structure:undefined},responsive:tests.map(z=>({width:z.width,language:z.lang,height:z.height,heading:h(z)?.slice(3,10),overflow:z.overflow,excess:z.bad,clipFlags:z.cuts,overlapFlags:z.over,contrast:z.ratios,images:z.imgs.map(im=>im.slice(-2)),background:z.bg[0]?.slice(1)}))}
records.push(rec)
for(let before of pair.filter(z=>z.shot)){let after=by.get(key(before));if(after.shot!=before.shot)throw Error(before.shot)
let p=before.shot
let same=fs.readFileSync(root+'before/'+p).equals(fs.readFileSync(root+'after/'+p))
evidence+='| '+[names[i],x.url,before.lang,before.width+' × 900','[Before](before/'+p+')','[After](after/'+p+')',same?'Same JPEG':'Compare'].join(' | ')+' |\n'
}
}
fs.writeFileSync(root+'inventory.json',JSON.stringify({units:'CSS pixels. Text arrays contain element, class, text sample, size, weight, leading, tracking, x, width, height, colour, margins. Image arrays contain path, native dimensions, fit, position, alt, rendered dimensions. Contrast arrays contain text sample, minimum ratio and target.',records},null,2))
fs.writeFileSync(root+'evidence.md','# Hero comparison index\n\nLocal Chrome at device scale 1 and reduced motion. Viewports are shown below. JPEG clips start at the page top and extend through the hero plus a small boundary margin, up to 3000px. File links are relative to docs/phase-2-4/. See [the implementation matrix](../PHASE_2_4_IMPLEMENTATION_REPORT.md) for each page’s visual changes and exceptions.\n\n| Page | Route | Locale | Viewport | Original | Current | File comparison |\n|---|---|---|---|---|---|---|\n'+evidence)
fs.writeFileSync('.matrix24.txt',matrix.replaceAll('| route /','| /'))
let paths=[...new Set([...files.slice(1,23),files[29],...['pages/About/AboutPage.module.css','pages/Contact/ContactPage.module.css','pages/GetInvolved/MembershipPage.module.css','pages/GlobalVision/FutureCivilization.module.css','pages/GlobalVision/HumanityPeace.module.css','pages/HumanDevelopment/DevelopmentContent.module.css','pages/HumanDevelopment/HumanDevelopmentPage.module.css','pages/Programmes/ProgrammesPage.module.css','styles/global.css','styles/heroes.css'].map(x=>'frontend/src/'+x)])].sort()
fs.writeFileSync('.paths24.txt',paths.map(x=>'- '+x).join('\n'))
console.log(counts,records.length,paths.length,evidence.split('\n').length-1,matrix.split('\n').filter(x=>x.includes('PARTIAL')).map(x=>x.slice(0,32)))
