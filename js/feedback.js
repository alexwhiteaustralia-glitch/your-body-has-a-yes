// The feedback page, last of all. The form is a Tally form in its own frame, so it can't see anything the book saves.
// It loads only once a grown-up opens this page. Nobody's email address is in this file: see api/hello.js.
(()=>{
const box=document.getElementById('fbform'),sec=box.closest('.chunk'),ID='fbframe',ORIGIN='https://tally.so';
const SRC=ORIGIN+'/embed/Dq52pN?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
let f;
function load(){if(f)return;f=document.createElement('iframe');f.id=ID;f.title='Feedback form';f.src=SRC;box.append(f)}
new MutationObserver(()=>{if(!sec.classList.contains('locked'))watch()}).observe(sec,{attributes:true,attributeFilter:['class']});
let seen;function watch(){if(seen)return;seen=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){seen.disconnect();load()}},{rootMargin:'300px'});seen.observe(box)}
if(!sec.classList.contains('locked'))watch();
// the form tells us how tall it is, so there is never a scrollbar inside the page
const HELLO='[iFrameSizer]'+[ID,'8',false,false,'32',true,true,'','auto','','',0,false,'child','auto',false,'','',true,'','5.5.9',0,'',false].join(':');
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow||e.origin!==ORIGIN)return;
 const d=e.data;if(typeof d!=='string')return;
 if(d==='[iFrameResizerChild]Ready')return f.contentWindow.postMessage(HELLO,ORIGIN);
 if(d.startsWith('[iFrameSizer]'+ID+':')){const h=parseFloat(d.split(':')[1]);if(h>80&&h<6000){f.style.height=Math.ceil(h)+'px';f.scrolling='no'}return}
 try{if(JSON.parse(d).event==='Tally.FormSubmitted'){box.classList.add('sent');sec.scrollIntoView()}}catch(x){}
});
const b=document.getElementById('fbmail'),say=document.getElementById('fbsay');
b.addEventListener('click',async()=>{
 say.textContent='Opening your email app.';
 try{const r=await fetch('/api/hello',{method:'POST',headers:{'x-ybhay':'tap'}});if(!r.ok)throw 0;
  location.href='mailto:'+(await r.json()).to+'?subject='+encodeURIComponent('Your Body Has a Yes: feedback');
  setTimeout(()=>{say.textContent='Nothing opened? The form gets to Alex too.'},2500);
 }catch(x){say.textContent="That didn't work. The form gets to Alex too."}
});
document.getElementById('fbgo').addEventListener('click',()=>{const n=YB.chunks.indexOf(sec);document.getElementById('idx').hidden=true;document.getElementById('open').setAttribute('aria-expanded',false);YB.unlock(n,false);requestAnimationFrame(()=>sec.scrollIntoView())});
})();
