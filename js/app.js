{
const CARDS=[[1, "-2.2", "#FF5A36", "#141213", "Threshold"], [2, "1.4", "#FFE14D", "#141213", "Yes. No. Not yet."], [3, "-0.8", "#F4EDE1", "#141213", "Where feelings live"], [4, "2", "#9EE6C9", "#141213", "Feeling words"], [5, "-1.6", "#2B2D8C", "#F4EDE1", "Big feelings"], [6, "0.9", "#FFFFFF", "#141213", "Your feelings map"], [7, "-2.2", "#00A86B", "#141213", "Your bubble"], [8, "1.4", "#6B2FE0", "#F4EDE1", "Butterflies or alarm bells"], [9, "-0.8", "#00B3B3", "#141213", "Who's steering?"], [10, "2", "#8FD3FF", "#141213", "Freeze is not yes"], [11, "-1.6", "#FF9E6B", "#141213", "Hot face"], [12, "0.9", "#3D1C5C", "#F4EDE1", "Life's big loop"], [13, "-2.2", "#FFC83D", "#141213", "Lights on, moods, shapes, food"], [14, "1.4", "#1F3BFF", "#F4EDE1", "All of it is yours"], [15, "-0.8", "#FFE3D3", "#141213", "Body map: female"], [16, "2", "#E8175D", "#F4EDE1", "Periods, for everyone"], [17, "-1.6", "#DDEFE6", "#141213", "Body map: male"], [18, "0.9", "#0B6E99", "#F4EDE1", "Erections. No big deal"], [19, "-2.2", "#FFB000", "#141213", "Your pleasure"], [20, "1.4", "#0F5C4D", "#F4EDE1", "Good company"], [21, "-0.8", "#B6F03C", "#141213", "The slow road"], [22, "2", "#FFE14D", "#141213", "Sex, plainly"], [23, "-1.6", "#FFC2B0", "#141213", "Curiosity and porn"], [24, "0.9", "#C9B6FF", "#141213", "Making a baby"], [25, "-2.2", "#FFC83D", "#141213", "Yours to keep"], [26, "1.4", "#FF5A36", "#141213", "Completion"], [27, "-0.8", "#14213D", "#F4EDE1", "Your turn, grown-up"]];
const SIT={1:'Noticing',7:'Your bubble and other people',12:'Growing up',15:'Body maps, periods and erections',19:'Pleasure and your people',21:'Getting close, and sex',23:'Curiosity, screens, babies and finishing up'};
document.getElementById('cards').innerHTML=CARDS.map(([pg,t,bg,fg,ct])=>(SIT[pg]?`<h3 class="sit">Sitting ${Object.keys(SIT).indexOf(String(pg))+1}: ${SIT[pg]}</h3>`:'')+`<button class="card" type="button" data-pg="${pg}" style="--t:${t}deg"><span class="pic" style="background:${bg};color:${fg}">${pg}</span><span class="ct">${ct}</span></button>`).join('');
}

