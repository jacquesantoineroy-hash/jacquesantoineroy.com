(()=>{
/* En-tête « circuit de décisions » : l'impulsion part du nom, se répartit, se regroupe et fait tourner le rouage. */
const scene=document.querySelector('.scene')||document.querySelector('.hero');
const src=document.querySelector('.id img');if(!scene||!src)return;
document.body.classList.add('painted','rig-lead');
const ridge=document.querySelector('.ridge');if(ridge)ridge.style.display='none';
const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C={line:'#4f86d6',soft:'rgba(79,134,214,.22)',white:'#eef3fa',blue:'#4f86d6',deep:'#1d4f91',orange:'#f28c28',bg:'#0f1b2d'};
const rig=document.createElement('div');rig.className='rig';rig.setAttribute('aria-hidden','true');
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','cable');rig.append(svg);scene.prepend(rig);
const el=(t,a,p=svg)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
let paths={},nodes={},gear=null,geo=null,ang=0,shown=0;const N=12;
function gearPath(cx,cy,R){const n=N,ro=R,rr=R*.82,p=2*Math.PI/n;let d='';
  for(let k=0;k<n;k++){const a=k*p;[[-.5,rr],[-.26,rr],[-.17,ro],[.17,ro],[.26,rr]].forEach(([f,r],i)=>{const x=cx+r*Math.cos(a+f*p),y=cy+r*Math.sin(a+f*p);d+=(k||i?'L':'M')+x.toFixed(1)+','+y.toFixed(1)})}
  return d+'Z'}
function layout(){
  svg.innerHTML='';paths={};nodes={};
  const r=svg.getBoundingClientRect(),W=r.width;
  const doors=[...document.querySelectorAll('.doors,.choix')].find(e=>e.getClientRects().length);const H=doors?doors.getBoundingClientRect().top-r.top:r.height;
  // bord droit du texte (hors nom) : le circuit doit rester à sa droite
  let tR=0;scene.querySelectorAll('h1,p,.btn,.q,.ctas,.actions,.dispo,.id span').forEach(e=>{if(e.closest('.rig,.doors,.choix'))return;const g=document.createRange();g.selectNodeContents(e);for(const b of g.getClientRects())if(b.width&&b.top-r.top<H)tR=Math.max(tR,b.right-r.left)});
  const m=Math.max(48,W*.07);
  const R=Math.min(Math.max(44,Math.min(W*.075,H*.2,92)),(W-m-tR-28)/6.1);
  svg.style.display=R<36?'none':'';if(R<36){geo=null;return}
  const cx=W-R-m,cy=Math.max(R*1.7,Math.min(H*.42,H-R*1.8));
  const p=src.getBoundingClientRect(),q=(document.querySelector('.id p')||src).getBoundingClientRect();
  const x0=Math.max(p.right,q.right)-r.left+18,y0=p.top-r.top+p.height/2;
  if(cx-R*5.1<x0+12){svg.style.display='none';geo=null;return}
  const xS=cx-R*4.2,xA=cx-R*3.1,xM=cx-R*2.05,xP=cx-R*2.6,dy=R*.75;
  const P={
    trunk:`M${x0},${y0} L${xS-R*.9},${y0} C${xS-R*.2},${y0} ${xS-R*.75},${cy} ${xS},${cy}`,
    up:`M${xS},${cy} L${xS+R*.35},${cy-dy} L${xA},${cy-dy} L${xM-R*.35},${cy-dy} L${xM},${cy}`,
    dn:`M${xS},${cy} L${xS+R*.35},${cy+dy} L${xA},${cy+dy} L${xM-R*.35},${cy+dy} L${xM},${cy}`,
    out:`M${xM},${cy} L${cx-R*1.02},${cy}`,
    p1:`M${xP},${cy-R*1.45} L${xP},${cy-R*1.05} L${cx-R*1.3},${cy-R*1.05} L${cx-R*.86},${cy-R*.42}`,
    p2:`M${xP},${cy+R*1.45} L${xP},${cy+R*1.05} L${cx-R*1.3},${cy+R*1.05} L${cx-R*.86},${cy+R*.42}`};
  for(const k in P){el('path',{d:P[k],fill:'none',stroke:C.soft,'stroke-width':5,'stroke-linejoin':'round','stroke-linecap':'round'});
    paths[k]=el('path',{d:P[k],fill:'none',stroke:C.line,'stroke-width':1.6,'stroke-linejoin':'round','stroke-linecap':'round'})}
  // gear (line art)
  gear=el('g',{});
  el('path',{d:gearPath(cx,cy,R),fill:C.bg,stroke:C.white,'stroke-width':1.8,'stroke-linejoin':'round'},gear);
  el('circle',{cx,cy,r:R*.62,fill:'none',stroke:C.white,'stroke-width':1.4},gear);
  for(let k=0;k<8;k++){const a=k*Math.PI/4;el('line',{x1:cx+R*.34*Math.cos(a),y1:cy+R*.34*Math.sin(a),x2:cx+R*.54*Math.cos(a),y2:cy+R*.54*Math.sin(a),stroke:C.white,'stroke-width':1.4,'stroke-linecap':'round'},gear)}
  el('circle',{cx,cy,r:R*.22,fill:C.blue},svg);el('circle',{cx,cy,r:R*.08,fill:C.bg},svg);
  // nodes
  const node=(k,x,y,fill,rr=6,ring=false)=>{if(ring)el('circle',{cx:x,cy:y,r:rr+4,fill:'none',stroke:C.white,'stroke-width':1.3});nodes[k]=el('circle',{cx:x,cy:y,r:rr,fill,stroke:C.bg,'stroke-width':2});};
  node('start',x0,y0,C.orange,4.5,true);node('split',xS,cy,C.blue,4.5);
  node('a',xA,cy-dy,C.white,7);node('b',xA,cy+dy,C.blue,7);node('m',xM,cy,C.blue,7.5);
  node('p1',xP,cy-R*1.45,C.orange,6.5);node('p2',xP,cy+R*1.45,C.orange,6.5);
  geo={cx,cy,R};drawGear(shown);
}
function drawGear(x){if(gear&&geo)gear.setAttribute('transform',`rotate(${x} ${geo.cx} ${geo.cy})`)}
function spin(to){const from=shown,t0=performance.now(),T=calm?1:900;(function f(t){const k=Math.min(1,(t-t0)/T),c=1.4,e=1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);shown=from+(to-from)*e;drawGear(shown);if(k<1)requestAnimationFrame(f)})(t0)}
function travel(pathKey,T,color){return new Promise(res=>{const p=paths[pathKey];if(!p||calm)return res();const L=p.getTotalLength();
  const h=el('circle',{r:9,fill:color==='o'?'rgba(242,140,40,.32)':'rgba(79,134,214,.35)'}),d=el('circle',{r:3.3,fill:color==='o'?'#ffd6a8':'#f2f7ff'});const t0=performance.now();
  (function f(t){const k=Math.min(1,(t-t0)/T),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,pt=p.getPointAtLength(e*L);[h,d].forEach(c=>{c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y)});if(k<1)requestAnimationFrame(f);else{h.remove();d.remove();res()}})(t0)})}
function flash(k){const n=nodes[k];if(!n||calm)return;n.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});n.style.transformBox='fill-box';n.style.transformOrigin='center'}
let busy=false;
async function pulse(){if(busy||!geo)return;busy=true;src.classList.add('fire');setTimeout(()=>src.classList.remove('fire'),500);
  await travel('trunk',800,'o');flash('split');
  await Promise.all([travel('up',700,'b').then(()=>flash('a')),travel('dn',700,'b').then(()=>flash('b')),travel('p1',900,'o'),travel('p2',900,'o')]);
  flash('m');await travel('out',380,'b');ang+=360/N;spin(ang);busy=false}
src.addEventListener('click',pulse);src.title='Envoyer une impulsion';
addEventListener('resize',layout);
const go=()=>{layout();if(!calm){setTimeout(pulse,700);setInterval(pulse,5200)}};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else addEventListener('load',go);
})();
