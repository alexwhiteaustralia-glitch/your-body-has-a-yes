// Pages 9 to 24: scene changes (FX) and page activities. Uses the helpers app.js puts on window.YB.
{
const {FX,targets,cl,eio,vw,VH,svgPt,D,$,$$,store}=window.YB;
const hide={x:D.x,y:D.y,s:0};
const rectC=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,r}};
const onScreen=r=>r&&r.bottom>0&&r.top<VH()&&r.width>0;
const css=(e,o)=>Object.assign(e.style,o);

/* ---------- 6 feelings map: paint two plain bodies. Nothing is stored. ---------- */
{
const {shape,COLS}=window.YBbody,svg=$('#fmsvg'),NM={FF3B1F:'red',FF8A00:'orange',FFD000:'yellow','2E7BFF':'blue',FF4FA3:'pink','7BC62D':'green'};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// two bodies: the kid's is the same plain shape, a bit smaller
const BODY=[['Kid','translate(-6,84) scale(.76)',146],['Grown-up','translate(262,8) scale(.955)',453]];
svg.innerHTML=`<defs>${BODY.map(([,t],i)=>`<mask id="fmm${i}"><g transform="${t}">${shape('#fff',0)}</g></mask>`).join('')}</defs>`+BODY.map(([n,t,x],i)=>`<g class="hit" data-b="${i}"><g transform="${t}">${shape('#141213',9)}${shape('#fff',0)}</g><g mask="url(#fmm${i})"><g data-l="g"></g><g data-l="h"></g></g><text x="${x}" y="413" text-anchor="middle">${n}</text></g>`).join('')+'<circle id="fmcur" r="20" fill="none" stroke="#141213" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>';
let day='g',col='FFD000',last=null,down=false,cur={x:146,y:230};
const layer=(b,d)=>svg.querySelector(`[data-b="${b}"] [data-l="${d}"]`),say=t=>$('#fmsay').textContent=t;
const SAY={g:'Great day. Pick a colour, then rub it on.',h:'Hard day. Fresh bodies. Where does it sit?',b:'Both days together. Any overlap?'};
function show(){['g','h'].forEach(d=>[0,1].forEach(b=>layer(b,d).setAttribute('opacity',day==='b'?.8:day===d?1:0)));$$('#fmday button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===day));svg.style.cursor=day==='b'?'default':'';say(SAY[day])}
$$('#fmday button').forEach(b=>b.addEventListener('click',()=>{day=b.dataset.d;show()}));
$('#fmpots').innerHTML=COLS.map(c=>`<button type="button" class="pot" data-c="${c}" style="background:#${c}" aria-label="${NM[c]}" aria-pressed="${c===col}"></button>`).join('')+'<button type="button" class="tool" id="fmwipe">Start again</button>';
$$('#fmpots .pot').forEach(p=>p.addEventListener('click',()=>{col=p.dataset.c;$$('#fmpots .pot').forEach(x=>x.setAttribute('aria-pressed',x===p));if(day==='b'){day='g';show()}}));
$('#fmwipe').addEventListener('click',()=>{const ds=day==='b'?['g','h']:[day];ds.forEach(d=>[0,1].forEach(b=>layer(b,d).textContent=''));say('Clean slate.')});
function dab(x,y){if(day==='b'){say('Pick Great day or Hard day to paint.');return}
 const L=layer(x<310?0:1,day);if(L.childElementCount>400)L.firstChild.remove();
 const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',x);e.setAttribute('cy',y);e.setAttribute('r',30);e.setAttribute('fill',`url(#g${col})`);L.append(e)}
const at=e=>{const m=svg.getScreenCTM();return{x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
svg.addEventListener('pointerdown',e=>{if(!e.target.closest('.hit'))return;down=true;last=at(e);dab(last.x,last.y);try{svg.setPointerCapture(e.pointerId)}catch(_){}});
svg.addEventListener('pointermove',e=>{if(!down||day==='b')return;const p=at(e);if(Math.hypot(p.x-last.x,p.y-last.y)<12)return;last=p;dab(p.x,p.y)});
['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>down=false));
const mark=on=>{const c=$('#fmcur');c.setAttribute('cx',cur.x);c.setAttribute('cy',cur.y);c.setAttribute('opacity',on?1:0)};
svg.addEventListener('focus',()=>mark(svg.matches(':focus-visible')));svg.addEventListener('blur',()=>mark(false));
svg.addEventListener('keydown',e=>{const k={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];
 if(k){cur.x=Math.min(600,Math.max(20,cur.x+k[0]));cur.y=Math.min(390,Math.max(10,cur.y+k[1]));mark(true)}
 else if(e.key==='Enter'||e.key===' '){dab(cur.x,cur.y);mark(true)}else return;e.preventDefault();e.stopPropagation()});
show();
}

/* ---------- 9 life loop ---------- */
const STAGES=['baby','kid','puberty','adult','maybe babies','elder'];
const loopL=$('#loopl'),loopC=$('#loopc'),loopSvg=$('#loopsvg');
loopL.innerHTML=STAGES.map((s,i)=>{const a=(i*60-90)*Math.PI/180,x=Math.cos(a)*188,y=Math.sin(a)*188;return`<text x="${x}" y="${y+6}" text-anchor="${Math.abs(x)<10?'middle':x>0?'start':'end'}" font-family="Archivo Black" font-size="26" fill="#F4EDE1" opacity="0">${s}</text>`}).join('')+`<text x="0" y="8" text-anchor="middle" font-family="Newsreader" font-style="italic" font-size="22" fill="#FFE14D" opacity="0" id="youhere">you are here</text>`;
const loopTxt=[...loopL.querySelectorAll('text')];
FX.loop=(o,p)=>{
 const d=cl((p-.06)/.42);loopC.style.strokeDashoffset=942*(1-d);
 loopTxt.slice(0,6).forEach((t,i)=>t.setAttribute('opacity',cl(d*6-i)));
 const back2=cl((p-.52)/.2),ang=(-90+360*d+(back2>0?-(360-120)*eio(back2):0))*Math.PI/180;
 $('#youhere').setAttribute('opacity',cl((p-.7)*5));
 $('#loopfill').style.opacity=cl((p-.84)/.16);
 const pt=svgPt(loopSvg,Math.cos(ang)*150+200,Math.sin(ang)*150+200);
 if(p>.95)return hide;
 return d>0?{...pt,s:p>.7?22:16}:null};
const CRIT={You:[STAGES,"You're here: puberty. And you're the only one on this list who gets CHOICE about what comes next."],Sunflower:[['seed','sprout','bud','flower','new seeds','wilts'],"A sunflower runs its whole loop in about one summer."],Salmon:[['egg','fry','smolt','ocean adult','swims home','spawns'],"Salmon swim all the way back to the river they hatched in."],Puppy:[['newborn','puppy','teen dog','adult','maybe puppies','old dog'],"Dogs hit their puberty at around six months to a year old."]};
const l9=$('#loop9l'),l9s=$('#loop9');
function drawLoop(k){const [st,msg]=CRIT[k],art=(window.YBloop||{})[k];l9.innerHTML=st.map((s,i)=>{const a=(i*60-90)*Math.PI/180,x=Math.cos(a)*120,y=Math.sin(a)*120,mid=Math.abs(x)<10;return`<circle cx="${x}" cy="${y}" r="35" fill="${i===2?'#FFE14D':'#F4EDE1'}"/><g transform="translate(${x} ${y})" fill="none" stroke="#141213" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${art?art[i]:''}</g><text x="${mid?0:x+(x>0?42:-42)}" y="${mid?(y<0?y-44:y+60):y+9}" text-anchor="${mid?'middle':x>0?'start':'end'}" font-family="Archivo Black" font-size="25" fill="#F4EDE1">${s}</text>`}).join('');$('#critmsg').textContent=msg}
$$('#crit button').forEach(b=>b.addEventListener('click',()=>{$$('#crit button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawLoop(b.textContent)}));drawLoop('You');
targets.push(c=>{if(!c.querySelector('#loop9'))return;const a=(120-90)*Math.PI/180,pt=svgPt(l9s,Math.cos(a)*76+352,Math.sin(a)*76+206);return{...pt,s:12}});

/* ---------- 10 lights on ---------- */
const SW10=['hair','sweat','moods','voice','crushes'];
$('#sw10').innerHTML=SW10.map(s=>`<div class="lt" style="border:3px solid #F4EDE1;border-radius:14px;padding:10px 14px;font-family:'Archivo Black';font-size:clamp(14px,2vw,20px);color:#F4EDE1;transition:background .3s,box-shadow .3s,color .3s">${s}</div>`).join('');
const lts=$$('#sw10 .lt');
FX.lights=(o,p)=>{const l=cl((p-.34)/.4)*SW10.length;
 lts.forEach((e,i)=>{const on=l>i;css(e,{background:on?'#FF8FC7':'transparent',color:on?'#141213':'#F4EDE1',boxShadow:on?'0 0 40px #FF8FC7':'none'})});
 $('#lightfill').style.opacity=cl((p-.82)/.18);
 if(l>0&&l<SW10.length+.3){const e=lts[Math.min(SW10.length-1,Math.floor(l))],r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top-14,s:14}}
 return p>.82?hide:null};
const BOARD=[['Height','A growth spurt. Hands and feet often go first, so you might trip over yourself for a while.'],['Chest','Breasts start as a small, sore bump, often one side first. Plenty of boys get a bit of swelling for a while too.'],['Skin','Pimples. Nearly everyone. Gentle wash, hands off, and see a GP if they hurt or get you down.'],['Discharge','Clear or whitish stuff in your undies. It is how a vagina keeps itself clean. See a GP if it itches, hurts or smells strong.'],['Hair','New hair arrives: armpits, pubic area, legs. Maybe face and chest. Shave it, keep it, braid it.'],['Sweat','More sweat, and it smells stronger. Daily wash and deodorant. Done.'],['Moods','Big feelings, fast. They are hormones, not a personality flaw.'],['Voice','Voices drop and sometimes crack mid-sentence. Everyone has a laugh. It settles.'],['Crushes','New fizzy feelings for people. Your body practising. See page 14.'],['Periods','Blood leaves the uterus about once a month. Pads, period undies or a cup. See page 13.'],['Erections','Penises get hard on their own, often, and at any time. Normal.'],['Wet dreams','Semen comes out during sleep. Change the sheets, carry on.']];
$('#board').innerHTML=BOARD.map(([n])=>`<button class="sw" type="button" aria-pressed="false"><i></i>${n}</button>`).join('');
let lastSw=null;
$$('#board .sw').forEach((b,i)=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);lastSw=on?b:null;$('#swinfo').innerHTML=on?`<strong>${BOARD[i][0]}: on.</strong> ${BOARD[i][1]}`:'Off again. Bodies switch things on in their own order.';const k=$$('#board .sw[aria-pressed=true]').length;if(k===BOARD.length)$('#swinfo').innerHTML+=' <br><strong>All twelve on.</strong> Nobody gets them all at the same time.'}));
targets.push(c=>{if(!c.querySelector('#board'))return;if(!lastSw)return hide;const r=lastSw.getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top+12,s:12}:hide});
let hbT=null;
$('#hbgo').addEventListener('click',()=>{clearInterval(hbT);let n=15;$('#hbclock').textContent=n;$('#hbgo').textContent='Counting…';hbT=setInterval(()=>{n--;$('#hbclock').textContent=n;if(n<=0){clearInterval(hbT);$('#hbclock').textContent='Stop!';$('#hbgo').textContent='Start 15 seconds again'}},1000)});
const hbCalc=()=>{const a=+$('#hb1').value,b=+$('#hb2').value;if(!a)return;$('#hbout').textContent=`Resting: about ${a*4} beats a minute.`+(b?` After star jumps: about ${b*4}. Check again in a minute and watch it drift back down.`:'')};
['#hb1','#hb2'].forEach(s=>$(s).addEventListener('input',hbCalc));

/* ---------- 11 strike: slang to real words ---------- */
const SWAPS=[['front bottom','vulva'],['willy','penis'],['balls','testicles'],['down there','the real names']];
$('#swaps').innerHTML=SWAPS.map(([a,b])=>`<div class="swp"><s>${a}</s><b>${b}</b></div>`).join('');
const swps=$$('#swaps .swp');
FX.strike=(o,p)=>{const k0=cl((p-.34)/.46)*SWAPS.length;let tgt=null;
 swps.forEach((r,i)=>{const k=k0-i,s=r.querySelector('s'),b=r.querySelector('b');s.style.setProperty('--k',cl(k*2)*100+'%');b.style.opacity=cl(k*2-1);b.style.transform=`translateY(${(1-cl(k*2-1))*10}px)`;
  if(k>0&&k<1){const rr=s.getBoundingClientRect();tgt={x:rr.left+rr.width*cl(k*2),y:rr.top+rr.height*.55,s:12}}});
 return tgt||(k0>0?hide:null)};

/* ---------- 11 and 12 body maps ---------- */
['f','m'].forEach(k=>{
 const wrap=$('#map'+k),svgs=[...wrap.querySelectorAll('svg')];
 const V=['body','out','in','vary'],show=i=>svgs.forEach((s,j)=>s.style.display=j===i?'block':'none');show(1);
 $$(`.tabs[data-map=${k}] button`).forEach(b=>b.addEventListener('click',()=>{$$(`.tabs[data-map=${k}] button`).forEach(x=>x.setAttribute('aria-pressed',x===b));const cv=b.dataset.v==='clit';if(k==='f'){$('#clitpane').hidden=!cv;wrap.style.display=cv?'none':'';if(cv){$('.game[data-game=f]').style.display='none';window.YB.clitOpen();return}}show(V.indexOf(b.dataset.v));$(`.game[data-game=${k}]`).style.display=b.dataset.v==='vary'?'none':'';pick()}));
 const g=$(`.game[data-game=${k}]`);g.querySelector('[data-act=hide]').className='go';g.querySelector('[data-act=hide]').style.margin='0';const _g=0,w2=g.querySelector('.w2'),bh=g.querySelector('[data-act=hide]'),bs=g.querySelector('[data-act=show]'),bn=g.querySelector('[data-act=next]');
 let cur=null;
 const vis=()=>svgs.find(s=>s.style.display!=='none');
 function pick(){if(!wrap.classList.contains('hide'))return;const terms=[...vis().querySelectorAll('.term')];if(!terms.length)return;cur=terms[Math.floor(Math.random()*terms.length)];w2.textContent=cur.textContent;wrap._t=null}
 bh.addEventListener('click',()=>{const on=!wrap.classList.contains('hide');wrap.classList.toggle('hide',on);bh.textContent=on?'Show the labels':'Hide the labels';[w2,bs,bn].forEach(e=>e.hidden=!on);if(on)pick();else wrap._t=null});
 bs.addEventListener('click',()=>{if(!cur)return;cur.style.opacity=1;cur.classList.remove('flash');void cur.getBBox();cur.classList.add('flash');wrap._t=cur;setTimeout(()=>{cur&&(cur.style.opacity='')},2600)});
 bn.addEventListener('click',pick);
 targets.push(c=>{if(!c.contains(wrap))return;const t=wrap._t;if(!t)return hide;const r=t.getBoundingClientRect();return onScreen(r)?{x:r.left-12,y:r.top+r.height/2,s:12}:hide});
});
// clitoris tab: drag or tap to wipe from outside to inside
{const w=$('#wipe'),r=$('#wiper'),go=$('#clitgo'),ans=$('#clitpane .clitans'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0,seen=false;
 const set=v=>{r.value=v;w.style.setProperty('--x',v+'%');const W=w.clientWidth||400,px=W*v/100;w.style.setProperty('--g',Math.max(0,28-px)-Math.max(0,28-(W-px))+'px');
  w.querySelector('.to').style.opacity=v>20?1:0;w.querySelector('.ti').style.opacity=v<80?1:0;r.setAttribute('aria-valuetext',v>90?'Outside':v<10?'Inside':'Half outside, half inside');
  go.textContent=v<50?'Slide back outside':'Slide to look inside';if(v<50&&!seen){seen=true;ans.hidden=false}};
 const slide=(to,ms)=>new Promise(ok=>{cancelAnimationFrame(raf);if(calm){set(to);return ok()}const a=+r.value,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms));set(a+(to-a)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2));k<1?raf=requestAnimationFrame(f):ok()};raf=requestAnimationFrame(f)});
 r.addEventListener('input',()=>{cancelAnimationFrame(raf);set(+r.value)});
 go.addEventListener('click',()=>slide(+r.value<50?100:0,1900));
 window.YB.clitOpen=()=>{set(100);if(!calm)slide(84,500).then(()=>slide(100,500))};set(100);
 $('#clitpeek').addEventListener('click',()=>{const t=$('.tabs[data-map=f] [data-v=clit]');t.click();t.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})})}