{
// the feeling bodies, drawn from data. The first six follow the study, the last two don't. Need to pee stays last, its colour over the bladder and well above the legs
const COLS=['FF3B1F','FF8A00','FFD000','2E7BFF','FF4FA3','7BC62D'];
const BLOBS=[[[200,30,50,46,"FF3B1F"],[200,118,70,62,"FF3B1F"],[138,205,28,40,"FF3B1F"],[262,205,28,40,"FF3B1F"],[200,180,40,30,"FF8A00"]],[[200,118,62,52,"FF8A00"],[200,118,34,30,"FF3B1F"],[200,178,40,30,"FFD000"],[200,28,30,26,"FFD000"]],[[200,112,46,40,"FFD000"],[200,30,30,26,"FFD000"],[142,175,34,62,"2E7BFF"],[258,175,34,62,"2E7BFF"],[200,310,60,90,"2E7BFF"]],[[200,170,140,230,"FFD000"],[200,110,70,70,"FF8A00"],[200,30,40,36,"FF8A00"]],[[200,30,42,38,"FF4FA3"],[200,130,72,90,"FF4FA3"],[200,130,40,50,"FF3B1F"],[200,228,36,28,"FF4FA3"]],[[200,58,26,26,"7BC62D"],[200,42,22,16,"7BC62D"],[200,178,50,42,"7BC62D"],[200,178,26,22,"FFD000"]],[[200,30,50,46,"FFD000"],[200,26,28,24,"FF8A00"],[137,208,34,44,"FFD000"],[263,208,34,44,"FFD000"],[135,214,20,26,"FF8A00"],[265,214,20,26,"FF8A00"]],[[200,30,42,38,"FFD000"],[200,198,34,21,"FF8A00"],[200,198,20,14,"FF3B1F"]]];
const NAMES=[['Angry','hot face, fists, chest'],['Worried','tight chest, fluttery belly'],['Sad','heavy chest, quiet arms and legs'],['Happy','warm all over'],['Loved','warm head, chest and belly'],['Grossed out','throat and belly'],['Itching to make something','busy hands, buzzing head. Minecraft, slime, craft, anything'],['Need to pee','full bladder, and it\'s all your head can think about']];
const torso='M186 72 L156 76 Q142 80 146 104 C153 140 163 162 165 179 C157 198 152 215 154 238 L246 238 C248 215 243 198 235 179 C237 162 247 140 254 104 Q258 80 244 76 L214 72 Z';
const limbs=[[150,87,133,226,20],[250,87,267,226,20],[178,232,175,372,32],[222,232,225,372,32]];
const shape=(col,grow)=>limbs.map(([a,b,c,d,w])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w+grow}" stroke-linecap="round"/>`).join('')+`<path d="${torso}" fill="${col}" stroke="${col}" stroke-width="${grow||.01}" stroke-linejoin="round"/><rect x="189" y="50" width="22" height="30" fill="${col}" stroke="${col}" stroke-width="${grow||.01}"/><circle cx="200" cy="32" r="28" fill="${col}" stroke="${col}" stroke-width="${grow||.01}"/>`;
window.YBbody={shape,COLS};
const defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+COLS.map(c=>`<radialGradient id="g${c}"><stop offset="0" stop-color="#${c}" stop-opacity=".95"/><stop offset=".55" stop-color="#${c}" stop-opacity=".6"/><stop offset="1" stop-color="#${c}" stop-opacity="0"/></radialGradient>`).join('')+'</defs></svg>';
// blocks that stack up beside the hands of the one who wants to make something
const BLK=[[76,'#7BC62D'],[76,'#2E7BFF'],[76,'#FF4FA3'],[205,'#FF8A00'],[205,'#7BC62D']].map(([x,c],i)=>`<rect class="blk" style="animation-delay:${i*.13}s" x="${x}" y="${212-(i%3)*15}" width="13" height="13" rx="1.5" fill="${c}" stroke="#111" stroke-width="2"/>`).join('');
const figs=BLOBS.map((bl,i)=>`<button class="fig" type="button" aria-expanded="false" data-n="${NAMES[i][0]}" data-d="${NAMES[i][1]}"><svg viewBox="66 0 160 236" aria-hidden="true"><g transform="translate(36,4) scale(0.55)">${shape('#111',7)}${shape('#fff',0)}<defs><mask id="m${i}">${shape('#fff',0)}</mask></defs><g mask="url(#m${i})">${bl.map(([x,y,rx,ry,c])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#g${c})"/>`).join('')}</g></g>${i===6?BLK:''}</svg><b></b><small></small></button>`).join('');
document.getElementById('figslot').outerHTML=defs+'<div class="figs" id="figs">'+figs+'</div>';
}

{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const chunks=$$('.chunk'),KEY='ybhay-noticing';
// Good company went in as page 19, so a place or a talk saved before that moves along with its page
try{if(!localStorage.getItem('ybhay-v25')){const at=37,s=JSON.parse(localStorage.getItem(KEY)),t=JSON.parse(localStorage.getItem('ybhay-talks'));
 if(s){['reached','at'].forEach(k=>{if(s[k]>=at)s[k]+=4});localStorage.setItem(KEY,JSON.stringify(s))}
 if(t)localStorage.setItem('ybhay-talks',JSON.stringify(Object.fromEntries(Object.entries(t).map(([k,v])=>[k.replace(/^(19|2[0-4])(?=b?$)/,n=>+n+1),v]))));
 localStorage.setItem('ybhay-v25','1')}}catch(e){}
// Pages 7 to 17 changed order, so a saved place or talk on one of them follows its page. Each page is two chunks: the scene before it, then the page
try{if(!localStorage.getItem('ybhay-order2')){const NEW=[12,7,13,14,15,16,17,8,9,10,11],i=13,s=JSON.parse(localStorage.getItem(KEY)),t=JSON.parse(localStorage.getItem('ybhay-talks'));
 const to=k=>k<i||k>=i+22?k:i+(NEW[k-i>>1]-7)*2+(k-i)%2;
 if(s){s.reached=Math.max(...Array.from({length:s.reached+1},(_,k)=>to(k)));if(s.at!=null)s.at=to(s.at);localStorage.setItem(KEY,JSON.stringify(s))}
 if(t)localStorage.setItem('ybhay-talks',JSON.stringify(Object.fromEntries(Object.entries(t).map(([k,v])=>[k>=7&&k<=17?String(NEW[k-7]):k,v]))));
 localStorage.setItem('ybhay-order2','1')}}catch(e){}
// Pages 12 to 25 moved again, and 18 and 23 are new. NEW[k] is where section k (counting from 23) went
try{if(!localStorage.getItem('ybhay-order3')){const NEW=[28,29,24,25,26,27,30,31,34,35,32,33,38,39,40,41,42,43,44,45,46,47,48,54,55,51,52,53,56,57,58,59,60,61],s=JSON.parse(localStorage.getItem(KEY)),t=JSON.parse(localStorage.getItem('ybhay-talks'));
 const to=k=>NEW[k-23]??k,PG={12:14,13:12,14:13,16:17,17:16,18:19,19:20,'19b':'20b','19c':'20c',20:21,21:22,'21b':'22b',22:24,23:'23b','23b':'23c',24:25,25:26};
 if(s){s.reached=Math.max(...Array.from({length:s.reached+1},(_,k)=>to(k)));if(s.at!=null)s.at=to(s.at);localStorage.setItem(KEY,JSON.stringify(s))}
 if(t)localStorage.setItem('ybhay-talks',JSON.stringify(Object.fromEntries(Object.entries(t).map(([k,v])=>[PG[k]??k,v]))));
 localStorage.setItem('ybhay-order3','1')}}catch(e){}
// The ending changed: page 25 is new, the finish is page 26, and the grown-up page is last as 27
try{if(!localStorage.getItem('ybhay-order4')){const NEW={56:60,57:61,59:57,60:62,61:59},s=JSON.parse(localStorage.getItem(KEY)),t=JSON.parse(localStorage.getItem('ybhay-talks'));
 if(s){s.reached=Math.max(...Array.from({length:s.reached+1},(_,k)=>NEW[k]??k));if(s.at!=null)s.at=NEW[s.at]??s.at;localStorage.setItem(KEY,JSON.stringify(s))}
 if(t)localStorage.setItem('ybhay-talks',JSON.stringify(Object.fromEntries(Object.entries(t).map(([k,v])=>[{25:27,26:25}[k]??k,v]))));
 localStorage.setItem('ybhay-order4','1')}}catch(e){}
// Page 13 got parts two and three, so a place saved after it moves along by two
try{if(!localStorage.getItem('ybhay-order5')){const i=chunks.findIndex(c=>c.dataset.page==='13'),s=JSON.parse(localStorage.getItem(KEY));
 if(s){['reached','at'].forEach(k=>{if(s[k]>i)s[k]+=2});localStorage.setItem(KEY,JSON.stringify(s))}
 localStorage.setItem('ybhay-order5','1')}}catch(e){}
// Mood bursts went in straight after page 13, so a place saved after it moves along by one
try{if(!localStorage.getItem('ybhay-order6')){const i=chunks.findIndex(c=>c.dataset.page==='13'),s=JSON.parse(localStorage.getItem(KEY));
 if(s){['reached','at'].forEach(k=>{if(s[k]>i)s[k]+=1});localStorage.setItem(KEY,JSON.stringify(s))}
 localStorage.setItem('ybhay-order6','1')}}catch(e){}
// Page 18 split in two, so a place saved after it moves along by one
try{if(!localStorage.getItem('ybhay-order7')){const i=chunks.findIndex(c=>c.dataset.page==='18'),s=JSON.parse(localStorage.getItem(KEY));
 if(s){['reached','at'].forEach(k=>{if(s[k]>i)s[k]+=1});localStorage.setItem(KEY,JSON.stringify(s))}
 localStorage.setItem('ybhay-order7','1')}}catch(e){}
let reached=0,cur=0;
const store={get(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};



function unlock(n,scroll){
 for(let i=0;i<=n&&i<chunks.length;i++)chunks[i].classList.remove('locked');
 // the feedback page opens with Where to get help, so you just keep scrolling into it
 if(chunks[n]?.dataset.page==='help')chunks[n+1]?.classList.remove('locked');
 reached=Math.max(reached,n);
 $('#bar').style.width=(reached/(chunks.length-1)*100)+'%';
 store.set({reached});
 if(scroll)requestAnimationFrame(()=>chunks[n].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
}
chunks.forEach((c,i)=>c.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>{
 // interludes need no button: open them and the plate after them together
 let n=i+1,m=n;while(chunks[m]?.classList.contains('inter')&&chunks[m+1])m++;if(m>n)unlock(m,false);
 unlock(n,true);
})));

// pause and resume
$('#stop').addEventListener('click',()=>{store.set({reached,at:cur});$('#who').textContent='Saved. Come back any time.'});
// clear everything saved on this device: two taps, no pop-up
$$('.wipeall').forEach(b=>{let t;b.addEventListener('click',()=>{
 const p=b.parentNode.querySelector('p');
 if(!b.dataset.sure){const was=p.textContent;b.dataset.sure=1;b.textContent='Tap again to clear it all';p.textContent='Nothing is cleared yet. One more tap clears everything you added, ticked or saved.';p.setAttribute('role','status');t=setTimeout(()=>{delete b.dataset.sure;b.textContent='Clear everything';p.textContent=was},6000);return}
 clearTimeout(t);[localStorage,sessionStorage].forEach(s=>{try{Object.keys(s).filter(k=>k.startsWith('ybhay')).forEach(k=>s.removeItem(k))}catch(e){}});
 try{sessionStorage.setItem('ybhay-cleared','1');history.scrollRestoration='manual'}catch(e){}location.reload()})});
try{if(sessionStorage.getItem('ybhay-cleared')){sessionStorage.removeItem('ybhay-cleared');const m=$('#modesay');m.textContent='All cleared. Nothing is saved on this device now.';m.classList.add('on');setTimeout(()=>m.classList.remove('on'),6000)}}catch(e){}
const saved=store.get();
if(saved&&saved.reached>0){$('#back').hidden=false;$('#resume').focus()}
$('#resume').addEventListener('click',()=>{$('#back').hidden=true;unlock(saved.reached,false);const a=chunks[saved.at],t=a&&live(a)?a:chunks[saved.reached];requestAnimationFrame(()=>t.scrollIntoView())});
$('#restart').addEventListener('click',()=>{$('#back').hidden=true;store.set({reached:0})});

// iPhones start a text selection from the nearest words when you hold a finger still, even on a button.
// So while a finger is down on something you play with, nothing on the page can be selected.
{const PLAY='button,summary,input[type=range],.plate svg,#touch,#mst,.wipe,#end',root=document.documentElement,off=()=>root.classList.remove('holding');
document.addEventListener('touchstart',e=>{if(!e.target.closest(PLAY))return;root.classList.add('holding');
 // the hold dot and the drag handles: no magnifier either
 if(e.cancelable&&e.target.closest('#touchdot,#fmsvg .hit,#clk .grab,#rbub .grab'))e.preventDefault()},{passive:false});
['touchend','touchcancel'].forEach(t=>document.addEventListener(t,e=>{if(!e.touches.length)setTimeout(off,50)}))}

// page 1: the dot
const dot=$('#touchdot'),felt=$('#felt');let held;
dot.addEventListener('pointerdown',()=>{dot.classList.remove('felt');void dot.offsetWidth;dot.classList.add('felt');felt.textContent='Feel exactly where your skin meets the glass.';held=setTimeout(()=>felt.textContent='Not the idea of it. The actual contact. You just noticed a feeling.',1800)});
dot.addEventListener('click',e=>{if(e.detail===0){dot.classList.add('felt');felt.textContent='Not the idea of it. The actual contact. You just noticed a feeling.'}});
['pointerup','pointerleave'].forEach(t=>dot.addEventListener(t,()=>clearTimeout(held)));
$$('#say button').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');$('#letsgo').disabled=!$$('#say button').every(x=>x.getAttribute('aria-pressed')==='true')}));

// page 2: compass
$$('#compass button').forEach(b=>b.addEventListener('click',()=>{$$('#compass button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#cread').innerHTML='<ul>'+b.dataset.r.split('. ').map(t=>'<li>'+t.replace(/\.$/,'')+'</li>').join('')+'</ul>';$('#needle').style.transform='rotate('+({Yes:55,No:-55,'Not yet':0})[b.textContent]+'deg)'}));
$('#needle').style.transform='rotate(-80deg)';

// page 3: guess the feeling
$$('.fig').forEach(f=>f.addEventListener('click',()=>{const on=f.getAttribute('aria-expanded')!=='true';f.setAttribute('aria-expanded',on);f.querySelector('b').textContent=on?f.dataset.n:'';f.querySelector('small').textContent=on?f.dataset.d:''}));

// page 4: feeling words
const F=[['Sad',['meh','a bit down'],['sad','gloomy'],['heartbroken','crushed']],['Angry',['annoyed','grumpy'],['frustrated','cranky'],['furious','raging']],['Scared',['uneasy','jittery'],['worried','nervous'],['terrified','panicky']],['Hurt',['let down','stung'],['hurt','left out'],['betrayed','gutted']],['Embarrassed',['awkward','sheepish'],['embarrassed','guilty'],['ashamed','mortified']],['Lonely',['a bit left out'],['lonely','ignored'],['invisible','alone in it']],['Tired',['sleepy','low battery'],['worn out','drained'],['exhausted','flat out']],['Confused',['unsure','puzzled'],['confused','torn'],['lost','overwhelmed']],['Glad',['calm','relieved'],['happy','proud'],['thrilled','buzzing']]];
let fam=8,lvl=1;
$('#fam').innerHTML=F.map((f,i)=>`<button type="button" aria-pressed="${i===fam}">${f[0]}</button>`).join('');
function words(){const w=F[fam][lvl+1];$('#words').innerHTML=w.map((x,i)=>`<button type="button" aria-pressed="${i===0}">${x}</button>`).join('');$('#fw').textContent=w[0];
 $$('#words button').forEach(b=>b.addEventListener('click',()=>{$$('#words button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#fw').textContent=b.textContent}))}
$$('#fam button').forEach((b,i)=>b.addEventListener('click',()=>{fam=i;$$('#fam button').forEach(x=>x.setAttribute('aria-pressed',x===b));words()}));
$$('#lvl button').forEach((b,i)=>b.addEventListener('click',()=>{lvl=i;$$('#lvl button').forEach(x=>x.setAttribute('aria-pressed',x===b));words()}));
words();
{const ALL=F.flatMap(f=>f.slice(1).flat());let shown=false;$('#swap').addEventListener('click',()=>{const e=$('#secret');if(shown){e.textContent='';$('#swap').textContent='Give me a secret word';shown=false;return}e.textContent=ALL[Math.floor(Math.random()*ALL.length)];$('#swap').textContent='Hide it, then act it out';shown=true})}

// page 5: big feelings and the five steps
const B=[['Angry',"Says something isn't okay. Often a no that got ignored.",'Hot face, tight fists, fast breath.','Say no out loud. Stomp, push a wall, run it off.'],['Sad','Shows you something mattered.','Heavy chest, lump in your throat, tears.',"Cry. It's built in for a reason. Then a hug or a blanket."],['Worried','An alarm checking what\'s ahead.','Tight chest, fluttery belly, busy head.','Breathe out longer than you breathe in. Plan one small step.'],['Left out','Tells you that you need your people.','An ache in the chest, like a bruise.','It passes. Their no is about them, not your worth. Find someone who gets you. If it keeps happening, tell a grown-up.']];
$('#big').innerHTML=B.map(b=>`<details><summary>${b[0]}</summary><dl><dt>Its job</dt><dd>${b[1]}</dd><dt>Feels like</dt><dd>${b[2]}</dd><dt>Use it</dt><dd>${b[3]}</dd></dl></details>`).join('');
$$('#big details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('#big details').forEach(x=>x!==d&&(x.open=false))}));
const S=[['Name it','Which family is it? Say the word out loud.'],['Find it','Where is it in your body? Point to it.'],['Breathe it','In through your nose. Then out, slower than you breathed in.'],['Move it','Shake your hands, stretch up high, walk to the door and back, or put a song on.'],['Tell it','Tell someone you trust. That might be the person next to you, or someone else.']];
$('#loud').innerHTML=S.map((s,i)=>`<li><button type="button"><span>${i+1}</span>${s[0]}</button></li>`).join('');
let bt=[];
function step(i){
 $$('#loud button').forEach((b,j)=>{j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');b.parentElement.classList.toggle('on',j===i)});
 const st=$('#stage5');st.hidden=false;st.classList.toggle('big',i===2);$$('#loud li')[i].append(st);
 bt.forEach(clearTimeout);bt=[];const br=$('#breath'),cue=$('#scue');br.hidden=i!==2;br.className='';
 cue.textContent=S[i][1];
 if(i===2){let n=0;const cycle=()=>{if(n++>=3){cue.textContent='Nice. Tap step 4 when you\'re ready.';return}br.className='in';cue.textContent='Breathe in…';bt.push(setTimeout(()=>{br.className='out';cue.textContent='…and out, slowly.';bt.push(setTimeout(cycle,6000))},4000))};bt.push(setTimeout(cycle,300))}
}
$$('#loud button').forEach((b,i)=>b.addEventListener('click',()=>step(i)));
// ---------- the scene engine: scroll drives words, arches and the dot
const vw=()=>innerWidth,VH=()=>innerHeight,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const back=t=>{const c=2.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2},eio=t=>t<.5?2*t*t:1-((-2*t+2)**2)/2;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function split(p,arr){[...p.childNodes].forEach(n=>{
 if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className='w';w.textContent=t;f.append(w);arr.push(w)});n.replaceWith(f)}
 else if(n.nodeType===1&&!n.classList.contains('w')){const tmp=[];split(n,tmp);tmp.forEach(w=>n.className.split(' ').forEach(c=>c&&w.classList.add(c)));arr.push(...tmp)}})}
const scenes=$$('.chunk.scene').map(sec=>{const o={sec,words:[],win:sec.querySelector('.win'),tail:sec.querySelector('.tail'),stop:sec.querySelector('.stop')};sec.style.height='100svh';sec.querySelectorAll('.kar').forEach(p=>split(p,o.words));o.b=o.win?.5:o.tail?.66:.86;o.t=0;return o});
const plates=$$('.chunk.plate');
const dotEl=document.createElement('div');dotEl.id='dot';dotEl.setAttribute('aria-hidden','true');document.body.append(dotEl);
const D={x:vw()/2,y:VH()/2,s:16},T={x:vw()/2,y:VH()/2,s:16};
const live=c=>!c.classList.contains('locked');

// reading pace: each word gets time for its length, with a beat at commas and full stops
function pace(o){let t=.2;o.on=o.words.map(w=>{const x=w.textContent,at=t;t+=.13+Math.min(10,x.length)*.016+(/[.?!]$/.test(x)?.26:/[,:;]$/.test(x)?.1:0);return at});o.end=t;o.dur=t+(o.win?3.6:1.4+(1-o.b)*3)+(+o.sec.dataset.hold||0)}
function beat(o){const N=o.words.length,t=o.t;if(!N)return[cl(t/o.dur),0];
 if(t<.2)return[.04*t/.2,t/.2-1];
 if(t>=o.end)return[o.b+(1-o.b)*cl((t-o.end)/(o.dur-o.end)),N];
 let i=0;while(i<N-1&&o.on[i+1]<=t)i++;const k=i+(t-o.on[i])/((i<N-1?o.on[i+1]:o.end)-o.on[i]);return[.04+(o.b-.04)*k/N,k]}
// a scene that has filled with the next page's colour wears that page's text colour
const FILLS='weather loop lights keep draw drop crack sunrise people wonder clapper swap bubble'.split(' ');
function fillUp(o,p){const on=FILLS.includes(o.fx)&&p>.93;if(on===!!o.full)return;o.full=on;o.sec.classList.toggle('filled',on);
 const nx=chunks[chunks.indexOf(o.sec)+1];o.next=on?nx:null;o.sec.querySelectorAll('.wrap').forEach(w=>w.style.color=on?nx.dataset.fg:'')}
const look=c=>scenes.find(o=>o.sec===c&&o.full)?.next?.dataset||c.dataset;
function sceneFrame(o){
 const r=o.sec.getBoundingClientRect(),h=VH();
 if(r.bottom<0||r.top>h)return null;
 const N=o.words.length,[p,k]=beat(o);fillUp(o,p);const fs0=o.fs||(o.fs=o.words.map(w=>parseFloat(getComputedStyle(w).fontSize)));
 o.words.forEach((w,i)=>{const t=k-i,e=cl(t*2);w.style.opacity=e;w._y=(1-back(e))*-.35;
  let tr=`translateY(${w._y}em)`;
  if(w.classList.contains('fx-loud'))tr+=` scale(${1+cl(t-1,0,1.6)*1.4})`;
  w.style.transform=tr});
 if(o.tail){o.tail.classList.toggle('on',p>.72);o.sec.querySelector('.hint')?.classList.toggle('off',p>.08)}
 if(o.win){const q=cl((p-.46)/.54);o.win.style.opacity=cl(q*4);
  const a=q*360;o.win.style.backgroundImage=`radial-gradient(circle at ${30+Math.sin(a/57)*25}% ${45+Math.cos(a/40)*20}%,#FF3B1F,transparent 34%),radial-gradient(circle at ${70+Math.cos(a/50)*20}% 40%,#FF8A00,transparent 30%),radial-gradient(circle at 50% ${70-q*40}%,#FFD000,transparent 32%),radial-gradient(circle at ${15+q*70}% 85%,#2E7BFF,transparent 30%)`;
  const z=cl((q-.72)/.28);o.win.style.transform=`scale(${1+z*z*2.2})`;o.win.style.opacity=cl(q*4)*(1-z*.85);o.win.style.transformOrigin='42% 55%'}
 if(o.fx&&FX[o.fx]){const t=FX[o.fx](o,p);if(t&&(t.own||!(N&&k<N)))return t} // own: the dot belongs to the picture, not the words
 // dot: hop along the words like a bouncing ball
 if(k<0){const f=o.words[0]?.getBoundingClientRect();return f?{x:o.tail?vw()/2:f.left+8,y:o.tail?h/2-cl(-k)*0:f.top-14,s:16}:null}
 if(k>=N){if(o.stop){const s=o.stop.getBoundingClientRect(),fs=parseFloat(getComputedStyle(o.stop).fontSize),i=idle();return{x:s.left+fs*(.21+i.x),y:s.bottom-fs*(.11+i.y),s:fs*.22,hop:Math.abs(r.top)<2?i.hop:undefined}}
  idleT=0;
  if(o.win&&p>.5)return{x:vw()/2,y:h*.18,s:o.win.style.opacity>0?10:16};
  const s=fullStop(o.words[N-1]);if(s)return s;const l=o.words[N-1].getBoundingClientRect();return{x:l.right+12,y:l.bottom-l.height*.32,s:12}}
 // one hop per word: it lands on a word just as that word appears
 const ci=Math.min(N-1,Math.floor(k)),fr=k-ci,at=i=>{const e=o.words[i],q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top-e._y*fs0[i]-7,h:q.height}};
 const a=at(ci),z=ci+1<N?at(ci+1):{x:a.x+a.h*.6,y:a.y,h:a.h};
 return{x:a.x+(z.x-a.x)*fr,y:a.y+(z.y-a.y)*fr-4*fr*(1-fr)*Math.min(46,a.h*.75),s:14,hop:Math.max(0,1-Math.min(fr,1-fr)*7)}
}
// where the full stop of a line sits, so the dot can land on it
const pen=document.createElement('canvas').getContext('2d');
function fullStop(w){const n=w.firstChild,k=w.textContent.length;if(!/\.$/.test(w.textContent)||n.nodeType!==3)return null;
 const g=document.createRange();g.setStart(n,k-1);g.setEnd(n,k);const r=g.getBoundingClientRect(),cs=getComputedStyle(w),fs=parseFloat(cs.fontSize);
 pen.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;return{x:r.left+r.width/2,y:r.bottom-pen.measureText('.').fontBoundingBoxDescent-fs*.06,s:Math.max(11,fs*.21)}}
