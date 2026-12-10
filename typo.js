/* Typographie française : espace insécable avant : ; ! ? » et après «, apostrophe typographique, espaces doubles supprimés. */
(()=>{const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('script,style,textarea,code,input')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
let n;while((n=w.nextNode())){const t=n.nodeValue,u=t.replace(/([^\s])[  ]{2,}(?=\S)/g,'$1 ').replace(/ ([:;!?»])/g,' $1').replace(/« /g,'« ').replace(/([A-Za-zÀ-ÿŒœ])'(?=[A-Za-zÀ-ÿŒœ])/g,'$1’').replace(/\be-mail/g,'e\u2011mail');if(u!==t)n.nodeValue=u}};
const go=()=>{fix(document.body);new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(x=>{if(x.nodeType===1)fix(x)}))).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