const SHARE=[['Nipples',1],['Belly button',1],['Urethra',1],['Anus',1],['Pubic hair',1],['Uterus',0],['Testicles',0],['Bottom',1]];
const sh=$('#share12');sh.className='goods';
sh.innerHTML=SHARE.map(([n])=>`<button type="button" aria-pressed="false">${n}</button>`).join('')+'<p id="sharemsg" style="flex-basis:100%;margin:4px 0 0;font-style:italic" aria-live="polite"></p>';
$$('#share12 button').forEach((b,i)=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');YB.mark(b,!!SHARE[i][1]);$('#sharemsg').textContent=SHARE[i][1]?`${SHARE[i][0]}: on both maps.`:`${SHARE[i][0]}: only on one map.`}));

/* ---------- 13 periods ---------- */
FX.drop=(o,p)=>{const h=VH(),w=vw(),fall=cl((p-.5)/.22),spread=eio(cl((p-.72)/.28));
 $('#dropfill').style.clipPath=`circle(${spread*Math.hypot(w,h)*1.05}px at 50% 100%)`;
 if(p<.5)return null;if(spread>.02)return hide;
 return{x:w/2,y:h*.42+(h*.56)*fall*fall,s:16+fall*18}};
{
// one position t runs 1 to 30, where 30 is day 1 again
const N=29,PHA=[
 ['Period',1,5,'#FF5C8A','The lining leaves, with some blood, out through the vagina. Day 1 is the first day of bleeding.','feeling crampy or tired, and wanting rest and warmth. Some get a lift once it starts.'],
 ['Build up',6,13,'#9EE6C9','The lining grows back, soft and thick. In one ovary, an egg gets ready.','more energy, and feeling a bit brighter.'],
 ['Egg day',14,16,'#FFE14D','An ovary lets go of one tiny egg. The soft fingers on the end of the tube sweep it in.','feeling upbeat and chatty, or a small ache low down on one side.'],
 ['Wait',17,29,'#8FD3FF','The lining waits for a fertilised egg. None this time, so soon it will leave, and round we go again.','feeling tired, touchy or teary, or sore breasts, in the week or two before the next period.']];
// rest and warmth, energy sprouting, sunny, slowing down
const ICON=['<path d="M-9 -27 H9 V-17 Q26 -14 26 2 V20 Q26 31 14 31 H-14 Q-26 31 -26 20 V2 Q-26 -14 -9 -17Z" fill="#FF5C8A"/><path d="M-12 -28 H12" stroke-width="9"/><path d="M0 20 C-20 6 -9 -8 0 2 C9 -8 20 6 0 20Z" fill="#F4EDE1" stroke-width="3"/>',
 '<path d="M0 30 V-4" stroke="#9EE6C9" stroke-width="7"/><path d="M0 0 C-4 -20 -20 -26 -34 -22 C-32 -6 -18 4 0 0Z M0 -8 C4 -28 20 -34 34 -30 C32 -14 18 -4 0 -8Z" fill="#9EE6C9"/><path d="M-26 31 H26" stroke="#9EE6C9" stroke-width="7"/>',
 '<g stroke="#FFE14D" stroke-width="7">'+[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a})" d="M0 -24 V-32"/>`).join('')+'</g><circle r="17" fill="#FFE14D"/>',
 '<path d="M8 -30 A30 30 0 1 0 28 14 A24 24 0 0 1 8 -30Z" fill="#8FD3FF"/>'];
const clk=$('#clk'),womb=$('#womb'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=148,ang=t=>((t-1)/N*360-90)*Math.PI/180,pol=(t,r)=>[200+Math.cos(ang(t))*r,200+Math.sin(ang(t))*r];
const arcP=(a,b,r)=>{const [x,y]=pol(a,r),[u,v]=pol(b,r);return`M${x} ${y} A${r} ${r} 0 ${(b-a)/N>.5?1:0} 1 ${u} ${v}`};
const G=.18; // gap between arcs, in days
clk.innerHTML=PHA.map(([n,a,b,c],i)=>`<path d="${arcP(a+G,b+1-G,R)}" fill="none" stroke="${c}" stroke-width="44" data-p="${i}" class="seg"/>`).join('')
 +Array.from({length:N},(_,i)=>{const [x,y]=pol(i+1.5,R);return`<text x="${x}" y="${y+5}" font-size="14" style="fill:#141213">${i+1}</text>`}).join('')
 +`<text id="cday" x="200" y="172" font-size="40"></text><text id="cname" x="200" y="204" font-size="24"></text><g id="cicon" transform="translate(200 258)" fill="none" stroke="#141213" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></g>`
 +`<circle class="grab" cx="200" cy="200" r="${R}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="80" pointer-events="stroke"/>`
 +`<g class="hand grab" id="hand" tabindex="0" role="slider" aria-label="Day of the cycle" aria-valuemin="1" aria-valuemax="${N}"><circle class="foc" r="35" fill="none" stroke="transparent" stroke-width="4"/><circle r="27" fill="none" stroke="#F4EDE1" stroke-width="6"/></g>`;

/* same drawing style as Inside on page 11 */
const TUBE='M366 150 C394 118 440 100 466 124 C482 140 480 160 470 176',O='#141213';
// the fringe reaches over the ovary; its outer finger touches it, and a ligament ties the ovary to the uterus
const side=(f)=>`<g${f?' transform="matrix(-1 0 0 1 640 0)"':''}><path d="M364 236 Q394 230 420 232" fill="none" stroke="#141213" stroke-width="13" stroke-linecap="round"/><path d="M364 236 Q394 230 420 232" fill="none" stroke="#C9727F" stroke-width="7.5" stroke-linecap="round"/><path d="${TUBE}" fill="none" stroke="${O}" stroke-width="25" stroke-linecap="round"/><ellipse cx="446" cy="234" rx="31" ry="22" fill="#F4E3C8" stroke="${O}" stroke-width="3"/>${[[430,228,4],[458,226,4.5],[436,244,3.5],[461,241,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E8B84A" stroke="${O}" stroke-width="1.4"/>`).join('')}<path d="M466 164 C460 184 437 194 421 211 C416 219 426 225 431 218 L444 204 L436 220 C433 230 445 232 447 223 L454 206 L451 224 C451 234 463 234 463 224 L466 206 L468 224 C470 233 481 231 480 221 L478 206 L480 238 C482 248 493 246 493 235 C495 208 491 186 484 162" fill="#E58F93" stroke="#141213" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="${TUBE}" fill="none" stroke="#E58F93" stroke-width="19" stroke-linecap="round"/></g>`;
const CAV='M320 146 C332 146 350 146 360 150 C370 154 371 164 367 178 C362 198 346 222 338 244 C331 264 327 288 326 310 L325 340 L315 340 L314 310 C313 288 309 264 302 244 C294 222 278 198 273 178 C269 164 270 154 280 150 C290 146 308 146 320 146Z';
womb.innerHTML=`<defs><clipPath id="cavc"><path d="${CAV}"/></clipPath><clipPath id="linc"><rect x="240" y="100" width="160" height="196"/></clipPath></defs>${side(1)}${side(0)}
<path d="M346 318 C355 323 349 335 350 350 L351 410 L354 468 C355 481 361 483 356 486 C350 490 332 490 320 490 C308 490 290 490 284 486 C278 483 285 481 286 468 L289 410 L290 350 C291 335 285 323 294 318Z" fill="#F7C6C2" stroke="${O}" stroke-width="3"/>
<path d="M320 122 C333 122 350 123 362 128 C374 133 386 142 389 154 C392 166 388 180 385 194 C381 212 371 230 364 246 C357 262 352 272 350 286 C348 300 349 308 347 318 C345 328 345 334 340 338 C335 342 327 342 320 342 C313 342 305 342 300 338 C295 334 295 328 293 318 C291 308 292 300 290 286 C288 272 283 262 276 246 C269 230 259 212 255 194 C252 180 248 166 251 154 C254 142 266 133 278 128 C290 123 307 122 320 122Z" fill="#E58F93" stroke="${O}" stroke-width="3"/>
<path d="${CAV}" fill="#5A1228" stroke="${O}" stroke-width="2"/>
<g clip-path="url(#cavc)"><g clip-path="url(#linc)"><path id="lin" d="${CAV}" fill="none" stroke="#FF5C8A" stroke-linejoin="round"/></g></g>
<g id="flow" fill="#C3123F" stroke="${O}" stroke-width="1.4">${[0,1,2,3,4].map(i=>`<path d="M0 -9 C5 -2 7 2 7 5 A7 7 0 0 1 -7 5 C-7 2 -5 -2 0 -9Z" data-i="${i}"/>`).join('')}</g>
<path id="tubep" d="M462 214 C466 196 472 184 474 170 C478 150 480 136 466 124 C440 100 394 118 366 150" fill="none"/>
<circle id="foll" cx="446" cy="229" fill="#FFE14D" stroke="${O}" stroke-width="2"/><circle id="egg13" r="10" fill="#FFE14D" stroke="${O}" stroke-width="2.5"/>
<g><path d="M236 292 L300 262" stroke="#F4EDE1" stroke-width="2"/><circle cx="296" cy="264" r="4" fill="#F4EDE1"/><text x="230" y="300" text-anchor="end">lining</text>
<text x="392" y="322">uterus</text><path d="M390 310 L366 254" stroke="#F4EDE1" stroke-width="2"/><circle cx="366" cy="254" r="4" fill="#F4EDE1"/>
<text x="446" y="277" text-anchor="middle">ovary</text><text x="466" y="100" text-anchor="middle">tube</text><text x="368" y="424">vagina</text></g>`;
const tubeP=$('#tubep'),TL=tubeP.getTotalLength(),drops=[...$('#flow').children];
let t=1,to=1,raf=0,playing=false,phase=0;
const wrap=v=>((v-1)%N+N)%N+1,dayOf=v=>Math.min(N,Math.floor(wrap(v)+1e-6));
const lerp=(a,b,k)=>a+(b-a)*cl(k);
function draw(){
 const v=wrap(t),[x,y]=pol(v+.5,R),d=dayOf(v);
 $('#hand').setAttribute('transform',`translate(${x} ${y})`);
 // lining: sheds over the period, builds, then holds
 const th=v<6?lerp(1,.14,(v-1)/4.6):v<15?lerp(.14,.86,(v-6)/8):v<29?lerp(.86,1,(v-15)/8):1;
 $('#lin').setAttribute('stroke-width',(th*62).toFixed(1));
 const fl=v<6?cl((6-v)/1.2):v>29.6?cl((v-29.6)/.4):0;$('#flow').setAttribute('opacity',fl);
 drops.forEach((e,i)=>{const q=((phase+i/5)%1);e.setAttribute('transform',`translate(${320+Math.sin(i*2.4)*9*cl(q*3)} ${lerp(250,478,q)})`);e.setAttribute('opacity',Math.min(1,q*6,(1-q)*6))});
 // the egg ripens in one ovary, pops out mid cycle, drifts along the tube and breaks down
 const ripe=v<6?0:v<14.5?cl((v-6)/8):0;$('#foll').setAttribute('r',(ripe*13).toFixed(1));$('#foll').setAttribute('opacity',ripe>.05?1:0);
 const out=cl((v-14.5)/.7),go=cl((v-15.2)/3),pt=tubeP.getPointAtLength(TL*go*.72);
 const ex=lerp(446,pt.x,out),ey=lerp(229,pt.y,out);$('#egg13').setAttribute('transform',`translate(${ex} ${ey})`);$('#egg13').setAttribute('opacity',v<14.5?0:1-cl((v-17)/1.4));
 if(d!==draw.d){draw.d=d;const i=PHA.findIndex(p=>d>=p[1]&&d<=p[2]),p=PHA[i];
  $('#cday').textContent='Day '+d;$('#cname').textContent=p[0];$('#cname').style.fill=p[3];
  const h=$('#hand');h.setAttribute('aria-valuenow',d);h.setAttribute('aria-valuetext',`Day ${d}, ${p[0]}`);
  if(i!==draw.i){draw.i=i;$('#cphase').textContent=p[0];$('#cphase').style.color=p[3];$('#cmsg').textContent=p[4];$('#cfeel').textContent=p[5];$('#cicon').innerHTML=ICON[i];$$('#phs [data-i]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i))}}}
let was=0;
function tick(n){const dt=Math.min(50,n-was||16);was=n;
 if(playing){t+=dt/1000*N/16;if(t>=play.end){t=wrap(play.end);stopPlay()}to=t}
 else{const gap=to-t;t=Math.abs(gap)<.02?to:t+gap*Math.min(1,dt/130)}
 const bleed=wrap(t)<6&&!calm;if(bleed)phase=(phase+dt/2600)%1;draw();
 const r=clk.getBoundingClientRect(),vis=r.bottom>0&&r.top<VH();
 raf=playing||Math.abs(to-t)>0||bleed&&vis?requestAnimationFrame(tick):0}
const wake=()=>{if(!raf){was=performance.now();raf=requestAnimationFrame(tick)}};
function set(day,jump){stopPlay();t=wrap(t);let g=wrap(day)-t;if(g>N/2)g-=N;if(g<-N/2)g+=N;to=t+g;if(calm||jump)t=to;wake()}
const play={end:0};
function stopPlay(){playing=false;$('#cplay').textContent='Play a whole cycle'}
$('#phs').innerHTML=PHA.map(([n,a,b,c],i)=>`<button type="button" data-i="${i}" style="--c:${c}">${n}<span style="font-weight:400">, ${i===2?'about 15':a+' to '+b}</span></button>`).join('')+'<button type="button" class="playc" id="cplay">Play a whole cycle</button>';
$$('#phs [data-i]').forEach(b=>b.addEventListener('click',()=>set([2,10,15,22][b.dataset.i])));
$('#cplay').addEventListener('click',()=>{if(playing){stopPlay();return}t=to=wrap(t);play.end=Math.ceil(t/1)+N;playing=true;$('#cplay').textContent='Pause';wake()});
let drag=false;
const fromEvt=e=>{const m=clk.getScreenCTM(),x=(e.clientX-m.e)/m.a-200,y=(e.clientY-m.f)/m.d-200;set(Math.floor(((Math.atan2(y,x)*180/Math.PI+90+360)%360)/360*N)+1)};
clk.addEventListener('pointerdown',e=>{if(!e.target.closest('.grab'))return;drag=true;fromEvt(e);$('#hand').focus({preventScroll:true});e.preventDefault();try{clk.setPointerCapture(e.pointerId)}catch(_){}});
clk.addEventListener('pointermove',e=>{if(drag)fromEvt(e)});
['pointerup','pointercancel'].forEach(k=>clk.addEventListener(k,()=>drag=false));
$('#hand').addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k)set(Math.round(to)+k);else if(e.key==='Home')set(1);else if(e.key==='End')set(N);else return;e.preventDefault();e.stopPropagation()});
new IntersectionObserver(es=>es[0].isIntersecting&&wake()).observe(clk);
draw();
targets.push(c=>{if(!c.querySelector('#clk'))return;const h=$('#hand').getBoundingClientRect();return onScreen(h)?{x:h.left+h.width/2,y:h.top+h.height/2,s:clk.getScreenCTM().a*44}:hide});
}
$('#halfpause').addEventListener('click',()=>{$('#stop').click();$('#halfpause').textContent='Saved. Page 14 next time.'});

/* ---------- between 11 and 12: one bump, two builds ---------- */
FX.same=(o,p)=>{const q=n=>cl(n),grow=back2(q(p/.12)),[L,Rr]=$$('#same12 .slot'),gap=Rr.offsetLeft-L.offsetLeft,go=eio(q((p-.47)/.2)),mix=q((p-.62)/.16),end=q((p-.8)/.14);
 [[L,1],[Rr,-1]].forEach(([f,s])=>{f.querySelector('.mor').style.transform=`translateX(${s*gap/2*(1-go)}px) scale(${.35+.65*grow})`;f.querySelector('.mor').style.opacity=q(p*14);
  f.querySelector('.m0').style.opacity=1-mix;f.querySelector('.m1').style.opacity=mix;f.querySelector('.m1').style.transform=`scale(${.8+.2*mix})`;f.querySelector('figcaption').style.opacity=q((p-.74)/.12)});
 $('.sameend').style.opacity=end;return p>.7?hide:null};
const back2=t=>1+3.2*(t-1)**3+2.2*(t-1)**2;

/* ---------- 14 weather ---------- */
FX.weather=(o,p)=>{const storm=cl(1-(p-.3)/.25),sun=eio(cl((p-.45)/.3));
 $('#sky').style.background=`linear-gradient(#2A2F3A,${storm>0?'#3B4250':'#5B4BA8'})`;$('#sky').style.opacity=cl(p*6)*(1-cl((p-.85)/.15));
 $('#rain').style.opacity=cl(p*5)*storm;$('#rain').style.backgroundPosition=`${p*400}px ${p*1600}px`;
 $('#sun14').style.transform=`scale(${sun})`;$('#wfill').style.opacity=cl((p-.84)/.16);
 if(sun>.1&&p<.84){const s=rectC($('#sun14'));return{x:s.x,y:s.y,s:18}}
 return p>=.84?hide:null};
