/* Deux versions du site selon le poste visé : ?profil=marketing ou ?profil=automatisation */
(()=>{
const P={
 marketing:{label:'Marketing',cv:'cv.html',cvpdf:'cv/CV_Jacques-Antoine_Roy.pdf',pf:'pdf/Portfolio_Jacques-Antoine_Roy.pdf',role:'Responsable marketing digital et CRM · automatisation et IA'},
 automatisation:{label:'Automatisation',cv:'cv-automatisation.html',cvpdf:'cv/CV_Jacques-Antoine_Roy_Automation-Builder.pdf',pf:'pdf/Portfolio_Jacques-Antoine_Roy_Automatisation.pdf',role:'Automation builder · workflows et agents IA'}};
let q=null,p=null;
try{q=new URLSearchParams(location.search).get('profil')}catch(_){}
if(P[q]){p=q;try{localStorage.setItem('profil',q)}catch(_){}}
else{try{p=localStorage.getItem('profil')}catch(_){}if(!P[p])p=null}
window.PROFILS=P;window.PROFIL=p;
if(p)document.documentElement.dataset.profil=p;
const page=location.pathname.split('/').pop()||'index.html';
// la page CV suit le profil
if(p&&/^cv(-automatisation)?\.html$/.test(page)&&page!==P[p].cv){location.replace(P[p].cv+'?profil='+p+location.hash);return}
window.setProfil=x=>{try{localStorage.setItem('profil',x)}catch(_){}
  let pg=page;if(/^cv(-automatisation)?\.html$/.test(pg))pg=P[x].cv;location.href=pg+'?profil='+x+location.hash};
const apply=()=>{
  const cur=p||'marketing',C=P[cur];
  document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');
    if(/^cv(-automatisation)?\.html/.test(h))a.setAttribute('href',C.cv+(p?'?profil='+p:''));
    else if(/^cv\/CV_Jacques-Antoine_Roy(_Automation-Builder)?\.pdf$/.test(h))a.setAttribute('href',C.cvpdf);
    else if(/^pdf\/Portfolio_Jacques-Antoine_Roy(_Automatisation)?\.pdf$/.test(h))a.setAttribute('href',C.pf);
    else if(p&&/^(index|portfolio)\.html(#.*)?$/.test(h))a.setAttribute('href',h.replace(/(\.html)/,'$1?profil='+p));});
  if(p)document.querySelectorAll('[data-role]').forEach(e=>e.textContent=C.role);
  const nav=document.querySelector('.topnav');
  if(nav&&p&&!nav.querySelector('.pf')){const d=document.createElement('div');d.className='pf';d.setAttribute('role','group');d.setAttribute('aria-label','Poste visé');
    d.innerHTML='<span>Poste visé</span>'+Object.keys(P).map(k=>`<button type="button" data-p="${k}" aria-pressed="${k===p}">${P[k].label}</button>`).join('');
    d.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.p!==p)window.setProfil(b.dataset.p)}));
    nav.insertBefore(d,nav.querySelector('ul'));}
  document.querySelectorAll('[data-choix]').forEach(b=>b.addEventListener('click',()=>window.setProfil(b.dataset.choix)));
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();
