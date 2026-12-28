// The feedback page, last of all. The form is a Tally form in its own frame, so it can't see anything the book saves.
// It loads only when someone scrolls close to this page. Nobody's email address is in this file: see api/hello.js.
(()=>{
const box=document.getElementById('fbform'),sec=box.closest('.chunk'),ID='fbframe',ORIGIN='https://tally.so';
const SRC=ORIGIN+'/embed/Dq52pN?alignLeft=1&hideTitle=1&transparentBackground=1';
let f;
function load(){if(f)return;f=document.createElement('iframe');f.id=ID;f.title='Feedback form';f.src=SRC;box.append(f)}
new MutationObserver(()=>{if(!sec.classList.contains('locked'))watch()}).observe(sec,{attributes:true,attributeFilter:['class']});
let seen;function watch(){if(seen)return;seen=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){seen.disconnect();load()}},{rootMargin:'300px'});seen.observe(box)}
if(!sec.classList.contains('locked'))watch();
// The frame can't size itself, so css/feedback.css holds its height: 1080 with two columns, 1450 stacked, plus room to spare.
// If the form's questions change, measure again. Once it's sent, the frame shrinks to the thank you.
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow||e.origin!==ORIGIN||typeof e.data!=='string')return;
 try{if(JSON.parse(e.data).event==='Tally.FormSubmitted'){box.classList.add('sent');sec.scrollIntoView()}}catch(x){}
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
