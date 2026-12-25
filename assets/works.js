// The project pictures, drawn as SVG. Colours come from --p paper, --i ink, --s soft, --h highlight.
const T=(x,y,s,t,o='')=>`<text x="${x}" y="${y}" font-size="${s}" ${o}>${t}</text>`;
const W=(label,body,box='0 0 800 600')=>`<svg viewBox="${box}" role="img" aria-label="${label}">${body}</svg>`;
const seat=(x,here)=>`<g transform="translate(${x} 0)" ${here?'fill="var(--i)"':'fill="none" stroke="var(--h)" stroke-width="5" stroke-dasharray="11 10"'}><circle cx="56" cy="196" r="38"/><path d="M4 400V312a52 52 0 0 1 104 0v88z"/></g><path d="M${x} 418h112M${x+8} 418v66M${x+104} 418v66" stroke="var(--i)" stroke-width="7" stroke-linecap="round"/>`;
const SHARES=[24,14.6,9.1,5.6,2.7,2.2,1.6,1.3,.5,.5,.4,.3,.2];
// West to east, spread out so that no line crosses a name
const CITY=[['San Francisco',112,330],['Las Vegas',240,232],['Chicago',330,134],['Washington',492,134],['College Park',602,232],['New York',698,330]];

const WORKS={
research:W('Sample answer from the research agent, teaching containers and images with a source link',
  `<rect x="196" y="64" width="540" height="84" rx="42" fill="var(--i)"/>${T(466,118,32,'Teach me Docker from scratch.','text-anchor="middle" fill="var(--p)"')}
  ${T(64,252,64,'Containers','font-weight="650"')}${T(64,322,64,'and images.','font-weight="650"')}
  ${T(64,396,33,'A container runs an application as an')}${T(64,440,33,'isolated process with its own filesystem.')}
  ${T(64,522,33,'Source: Docker, “What is a container?”','opacity=".72"')}`),
rag:W('A question answered from one highlighted line of a sample policy document',
  `<g transform="rotate(-4 280 330)"><rect x="64" y="60" width="500" height="600" fill="var(--c,#fff)"/><rect x="92" y="102" width="400" height="112" fill="var(--h)" opacity=".34"/>
  <g fill="#1b1b1b">${[['Employees get 10 sick',144],['leaves per year.',194],['Employees must inform',270],['their manager before',320],['taking sick leave.',370],['Refunds are processed',446],['within 5 business days.',496]].map(([t,y],i)=>T(106,y,36,t,i>1?'opacity=".5"':'font-weight="600"')).join('')}</g></g>
  <rect x="372" y="336" width="404" height="220" rx="26" fill="var(--i)"/><g fill="var(--p)">${T(402,396,34,'How many sick leaves')}${T(402,438,34,'do employees get?')}${T(402,518,54,'10 per year.','font-weight="650"')}</g>`),
guardian:W('Four approval gates. Implement, apply and commit are approved, push is waiting',
  ['Implement','Apply','Commit','Push'].map((t,i)=>{const y=84+i*116,w=i==3;return `${T(64,y+58,60,t,`font-weight="650" ${w?'':'opacity=".45"'}`)}<g transform="translate(${w?456:660} ${y+4})">${w?`<rect width="280" height="76" rx="38" fill="var(--h)"/>${T(140,49,32,'Approve?','text-anchor="middle" font-weight="600" fill="var(--on,#fff)"')}`:`<path d="M14 40l18 18 38-42" fill="none" stroke="var(--i)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>`}</g>`}).join('')),
covid:W('484 test images as dots. Eight are highlighted as wrong',
  Array.from({length:484},(_,i)=>{const c=i%22,r=i/22|0,bad=[61,199,231,268,307,352,401,455].includes(i);return `<circle cx="${148+c*24}" cy="${48+r*24}" r="${bad?11:7.5}" fill="${bad?'var(--h)':'var(--i)'}" ${bad?'':'opacity=".8"'}/>`}).join('')),
meteo:W('Six U.S. cities feeding one PostgreSQL database',
  CITY.map(([n,x,y])=>`<path d="M${x} ${y}C${x} ${y+150} 400 350 400 470" fill="none" stroke="var(--s)" stroke-width="4"/>`).join('')+CITY.map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="var(--h)"/>${T(x,y-32,32,n,'text-anchor="middle"')}`).join('')+`<rect x="180" y="456" width="440" height="96" rx="48" fill="var(--i)"/>${T(400,519,42,'PostgreSQL','text-anchor="middle" font-weight="600" fill="var(--p)"')}`,'0 60 800 500'),
traffic:W('Thirteen violation types ranked by share linked to an accident. Failure to yield is highest at 24 percent',
  SHARES.map((s,i)=>`<rect x="${64+i*52.4}" y="${540-Math.max(4,s*17.5)}" width="42" height="${Math.max(4,s*17.5)}" fill="${i?'var(--i)':'var(--h)'}"/>`).join('')+T(132,176,84,'24%','font-weight="650" fill="var(--h)"')+T(136,222,34,'of failure-to-yield records')+T(136,262,34,'came with a crash')+T(736,466,34,'Speeding records: 0.2%','text-anchor="end"'),'40 90 720 470'),
health:W('Five waiting-room seats, one of them empty',[0,1,2,3,4].map(i=>seat(76+i*134,i!=3)).join(''),'40 130 720 380')
};
const HUE={research:['#000000','#f5f5f3','#8fb0ff'],rag:['#fbe7b4','#33250a','#d98a00'],guardian:['#f5d9d0','#3b120a','#b93a20'],covid:['#dde3e8','#1e3345','#d6402b'],meteo:['#d3e9f8','#0d2f49','#e07a1f'],traffic:['#f3e9e2','#2a1a14','#d8322a'],health:['#efdce7','#3f1530','#a92f6d']};
const paint=()=>document.querySelectorAll('[data-work]').forEach(e=>{const k=e.dataset.work,[p,i,h]=HUE[k];if(!e.querySelector('svg'))e.innerHTML=WORKS[k]+e.innerHTML;if(!e.dataset.plain){e.style.setProperty('--tp',p);e.style.setProperty('--ti',i);e.style.setProperty('--th',h)}});
paint();
// The pressed picture becomes the top of the project page
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(!a)return;document.querySelectorAll('[style*=view-transition]').forEach(x=>x.style.viewTransitionName='');const s=document.querySelector(`main [data-work="${a.dataset.go}"] svg`);if(s)s.style.viewTransitionName='shot'});