// the cover's full stop can't sit still: a drift, a hop or a double hop at uneven moments, always back to the same spot.
// Offsets are in ems from that spot: right and up only, so it never lands on the S
let idleT=0,mv=null;const rnd=(a,b)=>a+Math.random()*(b-a);
function idle(){const now=performance.now();if(!idleT||now-idleT>500){mv=null;idle.next=now+900}idleT=now;
 if(!mv){if(now<idle.next)return{x:0,y:0};const r=Math.random();
  mv=r<.5?{k:'drift',d:rnd(1500,2400),x:rnd(.08,.3),y:rnd(.04,.26),w:rnd(-.05,.05)}:r<.8?{k:'hop',d:rnd(460,600),y:rnd(.16,.36)}:{k:'two',d:900,y:rnd(.2,.34)};mv.t=now}
 const q=(now-mv.t)/mv.d;if(q>=1){mv=null;idle.next=now+rnd(500,2300);return{x:0,y:0}}
 if(mv.k==='drift'){const e=q<.4?eio(q/.4):q<.55?1:1-eio((q-.55)/.45);return{x:Math.max(0,mv.x*e+mv.w*Math.sin(q*Math.PI*2)*e),y:mv.y*e,hop:0}}
 const two=mv.k==='two',f=two?(q<.62?q/.62:(q-.62)/.38):q,top=two&&q>=.62?mv.y*.38:mv.y;return{x:0,y:4*f*(1-f)*top,hop:Math.max(0,1-Math.min(f,1-f)*8)*.8}}