$$('.wx').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b)))));

/* ---------- 15 tug ---------- */
const TUG=[['group chat',-1,-.6],['ads',1,-.5],['trends',-1,.55],['pushy people',1,.6]];
$('#tug').innerHTML=TUG.map(([t])=>`<span style="position:absolute;font-family:'Archivo Black';font-size:clamp(16px,2.2vw,26px);color:#00B3B3;white-space:nowrap;translate:-50% -50%">${t}</span>`).join('')+`<span id="youlbl" style="position:absolute;font-family:'Archivo Black';font-size:18px;color:#F4EDE1;translate:-50% 0">you</span>`;
const tugs=$$('#tug span:not(#youlbl)');
FX.tug=(o,p)=>{const w=vw(),h=VH(),cx=w>760?w*.7:w*.5,cy=w>760?h*.55:h*.7,R=Math.min(w,h)*(w>760?.26:.22);
 const pull=cl((p-.1)/.3)*(1-cl((p-.55)/.15)),t=p*30;
 let ox=0,oy=0;tugs.forEach((e,i)=>{const [,dx,dy]=TUG[i],f=Math.max(0,Math.sin(t+i*1.7));ox+=dx*f*pull*R*.18;oy+=dy*f*pull*R*.18;
  css(e,{left:cx+dx*R*(1+.1*f*pull)+'px',top:cy+dy*R*(1+.1*f*pull)+'px',opacity:cl(p*5)*(1-cl((p-.65)/.15)*.8)})});
 css($('#youlbl'),{left:cx+ox+'px',top:cy+oy+18+'px',opacity:cl(p*5)});
 if(p<.06)return null;
 return{x:cx+ox,y:cy+oy,s:p>.65?24:20}};

