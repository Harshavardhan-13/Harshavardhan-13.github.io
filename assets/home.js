// The reel: project names roll with the scroll, and the picture and colour follow
{
const reel=document.querySelector('.reel'),box=reel.querySelector('.roll'),tall=matchMedia('(max-width:760px) and (max-aspect-ratio:1/1)'),bar=document.querySelector('header.bar'),ul=reel.querySelector('ul'),h1=reel.querySelector('h1'),li=[...ul.children],art=[...reel.querySelectorAll('.art a')],last=li.length-1;let now=-1,q=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rolls=()=>getComputedStyle(ul).position==='absolute';
const run=()=>{q=0;const r=reel.getBoundingClientRect();bar.classList.toggle('solid',r.bottom<70);const span=Math.max(1,r.height-innerHeight),x=Math.max(0,Math.min(last,-r.top/span*last)),i=Math.round(x),f=x-i;
 const at=calm?i:+(i+Math.sign(f)*Math.pow(Math.abs(f)*2,3)/2).toFixed(4);ul.style.setProperty('--at',at);
 box.style.setProperty('--drop',tall.matches?(Math.min(2,at)*.17*box.offsetHeight).toFixed(1)+'px':'0px'); // on phones the sentence moves down to make room for passed names
 const room=Math.min(2,Math.floor((h1.getBoundingClientRect().top-ul.parentNode.getBoundingClientRect().top-6)/li[0].offsetHeight)); // passed names that fit above the sentence, shown once they are clear of it
 li.forEach((e,k)=>e.classList.toggle('near',at-k>.85&&k<i&&i-k<=room));
 if(i!==now){now=i;const set=(e,k)=>{e.classList.toggle('now',k===i);e.classList.toggle('past',k<i)};li.forEach(set);art.forEach(set);const h=HUE[art[i].dataset.work];reel.style.setProperty('--now',h[0]);reel.style.setProperty('--nowi',h[1]);bar.style.setProperty('--barb',h[0]);bar.style.setProperty('--barc',h[1])}};
addEventListener('scroll',()=>{q||=requestAnimationFrame(run)},{passive:true});addEventListener('resize',run);run();
// Tabbing to a name rolls it into place, and Space moves one project at a time
const roll=i=>scrollTo({top:reel.offsetTop+(reel.offsetHeight-innerHeight)*i/last,behavior:calm?'auto':'smooth'});
ul.addEventListener('focusin',e=>{if(rolls()&&e.target.matches(':focus-visible'))roll(li.indexOf(e.target.closest('li')))});
addEventListener('keydown',e=>{if(e.key!==' '||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('button,input')||!rolls())return;const to=now+(e.shiftKey?-1:1);if(to<0||to>last||reel.getBoundingClientRect().bottom<innerHeight-2)return;e.preventDefault();roll(to)});
}
