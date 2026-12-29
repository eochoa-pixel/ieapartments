{
const NS='http://www.w3.org/2000/svg',KX=82800,KY=1e5,X=x=>(x+117.36)*KX,Y=y=>(34.19-y)*KY;
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const d=(ps,b)=>{let s='';for(const p of ps){if(b){let hit=0;for(let i=0;i<p.length&&!hit;i+=2)hit=p[i]>b[0]&&p[i]<b[2]&&p[i+1]>b[1]&&p[i+1]<b[3];if(!hit)continue}
 s+='M';for(let i=0;i<p.length;i+=2)s+=(i?'L':'')+X(p[i]).toFixed(1)+' '+Y(p[i+1]).toFixed(1)}return s};
const poly=z=>'M'+z.poly.map(p=>X(p[0]).toFixed(0)+' '+Y(p[1]).toFixed(0)).join('L')+'Z';
function build(box){
 if(box.dataset.done||!box.clientWidth)return;box.dataset.done=1;
 const id=box.dataset.zone,all=id==='all',Z=AO.zones.filter(z=>all||z.id===id),pins=AO.pins.filter(p=>all||p.z===id);
 const pts=Z.flatMap(z=>z.poly),lx=pts.map(p=>p[0]),ly=pts.map(p=>p[1]);
 const b=[Math.min(...lx),Math.min(...ly),Math.max(...lx),Math.max(...ly)],m=.012,B=[b[0]-m,b[1]-m,b[2]+m,b[3]+m];
 const svg=el('svg',{},box),home={x:X(b[0]),y:Y(b[3]),w:X(b[2])-X(b[0]),h:Y(b[1])-Y(b[3])};
 el('path',{class:'lo',d:d(ROADS.loc,all?null:B)},svg);el('path',{class:'ra',d:d(ROADS.rail)},svg);
 const zs=el('g',{},svg);
 for(const z of Z){const a=all?el('a',{href:z.href,'aria-label':z.id+' '+z.name+', '+z.n+' listings'},zs):zs;el('path',{class:'z',d:poly(z),style:`fill:${z.color};stroke:${z.color}`+(all?'':';fill-opacity:.07')},a);
  if(all){a.addEventListener('mouseenter',()=>say(z.id+' '+z.name,z.n+' listings'))}}
 for(const k in ROADS.art)el('path',{class:'ar',d:d(ROADS.art[k],B),'pointer-events':'none'},svg);
 for(const k in ROADS.fw)el('path',{class:'fw',d:d(ROADS.fw[k]),'pointer-events':'none'},svg);
 const lab=el('g',{},svg),pg=el('g',{},svg),zl=el('g',{},svg);
 const tip=document.createElement('div');tip.className='tip';tip.setAttribute('aria-live','polite');box.append(tip);
 const say=(t,s)=>{tip.textContent='';const n=document.createElement('b');n.textContent=t;const q=document.createElement('div');q.textContent=s;tip.append(n,q)};
 say(all?'Choose a zone':'Tap a dot for details',all?'Each dot is a listing.':'Faded dots are pending or under contract.');
 const col=Object.fromEntries(AO.zones.map(z=>[z.id,z.color]));
 const P=pins.map(p=>{const c=el('circle',{class:'pin'+(p.s==='On-Market'?'':' pend'),cx:X(p.x),cy:Y(p.y),style:'fill:'+col[p.z]},pg);
  if(all)c.style.pointerEvents='none';else{const f=()=>{hot(p.a);say(p.a,p.p+(p.c?', '+p.c.toFixed(2)+'% cap rate':'')+', '+p.s.replace('On-Market','on market').toLowerCase())};c.addEventListener('mouseenter',f);c.addEventListener('click',f)}
  return[p,c]});
 const hot=a=>P.forEach(([p,c])=>c.classList.toggle('hot',p.a===a));
 box.hot=a=>{const h=P.find(([p])=>p.a===a);if(h)h[1].dispatchEvent(new Event('mouseenter'))};
 const ZL=all?Z.map(z=>{const c=z.poly.reduce((s,p)=>[s[0]+X(p[0])/z.poly.length,s[1]+Y(p[1])/z.poly.length],[0,0]),g=el('g',{'pointer-events':'none'},zl);el('rect',{x:-19,y:-13,width:38,height:26,rx:4,fill:z.color},g);el('text',{class:'zl','font-size':15},g).textContent=z.id;return[g,c]}):[];
 let v;
 const fit=()=>{const r=box.clientWidth/box.clientHeight,pad=1.06;let w=home.w*pad,h=home.h*pad;if(w/h<r)w=h*r;else h=w/r;v={x:home.x+home.w/2-w/2,y:home.y+home.h/2-h/2,w,h};base=w;draw()};let base;
 function draw(){svg.setAttribute('viewBox',[v.x,v.y,v.w,v.h].join(' '));const u=v.w/box.clientWidth;
  P.forEach(([,c])=>{c.setAttribute('r',(all?4.5:8)*u);c.setAttribute('stroke-width',1.5*u)});
  ZL.forEach(([g,c])=>g.setAttribute('transform',`translate(${c[0]} ${c[1]}) scale(${u})`));
  lab.textContent='';const used=[];
  const put=(name,ps,cls,fs)=>{let best=null;const cx=v.x+v.w/2,cy=v.y+v.h/2;
   for(const p of ps)for(let i=0;i+3<p.length;i+=2){const x=(X(p[i])+X(p[i+2]))/2,y=(Y(p[i+1])+Y(p[i+3]))/2;
    if(Math.abs(x-cx)>v.w*.42||Math.abs(y-cy)>v.h*.45||Math.hypot(X(p[i])-X(p[i+2]),Y(p[i+1])-Y(p[i+3]))<fs*1.6*u)continue;
    let a=Math.atan2(Y(p[i+3])-Y(p[i+1]),X(p[i+2])-X(p[i]))*180/Math.PI;if(a>90)a-=180;if(a<=-90)a+=180;const up=Math.abs(a)>45,L=name.length*fs*.6*u,W=(up?fs*1.3*u:L)/2,H=(up?L:fs*1.3*u)/2;
    if(used.some(q=>Math.abs(q[0]-x)<q[2]+W&&Math.abs(q[1]-y)<q[3]+H))continue;
    const s=Math.abs(x-cx)/v.w*(up?1:.4)+Math.abs(y-cy)/v.h*(up?.4:1);const e=Math.abs((up?y-(cy-v.h*.3):x-(cx+v.w*.25)))/v.w+s*.05;
    if(!best||e<best[0])best=[e,x,y,a,W,H]}
   if(!best)return;used.push([best[1],best[2],best[4],best[5]]);el('text',{class:cls,x:best[1],y:best[2],'font-size':fs*u,'stroke-width':3.5*u,transform:`rotate(${best[3]} ${best[1]} ${best[2]})`},lab).textContent=name};
  ZL.forEach(([,c])=>used.push([c[0],c[1],22*u,16*u]));if(!all)P.forEach(([p])=>used.push([X(p.x),Y(p.y),8*u,8*u]));
  for(const k in ROADS.fw)put(k,ROADS.fw[k],'fl',14);for(const k in ROADS.art)if(k)put(k,ROADS.art[k],'',12.5)}
 const zoom=(f,cx=.5,cy=.5)=>{const w=Math.min(base*1.6,Math.max(base/14,v.w*f)),k=w/v.w;v.x+=v.w*cx*(1-k);v.y+=v.h*cy*(1-k);v.w=w;v.h*=k;draw()};
 const zm=document.createElement('div');zm.className='zm';for(const[t,l,f]of[['+','Zoom in',()=>zoom(.6)],['−','Zoom out',()=>zoom(1.67)],['Fit','Reset map',()=>fit()]]){const q=document.createElement('button');q.type='button';q.textContent=t;q.ariaLabel=l;q.onclick=f;zm.append(q)}box.append(zm);
 svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const r=svg.getBoundingClientRect();zoom(e.deltaY>0?1.15:.87,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)},{passive:false});
 const pt=new Map();let moved=0,gap=0;
 svg.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);moved=0;gap=0});
 addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const u=v.w/box.clientWidth,dx=e.clientX-o[0],dy=e.clientY-o[1];pt.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(pt.size===2){const[a,b]=[...pt.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(gap/g);gap=g}else{v.x-=dx*u;v.y-=dy*u;draw()}});
 for(const t of['pointerup','pointercancel'])addEventListener(t,e=>pt.delete(e.pointerId));
 svg.addEventListener('dragstart',e=>e.preventDefault());svg.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);
 fit();let last=box.clientWidth;const ro=new ResizeObserver(()=>{if(box.clientWidth&&Math.abs(box.clientWidth-last)>4){last=box.clientWidth;fit()}});ro.observe(box)}