{
// spot the edits: each switch is one edit, 1 = on. The drawing is rebuilt from the five values.
const K=['skin','waist','arms','light','shots'],V={skin:1,waist:1,arms:1,light:1,shots:1},W={...V},svg=$('#dan'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SW=[['skin','Smooth skin',"Pimple, freckles, laugh lines, arm hair. All back, all standard issue."],['waist','Smaller waist','There goes the waist. Look at the door frame: it was bending too. Doors don\'t do that.'],['arms','Bigger muscles','Those arms took one thumb and four seconds.'],['light','Golden light','Sunset off. Hello bin. Hello seagull.'],['shots','Best of 47 shots','47 photos to get one serious face. This is the one Dan nearly deleted.']];
const L=(a,b,k)=>a+(b-a)*k,f=n=>n.toFixed(1),O='#141213',SK='#C98A5E';
svg.innerHTML=`<defs><linearGradient id="gold" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE14D"/><stop offset=".6" stop-color="#FF8A3D"/><stop offset="1" stop-color="#C2417A"/></linearGradient></defs>
<rect width="300" height="330" fill="#BFD3D6"/><rect y="286" width="300" height="44" fill="#D8C9A6"/><rect x="26" y="26" width="248" height="262" fill="#8FB6BA"/>${[56,86,214,244].map(x=>`<path d="M${x} 26 V288" stroke="#7DA5A9" stroke-width="2"/>`).join('')}
<rect id="dglow" width="300" height="330" fill="url(#gold)"/>
<path id="ddoor" fill="#2F6F78" stroke="${O}" stroke-width="4"/><g id="djunk"><path d="M30 246 h44 l-5 62 h-34z" fill="#3E5B3A" stroke="${O}" stroke-width="3"/><path d="M25 246 q27 -16 54 0z" fill="#587A50" stroke="${O}" stroke-width="3"/><path d="M44 236 l6 -14 10 2 2 12" fill="#F4EDE1" stroke="${O}" stroke-width="2.5"/>
<g transform="translate(248 268)"><path d="M-22 14 C-24 -4 -8 -12 4 -10 C6 -22 20 -24 22 -12 C24 0 14 14 0 16Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M-24 12 C-10 -2 2 0 6 6 C-4 14 -14 16 -24 12Z" fill="#8B9398" stroke="${O}" stroke-width="2.5"/><circle cx="13" cy="-13" r="2.2"/><path d="M4 -13 l-13 4 13 3z" fill="#FFB000" stroke="${O}" stroke-width="2"/><path d="M-4 16 v14 m-5 0 h8 M6 15 v15 m-5 0 h8" stroke="#D9822B" stroke-width="3"/></g></g><g id="dman"></g><rect id="dwash" width="300" height="330" fill="#FFB000"/>`;
function man(){const {skin,waist,arms,light,shots}=W,cx=150;
 const sw=L(45,57,arms),ww=L(45,27,waist),hw=L(43,38,waist),aw=L(20,33,arms),fw=L(16,23,arms),tilt=L(-7,0,shots);
 const T=`M${cx-22} 122 L${f(cx-sw+5)} 132 C${f(cx-sw+8)} 160 ${f(cx-ww-3)} 178 ${f(cx-ww)} 212 C${f(cx-ww-L(3,0,waist))} 232 ${f(cx-hw)} 240 ${f(cx-hw)} 262 L${f(cx+hw)} 262 C${f(cx+hw)} 240 ${f(cx+ww+L(3,0,waist))} 232 ${f(cx+ww)} 212 C${f(cx+ww+3)} 178 ${f(cx+sw-8)} 160 ${f(cx+sw-5)} 132 L${cx+22} 122 Q${cx} 150 ${cx-22} 122Z`;
 // left arm hangs with the chips, or sits on the hip; right arm lifts a chip, or hangs flexed
 const A=[[cx-sw+6,140],[L(cx-sw-10,cx-sw-22,shots),L(192,190,shots)],[L(cx-sw+4,cx-hw-2,shots),L(236,238,shots)]],B=[[cx+sw-6,140],[L(cx+sw+14,cx+sw+22,shots),L(186,190,shots)],[L(cx+sw+2,cx+hw+2,shots),L(134,238,shots)]];
 const arm=([a,b,c])=>{const p=q=>q.map(f).join(' ');return`<path d="M${p(a)} L${p(b)}" stroke="${O}" stroke-width="${f(aw+6)}"/><path d="M${p(b)} L${p(c)}" stroke="${O}" stroke-width="${f(fw+6)}"/><path d="M${p(a)} L${p(b)}" stroke="${SK}" stroke-width="${f(aw)}"/><path d="M${p(b)} L${p(c)}" stroke="${SK}" stroke-width="${f(fw)}"/>${arms>.3?`<path d="M${f(L(a[0],b[0],.3))} ${f(L(a[1],b[1],.75))} q${a[0]<cx?-6:6} 6 ${a[0]<cx?-2:2} 12" stroke="${O}" stroke-width="2" opacity="${f(arms)}"/>`:''}<g opacity="${f(1-skin)}" stroke="#5B3520" stroke-width="1.8">${[.2,.4,.6,.8].map(k=>`<path d="M${f(L(b[0],c[0],k)-3)} ${f(L(b[1],c[1],k))} l-3 5 M${f(L(b[0],c[0],k)+4)} ${f(L(b[1],c[1],k)+1)} l3 5"/>`).join('')}</g>`};
 const r=1-shots,cur=[[-34,48],[-36,28],[-26,10],[-10,0],[8,-1],[24,8],[35,26],[35,46]];
 const legs=`<path d="M${f(cx-hw-1)} 258 L${f(cx-hw-7)} 330 H${cx-5} L${cx} 290 L${cx+5} 330 H${f(cx+hw+7)} L${f(cx+hw+1)} 258Z" fill="#2B2D8C" stroke="${O}" stroke-width="3.5"/><path d="M${cx-4} 262 l-3 15 M${cx+4} 262 l3 15" stroke="#F4EDE1" stroke-width="2.5"/>`;
 const shut=`<path d="M129 70 q7 -8 14 0 M157 70 q7 -8 14 0" stroke-width="3.5"/><path d="M131 84 Q150 89 169 84 Q167 106 150 106 Q133 106 131 84Z" fill="#7A1F2E" stroke-width="3"/><path d="M135 87 Q150 91 165 87 L164 92 Q150 95 136 92Z" fill="#fff" stroke="none"/><path d="M128 60 q7 -5 14 -1 M158 59 q7 -4 14 1" stroke-width="3"/>`;
 const cool=`<path d="M127 61 l17 3 M173 61 l-17 3" stroke-width="4.5"/><path d="M129 71 h14 M157 71 h14" stroke-width="3"/><circle cx="137" cy="74" r="3" fill="${O}" stroke="none"/><circle cx="163" cy="74" r="3" fill="${O}" stroke="none"/><path d="M139 97 q12 1 20 -4" stroke-width="3.5"/>`;
 const bits=`<g opacity="${f(1-skin)}" stroke="none"><circle cx="131" cy="86" r="3.4" fill="#D8433B"/><circle cx="131" cy="85" r="1.2" fill="#F4EDE1"/>${[[143,80],[147,83],[155,80],[160,83],[165,79],[139,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#7A4526"/>`).join('')}<path d="M122 66 l-4 -3 M122 71 h-5 M178 66 l4 -3 M178 71 h5 M136 78 q5 3 9 1 M155 79 q5 2 9 -1" fill="none" stroke="#7A4526" stroke-width="1.8"/></g>`;
 return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${legs}${arm(A)}${arm(B)}<rect x="135" y="98" width="30" height="34" rx="8" fill="${SK}" stroke="${O}" stroke-width="3"/><path d="${T}" fill="#FF9EC4" stroke="${O}" stroke-width="3.5"/><path d="M${cx-19} 121 Q${cx} 145 ${cx+19} 121 L${cx+13} 116 H${cx-13}Z" fill="${SK}" stroke="none"/><path d="M${f(cx-ww+14)} 236 q${f(ww-14)} ${f(L(11,2,waist))} ${f(2*ww-28)} 0" stroke="${O}" stroke-width="2.2" opacity="${f(1-waist)}"/>
 <g transform="rotate(${f(tilt)} 150 110)"><circle cx="150" cy="38" r="26" fill="#2A1B17"/>${cur.map(([x,y])=>`<circle cx="${150+x*.92}" cy="${26+y}" r="13" fill="#2A1B17"/>`).join('')}<path d="M118 66 C118 42 182 42 182 66 C182 92 172 ${f(L(114,117,shots))} 150 ${f(L(114,117,shots))} C128 ${f(L(114,117,shots))} 118 92 118 66Z" fill="${SK}" stroke="${O}" stroke-width="3.5"/><path d="M119 58 Q135 40 150 48 Q165 40 181 58 Q172 34 150 34 Q128 34 119 58Z" fill="#2A1B17"/><path d="M150 74 q6 7 -1 10" stroke="${O}" stroke-width="2.4"/><g stroke="${O}" opacity="${f(cl(1-r*2))}">${cool}</g><g stroke="${O}" opacity="${f(cl(r*2-1))}">${shut}</g>${bits}</g>
 <g opacity="${f(r)}"><path d="M${f(B[2][0]-4)} ${f(B[2][1]-4)} l-7 -22" stroke="${O}" stroke-width="10"/><path d="M${f(B[2][0]-4)} ${f(B[2][1]-4)} l-7 -22" stroke="#FFD25A" stroke-width="5.5"/><g transform="translate(${f(A[2][0])} ${f(A[2][1]+6)})"><path d="M-14 -6 l-3 -16 M-4 -8 l0 -18 M6 -8 l5 -16 M12 -6 l9 -11" stroke="${O}" stroke-width="9"/><path d="M-14 -6 l-3 -16 M-4 -8 l0 -18 M6 -8 l5 -16 M12 -6 l9 -11" stroke="#FFD25A" stroke-width="5"/><path d="M-21 -8 H21 L15 20 H-15Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M-19 2 H19" stroke="#E8175D" stroke-width="4"/></g></g></g>`}
