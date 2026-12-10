/* Apparition au défilement, visionneuse des captures */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window){document.documentElement.classList.add('js-rv');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  const go=()=>document.querySelectorAll('.facts li,.mk-wins li,.mk-grid li,.mk-social,.mk-budget,.ctx>li,.chain li,.au-kpi li,.anat li,.bars,.trig,.ex,.steps li,.group,.tools dl,.band-recos .recos,.end .wrap>*').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=[0,50,90,120][i%4]+'ms';io.observe(el)});
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();}
// Visionneuse
const lb=()=>{let d=document.querySelector('dialog.lb');if(d)return d;d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','Capture agrandie');
  d.innerHTML='<img alt=""><p></p><button type="button" aria-label="Fermer">×</button>';const shut=()=>{if(rm||!d.open){d.close();return}d.classList.add('out');setTimeout(()=>{d.classList.remove('out');d.close()},150)};
  d.querySelector('button').onclick=shut;d.addEventListener('cancel',e=>{e.preventDefault();shut()});
  d.addEventListener('click',e=>{if(e.target===d)shut()});document.body.appendChild(d);return d};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-zoom]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const d=lb();if(!d.showModal)return;e.preventDefault();const im=d.querySelector('img');im.src=a.getAttribute('href');im.alt=a.dataset.zoom;d.querySelector('p').textContent=a.dataset.zoom;d.showModal()});
})();