// tap it and it hops
$('#intro').addEventListener('click',e=>{if(idleT&&performance.now()-idleT<200&&Math.hypot(e.clientX-D.x,e.clientY-D.y)<Math.max(30,D.s))mv={k:'two',d:900,y:.4,t:performance.now()}});
const targets=[];
function plateTarget(c){
 const t78=plateTarget78(c);if(t78!==undefined)return t78;
 for(const f of targets){const t=f(c);if(t!==undefined)return t}
 const pick=sel=>{const e=c.querySelector(sel);return e&&e.getBoundingClientRect()};
 let r=null,s=14,mode='c';
 if(c.querySelector('#touchdot')){r=pick('#touchdot');s=14*(1+4*(.5-.5*Math.cos(performance.now()/2600*Math.PI*2)))}
 else if(c.querySelector('#dial'))r=pick('#tip');
 else if(c.querySelector('#figs')){const f=c.querySelector('.fig[aria-expanded=false] svg');if(f){r=f.getBoundingClientRect();mode='chest'}}
 else if(c.querySelector('#words')){r=pick('#words button[aria-pressed=true]');mode='corner'}
 else if(c.querySelector('#loud')){const b=c.querySelector('#breath');if(b&&!b.hidden){r=b.getBoundingClientRect();s=r.width*.62}else r=pick('#loud button[aria-current]')||pick('#loud button');mode=b&&!b.hidden?'c':'corner'}
 else if(c.querySelector('.lines')){const i=[...c.querySelectorAll('.lines input')].find(x=>!x.value);if(i){r=i.getBoundingClientRect();mode='left'}}
 if(!r||r.bottom<0||r.top>VH())return null;
 const x=mode==='corner'?r.right-6:mode==='left'?r.left-14:r.left+r.width/2;
 const y=mode==='chest'?r.top+r.height*.3:mode==='corner'?r.top+4:mode==='top'?r.top-12:mode==='left'?r.top+r.height/2:r.top+r.height/2;
 return{x,y,s}
}
const iris=$('#iris');let irisUp=null;
function arch(c){if(c.dataset.enter==='cut'){c.style.clipPath='none';return null}const r=c.getBoundingClientRect(),h=VH(),w=vw();
 if(c.dataset.enter==='side'){if(r.top>=h||r.top<=0){c.style.clipPath=r.top<=0?'none':'inset(0 0 0 100%)';return null}const q=eio(cl((h-r.top)/h));c.style.clipPath=`inset(0 0 0 ${(1-q)*100}%)`;return q>.02&&q<.98?{x:w*(1-q),y:h*.5,s:16}:null}
 const box=c.querySelector('.wrap');
 if(r.top>=h||r.top<=0){c.style.clipPath=r.top<=0?'none':'circle(0px at 50% 0px)';if(c.classList.contains('rising')){c.classList.remove('rising');box.style.opacity='';iris.style.display='';if(irisUp===c)irisUp=null}return null}
 const q=eio(cl((h-r.top)/h)),rx=Math.max(1,.8*w*q),ry=Math.max(1,1.45*h*q);
 c.style.clipPath=`ellipse(${rx}px ${ry}px at 50% ${h-r.top}px)`;
 // the page only exists below its own top edge, so #iris draws the same circle across the whole screen behind it
 if(!reduce){c.classList.add('rising');iris.style.cssText=`display:block;background:${c.dataset.bg};clip-path:ellipse(${rx}px ${ry}px at 50% 100%)`;irisUp=h-ry<30?c:null;
  const b=box.getBoundingClientRect(),up=h-r.top-60; // words wait until the circle is past the corners of the text
  box.style.opacity=up<=0?0:cl((1-(b.width/2/rx)**2-(up/ry)**2)*5)}
 return q>.02&&q<.98?{x:w/2,y:Math.max(70,h-ry),s:16}:null}