function draw(){const w=W.waist*17;
 $('#ddoor').setAttribute('d',`M92 288 V240 C92 226 ${f(92+w)} 224 ${f(92+w)} 208 C${f(92+w)} 190 92 188 92 172 V44 H208 V172 C208 188 ${f(208-w)} 190 ${f(208-w)} 208 C${f(208-w)} 224 208 226 208 240 V288Z`);
 $('#dglow').setAttribute('opacity',W.light*.85);$('#dwash').setAttribute('opacity',W.light*.2);$('#djunk').setAttribute('opacity',1-W.light);$('#dman').innerHTML=man()}
let raf=0;const step=()=>{let live=false;K.forEach(k=>{const g=V[k]-W[k];if(Math.abs(g)>.01&&!calm){W[k]+=g*.14;live=true}else W[k]=V[k]});draw();raf=live?requestAnimationFrame(step):0};
const left=()=>K.filter(k=>V[k]).length;
function sync(msg){$$('#sws button').forEach(b=>b.setAttribute('aria-checked',!!V[b.dataset.k]));const n=left();
 $('#dancap').textContent=n?'Woke up like this.':'Best chips of my life. Seagull got two.';$('#edall').textContent=n?'All off':'Put them all back';
 $('#spotsay').textContent=msg||(n?'':'');if(!raf)raf=requestAnimationFrame(step)}
const DONE="That's Dan. Same day, same beach. Which one would you rather share chips with?";
$('#sws').innerHTML=SW.map(([k,n])=>`<button type="button" role="switch" data-k="${k}" aria-checked="true"><span>${n}</span><i aria-hidden="true"></i></button>`).join('');
$$('#sws button').forEach((b,i)=>b.addEventListener('click',()=>{const k=b.dataset.k;V[k]=V[k]?0:1;sync(V[k]?'Back on. Easy, right? That\'s the trouble.':SW[i][2]+(left()?'':' '+DONE))}));
$('#edall').addEventListener('click',()=>{const to=left()?0:1;K.forEach(k=>V[k]=to);sync(to?'Five edits, all on. See them now?':DONE)});
draw();sync('Look at the door frame for a clue.');
}
const NO=[['no.','16px','italic'],['No.','34px','normal'],['NO.','clamp(56px,12vw,96px)','normal'],['YES!','clamp(60px,13vw,110px)','normal']];
$$('.nos button').forEach(b=>b.addEventListener('click',()=>{const [t,f,st]=NO[b.dataset.no-1],e=$('#nosay');e.textContent=t;css(e,{fontSize:f,fontStyle:st,color:b.dataset.no==4?'#FFE14D':''})}));

/* ---------- 16 freeze ---------- */
FX.freeze=(o,p)=>{const f=cl((p-.5)/.12);
 if(f>0){o.words.forEach(w=>{w.style.color='#8FD3FF';w.style.textShadow=`0 0 ${f*12}px rgba(143,211,255,.7)`});if(!o._fz)o._fz={x:D.x,y:D.y}}else{o.words.forEach(w=>{w.style.color='';w.style.textShadow=''});o._fz=null}
 $('#frost').style.opacity=f;const sn=$('#stillno');sn.style.opacity=cl((p-.62)*5);sn.querySelectorAll('.w').forEach(w=>{w.style.opacity=1;w.style.transform='none'});
 if(o._fz)return p>.86?hide:{x:o._fz.x,y:o._fz.y,s:14};
 return null};
let fT=[];
function drill(){fT.forEach(clearTimeout);fT=[];const box=$('#fdrill'),say=(h,d)=>fT.push(setTimeout(()=>box.innerHTML=h,d));
 document.body.classList.add('frozen');window.YB.freeze=true;
 for(let i=5;i>=1;i--)say(`<div><p style="margin:0">Freeze! Totally still.</p><div class="n">${i}</div></div>`,(5-i)*1000);
 say('<div><p style="margin:0">One long breath out…</p><div class="n">~</div></div>',5000);
 fT.push(setTimeout(()=>{document.body.classList.remove('frozen');window.YB.freeze=false},5000));
 say('<div><div class="n" style="font-size:34px">Wiggle a finger…</div></div>',9000);
 say('<div><div class="n" style="font-size:34px">…then your toes…</div></div>',11000);
 say('<div><div class="n" style="font-size:34px">…step sideways and shake it out!</div></div>',13000);
 say('<div><p>Unfrozen. Swap who calls it, and go again until it\'s boring.</p><button class="go" type="button" id="fgo" style="margin:0">Go again</button></div>',16000);
 fT.push(setTimeout(()=>$('#fgo').addEventListener('click',drill),16050))}
$('#fgo').addEventListener('click',drill);

/* ---------- 17 shame ---------- */
FX.shame=(o,p)=>{const g=eio(cl((p-.28)/.3)),s=eio(cl((p-.64)/.26)),sc=.3+g*.95-s*1.0;
 css($('#shameword'),{opacity:cl((p-.26)*6),transform:`translate(-50%,-50%) scale(${Math.max(.15,sc)})`,filter:`blur(${(1-s)*g*2}px)`});
 const lb=$('#shamelbl');lb.textContent=p<.62?'kept secret':'said out loud';lb.style.opacity=cl((p-.34)*5);
 return p>.3?hide:null};
$('#shgo').addEventListener('click',()=>{const b=$('#shbub');b.style.transition='none';b.style.transform='scale(1)';b.style.opacity=1;b.textContent=$('#shtext').value.trim()||'(said out loud)';void b.offsetWidth;b.style.transition='';b.style.transform='scale(.3)';b.style.opacity=.55;setTimeout(()=>$('#shgo').textContent='Smaller already. Say another?',2400)});

/* ---------- 18 pleasure ---------- */
FX.sunrise=(o,p)=>{const h=VH(),w=vw(),R=eio(cl((p-.5)/.5))*Math.hypot(w,h*1.2)*1.05;
 $('#sunfill').style.clipPath=`circle(${R}px at 50% ${h*1.2}px)`;
 if(p<.5)return null;return R>h*1.1?hide:{x:w/2,y:Math.max(80,h*1.2-R-12),s:16}};
const GOODS=['Sun on skin','A belly laugh','Dancing','A hug you wanted','Cold water on a hot day','Hot showers','A soft blanket','Music up loud','Fresh sheets','A big stretch','Floating in the sea','Being tickled, when you want it'];
const KEYG='ybhay-goods';let mine=[];try{mine=JSON.parse(localStorage.getItem(KEYG))||[]}catch(e){}
function goods(){$('#goods').innerHTML=[...GOODS,...mine].map(g=>`<button type="button" aria-pressed="false">${g.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])}</button>`).join('');$$('#goods button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed','true')))}
goods();
const addGood=()=>{const v=$('#goodadd').value.trim();if(!v)return;mine.push(v);try{localStorage.setItem(KEYG,JSON.stringify(mine))}catch(e){}$('#goodadd').value='';goods()};
$('#goodbtn').addEventListener('click',addGood);$('#goodadd').addEventListener('keydown',e=>{if(e.key==='Enter')addGood()});
let knocks=0;
$('#door').addEventListener('click',()=>{const on=++knocks%2===1,d=$('#door'),m=$('#doormsg');d.classList.toggle('open',on);$('#doorway').classList.toggle('open',on);d.setAttribute('aria-expanded',on);
 m.classList.remove('in');void m.offsetWidth;if(on)m.classList.add('in');
 m.innerHTML=on?'<strong>Knocking works. This is your space.</strong>A private space means you can feel safe, relaxed and expressive. Not tight, scared or worried. Not secret, not shameful. Just yours.':'Door closed again. Your space, your call.'});
