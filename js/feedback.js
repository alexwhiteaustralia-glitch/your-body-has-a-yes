// The feedback page, last of all. The form is a Tally form in its own frame, so it can't see anything the book saves.
// It loads only when someone scrolls close to this page. Nobody's email address is in this file: see api/hello.js.
(()=>{
const box=document.getElementById('fbform'),sec=box.closest('.chunk'),ID='fbframe',TALLY='https://tally.so';
const DIRECT=TALLY+'/embed/OQL7Z8?alignLeft=1&hideTitle=1&transparentBackground=1';
// form.html lets the form grow as rows are added. It runs Tally's script, so the live book frames it from its other address,
// where it can't reach what the book saves. If it doesn't answer, the plain form loads instead at a height with room for every row.
const HOME=location.hostname==='your-body-has-a-yes.vercel.app'?'https://your-body-has-a-yes-git-main-alexwhiteaustralia-4893s-projects.vercel.app':location.origin;
let f,ok;
function load(){if(f)return;f=document.createElement('iframe');f.id=ID;f.title='Feedback form';f.src=HOME+'/form.html';box.append(f);
 setTimeout(()=>{if(!ok){f.style.height='';f.src=DIRECT}},8000)}
new MutationObserver(()=>{if(!sec.classList.contains('locked'))watch()}).observe(sec,{attributes:true,attributeFilter:['class']});
let seen;function watch(){if(seen)return;seen=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){seen.disconnect();load()}},{rootMargin:'300px'});seen.observe(box)}
if(!sec.classList.contains('locked'))watch();
function sent(){box.classList.add('sent');sec.scrollIntoView()}
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow)return;
 if(e.origin===HOME&&e.data&&e.data.ybhay==='form'){const d=e.data;
  if(d.ready)ok=true;
  if(d.height>0)f.style.height=Math.min(4000,Math.max(200,d.height))+'px';
  if(d.sent)sent();
 }else if(e.origin===TALLY&&typeof e.data==='string'){
  try{if(JSON.parse(e.data).event==='Tally.FormSubmitted')sent()}catch(x){}
 }
});
// the floating button would sit on top of the form
new IntersectionObserver(e=>document.body.classList.toggle('onfb',e[e.length-1].isIntersecting),{rootMargin:'-45% 0px'}).observe(sec);
// the same button sits in Terms
[['fbmail','fbsay'],['termsmail','termssay']].forEach(([id,out])=>{const say=document.getElementById(out);document.getElementById(id).addEventListener('click',async()=>{
 say.textContent='Opening your email app.';
 try{const r=await fetch('/api/hello',{method:'POST',headers:{'x-ybhay':'tap'}});if(!r.ok)throw 0;
  location.href='mailto:'+(await r.json()).to+'?subject='+encodeURIComponent('Your Body Has a Yes: feedback');
  setTimeout(()=>{say.textContent='Nothing opened? The form gets to Alex too.'},2500);
 }catch(x){say.textContent="That didn't work. The form gets to Alex too."}
})});
document.getElementById('fbgo').addEventListener('click',()=>{const n=YB.chunks.indexOf(sec);document.getElementById('idx').hidden=true;document.getElementById('open').setAttribute('aria-expanded',false);YB.unlock(n,false);requestAnimationFrame(()=>sec.scrollIntoView())});
})();