let last=performance.now();
function frame(now){
 const dt=Math.min(64,now-last);last=now;const h=VH();
 let tgt=null;
 scenes.forEach(o=>{if(!live(o.sec)||!o.dur)return;const r=o.sec.getBoundingClientRect();
  if(r.bottom<=0||r.top>=h)o.t=0; // off screen: rewind, so it plays again when you come back
  else if(r.top<h*.35&&r.bottom>h*.65&&o.t<o.dur)o.t+=dt/1000;});
 scenes.forEach(o=>{if(!live(o.sec))return;const t=sceneFrame(o);if(t&&!tgt){const r=o.sec.getBoundingClientRect();if(r.top<=h*.5&&r.bottom>=h*.5)tgt=t}});
 plates.forEach(c=>{if(!live(c))return;const a=arch(c);if(a)tgt=a;else if(!tgt){const r=c.getBoundingClientRect();if(r.top<=h*.5&&r.bottom>=h*.5)tgt=plateTarget(c)||{x:D.x,y:D.y,s:0}}});
 T.hop=tgt?tgt.hop:undefined;if(tgt){T.x=tgt.x;T.y=tgt.y;T.s=tgt.s}else T.s=0;
 const k=window.YB&&window.YB.freeze?0:1-Math.pow(T.hop===undefined?.78:.14,dt/16);D.x+=(T.x-D.x)*k;D.y+=(T.y-D.y)*k;D.s+=(T.s-D.s)*k;
 dotEl.style.transform=`translate(${D.x}px,${D.y}px) scale(${D.s/96*(1+(T.hop||0)*.22)},${D.s/96*(1-(T.hop||0)*.22)})`;
 // HUD follows whatever is under it
 const at=y=>chunks.find(c=>live(c)&&(()=>{const r=c.getBoundingClientRect();return r.top<=y&&r.bottom>y})());
 const top=at(30),mid=at(h*.5);
 if(top){const R=document.documentElement.style;const L=irisUp?irisUp.dataset:look(top);R.setProperty('--hb',L.bg);R.setProperty('--hf',L.fg)}
 if(mid){cur=chunks.indexOf(mid);if(!saving){$('#who').textContent=mid.dataset.who}$('#crumb').textContent=mid.dataset.crumb}
 fbUpdate(mid);
 if(watching)watchStep(dt,now);
 else{const sc=mid&&cur>0&&scenes.find(o=>o.sec===mid);wb.classList.toggle('nudge',!!sc&&sc.t>=sc.dur)} // scene over: the Scroll arrow bobs
 requestAnimationFrame(frame)}
let saving=false;

// Scroll or Watch. Scroll: you move the book. Watch: the scenes between pages play and carry you to the next page, then wait there while you read
let watching=false,carry=false,rested=null,hold=0,lastIn=0,ran=0;const wb=$('#watch'),say=$('#modesay');let sayT;
function setWatch(on,tell){watching=on&&!reduce;carry=false;rested=null;$('#mwatch').setAttribute('aria-pressed',watching);$('#mscroll').setAttribute('aria-pressed',!watching);
 if(tell){say.textContent=watching?'Scenes play. Pages wait for you.':'You\'re in charge. Scroll down to keep going.';say.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>say.classList.remove('on'),4200)}}
