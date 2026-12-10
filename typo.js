/* Typographie française : espace insécable avant : ; ! ? » et après «, pour qu'aucun signe ne parte seul à la ligne. */
(()=>{const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('script,style,textarea,code')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
let n;while((n=w.nextNode())){const t=n.nodeValue,u=t.replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« ');if(u!==t)n.nodeValue=u}};
const go=()=>{fix(document.body);new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(x=>{if(x.nodeType===1)fix(x)}))).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
