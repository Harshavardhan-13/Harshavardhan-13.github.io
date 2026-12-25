// Traffic study: the sorting example and the results chart. All figures come from the project's reports folder.
const ROWS=[
['Failure to yield',21753,5228,24.0,23.4,26.9],['Reckless or negligent driving',43184,6287,14.6,13.2,18.5],['Alcohol or drug impaired',71976,6584,9.1,7.2,17.4],['Unsafe lane use or turning',98550,5559,5.6,5.2,7.7],['Pedestrian and crosswalk',21369,572,2.7,2.4,5.2],['Too fast for conditions',36468,807,2.2,2.1,2.8],['License problems',256396,4135,1.6,1.3,3.5],['Red light or stop sign',323954,4324,1.3,1.1,2.3],['Registration or insurance',353608,1760,.5,.4,1.1],['Handheld phone',55541,252,.5,.4,.6],['Seatbelt or child seat',39838,169,.4,.4,1.2],['Lights, tint or equipment',255635,692,.3,.3,.4],['Speeding over the limit',273830,505,.2,.2,.1]];
const SAY=[
['Driver when turning left fail to |yield| right of way to vehicle approaching from opposite direction','Failure to yield',9357],
['|Negligent| driving vehicle in careless and imprudent manner endangering property, life and person','Reckless or negligent driving',28380],
['Driving while |impaired| by alcohol','Alcohol or drug impaired',15100],
['Driver using hands to use |handheld| telephone whilemotor vehicle is in motion','Handheld phone',46679],
['Driver failure to |stop at| stop sign line','Red light or stop sign',42533]];
const n=x=>x.toLocaleString('en-US'),$=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sort=$('#sorter');
if(sort){
  sort.innerHTML='<ul>'+SAY.map(([t],i)=>`<li><button aria-pressed="${!i}" data-i="${i}">${t.replace(/\|(.+?)\|/,'<mark>$1</mark>')}</button></li>`).join('')+'</ul><p class="lands" aria-live="polite"></p>';
  const pick=i=>{sort.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i));const p=sort.querySelector('.lands');p.innerHTML=`<strong>${SAY[i][1]}</strong><span>${n(SAY[i][2])} records use this exact wording</span>`;if(!calm)p.querySelector('strong').animate([{transform:'translateY(60%)',opacity:0},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'})};
  sort.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});pick(0);
}
const chart=$('#chart');
if(chart){
  const views=['All years','Before 2020','2020 and later'];let view=0,open=0;
  chart.innerHTML=`<div class="views" role="group" aria-label="Years shown">${views.map((v,i)=>`<button data-v="${i}">${v}</button>`).join('')}</div><ol>${ROWS.map((r,i)=>`<li data-i="${i}"><button><span class="nm">${r[0]}</span><span class="tr"><i></i></span><b></b></button><p class="told" aria-live="polite"></p></li>`).join('')}</ol>`;
  const ol=chart.querySelector('ol'),li=[...ol.children];
  const draw=()=>{
    const at=li.map(e=>e.offsetTop),val=r=>r[3+view],top=27;
    [...li].sort((a,b)=>val(ROWS[b.dataset.i])-val(ROWS[a.dataset.i])||a.dataset.i-b.dataset.i).forEach(e=>ol.append(e));
    li.forEach((e,k)=>{const r=ROWS[k];e.querySelector('i').style.transform=`scaleX(${Math.max(.004,val(r)/top)})`;e.querySelector('b').textContent=val(r).toFixed(1)+'%';e.classList.toggle('on',k==open);e.firstChild.setAttribute('aria-pressed',k==open);
      const d=at[k]-e.offsetTop;if(d&&!calm)e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:560,easing:'cubic-bezier(.16,1,.3,1)'})});
    chart.querySelectorAll('.views button').forEach((b,i)=>b.setAttribute('aria-pressed',i==view));
    const r=ROWS[open];li.forEach((e,k)=>{const p=e.querySelector('.told');if(k!=open)p.textContent=''});li[open].querySelector('.told').innerHTML=`${n(r[2])} of ${n(r[1])} records came from a stop marked as an accident. That was ${r[4].toFixed(1)}% before 2020 and ${r[5].toFixed(1)}% from 2020 on.`;
  };
  chart.addEventListener('click',e=>{const v=e.target.closest('[data-v]'),r=e.target.closest('li');if(v)view=+v.dataset.v;else if(r)open=+r.dataset.i;else return;draw()});draw();
}