const busy=()=>['#idx','#jar','#sos','#back'].some(q=>!$(q).hidden)||$('#terms').open;
function watchStep(dt,now){
 const c=chunks[cur];if(!c||now<hold||now-lastIn<700||busy())return;
 const r=c.getBoundingClientRect(),go=d=>{ran=now;scrollBy(0,d)},h=VH();
 if(!c.classList.contains('scene')){ // a page: arrive at its top, then leave the reading to you
  if(carry&&r.top>1)go(Math.min(r.top,h*.36*dt/1000+.5));else{carry=false;rested=c}
  return}
 if(rested&&chunks[cur+1]===rested){setWatch(false);return} // you went back up on purpose
 const sc=scenes.find(o=>o.sec===c);
 if(sc.t<sc.dur){if(Math.abs(r.top)>=4)go(Math.sign(r.top)*Math.min(Math.abs(r.top),h*.6*dt/1000));else ran=now;return}
 if(chunks[cur+1]&&live(chunks[cur+1])){carry=true;go(h*.36*dt/1000+.5)}}
const fb=$('#fnext');let fbKey='',fbGo=null;
// Next takes you to Try this and Talk about it before it takes you off the page
const seenStop=new WeakSet();
function nextStop(c){
 const t=c.querySelector('.talk'),y=c.querySelector('.pause h3'),L=[];
 c.querySelectorAll('[data-stop]').forEach(x=>L.push([x,x.dataset.stop]));
 if(y&&t&&/^Try this/.test(y.textContent))L.push([y,'Try this']);
 if(t)L.push([t,'Talk about it']);
 const end=scrollY+VH()>=document.documentElement.scrollHeight-4||c.getBoundingClientRect().bottom<=VH()+4;
 for(const[el,label]of L){if(seenStop.has(el))continue;const r=el.getBoundingClientRect();if(r.top<120||r.top<VH()*.62&&(el===y||r.bottom<VH()-40)||end)seenStop.add(el);else return{el,label}}
 return null}
function fbUpdate(mid){
 $('#turn').style.visibility=mid&&mid.id==='intro'?'hidden':'';
 if(!mid||mid.id==='intro'){if(!fb.hidden){fb.hidden=true;fbKey=''}return}
 const i=chunks.indexOf(mid),g=mid.querySelector('.next:not(.skip)'),nx=chunks[i+1],gate=g&&nx&&!live(nx);
 const think=mid.classList.contains('thinking');
 const stop=think?null:nextStop(mid);
 const mode=think||stop?'gate':gate?'gate':nx?'go':'top',dis=!think&&!stop&&gate&&g.disabled;
 const label=think?'We\'ve both guessed. Show me':stop?stop.label:dis?'Say all three lines first':gate?g.textContent:mode==='go'?'Next page':'Back to the start';
 const L=look(mid),tg=think&&mid.querySelector('.tgo').getBoundingClientRect(),tucked=tg&&tg.top>60&&tg.bottom<VH()-10; // the same button is already on screen, in the card
 const key=i+label+mode+L.bg+tucked; // the page is part of the key: two pages in a row can share a label and a colour, and the button must still point on from the new one
 if(key===fbKey)return;
 const changed=fbKey&&fb.textContent!==label;fbKey=key;
 fb.hidden=!!tucked;fb.textContent=label;fb.dataset.dir=think||dis?'':stop?'down':mode==='top'?'':'on';if(!fb.dataset.dir)delete fb.dataset.dir;fb.disabled=dis;fb.dataset.mode=mode;
 fb.style.setProperty('--fb',L.fg);fb.style.setProperty('--ff',L.bg);
 if(changed){fb.classList.remove('swap');void fb.offsetWidth;fb.classList.add('swap')}
 fbGo=think?()=>{mid.classList.remove('thinking');fbKey=''}:stop?()=>{seenStop.add(stop.el);scrollBy({top:Math.min(stop.el.getBoundingClientRect().top-92,mid.getBoundingClientRect().bottom-VH()),behavior:reduce?'auto':'smooth'})}:mode==='gate'?()=>g.click():mode==='go'?()=>{const t=watching&&nx.classList.contains('scene')&&mid.classList.contains('plate')?nx:chunks.slice(i+1).find(c=>live(c)&&c.classList.contains('plate'))||nx;t.scrollIntoView({behavior:reduce?'auto':'smooth'})}:()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'})}
fb.addEventListener('click',()=>{fb.classList.remove('pulse');fbGo&&fbGo()});
$('#mwatch').addEventListener('click',()=>setWatch(true,true));$('#mscroll').addEventListener('click',()=>setWatch(false,true));
$('#crumb').addEventListener('click',()=>$('#open').click());
document.addEventListener('click',e=>{if(e.target.closest('.next,#fnext')){hold=performance.now()+1100;rested=null}});
// scrolling while a scene is playing hands the book back to you. Leftover wheel spin from the page before doesn't count
['wheel','touchmove','keydown'].forEach(t=>addEventListener(t,e=>{if(!watching||t==='keydown'&&(!/^(Arrow(Up|Down)|Page|Home|End| )/.test(e.key)||e.target.closest('button,input,textarea')))return;
 const n=performance.now(),fresh=n-lastIn>250;lastIn=n;if(fresh&&n-ran<120)setWatch(false,true)},{passive:true}));
$('#stop').addEventListener('click',()=>{saving=true;setTimeout(()=>saving=false,2500)});
requestAnimationFrame(frame);

// ---------- page 7 and 14 scenes
const PARTS=[['Eyes',100,44,'Seeing. Taking in the world. Winking.'],['Mouth',100,64,'Eating, talking. Singing. Kissing.'],['Hands',34,236,'Touching and holding. Wrestling.'],['Heart',110,142,'Pumping blood. And sensing.'],['Pelvis',100,252,'Pee, poo, pleasure, baby-making. Dancing. A lot goes on here.'],['Feet',75,402,'Walking, kicking. Standing up. Leaving, when you need to.']];
const svgPt=(svg,x,y)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return{x:r.left+x/vb.width*r.width,y:r.top+y/vb.height*r.height}};
const drawSvg=$('#draw'),bos=[...drawSvg.querySelectorAll('.bo')];
$('#lbls7').innerHTML=PARTS.map(([n,x,y],i)=>`<text class="lbl7" x="${x<100?x-14:n==='Heart'||n==='Pelvis'?176:x+44}" y="${y+5}" text-anchor="${x<100?'end':'start'}">${n.toLowerCase()}</text>`).join('');
const lbls=[...drawSvg.querySelectorAll('.lbl7')];
const FX={
 draw(o,p){ // outline draws itself, parts light up, then the camera pushes into the heart
  const d=cl((p-.08)/.3);bos.forEach((b,i)=>{b.style.strokeDasharray='1';b.style.strokeDashoffset=1-cl(d*1.6-i*.6)});
  const l=cl((p-.4)/.3)*PARTS.length;lbls.forEach((t,i)=>t.style.opacity=cl(l-i));
  const z=cl((p-.74)/.26),hx=110,hy=142,h7=$('#heart7');h7.setAttribute('opacity',z>0?1:0);
  drawSvg.style.transformOrigin=`${hx/200*100}% ${hy/420*100}%`;drawSvg.style.transform=`scale(${1+z**2.4*260})`;
  if(z>0)return{...svgPt(drawSvg,hx,hy),s:z>.15?0:16};
  if(l>0&&l<PARTS.length+.5){const i=Math.min(PARTS.length-1,Math.floor(l)),pt=svgPt(drawSvg,PARTS[i][1],PARTS[i][2]);return{...pt,s:14}}
  return null},
 bubble(o,p){ // the dot inflates into a bubble, someone walks in, the bubble fills the room
  const h=VH(),w=vw(),A=$('#figA'),B=$('#figB'),bub=$('#bubA');
  const fh=A.getBoundingClientRect().height||260,fw=fh*200/420,ax=w>760?w*(h<520?.61:.66):w*.45,ay=h*.68;
  A.style.transform=`translate(${ax-fw/2}px,${ay-fh/2}px)`;
  const R0=Math.min(w,h)*(w>760?.25:.21),g=cl((p-.06)/.22),walk=cl((p-.3)/.16),push=cl((p-.44)/.08),back=cl((p-.56)/.08),fill=cl((p-.7)/.3);
  const edge=ax+R0;let bx=w+fw-(w+fw-(edge+fw*.55))*eio(walk)-push*R0*.35+back*R0*.35;
  B.style.transform=`translate(${bx-fw/2}px,${ay-fh/2}px)`;
  const dent=push*(1-back);let R=R0*eio(g);
  const big=Math.hypot(w,h)*1.1;R=R+(big-R)*fill**2;
  bub.style.width=bub.style.height=2*R+'px';bub.style.transform=`translate(${ax-R}px,${ay-R}px) scaleX(${1-dent*.18})`;bub.style.transformOrigin='left center';
  bub.style.background=`rgba(0,168,107,${.32+.68*fill})`;
  if(g<.15)return{x:ax,y:ay-fh*.1,s:16+g*120};
  if(fill>.2)return{x:D.x,y:D.y,s:0};
  return{x:ax,y:ay-R+(dent*6),s:14}}
};
scenes.forEach(o=>{o.fx=o.sec.dataset.fx;if(o.sec.dataset.b)o.b=+o.sec.dataset.b;pace(o)});