targets.push(c=>{if(!c.querySelector('#door'))return;const r=$('#door').getBoundingClientRect();return onScreen(r)?{x:r.right-26,y:r.top+r.height*.52,s:12}:hide});

/* ---------- 19 slow road ---------- */
const STOPS=['Talking','Holding hands','Hugging','Kissing','Touching','Sex, much later'];
$('#roadstops').innerHTML=STOPS.map((s,i)=>`<span style="position:absolute;left:${2+i*19.2}%;translate:${i===0?'0':i===5?'-100%':'-50%'} 0;font-family:'Archivo Black';font-size:clamp(11px,1.5vw,18px);color:#B6F03C;white-space:nowrap;opacity:0">${s}</span>`).join('');
const rstops=$$('#roadstops span');
FX.road=(o,p)=>{const d=cl((p-.3)/.28),r=$('#roadsvg').getBoundingClientRect();
 $('#roadl').style.strokeDashoffset=1-d;rstops.forEach((s,i)=>s.style.opacity=cl(d*6-i));
 if(d<=0)return null;
 const t=cl((p-.6)/.34)*5,i=Math.floor(t),f=t-i,ff=f<.55?0:eio((f-.55)/.45),pos=Math.min(5,i+ff);
 const x=r.left+r.width*(.02+pos*.192),y=r.top+r.height/2-(f>=.55&&i<5?Math.sin(Math.PI*ff)*22:0);
 return{x,y,s:18}};
$('#road').innerHTML=STOPS.map((s,i)=>`<li><button type="button">${s}<small>stop ${i+1}</small></button></li>`).join('');
// the road itself, drawn to fit however tall the signs come out
const roadArt=()=>{const q=$('.road').getBoundingClientRect(),W=q.width,H=q.height;if(!W)return;const pts=$$('#road li').map((l,i)=>[W*(i%2?.2:.8),l.offsetTop+l.offsetHeight/2+$('#road').offsetTop]);
 let d=`M${W*.8} -20 L${pts[0]}`;for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[x,y]=pts[i],m=(b+y)/2;d+=` C${a} ${m+8} ${x} ${m-8} ${x} ${y}`}d+=` V${H+20}`;
 $('#roadart').setAttribute('viewBox',`0 0 ${W} ${H}`);$('#roadart').innerHTML=`<rect width="${W}" height="${H}" fill="#8FCB2B"/><path d="${d}" fill="none" stroke="#141213" stroke-width="58"/><path d="${d}" fill="none" stroke="#4A4446" stroke-width="50"/><path d="${d}" fill="none" stroke="#F4EDE1" stroke-width="4" stroke-dasharray="16 14"/>`};
new ResizeObserver(roadArt).observe($('.road'));
let stopI=-1;
function goStop(i,rushed){stopI=i;$$('#road button').forEach((b,j)=>{b.toggleAttribute('aria-current',j===i);if(j===i)b.setAttribute('aria-current','step');b.classList.toggle('past',j<i)});
 const box=$('#rcheck');box.style.background=rushed?'#D62D20':'#141213';
 box.innerHTML=rushed?`<p style="margin:0"><strong>Whoa. Skipped straight to "${STOPS[i]}".</strong> Skipping stops is a warning sign. That's pressure, and it can be unsafe. Go back, and talk to someone you trust.</p>`:`<p style="margin:0"><strong>${STOPS[i]}.</strong> Check your compass quietly: yes, no or not yet? Keep the answer to yourself. Any answer is fine, and it can change.</p>`;
 box.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{const m={Yes:'Good to know. That can change too.',No:'That\'s a full answer. You never need a reason.','Not yet':'That\'s your stop for now, and that\'s fine. Stops can be years apart.'};box.querySelector('.opts').outerHTML=`<p style="margin:8px 0 0">${m[b.textContent]}</p>`}))}
$$('#road button').forEach((b,i)=>b.addEventListener('click',()=>goStop(i)));
$('#rush').addEventListener('click',()=>goStop(5,true));
targets.push(c=>{if(!c.querySelector('#road'))return;const i=Math.max(0,stopI),b=$$('#road button')[i],r=b.getBoundingClientRect(),q=$('.road').getBoundingClientRect();return onScreen(r)?{x:q.left+q.width*(i%2?.2:.8),y:r.top+r.height/2,s:22}:hide});

/* ---------- 20 FRIES ---------- */
const FR={F:'Freely given. No pressure, no guilt trips, no "if you liked me you would".',R:'Reversible. You can change your mind at any time, even halfway through.',I:'Informed. You know what you\'re agreeing to.',E:'Enthusiastic. A clear, happy yes. Not silence, not "I guess".',S:'Specific. Yes to one thing isn\'t yes to everything.'};
let lastFry=null;
$$('#fries .fry').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');lastFry=b;const all=$$('#fries .fry[aria-pressed=true]').length===5;$('#frymsg').innerHTML=`<strong>${b.textContent}:</strong> ${FR[b.textContent]}`+(all?'<br><strong>All five: that\'s a real yes. Served hot.</strong>':'')}));
targets.push(c=>{if(!c.querySelector('#fries'))return;if(!lastFry)return hide;const r=lastFry.getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top-10,s:12}:hide});

