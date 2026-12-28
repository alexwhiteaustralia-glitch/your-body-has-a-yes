// Terms: opened from the bottom bar, from the feedback page, or by a link ending in #terms.
(()=>{
const d=document.getElementById('terms'),h=document.getElementById('termsh');let from;
const open=(at,by)=>{['jar','sos'].forEach(i=>document.getElementById(i).hidden=true);from=by;if(!d.open)d.showModal();h.focus({preventScroll:true});d.scrollTop=0;if(at)document.getElementById(at).scrollIntoView()};
document.getElementById('termsbtn').addEventListener('click',e=>open(null,e.currentTarget));
document.getElementById('fbterms').addEventListener('click',e=>open('termspriv',e.currentTarget));
document.getElementById('termsx').addEventListener('click',()=>d.close());
d.addEventListener('close',()=>{if(location.hash==='#terms')history.replaceState(null,'',location.pathname+location.search);from?.focus({preventScroll:true})});
const hash=()=>{if(location.hash==='#terms')open()};addEventListener('hashchange',hash);hash();
})();