// page 14: tap a part, say the names, body scan
const body7=$('#body7'),bsvg=body7.querySelector('svg');let part7=0,scanIdx=-1,scanT=null;
body7.insertAdjacentHTML('beforeend',PARTS.map(([n,x,y],i)=>`<button type="button" class="hot${n==='Mouth'?' lfar':x<100?' l':''}${n==='Pelvis'||n==='Eyes'?' far':n==='Heart'?' xfar':''}${n==='Eyes'||n==='Mouth'?' sm':''}" style="left:${x/2}%;top:${y/4.2}%" aria-pressed="${i===0}"><span>${n}</span></button>`).join(''));
const hots=[...body7.querySelectorAll('.hot')];
function showPart(i){part7=i;hots.forEach((h,j)=>h.setAttribute('aria-pressed',j===i));$('#job7').innerHTML=`<h3>${PARTS[i][0]}</h3><p>${PARTS[i][3]}</p>`}
hots.forEach((h,i)=>h.addEventListener('click',()=>{stopScan();showPart(i)}));showPart(0);
const NAMES=['vulva','vagina','clitoris','labia','penis','testicles','scrotum','anus','breasts','nipples'];
$('#names').innerHTML=NAMES.map(n=>`<button type="button" aria-pressed="false">${n}</button>`).join('');
$$('#names button').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');const k=$$('#names button[aria-pressed=true]').length;$('#ncount').textContent=k===10?'All ten said out loud. Now say them all again, twice. Laugh it up.':`Said out loud: ${k} of 10`}));
function stopScan(){clearTimeout(scanT);scanIdx=-1;$('#scan').textContent='Start the body scan';$('#scanmsg').textContent=''}
function scanStep(){scanIdx++;if(scanIdx>=PARTS.length){stopScan();$('#scanmsg').textContent='Done. Which ones could you feel? Quiet spots are normal.';return}showPart(scanIdx);$('#scanmsg').textContent=`One slow breath on your ${PARTS[scanIdx][0].toLowerCase()}…`;scanT=setTimeout(scanStep,9000)}
$('#scan').addEventListener('click',()=>{if(scanIdx>=0){stopScan();return}$('#scan').textContent='Stop the scan';scanStep()});

// page 7: four ways bubbles meet
const MODES={Giving:["Giving comes from a strong bubble: a real offer, no strings. Both bubbles stay whole. A gift with a catch, like a favour or a secret, isn\'t giving.",'Okay',30,70],Taking:["Taking is someone reaching into your space and pulling from it without asking. Your bubble goes thin.",'Not okay',31,52],Sharing:["Sharing is two strong bubbles choosing to overlap. That's friendship. Lots of happy overlap and care: that's love.",'Okay',41,59],Forcing:["Forcing is someone pushing their space over yours until you feel stuck. Never okay, never your fault.",'Never okay',23,60]};
const setMode=b=>{$$('#modes button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#bubs').dataset.m=b.textContent.toLowerCase();const M=MODES[b.textContent];$('#mode8').textContent=M[0];const v=$('#verdict8');v.textContent=M[1];v.classList.toggle('bad',M[1]!=='Okay');$('#w8a').style.left=M[2]+'%';$('#w8b').style.left=M[3]+'%'};
$$('#modes button').forEach(b=>b.addEventListener('click',()=>setMode(b)));setMode($('#modes button'));
function plateTarget78(c){
 if(c.querySelector('#body7')){
  if(scanIdx>=0){const pt=svgPt(bsvg,PARTS[part7][1],PARTS[part7][2]);const br=(Math.sin(performance.now()/5500*Math.PI*2-Math.PI/2)+1)/2;return{...pt,s:14+br*30}}
  return{...svgPt(bsvg,PARTS[part7][1],PARTS[part7][2]),s:14}}
 if(c.querySelector('#bubs')){const m=$('#bubs').dataset.m,a=$('#b1').getBoundingClientRect(),b=$('#b2').getBoundingClientRect();
  const ca={x:a.left+a.width/2,y:a.top+a.height/2},cb={x:b.left+b.width/2,y:b.top+b.height/2};
  if(m==='sharing')return{x:(ca.x+cb.x)/2,y:ca.y,s:16};
  if(m==='forcing')return{x:cb.x,y:cb.y-a.height*.6,s:16};
  const t=(performance.now()%2600)/2600,e=eio(cl(t*1.4));
  if(m==='taking'){const e2=eio(cl(t*1.2));return{x:ca.x+(cb.x-ca.x)*e2,y:ca.y,s:16-e2*6}}
  return{x:ca.x+(cb.x-ca.x)*e,y:ca.y-Math.sin(Math.PI*e)*60,s:16}}
 return undefined}

// upright phone prompt
try{if(sessionStorage.getItem('ybhay-upright'))$('#rotate').classList.add('gone')}catch(e){}
$('#rotok').addEventListener('click',()=>{$('#rotate').classList.add('gone');try{sessionStorage.setItem('ybhay-upright','1')}catch(e){}});
// contents
const idx=$('#idx'),op=$('#open');
op.addEventListener('click',()=>{idx.hidden=false;op.setAttribute('aria-expanded',true);$('#close').focus()});
const shut=()=>{idx.hidden=true;op.setAttribute('aria-expanded',false);op.focus()};
$('#close').addEventListener('click',shut);addEventListener('keydown',e=>{if(e.key==='Escape'&&!idx.hidden)shut()});
$$('.card[data-pg]').forEach(c=>c.addEventListener('click',()=>{const n=chunks.indexOf($(`.chunk[data-page="${c.dataset.pg}"]`));if(n<0)return;idx.hidden=true;unlock(Math.max(reached,n),false);requestAnimationFrame(()=>chunks[n].scrollIntoView())}));

// a link can open the book at a page, from outside or from another page: #page-13m
{const jump=()=>{const h=/^#page-(\w+)$/.exec(location.hash),n=h?chunks.findIndex(c=>c.dataset.page===h[1]):-1;if(n<1)return;
 $('#back').hidden=true;setWatch(false);unlock(Math.max(n,reached,saved?.reached||0),false);history.replaceState(null,'',location.pathname+location.search);
 const go=()=>chunks[n].scrollIntoView({behavior:'instant'});requestAnimationFrame(go);if(document.readyState!=='complete'){history.scrollRestoration='manual';addEventListener('load',()=>requestAnimationFrame(go))}};
 jump();addEventListener('hashchange',jump)}

