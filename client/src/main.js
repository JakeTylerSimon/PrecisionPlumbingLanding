'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const services=[
 ['Hydro jetting & drain cleaning','Slow floor drain or recurring backup? Precision clears restaurant drain lines and uses hydro jetting to remove stubborn buildup.',['hydro-drain-cleaning','hydro-jetting']],
 ['Sewer camera inspections','A camera inspection shows what is happening inside a sewer or drain line. It helps the team locate the problem and discuss repair options.',['sewer-scope-video','sewer-scope-1','sewer-scope-2','sewer-scope-3']],
 ['Main sewer & water line excavation','When an underground line needs repair or replacement, the crew opens the affected area to reach the pipe and coordinate the work.',['main-sewer-1','main-sewer-2','main-sewer-3']],
 ['Restaurant water & gas fixtures','Plan repairs to a dish station, a faucet or a commercial kitchen equipment connection. Include the equipment type and your service window when you call or email.',['restaurant-fixtures-2','restaurant-fixtures-1','restaurant-gas-tank']],
 ['Sewer gas leak detection','Persistent drain odors can be difficult to trace. Precision investigates sewer gas leaks and helps identify the area that needs repair.',['sewer-gas-repair-1','sewer-gas-repair-2']],
 ['24/7 emergency leak repair','For an active water leak, call Precision directly. Have the business address and a contact number ready so the crew can coordinate access.',['emergency-faucet-repair','emergency-leak-KX8']],
 ['Quarry tile installation & repair','Replace cracked or missing quarry tile, repair a damaged area or plan a new floor around the equipment and drains in your kitchen.',['quarry-tile-3-CJvsS','quarry-tile-1','quarry-tile-2','tile-repair']],
 ['Kitchen floor regrouting','Restore joints between existing tiles. The crew removes deteriorated grout and fills the prepared joints around workstations and drains.',['regrouting-2','regrouting-1','grout']],
 ['Waterproofing & leak detection','Trace water intrusion at floor drains and transitions. Precision can coordinate waterproofing with the plumbing and tile repair.',['waterproofing-2','waterproofing-1','waterproof']]
];
const anchors=[
  [[-2.085,1.35,.23,4,3,'Dish station','Faucets, spray heads and water connections serve the cleanup line.'],
   [2.43,1.34,-1.39,4,3,'Equipment connections','Water and gas fixture repairs keep the cook line ready for service.'],
   [-.63,.01,.44,3,8,'Floor drain','Explore the joint between the channel drain, waterproofing and quarry tile.']],
  [[-1.91,-.4,.14,1,1,'Drain inspection','A sewer camera helps locate faults and blockages in a hidden line.'],
   [1.91,-.55,-.3,1,2,'Underground lines','See how the main water and waste lines run beneath the kitchen floor.'],
   [.04,-.73,1.60,1,0,'Drain cleaning','Hydro jetting targets stubborn buildup inside the drainage system.']],
  [[-.22,.04,.766,3,6,'Quarry tile','The wearing surface takes the daily traffic of a commercial kitchen.'],
   [-1.15,-.164,1.34,2,8,'Waterproofing','The layer below the tile helps protect the substrate against water intrusion.'],
   [.55,-.54,1.52,1,2,'Main lines','Below the slab, service lines connect workstations and drains.']]
];
const studio=$('#studio'),canvas=$('canvas'),still=$('#still'),drag=$('#drag'),pins=$('#pins'),tip=$('#tip');
const reset=$('#resetView'),expand=$('#expandView'),viewer=$('#big'),cinema=$('#cinema'),film=$('video'),photo=$('#photo');
const poses=[[33,21,7.02,.824,0,0],[24,38,7.78,.52,1,0],[30,15,9.39,.62,0,1]];
const modes=all('.modes button');
let mode=0,offset=0,engine,pose=poses[0].slice(),dragPoint=null,moving=0,ref=0,activePin=-1,visible=true;
const rad=Math.PI/180,clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function camera(yaw,pitch){
  let a=yaw*rad,b=pitch*rad,c=Math.cos(a),s=Math.sin(a),e=Math.cos(b),d=Math.sin(b);
  return [c,0,-s,-s*d,e,-c*d,s*e,d,c*e];
}
function project(A){
  const [, ,span,level,,lift]=pose;
  anchors[mode].forEach(([x,Y,z,k],i)=>{
    const y=Y+[-1.52,-.98,-.26,.38,1.08][k]*lift-level;
    const left=50+100*(x*A[0]+y*A[1]+z*A[2])/span;
    const top=50-110*(x*A[3]+y*A[4]+z*A[5])/span;
    pins.children[i].style.left=left+'%';pins.children[i].style.top=top+'%';
  });
}
function stillURL(m,index){return '/media/angle/'+m+'-'+index+'.webp'}
function draw(now=performance.now()){
  const a=pose.slice();
  if(!engine){
    const index=clamp(Math.round(offset/6)+4,0,11);
    const file=stillURL(mode,index);
    if(still.getAttribute('src')!==file)still.src=file;
    pose=poses[mode].slice();pose[0]+=6*(index-4);
    project(camera(...pose));pose=a;
    studio.classList.remove('live');
  } else {
    const A=camera(...pose);project(A);
    engine.draw(pose,A,now,moving||dragPoint);
    studio.classList.add('live');
  }
  reset.hidden=Math.abs(offset)<.001&&mode===0;
  drag.setAttribute('aria-valuenow',Math.round(33+offset));
}
function loop(now){
  if(moving){
    const t=clamp((now-moving.time)/moving.duration,0,1);
    pose=moving.from.map((n,i)=>n+(moving.to[i]-n)*t*t*(3-2*t));
    if(t>=1)moving=null;
  }
  draw(now);
  if(moving||(engine&&!engine.software&&mode===1&&visible&&!reduce.matches&&!document.hidden&&!dragPoint&&!cinema.open)){
    ref=requestAnimationFrame(loop)
  }else ref=0;
}
function refresh(){if(!ref)ref=requestAnimationFrame(loop)}
function dismiss(){
  tip.hidden=true;activePin=-1;
  for(const pin of pins.children)pin.setAttribute('aria-expanded','false');
}
function inspect(i){
  if(activePin===i){dismiss();return}
  dismiss();activePin=i;
  const [,,,,id,title,details]=anchors[mode][i];
  tip.querySelector('h3').textContent=title;
  tip.querySelector('p').textContent=details;
  tip.querySelector('.text-link').onclick=()=>{
    const jump=()=>{
      dismiss();selectService(id);
      location.hash='services';
      $('#services').scrollIntoView();
      $('[data-service="'+id+'"]').focus({preventScroll:true});
    };
    if(viewer.open){
      viewer.addEventListener('close',jump,{once:true});
      viewer.close();
    }else jump();
  };
  pins.children[i].setAttribute('aria-expanded','true');tip.hidden=false;
}
function selectMode(index,animate=true){
  dismiss();mode=index;offset=0;
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
  pins.innerHTML=anchors[mode].map(row=>`<button class="pin" aria-expanded="false" aria-label="${row[5]}" title="${row[5]}">${icon('plus')}</button>`).join('');
  [...pins.children].forEach((b,i)=>b.onclick=()=>inspect(i));
  const goal=poses[mode].slice();
  if(animate&&!reduce.matches&&engine){
    moving={from:pose.slice(),to:goal,time:performance.now(),duration:engine.software?570:920};
  }else{
    moving=null;pose=goal;
    if(animate&&!reduce.matches)still.animate([{opacity:.36,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:420});
  }
  draw();refresh();
}
modes.forEach((b,i)=>b.onclick=()=>selectMode(i));
function turn(dx){
  dismiss();moving=null;offset=clamp(offset+dx,-24,42);
  pose=poses[mode].slice();pose[0]+=offset;refresh();
}
drag.onpointerdown=e=>{
  if(e.button!==0)return;
  drag.setPointerCapture(e.pointerId);dragPoint={x:e.clientX};studio.classList.add('dragging');dismiss();
  if(!engine)for(let k=0;k<12;k++)new Image().src=stillURL(mode,k);
};
drag.onpointermove=e=>{
  if(!dragPoint)return;
  turn((e.clientX-dragPoint.x)/drag.clientWidth*108);dragPoint.x=e.clientX;
};
drag.onlostpointercapture=()=>{dragPoint=null;studio.classList.remove('dragging');refresh()};
drag.onkeydown=e=>{
  const delta={ArrowLeft:-6,ArrowRight:6,ArrowDown:-6,ArrowUp:6,Home:-offset,End:42-offset}[e.key];
  if(delta===undefined)return;
  e.preventDefault();turn(delta);
};
reset.onclick=()=>selectMode(0);
function mount(full){
  dismiss();
  (full?$('#holder'):$('#slot')).append(studio);
  expand.innerHTML=icon(full?'close':'expand');
  expand.title=full?'Close kitchen':'Expand kitchen';
  expand.setAttribute('aria-label',expand.title);
  refresh();
}
expand.onclick=()=>{
  if(viewer.open){viewer.close();return}
  mount(true);viewer.showModal();expand.focus({preventScroll:true});
};
viewer.onclose=()=>{mount(false);expand.focus({preventScroll:true})};
viewer.oncancel=e=>{if(!tip.hidden){e.preventDefault();dismiss()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!viewer.open)dismiss()});
all('.tour').forEach(el=>el.onclick=()=>{
  cinema.showModal();film.currentTime=0;film.play().catch(()=>{});
});
cinema.onclose=()=>{film.pause();refresh()};
all('dialog').forEach(dialog=>{
  dialog.querySelector('.close')?.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
});
selectMode(0,false);
new ResizeObserver(refresh).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)refresh()}).observe(studio);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();engine=null;selectMode(mode,false)});
async function load(){
  try{
    engine=await renderer(canvas);
    if(engine&&!reduce.matches&&!mode&&!offset&&!dragPoint&&!engine.software&&visible){
      moving={from:[38.5,23,7.15,.824,0,0],to:poses[0],time:performance.now(),duration:2090};
    }
    refresh();
  }catch(e){console.info('Using rendered views',e.message)}
}
if(!navigator.connection?.saveData)setTimeout(load,420);
const menu=$('.menu'),header=$('header');
function nav(open=false){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>nav(!header.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))nav();
  if(!studio.contains(e.target))dismiss();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav()});