/* ---------- 21 the race: a loose crowd that wanders, stalls and thins out ---------- */
{
const racer=$('#racer'),cv=document.createElement('canvas'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2;
css(cv,{position:'absolute',inset:0,width:'100%',height:'100%'});racer.append(cv);
const rnd=(a,b)=>a+Math.random()*(b-a),turnTo=(a,b)=>((b-a+Math.PI*3)%TAU)-Math.PI;
let S=[],W=0,H=0,last=0,one=null,wasP=1;
function start(w,h){
 const dpr=Math.min(2,devicePixelRatio||1);W=w;H=h;cv.width=w*dpr;cv.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);one=null;
 const n=w<900?48:76,z=Math.max(.95,Math.min(w,h*1.6)/980);
 S=Array.from({length:n},(_,i)=>{const r=Math.random(),far=still?Math.random():0;
  return{x:still?w*(.05+far*.62):-rnd(6,w*.24),y:h*(.6+rnd(-.1,.28)*(1-far*.5)),a:rnd(-.5,.5),v:w*rnd(.17,.27),k:z*rnd(.8,1.2),ph:rnd(0,TAU),beat:rnd(9,16),
   // most swim, some go round in circles, some keep stopping, some head off
   way:r<.6?'swim':r<.73?'ring':r<.88?'stall':'drift',spin:rnd(1.5,2.6)*(Math.random()<.5?-1:1),off:rnd(-.9,.9),w1:rnd(.5,1.3),w2:rnd(1.7,3),
   // when this one gives up, as a share of the race; about a third are still there at the end
   quit:i%3?rnd(.3,.95):2,al:0,turn:0,go:1}})}
function step(dt,T,eg,R,race,after){
 for(const f of S){
  const dx=eg.x-f.x,dy=eg.y-f.y,d=Math.hypot(dx,dy)||1,near=d<R*2.2;
  if(f===one){f.a+=turnTo(f.a,Math.atan2(dy,dx))*Math.min(1,dt*9);const v=Math.min(d*4,R*2.1);f.x+=dx/d*v*dt;f.y+=dy/d*v*dt;f.ph+=dt*13;f.turn*=.9;f.al=d<R*.16?Math.max(0,f.al-dt*6):1;continue}
  let want=Math.atan2(dy,dx)+Math.sin(T*f.w1+f.ph)*.55+Math.sin(T*f.w2+f.ph*2)*.3,go=1;
  if(f.way==='drift')want+=f.off*(1+race*1.6);
  if(f.way==='stall')go=.25+.75*cl(Math.sin(T*1.6+f.ph)*1.6+.5);
  if(f.x<W*.6&&f.y<H*.49)f.y+=(H*.49-f.y)*dt*5; // keep clear of the words
  if(after)want+=Math.PI*.8*(f.off<0?-1:1);
  let tr=f.way==='ring'&&!near?f.spin+Math.sin(T+f.ph)*.6:turnTo(f.a,want)*2.6;
  if(f.way==='ring'&&Math.sin(T*.7+f.ph)>.35)tr=turnTo(f.a,want)*2;
  for(const o of S)if(o!==f&&o.al>.2){const ox=f.x-o.x,oy=f.y-o.y,q=ox*ox+oy*oy,m=15*f.k;if(q<m*m&&q>0){const l=Math.sqrt(q),p=(m-l)/m;f.x+=ox/l*p*26*dt;f.y+=oy/l*p*26*dt;tr+=turnTo(f.a,Math.atan2(oy,ox))*p*1.6}}
  const gone=race>f.quit||after;if(gone)go*=.35;
  f.go+=(go-f.go)*Math.min(1,dt*4);f.turn+=(tr-f.turn)*Math.min(1,dt*6);f.a+=f.turn*dt;
  const v=f.v*f.go*(.86+.14*Math.sin(f.ph*2))*(near?.45:1);f.x+=Math.cos(f.a)*v*dt;f.y+=Math.sin(f.a)*v*dt;f.ph+=dt*f.beat*(.35+.65*f.go);
  // the egg is solid: they nose along the outside
  const ex=f.x-eg.x,ey=f.y-eg.y,e=Math.hypot(ex,ey)||1,rim=R+7*f.k;if(e<rim){f.x=eg.x+ex/e*rim;f.y=eg.y+ey/e*rim}
  f.al+=((gone?0:.95)-f.al)*Math.min(1,dt*(gone?1.5:4))}}
function swimmer(f){if(f.al<.02)return;
 const k=f.k,n=9,len=25*k;g.save();g.translate(f.x,f.y);g.rotate(f.a);g.globalAlpha=f.al;
 g.beginPath();g.moveTo(-3*k,0);for(let i=1;i<=n;i++){const u=i/n,amp=(.6+4.4*u)*k*(.4+.6*f.go);g.lineTo(-3*k-len*u,Math.sin(f.ph-u*5.2)*amp-Math.sin(f.ph)*.6*k-f.turn*u*u*5*k)}
 g.lineWidth=1.7*k;g.stroke();
 g.rotate(Math.sin(f.ph)*.09);g.beginPath();g.ellipse(0,0,4.9*k,3.3*k,0,0,TAU);g.fill();g.restore()}
FX.race=(o,p)=>{const w=vw(),h=VH(),egg=$('#egg'),box=racer.getBoundingClientRect(),R=egg.offsetWidth/2,ex=egg.offsetLeft+R,ey=egg.offsetTop+R,eg={x:ex,y:ey},now=performance.now();
 if(W!==w||H!==h||p<wasP-.05||!S.length)start(w,h);wasP=p;
 const race=cl((p-.2)/.54),after=p>.8,g1=cl((p-.82)/.14),T=now/1000;let dt=Math.min(.04,(now-last)/1000);last=now;
 // whoever happens to be at the egg when it opens, not the fastest or the strongest
 if(p>.7&&!one){const at=S.filter(f=>f.al>.3&&f.quit>1).sort((a,b)=>Math.abs(Math.hypot(a.x-ex,a.y-ey)-R)-Math.abs(Math.hypot(b.x-ex,b.y-ey)-R));one=at[Math.min(2,at.length-1)]||S[0]}
 if(still){S.forEach(f=>f.al=p>.12?(race>f.quit?.15:.95):0);if(one)Object.assign(one,{x:ex-R*.45,y:ey,a:0,al:1})}
 else if(p>.16)step(dt,T,eg,R,race,after);
 g.clearRect(0,0,w,h);g.fillStyle=g.strokeStyle='#F4EDE1';g.lineCap='round';g.lineJoin='round';
 // ripples run out through the egg once someone is in
 if(g1>0&&!still)for(let i=0;i<3;i++){const q=cl(g1*1.7-i*.3);if(q>0&&q<1){g.globalAlpha=(1-q)*.8;g.lineWidth=5*(1-q)+1;g.strokeStyle='#F4EDE1';g.beginPath();g.arc(ex,ey,R*(.25+q*1.5),0,TAU);g.stroke()}}
 // and it holds there, quietly pulsing, for as long as you want to look
 if(p>=.99&&!still){const q=(T*.32)%1;g.globalAlpha=(1-q)*.45;g.lineWidth=3;g.strokeStyle='#C9B6FF';g.beginPath();g.arc(ex,ey,R*(1.12+q*.9),0,TAU);g.stroke()}
 g.strokeStyle='#F4EDE1';S.forEach(swimmer);g.globalAlpha=1;
 const b=still?0:1,wb=n=>50+b*3.2*Math.sin(T*1.1+n)+b*g1*(1-g1)*14*Math.sin(T*9+n*2);
 egg.style.borderRadius=`${wb(0)}% ${100-wb(0)}% ${wb(2)}% ${100-wb(2)}% / ${wb(4)}% ${wb(1)}% ${100-wb(1)}% ${100-wb(4)}%`;
 egg.style.boxShadow=`0 0 0 ${R*.09}px rgba(201,182,255,.22),0 0 ${g1*80}px ${g1*20}px #C9B6FF`;egg.style.transform=`scale(${1+g1*.16})`;
 // the dot waits in the middle of the egg
 return{x:box.left+ex,y:box.top+ey,s:15+(still?0:Math.sin(T*2)*1.2)+g1*7+Math.sin(Math.PI*cl((p-.8)/.12))*14}};
}
{
// true scale: every month is drawn at the same zoom, PX pixels to a centimetre
const PX=38,O='#141213',g=(s,w=4)=>`<g fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const MON=[
 ['a poppy seed',.2,'2 mm',g(`<ellipse cx="110" cy="80" rx="30" ry="23" fill="#4A5878"/><path d="M92 72 q8 -6 16 0 t16 0 M96 86 q7 -5 14 0 t14 0" stroke="#93A0BD" stroke-width="2.5"/>`)],
 ['a raspberry',1.6,'1.6 cm',g(`${[[86,64],[110,58],[134,64],[78,84],[99,80],[121,80],[142,84],[88,103],[110,100],[132,103],[99,120],[121,120],[110,134]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#D81E5B"/><path d="M${x-5} ${y-6} q4 -3 7 0" stroke="#FF9EC4" stroke-width="2.5"/>`).join('')}<path d="M110 50 L84 38 L104 36 L110 18 L116 36 L136 38Z" fill="#2E8B57"/>`)],
 ['a lime',6.7,'About 7 cm',g(`<path d="M34 80 C46 74 52 40 110 36 C168 40 174 74 186 80 C174 88 168 122 110 126 C52 122 46 88 34 80Z" fill="#7BC62D"/><path d="M70 66 q14 -14 34 -15" stroke="#D3F29A" stroke-width="6"/><path d="M96 100 h1 M124 92 h1 M140 74 h1 M112 74 h1 M76 92 h1" stroke="#3E7A12"/>`)],
 ['a big banana',20.4,'About 20 cm',g(`<path d="M30 46 C44 108 118 136 188 92 L196 78 C190 74 184 76 180 78 C130 96 74 84 50 36 L48 22 L34 24Z" fill="#FFE14D"/><path d="M42 44 C66 96 124 112 184 86" stroke="#C99700" stroke-width="3"/><path d="M34 24 L48 22 L50 34 L32 40Z M188 92 l8 -14 -9 -2 -7 10z" fill="#5B3A1E"/>`)],
 ['a corn cob, husk and all',29,'About 29 cm',g(`<path d="M20 84 C60 40 140 36 202 78 C150 122 70 126 20 84Z" fill="#FFD000"/>${[80,100,120,140,160].map(x=>`<path d="M${x} ${60+Math.abs(x-115)*.1} V${104-Math.abs(x-115)*.12}" stroke="#C48A00" stroke-width="2.5"/>`).join('')}<path d="M74 72 H180 M72 88 H182" stroke="#C48A00" stroke-width="2.5"/><path d="M8 84 C36 40 84 38 118 50 C80 58 70 72 62 84 C72 100 90 112 122 116 C78 130 34 124 8 84Z" fill="#6FB23A"/><path d="M16 84 H62 M30 70 q22 -14 50 -16 M32 98 q22 14 52 16" stroke="#2F6B14" stroke-width="2.5"/>`)],
 ['a pineapple, leaves included',35.1,'About 35 cm',g(`<path d="M92 80 C80 60 50 40 18 40 C34 52 40 58 46 66 C32 64 20 66 6 76 C22 80 30 84 44 92 C34 98 26 106 20 120 C48 118 78 108 92 84Z" fill="#2E8B57"/><rect x="82" y="40" width="124" height="80" rx="40" fill="#F0A202"/><path d="M104 44 L160 118 M130 40 L186 112 M88 62 L128 119 M160 42 L200 94 M184 48 L132 119 M160 41 L100 112 M134 40 L86 96 M202 66 L160 119" stroke="#8A5300" stroke-width="2.5"/>`)],
 ['a bunch of celery',40.5,'About 40 cm',g(`<path d="M206 58 C160 52 130 60 92 56 L92 108 C130 104 160 112 206 104 C214 90 214 72 206 58Z" fill="#A6D36B"/><path d="M200 72 C160 66 126 72 92 70 M204 86 H92 M200 98 C160 94 126 96 92 96" stroke="#4E8A22" stroke-width="3"/>${[[70,52],[44,46],[62,82],[30,74],[70,108],[44,114],[20,98]].map(([x,y])=>`<path d="M${x+22} ${y} q-6 -20 -22 -16 q-20 -6 -22 12 q-14 12 2 20 q14 12 24 2 q18 0 18 -18z" fill="#4FA83D"/>`).join('')}`)],
 ['a cat, tail not included',46.3,'About 46 cm',g(`<path d="M196 92 C218 88 216 50 200 44" stroke-width="16"/><path d="M196 92 C218 88 216 50 200 44" stroke="#F0A202" stroke-width="9"/><path d="M52 74 C80 58 170 56 196 82 C212 104 200 126 184 126 H70 C52 124 44 96 52 74Z" fill="#F0A202"/><path d="M116 64 v16 M136 62 v18 M156 64 v16 M174 70 v14" stroke="#A65F00" stroke-width="5"/><path d="M22 56 L24 26 L42 42 H62 L80 26 L82 58 C86 88 72 100 52 100 C32 100 18 86 22 56Z" fill="#F0A202"/><path d="M36 64 q5 5 10 0 M58 64 q5 5 10 0 M52 74 v5 q-5 6 -10 2 M52 79 q5 6 10 2 M30 76 l-22 -4 M30 82 l-21 5 M74 76 l22 -4 M74 82 l21 5" stroke-width="3"/><path d="M80 126 q-14 -14 -28 0 M112 126 q-14 -14 -28 0" fill="#F4EDE1"/>`)],
 ['a long watermelon',51,'About 51 cm',g(`<ellipse cx="110" cy="82" rx="102" ry="50" fill="#3E9B45"/><path d="M12 72 q12 8 22 -2 t24 2 t24 -4 t24 4 t24 -4 t24 4 t24 -2 t26 2 M20 104 q14 6 24 -2 t26 4 t26 -2 t26 2 t26 -4 t26 2 t24 -4 M36 50 q14 6 24 -2 t26 2 t26 -4 t26 4 t24 -2 t20 4" stroke="#145A22" stroke-width="7"/>`)]];
let m=1;const stage=$('#mst'),big=$('#bigdot'),sec=big.closest('section');
function place(){const a=stage.getBoundingClientRect(),b=sec.getBoundingClientRect();css(big,{left:a.left-b.left+a.width*.27+'px',top:a.top-b.top+a.height*.5+'px'})}
function mon(){m=+$('#mon').value;const [t,cm,l,art]=MON[m-1];place();
 css(big,{width:cm*PX+'px',height:cm*PX+'px'});sec.dataset.bg=m>5?'#FF5A36':'#C9B6FF';
 $('#mm').textContent='Month '+m;$('#mart').innerHTML=art;$('#mtxt').innerHTML=`<b>${l}.</b> About as long as ${t}.`;$('#mon').setAttribute('aria-valuetext',`Month ${m}, ${l.toLowerCase()}, about as long as ${t}`)}
$('#mon').addEventListener('input',mon);mon();new ResizeObserver(place).observe(sec);
// the travelling dot lands here, then the page's own full-size dot takes over
targets.push(c=>{if(!c.querySelector('#bigdot'))return;const r=rectC(big);return onScreen(r.r)&&m<3?{x:r.x,y:r.y,s:Math.max(8,r.r.width)}:hide});
}

/* ---------- 22 clapper and the drill ---------- */
FX.clapper=(o,p)=>{const c=cl((p-.44)/.06);$('#clapt').style.transform=`rotate(${-28+28*c}deg)`;$('#clapn').textContent=c>=1?'(also fake)':'(edited)';
 $('#clapfill').style.opacity=cl((p-.85)/.15);
 if(c>0&&c<1){const r=$('#clapt').getBoundingClientRect();return{x:r.right-8,y:r.top+8,s:14}}
 return p>.85?hide:null};
{
// the drill, acted out: a normal video, a pop-up, close, breathe, tell. The pop-up only ever shows grey blocks.
const W=$('#drill22'),say=$('#d22say'),steps=$$('#three22 p'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,O='#141213';
const POSS=`<svg viewBox="0 0 320 170" aria-hidden="true"><rect width="320" height="170" fill="#22405C"/><circle cx="270" cy="34" r="16" fill="#F4EDE1"/><path d="M0 138 C80 124 220 150 320 130 V152 C220 170 80 146 0 158Z" fill="#6B4A2E" stroke="${O}" stroke-width="3"/><g stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M206 128 C250 120 262 150 240 160 C226 164 224 152 234 150" fill="none" stroke="#4B4340" stroke-width="11"/><path d="M120 134 C112 92 140 78 166 78 C200 78 220 106 210 134Z" fill="#9A8F88"/><path d="M142 134 C140 112 152 102 166 102 C182 102 190 114 190 134Z" fill="#E6DCD0"/><path d="M130 44 C116 18 134 6 146 26 M190 44 C204 18 186 6 174 26" fill="#F2B8B5"/><path d="M124 58 C124 34 142 24 160 24 C178 24 196 34 196 58 C196 80 176 94 160 94 C144 94 124 80 124 58Z" fill="#9A8F88"/><path d="M140 66 C140 56 180 56 180 66 C180 84 170 92 160 92 C150 92 140 84 140 66Z" fill="#E6DCD0"/><circle cx="143" cy="54" r="7" fill="${O}"/><circle cx="177" cy="54" r="7" fill="${O}"/><path d="M154 70 h12 l-6 7z" fill="#F08FA0"/><g class="chew"><path d="M152 83 q8 6 16 0" fill="none"/></g><path d="M176 116 C196 112 206 96 202 78 L210 76 C220 100 206 124 184 126Z" fill="#FFE14D"/><path d="M142 112 C152 122 166 124 178 120 M196 112 C192 120 188 122 180 122" fill="none" stroke="#6E645F" stroke-width="9"/></g><g fill="#fff"><circle cx="145.500" cy="51.500" r="2.2"/><circle cx="179.500" cy="51.500" r="2.2"/></g></svg>`;
const BLK=Array.from({length:40},(_,i)=>`<i style="background:${['#8d8d8d','#6f6f6f','#a5a5a5','#5c5c5c','#7d7d7d'][(i*7+(i>>3)*3)%5]}"></i>`).join('');
const people=()=>{const n=[1,2,3,4,5].map(i=>($('#g'+i).value||'').trim()).filter(Boolean).slice(0,5);return[...(n.length?n:['A parent','A grandparent','An aunt or uncle','A teacher']),'Kids Helpline']};
const WORDS=['Something popped up and I didn\'t like it.','I saw something weird online. Can we talk?','I looked at something and now I feel odd.'];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st=0,who='',words='',T=[];const later=(f,ms)=>T.push(setTimeout(f,ms));
const bar=t=>`<div class="tabs22"><span>${t}</span></div><div class="url22"><i></i><i></i><i></i><b>possum-videos</b></div>`;
function go(n){T.forEach(clearTimeout);T=[];st=n;const had=W.contains(document.activeElement);
 const base=bar('Possum eats banana')+`<div class="vid22${n===0?' play':''}">${POSS}`;
 const V=[
  base+'<div class="cap22">Possum eats banana, take 3</div></div>',
  base+`<div class="pop22" role="group" aria-label="Pop-up window"><div class="ph22"><span>Pop-up</span><button type="button" id="x22" aria-label="Close the pop-up">×</button></div><div class="blk22">${BLK}<b>NOPE</b></div></div></div>`,
  base+'<div class="br22"><div id="pb22"></div></div></div>',
  `<div class="chat22"><p class="to22">Who would you tell?</p><div class="ch22">${people().map(p=>`<button type="button" data-who="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`,
  `<div class="chat22"><p class="to22">To: ${esc(who)}</p><p style="margin:0">How would you start?</p><div class="ch22 col">${WORDS.map((w,i)=>`<button type="button" data-w="${i}">${w}</button>`).join('')}</div></div>`,
  `<div class="chat22"><p class="to22">To: ${esc(who)}</p><p class="me22">${words}</p><p class="them22">${who==='Kids Helpline'?'You can say it just like that. Call <a href="tel:1800551800">1800 55 1800</a>, free, any time.':'Thanks for telling me. You\'re not in trouble. Want to talk, or just sit here a bit?'}</p></div>`];
 W.innerHTML=V[n];W.dataset.st=n;
 say.innerHTML=['Just a possum and a banana. Lovely. Tap play and see what happens.','<b>Didn\'t ask for that.</b> Find the X and close it. Looked for a second first? That happens. Close it now.','<b>Closed.</b> One slow breath out. Curious, grossed out, tingly? All normal.','<b>Now tell someone.</b> Anyone on your list. It doesn\'t have to be the person next to you.','<b>Pick your first line,</b> or say your own out loud. You don\'t have to describe it.','<b>That\'s the drill.</b> If the first person doesn\'t help, tell the next one.'][n];
 const b=$('#d22go');b.hidden=n!==0&&n!==5;b.textContent=n===5?'Practise again':'Play';
 steps.forEach((s,i)=>s.classList.toggle('now',i===[-1,0,1,2,2,-1][n]));
 const f=W.querySelector('button');if(had||n===1&&document.activeElement===b||document.activeElement===document.body&&n>0)(f||(!b.hidden?b:null))?.focus({preventScroll:true});
 if(n===1)$('#x22').addEventListener('click',()=>go(2));
 if(n===2){requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('#pb22');if(e)e.style.transform='scale(.45)'}));later(()=>go(3),calm?3000:5600)}
 W.querySelectorAll('[data-who]').forEach(x=>x.addEventListener('click',()=>{who=x.dataset.who;go(4)}));
 W.querySelectorAll('[data-w]').forEach(x=>x.addEventListener('click',()=>{words=WORDS[x.dataset.w];go(5)}))}