const views=[...document.querySelectorAll('[data-view]')];
const maps=()=>document.querySelectorAll('.map').forEach(build);
function show(first){if(views.length){const h=location.hash.slice(1),t=views.some(m=>m.dataset.view===h)?h:(h===''||h==='top'?'top':null);if(t){views.forEach(m=>m.hidden=m.dataset.view!==t);if(!first)scrollTo(0,0)}}maps()}
addEventListener('hashchange',()=>show());show(true);
document.querySelectorAll('[role=tablist]').forEach(l=>{const b=[...l.children];const go=x=>b.forEach(q=>{const on=q===x;q.setAttribute('aria-selected',on);q.tabIndex=on?0:-1;document.getElementById(q.getAttribute('aria-controls')).hidden=!on});
 b.forEach((x,i)=>{x.tabIndex=x.ariaSelected==='true'?0:-1;x.onclick=()=>go(x);x.onkeydown=e=>{const n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){const y=b[(i+n+b.length)%b.length];go(y);y.focus()}}})});
document.querySelectorAll('th button').forEach(b=>b.onclick=()=>{const th=b.parentNode,i=th.cellIndex,t=th.closest('table'),up=th.getAttribute('aria-sort')==='descending'||(!th.hasAttribute('aria-sort')&&/address|zone|kind|status/.test(b.dataset.c));
 t.querySelectorAll('th').forEach(h=>h.removeAttribute('aria-sort'));th.setAttribute('aria-sort',up?'ascending':'descending');const n=/price|cap|size|year/.test(b.dataset.c);
 t.tBodies[0].append(...[...t.tBodies[0].rows].sort((a,c)=>{const p=a.cells[i].dataset.v,q=c.cells[i].dataset.v;if(n&&(!+p||!+q))return !+p-!+q;return(up?1:-1)*(n?p-q:p.localeCompare(q,'en',{numeric:true}))}))});
document.querySelectorAll('.zone~.band tbody tr').forEach(r=>r.addEventListener('mouseenter',()=>r.closest('main').querySelector('.map').hot?.(r.dataset.a)));
const $=i=>document.getElementById(i);
if($('q')){const f=()=>{let n=0;const q=$('q').value.trim().toLowerCase(),s=$('fs').value,mx=+$('fp').value;for(const r of $('all').tBodies[0].rows){const o=r.dataset,ok=(!q||r.textContent.toLowerCase().includes(q))&&(!$('fz').value||o.zone===$('fz').value)&&(!$('fk')?.value||o.kind===$('fk').value)&&(!s||(s==='x'?o.status&&o.status!=='On-Market':o.status===s))&&(!mx||(+o.price&&+o.price<=mx))&&(!$('fc').checked||+o.cap);r.hidden=!ok;n+=!!ok}
 $('count').textContent=n?n+(n===1?' record':' records'):'No records match. Clear a filter to see more.'};document.querySelector('.filters').addEventListener('input',f);document.querySelector('.filters').addEventListener('submit',e=>e.preventDefault())}
}