// ---------- conversation pieces: think first, talk cards, sorters, scenarios, question jar
$$('.think').forEach(t=>{const b=document.createElement('button');b.type='button';b.className='tgo';b.textContent="We've both guessed. Show me";b.addEventListener('click',()=>{t.closest('.plate').classList.remove('thinking');fbKey=''});t.append(b);
 t.querySelectorAll('.tpick button').forEach(g=>{g.setAttribute('aria-pressed','false');g.addEventListener('click',()=>{if(t.closest('.thinking'))g.setAttribute('aria-pressed',g.getAttribute('aria-pressed')!=='true')})});
 const ok=t.querySelector('.tpick [data-ok]');if(ok)new MutationObserver((m,o)=>{if(!t.closest('.thinking')){o.disconnect();const mine=[...t.querySelectorAll('.tpick [aria-pressed=true]')],ta=t.querySelector('.ta'),hit=mine.includes(ok);mine.forEach(g=>g!==ok&&YB.mark(g,false));YB.mark(ok,true);t.querySelectorAll('.tpick button').forEach(g=>g.disabled=true);ta.className='ta fb yes';ta.innerHTML=YB.sign(true)+`<span>${hit?'<b>Yes, you got it.</b> ':''}${ta.innerHTML}</span>`}}).observe(t.closest('.plate'),{attributes:true,attributeFilter:['class']})});
const TK='ybhay-talks',JK='ybhay-jar';let talks={},jar=[];
try{talks=JSON.parse(localStorage.getItem(TK))||{}}catch(e){}try{jar=JSON.parse(localStorage.getItem(JK))||[]}catch(e){}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const passes0=()=>{try{return +localStorage.getItem('ybhay-pass')||0}catch(e){return 0}};
function tally(){let n=0,b=0;Object.values(talks).forEach(o=>{Object.keys(o).forEach(k=>{n++;if(k==='2')b++})});
 const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};set('#tTalk',n);set('#tBrave',typeof passes0==='function'?passes0():b);set('#tJar',jar.length);$('#jarn').textContent=jar.length?' '+jar.length:''}
let passes=0;try{passes=+localStorage.getItem('ybhay-pass')||0}catch(e){}
const ps0=t=>t.querySelector('.pass').addEventListener('click',e=>{if(e.target.textContent!=='Pass')return;e.target.textContent='Passed. No reason needed.';passes++;try{localStorage.setItem('ybhay-pass',passes)}catch(x){}tally()});
$$('.talk').forEach((t,i)=>{const pg=t.closest('[data-page]')?.dataset.page||'x'+i,L=[['Easy',t.dataset.easy],['Deeper',t.dataset.deeper],['Brave',t.dataset.brave]];
 t.innerHTML=`<div class="hd"><h3>Talk about it</h3><div class="lv" role="group" aria-label="Pick a level">${L.map(([n],j)=>`<button type="button" aria-pressed="${j===0}">${n}</button>`).join('')}</div></div><p class="first">${i<3?'Kid picks the level. ':''}${esc(t.dataset.first||'')}</p><p class="q" aria-live="polite">${esc(L[0][1])}</p><button class="btn done" type="button" aria-pressed="false">We talked about this one</button> <button class="btn done pass" type="button">Pass</button>`;
 ps0(t);let lv=0;const q=t.querySelector('.q'),done=t.querySelector('.done'),ps=t.querySelector('.pass'),mark=()=>{ps.textContent='Pass';const d=!!(talks[pg]&&talks[pg][lv]);done.setAttribute('aria-pressed',d);done.textContent=d?(lv===2?'Brave one done':'Talked about'):'We talked about this one'};
 t.querySelectorAll('.lv button').forEach((b,j)=>b.addEventListener('click',()=>{lv=j;t.querySelectorAll('.lv button').forEach(x=>x.setAttribute('aria-pressed',x===b));q.textContent=L[j][1];mark()}));
 done.addEventListener('click',()=>{talks[pg]=talks[pg]||{};talks[pg][lv]=1;try{localStorage.setItem(TK,JSON.stringify(talks))}catch(e){}mark();tally()});mark()});
$$('[data-scn]').forEach(s=>{const bs=[...s.querySelectorAll('.opts button')],res=s.querySelector('.res');bs.forEach(b=>b.addEventListener('click',()=>{const ok='ok' in b.dataset;
 if(ok)bs.forEach(x=>x.setAttribute('aria-pressed',x===b));else b.classList.add('out');
 YB.mark(b,ok);res.className='res '+(ok?'yes':'no');res.innerHTML=YB.sign(ok)+`<span><b>${ok?'Yes, you got it.':'Try again.'}</b> ${b.dataset.r}</span>`}))});
function drawJar(){$('#jarl').innerHTML=jar.map((q,i)=>`<p><span>${esc(q)}</span><button type="button" data-i="${i}">Answered</button></p>`).join('');
 $$('#jarl button').forEach(b=>b.addEventListener('click',()=>{jar.splice(+b.dataset.i,1);saveJar()}));
 const l=$('#jarlist24');if(l&&l.closest('.jarbox'))l.closest('.jarbox').hidden=!jar.length;if(l)l.innerHTML=jar.length?jar.map(q=>`<p>${esc(q)}</p>`).join(''):'<p>Nothing in the jar. Add one with the jar button at the bottom of the screen.</p>';tally()}
const saveJar=()=>{try{localStorage.setItem(JK,JSON.stringify(jar))}catch(e){}drawJar()};
$('#jarbtn').addEventListener('click',()=>{const j=$('#jar');j.hidden=!j.hidden;$('#sos').hidden=true;if(!j.hidden)$('#jarin').focus()});
$('#jarclose').addEventListener('click',()=>{$('#jar').hidden=true;$('#jarbtn').focus()});
$('#jaradd').addEventListener('click',()=>{const v=$('#jarin').value.trim();if(!v)return;jar.push(v);$('#jarin').value='';saveJar()});
drawJar();
['6','11','14','20c','22b'].forEach(n=>{const p=$(`.chunk[data-page="${n}"] .pause`);const d=document.createElement('div');d.className='restp';d.innerHTML='<p>Good place to stop for today.</p><button class="btn" type="button">Save our place</button>';d.querySelector('button').addEventListener('click',e=>{$('#stop').click();e.target.textContent='Saved. See you next time.'});p.append(d)});
$('#helpbtn').addEventListener('click',()=>{const h=$('#sos');h.hidden=!h.hidden;$('#jar').hidden=true;if(!h.hidden){$('#sosh').focus({preventScroll:true});h.scrollTop=0}});
$('#sosx').addEventListener('click',()=>{$('#sos').hidden=true;$('#helpbtn').focus()});
window.YB={FX,targets,cl,eio,vw,VH,svgPt,D,$,$$,store,live,chunks,unlock,freeze:false};
// a tick or a cross on the corner of an answer
YB.sign=ok=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok?'M6 12.500 L10.500 17 L18 8':'M7.500 7.500 L16.500 16.500 M16.500 7.500 L7.500 16.500'}"/></svg>`;
// the bar every right-or-wrong answer uses: tick or cross, then the reason
YB.bar=(el,ok,why='')=>{el.className='fb '+(ok?'yes':'no');el.innerHTML=YB.sign(ok)+`<span><b>${ok?'Yes, you got it.':'Try again.'}</b> ${why}</span>`};
YB.mark=(b,ok)=>{b.querySelector('.mk')?.remove();b.setAttribute('aria-label',`${b.textContent}, ${ok?'yes':'not this one'}`);b.insertAdjacentHTML('beforeend',`<span class="mk ${ok?'ok':'no'}" aria-hidden="true">${YB.sign(ok)}</span>`)};
}