$('#d22go').addEventListener('click',()=>{if(st===5){go(0);return}W.querySelector('.vid22').classList.add('on');$('#d22go').hidden=true;say.textContent='Chomp. Chomp. Chomp.';T.forEach(clearTimeout);T=[];later(()=>go(1),1700)});
go(0);
targets.push(c=>{if(!c.querySelector('#drill22'))return;const x=$('#x22');if(!x)return hide;const r=x.getBoundingClientRect();return onScreen(r)?{x:r.left-14,y:r.top+r.height/2,s:12}:hide});
}
const KG='ybhay-grownups';let gg={};try{gg=JSON.parse(localStorage.getItem(KG))||{}}catch(e){}
// the same five names show on the opening page, page 22 and in Help
const five=[1,2,3,4,5],showFive=()=>{const n=five.map(i=>(gg['g'+i]||'').trim()).filter(Boolean),p=$('#sosfive');p.hidden=!n.length;p.textContent='Your people: '+n.join(', ')+'.'};
five.forEach(i=>['t','g'].forEach(k=>{const e=$('#'+k+i);e.value=gg['g'+i]||'';e.addEventListener('input',()=>{gg['g'+i]=e.value;$('#'+(k==='t'?'g':'t')+i).value=e.value;showFive();try{localStorage.setItem(KG,JSON.stringify(gg))}catch(x){}})}));showFive();

/* ---------- 23 your turn, grown-up ---------- */
FX.swap=(o,p)=>{$$('#cups .st').forEach((s,i)=>s.style.strokeDashoffset=1-cl((p-.3-i*.05)/.3));$('#swapfill').style.opacity=cl((p-.84)/.16);
 if(p>.3&&p<.84){const r=$('#cups').getBoundingClientRect();return{x:r.left+r.width*.25,y:r.top+r.height*.5,s:12}}
 return p>=.84?hide:null};
const TQ=['What is sex?','Have you had sex?','What\'s a condom?','Is it normal to touch myself?','What\'s porn?','How did I get made?','Why do I feel weird about my body?','Can I ask you anything?'];
const FORM=['"Good question." Buys you time.','"Thanks for trusting me with this."','"What made you ask? What do you know?"','"Let\'s fill the gaps, or look it up together."','Answer only what was asked. Short, true. "That part\'s private" is a fine answer too.','"Does that answer it? How does it feel?"','"Any other questions?"','"I\'m here any time."'];
$('#qpick').innerHTML=TQ.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('');
$('#formula').innerHTML=FORM.map((f,i)=>`<li><button type="button" aria-pressed="false"><b>${i+1}</b><span>${f}</span></button></li>`).join('');
$$('#qpick button').forEach(b=>b.addEventListener('click',()=>{$$('#qpick button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tq').textContent=b.textContent;$$('#formula button').forEach(x=>x.setAttribute('aria-pressed','false'))}));
$$('#formula button').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');if($$('#formula button[aria-pressed=true]').length===8)$('#tq').textContent='Nailed it. Pick another, or swap: grown-up asks, kid tries the formula.'}));
targets.push(c=>{if(!c.querySelector('#formula'))return;const n=$$('#formula button').find(b=>b.getAttribute('aria-pressed')!=='true');if(!n)return hide;const r=n.getBoundingClientRect();return onScreen(r)?{x:r.left-12,y:r.top+r.height/2,s:12}:hide});

/* ---------- 24 completion ---------- */
FX.callback=(o,p)=>{const t=$('#cbtitle');t.style.opacity=cl((p-.42)*4);
 if(p>.55){const s=t.querySelector('.stop2').getBoundingClientRect(),fs=parseFloat(getComputedStyle(t).fontSize);return{x:s.left+s.width*.5,y:s.bottom-fs*.2,s:fs*.19}}
 return null};
const VOWS=['My body has a yes.','All of it is mine.','My feelings are information. I choose what to do.','My boundary bubble is my choice.','Pleasure is mine, and private.','My no stops everything.','My body is worth celebrating. All of it.'];
$('#vows').innerHTML=VOWS.map(v=>`<li><button type="button" aria-pressed="false">${v}</button></li>`).join('');
$$('#vows button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed','true')));
$$('#say24 button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed','true')));
$('#clapbig').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 for(let i=0;i<46;i++){const d=document.createElement('i');d.className='conf';const a=Math.random()*Math.PI*2,v=120+Math.random()*320,cols=['#FF5A36','#FFE14D','#9EE6C9','#2B2D8C','#FF8FC7','#00A86B'];css(d,{left:cx+'px',top:cy+'px',background:cols[i%6]});document.body.append(d);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){setTimeout(()=>d.remove(),400);continue}
  d.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v+200}px)`,opacity:0}],{duration:1400+Math.random()*600,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>d.remove()}
 $('#donemsg').textContent='Feel the buzz? Done. Enjoy.'});
targets.push(c=>{if(!c.querySelector('#clapbig'))return;const r=$('#clapbig').getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top+r.height/2,s:r.width*.18}:hide});

/* the notes section is gone, so clear anything saved in it */
try{['n1','n2'].forEach(k=>localStorage.removeItem('ybhay-'+k))}catch(e){}
$('#tostart').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
}