const categories=all('.switches button');
let selected=0,currentPhoto=0;
function gallery(n){
  currentPhoto=n;
  const [title,,images]=services[selected];
  const src='/media/'+images[n]+'.webp';
  for(const el of [$('#servicePhoto'),$('#photo>img')]){
    el.src=src;el.alt=title+' · Photo '+(n+1);
  }
  for(const row of [$('#thumbnails'),$('.thumbs')]){
    row.innerHTML=images.map((item,i)=>`<button class="thumb" aria-pressed="${n===i}" aria-label="Show photo ${i+1}"><img alt="" loading="lazy" src="/media/${item}.webp"></button>`).join('');
    [...row.children].forEach((b,i)=>b.onclick=()=>{
      gallery(i);row.children[i].focus({preventScroll:true})
    });
  }
}
$('#openPhoto').onclick=()=>photo.showModal();
photo.onkeydown=e=>{
  const l=services[selected][2].length;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')gallery((currentPhoto+(e.key==='ArrowLeft'?-1:1)+l)%l);
};
function selectService(n){
  selected=n;
  categories.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(n>=6)));
  $('#list').innerHTML=services.map(([label,desc],i)=>{
    if((n>=6)!==(i>=6))return '';
    return `<div class="service"><button data-service="${i}" aria-expanded="${n===i}">${label}${icon('plus')}</button><div ${n===i?'':'hidden'}><p>${desc}</p><span class="service-links">
      <a class="text-link" href="tel:+18885765557">${icon('call')}888-576-5557</a>
      <a class="text-link" href="mailto:Tileman4you@aol.com">${icon('mail')}Email us</a>
    </span></div></div>`;
  }).join('');
  gallery(0);
}
categories.forEach((b,i)=>b.onclick=()=>selectService(i===0?0:6));
$('#list').onclick=e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const n=Number(btn.dataset.service);
  if(selected===n){
    const panel=btn.nextElementSibling;panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',!panel.hidden);
  }else{
    selectService(n);
    const focus=$('[data-service="'+n+'"]');
    focus.focus({preventScroll:true});
    if(focus.getBoundingClientRect().top<header.offsetHeight||focus.getBoundingClientRect().bottom+200>innerHeight)
      focus.scrollIntoView({block:'start'});
  }
};
selectService(0);
const projects=[
 ['Kitchen floor regrouting','regrouting-1','regrouting-2','Before','After'],
 ['Floor drain waterproofing','waterproofing-1','waterproofing-2','Opened up','Repaired'],
 ['Sewer line access','sewer-scope-1','sewer-scope-3','Opened up','Restored']
];
$('#examples').innerHTML=projects.map(([title])=>`<button class="example">${title}</button>`).join('');
function wipe(){
  const v=$('#wipe').value;
  $('#compare').style.setProperty('--split',v+'%');
  $('#wipe').setAttribute('aria-valuetext',v+'% earlier stage');
}
$('#wipe').oninput=wipe;
function compare(n){
  const [title,b,a,s1,s2]=projects[n];
  $('#before').src='/media/'+b+'.webp';$('#after').src='/media/'+a+'.webp';
  $('#before').alt=title+' · '+s1;$('#after').alt=title+' · '+s2;
  $('#early').textContent=s1;$('#late').textContent=s2;$('#wipe').value=50;wipe();
  all('.example').forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
}
all('.example').forEach((e,i)=>e.onclick=()=>compare(i));compare(0);
const areas=[
 ['Los Angeles County','Downtown LA, Hollywood, Beverly Hills, Pasadena and Long Beach.'],
 ['Orange County','Anaheim, Irvine, Santa Ana, Huntington Beach and Newport Beach.'],
 ['Inland Empire','Riverside, San Bernardino, Moreno Valley and Rancho Cucamonga.'],
 ['San Diego County','San Diego, Oceanside, Escondido, Carlsbad and Chula Vista.']
];
$('#map').innerHTML=paths+[[267,126,'Los Angeles'],[354,270,'Orange'],[534,144,'Inland Empire'],[526,431,'San Diego']].map(([x,y,n],i)=>`<text data-region="${i}" x="${x}" y="${y}">${n}</text>`).join('');
$('#regions').innerHTML=areas.map(([title,desc])=>`<div class="region"><button>${title}${icon('plus')}</button><p>${desc}</p></div>`).join('');
function highlight(n){
  all('.region button').forEach((b,i)=>{b.setAttribute('aria-expanded',n===i);b.nextElementSibling.hidden=n!==i});
  all('#map [data-area],#map text').forEach(el=>el.classList.toggle('selected',Number(el.dataset.area??el.dataset.region)===n));
}
all('.region button').forEach((b,i)=>b.onclick=()=>highlight(i));
$('#map').onclick=e=>{const n=Number(e.target.dataset.area);if(n>=0)highlight(n)};
highlight(0);

const van=$('.fleet');
const arrival=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  arrival.disconnect();
  if(!reduce.matches)van.animate(
    [{transform:'translateX(12%)', opacity:0},{transform:'translateX(0)', opacity:1}],
    {duration:870, easing:'cubic-bezier(.19,1,.22,1)'}
  );
},{threshold:0});
arrival.observe(van);
