// Pages 9 to 27: scene changes (FX) and page activities. Uses the helpers app.js puts on window.YB.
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

/* ---------- 12 life loop ---------- */
const STAGES=['baby','kid','puberty','adult','maybe babies','elder'];
// a fat yellow arrow from one point to another, for "you are here"
const ARROW=(x,y,X,Y,k)=>{const n=Math.hypot(X-x,Y-y);return`<path transform="translate(${x} ${y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})" d="M0 ${-6*k} H${n-26*k} V${-19*k} L${n} 0 L${n-26*k} ${19*k} V${6*k} H0Z"/>`};
const loopL=$('#loopl'),loopC=$('#loopc'),loopSvg=$('#loopsvg');
loopL.innerHTML=STAGES.map((s,i)=>{const a=(i*60-90)*Math.PI/180,x=Math.cos(a)*188,y=Math.sin(a)*188;return`<text x="${x}" y="${y+6}" text-anchor="${Math.abs(x)<10?'middle':x>0?'start':'end'}" font-family="Archivo Black" font-size="26" fill="#F4EDE1" opacity="0">${s}</text>`}).join('')+`<g id="youhere" opacity="0"><text x="-22" y="-34" text-anchor="middle">you are</text><text x="-22" y="10" text-anchor="middle">here</text>${ARROW(38,16,108,62,1)}</g>`;
const loopTxt=[...loopL.querySelectorAll('text')];
FX.loop=(o,p)=>{
 const d=cl((p-.06)/.42);loopC.style.strokeDashoffset=942*(1-d);
 loopTxt.slice(0,6).forEach((t,i)=>t.setAttribute('opacity',cl(d*6-i)));
 const back2=cl((p-.52)/.2),ang=(-90+360*d+(back2>0?-(360-120)*eio(back2):0))*Math.PI/180;
 {const a=cl((p-.7)/.05),g=$('#youhere');g.setAttribute('opacity',cl(a*2));g.setAttribute('transform',`translate(${130*(1-pop(a))*.6} ${75*(1-pop(a))*.6}) scale(${.4+.6*pop(a)})`)}
 $('#loopfill').style.opacity=cl((p-.84)/.16);
 const pt=svgPt(loopSvg,Math.cos(ang)*150+200,Math.sin(ang)*150+200);
 if(p>.95)return hide;
 return d>0?{...pt,s:p>.7?loopSvg.getBoundingClientRect().width*.095:16}:null};
const CRIT={You:[STAGES,"You're here: puberty. And you're the only one on this list who gets CHOICE about what comes next."],Sunflower:[['seed','sprout','bud','flower','new seeds','wilts'],"A sunflower runs its whole loop in about one summer."],Salmon:[['egg','baby fish','off to sea','grown up','swims home','new eggs'],"Salmon swim all the way back to the river they hatched in."],Puppy:[['newborn','puppy','teen dog','adult','maybe puppies','old dog'],"Dogs hit their puberty at around six months to a year old."]};
let lapT=0,lapS=0;const l9=$('#loop9l'),l9s=$('#loop9');
function drawLoop(k){const [st,msg]=CRIT[k],art=(window.YBloop||{})[k];l9.innerHTML=st.map((s,i)=>{const a=(i*60-90)*Math.PI/180,x=Math.cos(a)*120,y=Math.sin(a)*120,mid=Math.abs(x)<10;return`<circle cx="${x}" cy="${y}" r="35" fill="${i===2?'#FFE14D':'#F4EDE1'}"/><g transform="translate(${x} ${y})" fill="none" stroke="#141213" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${art?art[i]:''}</g><text x="${mid?0:x+(x>0?42:-42)}" y="${mid?(y<0?y-44:y+60):y+9}" text-anchor="${mid?'middle':x>0?'start':'end'}" font-family="Archivo Black" font-size="25" fill="#F4EDE1">${s}</text>`}).join('')+(k==='You'?`<g class="yh"><text x="-16" y="-20" text-anchor="middle">you are</text><text x="-16" y="7" text-anchor="middle">here</text>${ARROW(22,11,56,31,.62)}</g>`:'');$('#critmsg').textContent=msg}
$$('#crit button').forEach(b=>b.addEventListener('click',()=>{$$('#crit button').forEach(x=>x.setAttribute('aria-pressed',x===b));lapT=0;drawLoop(b.textContent)}));drawLoop('You');
// the dot runs once round the dotted line, slipping behind each stage, then rests on the line just before the yellow one. Picking another loop sends it round again
targets.push(c=>{if(!c.querySelector('#loop9'))return;const now=performance.now(),box=l9s.getBoundingClientRect();if(now-lapS>400||c.classList.contains('thinking')||box.top>VH()*.8||box.bottom<VH()*.2)lapT=0;lapS=now;if(!lapT)lapT=now;
 const LAP=6500,q=cl((now-lapT)/LAP),d=q<1?450*(q<.92?q*1.04:1-(1-q)**2*6.7):450,a=(d-90)*Math.PI/180,pt=svgPt(l9s,Math.cos(a)*120+352,Math.sin(a)*120+206),off=Math.abs((d+30)%60-30),k=box.width/704;
 return{...pt,s:12*cl((off-14)/6)*Math.max(1,k*1.2),hop:q<1?0:undefined}});

/* ---------- before 12: a tangle that turns out to be a loop ---------- */
{const path=$('#tangle path'),N=160,PTS=Array.from({length:N+1},(_,i)=>{const t=i/N*2*Math.PI,a=t-Math.PI/2;
 // the tangled version starts and ends where the circle does
 const k=Math.sin(t/2);return[[Math.cos(a)*150,Math.sin(a)*150],[Math.sin(t*5+.4)*125*k+Math.sin(t*11)*50*k,-150*(1-k)+(Math.cos(t*4+1)*115+Math.sin(t*13)*45)*k]]});
FX.untangle=(o,p)=>{const d=cl((p-.04)/.4),u=eio(cl((p-.5)/.34)),pt=PTS.map(([c,s])=>[s[0]+(c[0]-s[0])*u,s[1]+(c[1]-s[1])*u]);
 path.setAttribute('d','M'+pt.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'));path.style.strokeDashoffset=1-d;
 if(d<=0)return null;const L=path.getTotalLength(),q=path.getPointAtLength(L*d),m=path.getScreenCTM();return{x:q.x*m.a+m.e,y:q.y*m.d+m.f,s:13}}}

/* ---------- 13 lights on ---------- */
const SW10=['hair','sweat','moods','voice','crushes'];
$('#sw10').innerHTML=SW10.map(s=>`<div class="lt" style="border:3px solid #F4EDE1;border-radius:14px;padding:10px 14px;font-family:'Archivo Black';font-size:clamp(14px,2vw,20px);color:#F4EDE1;transition:background .3s,box-shadow .3s,color .3s">${s}</div>`).join('');
const lts=$$('#sw10 .lt');
FX.lights=(o,p)=>{const l=cl((p-.34)/.4)*SW10.length;
 lts.forEach((e,i)=>{const on=l>i;css(e,{background:on?'#FFF3B0':'transparent',color:on?'#141213':'#F4EDE1',boxShadow:on?'0 0 14px #FFE88A,0 0 48px #FFC83D':'none'})});
 $('#lightfill').style.opacity=cl((p-.82)/.18);
 if(l>0&&l<SW10.length+.3){const e=lts[Math.min(SW10.length-1,Math.floor(l))],r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top-14,s:14}}
 return p>.82?hide:null};
const BOARD=[['Height','A growth spurt. Hands and feet often go first, so you might trip over yourself for a while.'],['Chest','Breasts start as a small, sore bump, often one side first. One bigger than the other is common, and it often evens out. They come in all sizes and shapes, and yours will do their own thing. Plenty of boys get a bit of swelling for a while too.'],['Skin','Pimples. Nearly everyone. Gentle wash, hands off, and see a GP if they hurt or get you down.'],['Discharge','Clear or whitish stuff in your undies. It is how a vagina keeps itself clean. See a GP if it itches, hurts or smells strong.'],['Hair','New hair arrives: armpits, pubic area, legs. Maybe face and chest. It\'s fine right where it is. Braid it if you must.'],['Sweat','More sweat, and it smells stronger. Daily wash and deodorant. Done.'],['Moods','Big feelings, fast. Partly hormones, partly sleep and life. Down for more than two weeks? Tell someone.'],['Voice','Voices drop and sometimes crack mid-sentence. It settles. See page 18.'],['Crushes','New fizzy feelings for people. Your body practising. See page 8.'],['Periods','Blood leaves the uterus about once a month. Pads, period undies or a cup. See page 16.'],['Erections','Penises get hard on their own, often, and at any time. Normal. It doesn\'t mean you want something. See page 18.'],['Wet dreams','Semen comes out during sleep. Change the sheets, carry on.']];
$('#board').innerHTML=BOARD.map(([n])=>`<button class="sw" type="button" aria-pressed="false"><i></i>${n}</button>`).join('');
let lastSw=null;
$$('#board .sw').forEach((b,i)=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);lastSw=on?b:null;$('#swinfo').innerHTML=on?`<strong>${BOARD[i][0]}: on.</strong> ${BOARD[i][1]}`:'Off again. Bodies switch things on in their own order.';const k=$$('#board .sw[aria-pressed=true]').length;if(k===BOARD.length)$('#swinfo').innerHTML+=' <br><strong>All twelve on.</strong> Nobody gets them all at the same time.'}));
targets.push(c=>{if(!c.querySelector('#board'))return;if(!lastSw)return hide;const r=lastSw.getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top+12,s:12}:hide});
let hbT=null;
$('#hbgo').addEventListener('click',()=>{clearInterval(hbT);let n=15;$('#hbclock').textContent=n;$('#hbgo').textContent='Counting…';hbT=setInterval(()=>{n--;$('#hbclock').textContent=n;if(n<=0){clearInterval(hbT);$('#hbclock').textContent='Stop!';$('#hbgo').textContent='Start 15 seconds again'}},1000)});
const hbCalc=()=>{const a=+$('#hb1').value,b=+$('#hb2').value;if(!a)return;$('#hbout').textContent=`Resting: about ${a*4} beats a minute.`+(b?` After star jumps: about ${b*4}. Check again in a minute and watch it drift back down.`:'')};
['#hb1','#hb2'].forEach(s=>$(s).addEventListener('input',hbCalc));

/* ---------- 15 strike: slang to real words ---------- */
const SWAPS=[['front bottom','vulva'],['willy','penis'],['balls','testicles'],['down there','the real names']];
$('#swaps').innerHTML=SWAPS.map(([a,b])=>`<div class="swp"><s>${a}</s><b>${b}</b></div>`).join('');
const swps=$$('#swaps .swp');
FX.strike=(o,p)=>{const k0=cl((p-.48)/.4)*SWAPS.length;let tgt=null;
 swps.forEach((r,i)=>{const k=k0-i,s=r.querySelector('s'),b=r.querySelector('b');s.style.setProperty('--k',cl(k*2)*100+'%');b.style.opacity=cl(k*2-1);b.style.transform=`translateY(${(1-cl(k*2-1))*10}px)`;
  if(k>0&&k<1){const rr=s.getBoundingClientRect();tgt={x:rr.left+rr.width*cl(k*2),y:rr.top+rr.height*.55,s:12}}});
 return tgt||(k0>0?hide:null)};

/* ---------- 15 and 17 body maps ---------- */
const both=a=>a.concat(a.map(([x,y,w,h])=>[640-x,y,w,h])),BACK={Shoulders:[[411,150,64,36],[244,125,62,18]],Bottom:[[411,290,50,34]],Anus:[[411,301,12,14]]},
 ZONES={f:{
  body:{Breasts:[[244,188,44,28]],Nipples:[[223,190,12,12],[264,190,12,12]],'Belly button':[[244,238,20,20]],'Pubic hair':[[244,286,24,16]],Vulva:[[243,302,16,14]],...BACK},
  out:{'Mons pubis':[[320,119,78,50]],'Clitoral hood':[[320,189,22,20]],'Inner labia':[[292,274,24,92],[350,274,24,92]],'Outer labia':[[262,283,20,110],[381,283,20,110],[321,393,46,16]],Perineum:[[320,424,50,20]],Clitoris:[[321,217,20,14]],Urethra:[[321,260,18,18]],Vagina:[[321,323,20,36]],Anus:[[321,457,24,24]]},
  in:{'Fallopian tube':both([[247,128,36,27],[203,121,36,24],[166,157,22,42],[172,215,22,35]]),Ovary:both([[200,240,38,20]]),Cervix:[[320,328,34,20]],Uterus:[[320,185,62,58],[320,265,42,62]],Lining:[[320,200,40,42],[320,275,14,70]],Vagina:[[320,420,42,75]]}},
 m:{
  body:{Nipples:[[224,178,12,12],[264,178,12,12]],'Belly button':[[244,238,20,20]],'Pubic hair':[[243,284,24,14]],Penis:[[245,303,10,15]],Scrotum:[[244,311,19,17]],...BACK},
  out:{'Pubic area':[[320,145,85,55]],Foreskin:[[320,272,34,14]],Testicle:[[279,371,28,36],[363,344,28,36]],Shaft:[[320,204,34,56]],Glans:[[320,302,34,24]],Urethra:[[320,314,14,14]],Scrotum:[[276,330,42,88],[364,330,42,88]]},
  in:{'Vas deferens':both([[216,232,20,120],[247,118,30,22]]),Epididymis:both([[232,398,18,46]]),Testicle:[[257,400,27,40],[384,390,27,40]],Bladder:[[320,146,54,50]],Prostate:[[320,222,36,24]],Urethra:[[320,310,14,125]]}}};
['f','m'].forEach(k=>{
 const wrap=$('#map'+k),svgs=[...wrap.querySelectorAll('svg')];
 const V=['body','out','in','vary'],show=i=>svgs.forEach((s,j)=>s.style.display=j===i?'block':'none');show(0);wrap.dataset.v='body';
 // the ring on the whole body dives in to the closer view
 wrap.querySelector('.dive').addEventListener('click',()=>{if(!wrap.classList.contains('hide'))$(`.tabs[data-map=${k}] [data-v=out]`).click()});
 $$(`.tabs[data-map=${k}] button`).forEach(b=>b.addEventListener('click',()=>{$$(`.tabs[data-map=${k}] button`).forEach(x=>x.setAttribute('aria-pressed',x===b));const cv=b.dataset.v==='clit';const vy=b.dataset.v==='vary';$('#varynote'+k).hidden=!vy;$('#small'+k).hidden=vy;if(k==='f'){$('#clitpane').hidden=!cv;wrap.style.display=cv?'none':'';if(cv){$('.game[data-game=f]').style.display='none';window.YB.clitOpen();return}}show(V.indexOf(b.dataset.v));const nl=b.dataset.v==='vary';wrap.dataset.v=b.dataset.v;$(`.game[data-game=${k}]`).style.display=nl?'none':'';wrap.querySelector('.lblsw').hidden=nl;pick()}));
// one state: labels off means the game is on. The switch on the drawing and the button under it both flip it
 const g=$(`.game[data-game=${k}]`),sw=wrap.querySelector('.lblsw'),word=g.querySelector('.gword'),bh=g.querySelector('[data-act=hide]'),bs=g.querySelector('[data-act=show]'),bn=g.querySelector('[data-act=next]'),ask=word.textContent;
 const gb=g.querySelector('.fb');let cur=null,got=false;
 const vis=()=>svgs.find(s=>s.style.display!=='none');
 function pick(){if(!wrap.classList.contains('hide'))return;const all=[...vis().querySelectorAll('.term')],terms=all.length>1?all.filter(t=>t!==cur):all;if(!terms.length)return;cur=terms[Math.floor(Math.random()*terms.length)];word.innerHTML='<span>Find:</span> ';word.append(cur.textContent);wrap._t=null;got=false;gb.hidden=true;svgs.forEach(s=>s.querySelectorAll('.term,.msub').forEach(t=>t.style.opacity=''))}
 function labels(on){gb.hidden=true;wrap.classList.toggle('hide',!on);sw.setAttribute('aria-checked',on);g.classList.toggle('on',!on);bh.hidden=!on;bs.hidden=bn.hidden=on;if(on){word.textContent=ask;wrap._t=null}else pick()}
 sw.addEventListener('click',()=>labels(wrap.classList.contains('hide')));
 bh.addEventListener('click',()=>{labels(false);bn.focus({preventScroll:true})});
 bs.addEventListener('click',()=>{if(!cur)return;cur.style.opacity=1;cur.classList.remove('flash');void cur.getBBox();cur.classList.add('flash');wrap._t=cur;setTimeout(()=>{cur&&(cur.style.opacity='')},2600)});
 bn.addEventListener('click',pick);
 // tap the drawing to answer. Each part is a few ovals [x,y,rx,ry]; a miss says what you did tap
 svgs.forEach((s,vi)=>{const Z=ZONES[k][V[vi]];if(!Z)return;s.addEventListener('click',e=>{if(!cur||got||!wrap.classList.contains('hide'))return;
  const m=s.getScreenCTM(),x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d,name=cur.textContent,on=n=>(Z[n]||[]).filter(([a,b,c,d])=>((x-a)/c)**2+((y-b)/d)**2<=1).map(z=>z[2]*z[3]);
  gb.hidden=false;if(on(name).length){got=true;const sub=cur.nextElementSibling;cur.style.opacity=1;if(sub&&sub.matches('.msub'))sub.style.opacity=1;wrap._t=cur;return YB.bar(gb,true,`${name}${sub&&sub.matches('.msub')?`: ${sub.textContent}`:''}.`)}
  const hit=Object.keys(Z).map(n=>[n,Math.min(...on(n))]).filter(h=>isFinite(h[1])).sort((a,b)=>a[1]-b[1])[0];YB.bar(gb,false,hit?`That spot is: ${hit[0].toLowerCase()}.`:'')})});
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
sh.innerHTML=SHARE.map(([n])=>`<button type="button" aria-pressed="false">${n}</button>`).join('')+'<p id="sharemsg" class="fb" aria-live="polite"></p>';
$$('#share12 button').forEach((b,i)=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');YB.mark(b,!!SHARE[i][1]);YB.bar($('#sharemsg'),!!SHARE[i][1],`${SHARE[i][0]}: ${SHARE[i][1]?'on both maps.':'only on one map.'}`)}));

/* ---------- 16 periods ---------- */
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
 ['Wait',17,29,'#8FD3FF','The lining stays thick for about two weeks, in case a fertilised egg turns up. None this time, so soon it will leave, and round we go again.','feeling tired, touchy or teary, or sore breasts, in the week or two before the next period.']];
// rest and warmth, energy sprouting, sunny, slowing down
const ICON=['<path d="M-9 -27 H9 V-17 Q26 -14 26 2 V20 Q26 31 14 31 H-14 Q-26 31 -26 20 V2 Q-26 -14 -9 -17Z" fill="#FF5C8A"/><path d="M-12 -28 H12" stroke-width="9"/><path d="M0 20 C-20 6 -9 -8 0 2 C9 -8 20 6 0 20Z" fill="#F4EDE1" stroke-width="3"/>',
 '<path d="M0 30 V-4" stroke="#9EE6C9" stroke-width="7"/><path d="M0 0 C-4 -20 -20 -26 -34 -22 C-32 -6 -18 4 0 0Z M0 -8 C4 -28 20 -34 34 -30 C32 -14 18 -4 0 -8Z" fill="#9EE6C9"/><path d="M-26 31 H26" stroke="#9EE6C9" stroke-width="7"/>',
 '<g stroke="#FFE14D" stroke-width="7">'+[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a})" d="M0 -24 V-32"/>`).join('')+'</g><circle r="17" fill="#FFE14D"/>',
 '<path d="M8 -30 A30 30 0 1 0 28 14 A24 24 0 0 1 8 -30Z" fill="#8FD3FF"/>'];
const GONE='No sperm? The egg breaks down in about a day, and your body reabsorbs it.';
const clk=$('#clk'),womb=$('#womb'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=148,ang=t=>((t-1)/N*360-90)*Math.PI/180,pol=(t,r)=>[200+Math.cos(ang(t))*r,200+Math.sin(ang(t))*r];
const arcP=(a,b,r)=>{const [x,y]=pol(a,r),[u,v]=pol(b,r);return`M${x} ${y} A${r} ${r} 0 ${(b-a)/N>.5?1:0} 1 ${u} ${v}`};
const G=.18; // gap between arcs, in days
clk.innerHTML=PHA.map(([n,a,b,c],i)=>`<path d="${arcP(a+G,b+1-G,R)}" fill="none" stroke="${c}" stroke-width="44" data-p="${i}" class="seg"/>`).join('')
 +Array.from({length:N},(_,i)=>{const [x,y]=pol(i+1.5,R);return`<text x="${x}" y="${y+5}" font-size="14" style="fill:#141213">${i+1}</text>`}).join('')
 +`<text id="cday" x="200" y="172" font-size="40"></text><text id="cname" x="200" y="204" font-size="24"></text><g id="cicon" transform="translate(200 258)" fill="none" stroke="#141213" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></g>`
 +`<circle class="grab" cx="200" cy="200" r="${R}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="80" pointer-events="stroke"/>`
 +`<g class="hand grab" id="hand" tabindex="0" role="slider" aria-label="Day of the cycle" aria-valuemin="1" aria-valuemax="${N}"><circle r="28" fill="#000" fill-opacity="0"/><circle class="foc" r="27" fill="none" stroke="transparent" stroke-width="3"/><circle r="19" fill="none" stroke="#F4EDE1" stroke-width="5"/></g>`;

/* same drawing style as Inside on page 15 */
const TUBE='M366 150 C394 118 440 100 466 124 C482 140 480 160 470 176',O='#141213';
// the fringe reaches over the ovary; its outer finger touches it, and a ligament ties the ovary to the uterus
const side=(f)=>`<g${f?' transform="matrix(-1 0 0 1 640 0)"':''}><path d="M364 236 Q394 230 420 232" fill="none" stroke="#141213" stroke-width="13" stroke-linecap="round"/><path d="M364 236 Q394 230 420 232" fill="none" stroke="#C9727F" stroke-width="7.5" stroke-linecap="round"/><path d="${TUBE}" fill="none" stroke="${O}" stroke-width="25" stroke-linecap="round"/><ellipse cx="446" cy="234" rx="31" ry="22" fill="#F4E3C8" stroke="${O}" stroke-width="3"/>${[[430,228,4],[458,226,4.5],[436,244,3.5],[461,241,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E8B84A" stroke="${O}" stroke-width="1.4"/>`).join('')}<path d="M466 164 C460 184 437 194 421 211 C416 219 426 225 431 218 L444 204 L436 220 C433 230 445 232 447 223 L454 206 L451 224 C451 234 463 234 463 224 L466 206 L468 224 C470 233 481 231 480 221 L478 206 L480 238 C482 248 493 246 493 235 C495 208 491 186 484 162" fill="#E58F93" stroke="#141213" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="${TUBE}" fill="none" stroke="#E58F93" stroke-width="19" stroke-linecap="round"/></g>`;
const CAV='M320 146 C332 146 350 146 360 150 C370 154 371 164 367 178 C362 198 346 222 338 244 C331 264 327 288 326 310 L325 340 L315 340 L314 310 C313 288 309 264 302 244 C294 222 278 198 273 178 C269 164 270 154 280 150 C290 146 308 146 320 146Z';
womb.innerHTML=`<defs><clipPath id="cavc"><path d="${CAV}"/></clipPath><clipPath id="linc"><rect x="240" y="100" width="160" height="196"/></clipPath></defs>${side(1)}${side(0)}
<path d="M346 318 C355 323 349 335 350 350 L351 410 L354 468 C355 481 361 483 356 486 C350 490 332 490 320 490 C308 490 290 490 284 486 C278 483 285 481 286 468 L289 410 L290 350 C291 335 285 323 294 318Z" fill="#F7C6C2" stroke="${O}" stroke-width="3"/>
<path d="M320 122 C333 122 350 123 362 128 C374 133 386 142 389 154 C392 166 388 180 385 194 C381 212 371 230 364 246 C357 262 352 272 350 286 C348 300 349 308 347 318 C345 328 345 334 340 338 C335 342 327 342 320 342 C313 342 305 342 300 338 C295 334 295 328 293 318 C291 308 292 300 290 286 C288 272 283 262 276 246 C269 230 259 212 255 194 C252 180 248 166 251 154 C254 142 266 133 278 128 C290 123 307 122 320 122Z" fill="#E58F93" stroke="${O}" stroke-width="3"/>
<path d="${CAV}" fill="#5A1228" stroke="${O}" stroke-width="2"/>
<g clip-path="url(#cavc)"><g clip-path="url(#linc)"><path id="lin" d="${CAV}" fill="none" stroke="#FF5C8A" stroke-linejoin="round"/></g></g>
<g id="flow" stroke="${O}" stroke-width="1.4" stroke-linejoin="round">${[0,1,2,3,4,5,6,7].map(i=>i%2?`<path d="${['M-9 -3 C-6 -9 0 -5 4 -8 C10 -8 9 -1 7 2 C9 8 2 8 -1 6 C-6 9 -11 4 -9 -3Z','M-8 -6 C-2 -10 7 -8 8 -3 C11 2 5 4 4 8 C-1 10 -3 4 -8 5 C-12 2 -7 -2 -8 -6Z'][(i-1)/2%2]}" fill="#FF5C8A"/>`:`<path d="M0 -9 C5 -2 7 2 7 5 A7 7 0 0 1 -7 5 C-7 2 -5 -2 0 -9Z" fill="#C3123F"/>`).join('')}</g>
<path id="tubep" d="M462 214 C466 196 472 184 474 170 C478 150 480 136 466 124 C440 100 394 118 366 150" fill="none"/>
<circle id="foll" cx="446" cy="229" fill="#FFE14D" stroke="${O}" stroke-width="2"/><circle id="egg13" r="10" fill="#FFE14D" stroke="${O}" stroke-width="2.5"/>
<g><path d="M212 278 L286 207" stroke="#F4EDE1" stroke-width="2"/><circle cx="286" cy="207" r="4" fill="#F4EDE1"/><text x="230" y="300" text-anchor="end">lining</text>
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
 const th=v<6?lerp(1,.11,(v-1)/4.6):v<15?lerp(.11,.86,(v-6)/8):v<29?lerp(.86,1,(v-15)/8):1;
 $('#lin').setAttribute('stroke-width',(th*80).toFixed(1));
 const fl=v<6?cl((6-v)/1.2):v>29.6?cl((v-29.6)/.4):0;$('#flow').setAttribute('opacity',fl);
 // blood and scraps of lining come off the walls, squeeze single file through the cervix, then spread out again
 drops.forEach((e,i)=>{const q=(phase+i*.375+i%2*.06)%1,y=lerp(176,478,q),s=i%4<2?1:-1,hw=y<250?lerp(30,9,(y-176)/74):lerp(9,0,(y-250)/45),x=320+s*(y<330?hw:lerp(0,15,(y-352)/50)),k=y<290?lerp(1,.58,(y-250)/40):lerp(.58,1.05,(y-345)/35);
  e.setAttribute('transform',`translate(${x} ${y}) scale(${k})${i%2?` rotate(${q*200*s})`:''}`);e.setAttribute('opacity',Math.min(1,q*9,(1-q)*8))});
 // the egg ripens in one ovary, pops out mid cycle, sets off along the tube, and within about a day shrinks and is gone
 const ripe=v<6?0:v<14.5?cl((v-6)/8):0;$('#foll').setAttribute('r',(ripe*13).toFixed(1));$('#foll').setAttribute('opacity',ripe>.05?1:0);
 const out=cl((v-14.5)/.4),go=cl((v-14.9)/1.3),pt=tubeP.getPointAtLength(TL*go*.42),left=1-cl((v-15.4)/.8);
 const ex=lerp(446,pt.x,out),ey=lerp(229,pt.y,out);$('#egg13').setAttribute('transform',`translate(${ex} ${ey}) scale(${.25+.75*left})`);$('#egg13').setAttribute('opacity',v<14.5?0:Math.min(1,left*2));
 const gone=v>=15.7&&v<19;if(gone!==draw.gone){draw.gone=gone;const p=PHA.find(p=>d>=p[1]&&d<=p[2]);$('#cmsg').textContent=gone?GONE:p[4]}
 if(d!==draw.d){draw.d=d;const i=PHA.findIndex(p=>d>=p[1]&&d<=p[2]),p=PHA[i];
  $('#cday').textContent='Day '+d;$('#cname').textContent=p[0];$('#cname').style.fill=p[3];
  const h=$('#hand');h.setAttribute('aria-valuenow',d);h.setAttribute('aria-valuetext',`Day ${d}, ${p[0]}`);
  if(i!==draw.i){draw.i=i;$('#cphase').textContent=p[0];$('#cphase').style.color=p[3];$('#cmsg').textContent=draw.gone?GONE:p[4];$('#cfeel').textContent=p[5];$('#cicon').innerHTML=ICON[i];$$('#phs [data-i]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i))}}}
let was=0;
function tick(n){const dt=Math.min(50,n-was||16);was=n;
 if(playing){const v=wrap(t);t+=dt/1000*N/16*(v<6?.7:v>14.3&&v<16.4?.28:1); // slower while the egg is out
  if(t>=play.end){t=wrap(play.end);stopPlay()}to=t}
 else{const gap=to-t;t=Math.abs(gap)<.02?to:t+gap*Math.min(1,dt/130)}
 const bleed=wrap(t)<6&&!calm;if(bleed)phase=(phase+dt/2600)%1;draw();
 const r=clk.getBoundingClientRect(),vis=r.bottom>0&&r.top<VH();
 raf=playing||Math.abs(to-t)>0||bleed&&vis?requestAnimationFrame(tick):0}
const wake=()=>{if(!raf){was=performance.now();raf=requestAnimationFrame(tick)}};
function set(day,jump){stopPlay();t=wrap(t);let g=wrap(day)-t;if(g>N/2)g-=N;if(g<-N/2)g+=N;to=t+g;if(calm||jump)t=to;wake()}
const play={end:0},PLAY='<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 2 L18 10 L4 18Z" fill="currentColor"/></svg>Play the whole cycle',HALT='<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 2 H8 V18 H3Z M12 2 H17 V18 H12Z" fill="currentColor"/></svg>Pause';
function stopPlay(){playing=false;$('#cplay').innerHTML=PLAY}
$('#phs').innerHTML=`<button type="button" class="playc" id="cplay">${PLAY}</button>`+PHA.map(([n,a,b,c],i)=>`<button type="button" data-i="${i}" style="--c:${c}">${n}<span style="font-weight:400">, ${i===2?'about 15':a+' to '+b}</span></button>`).join('');
$$('#phs [data-i]').forEach(b=>b.addEventListener('click',()=>set([2,10,15,22][b.dataset.i])));
$('#cplay').addEventListener('click',()=>{if(playing){stopPlay();return}t=to=wrap(t);play.end=Math.ceil(t/1)+N;playing=true;$('#cplay').innerHTML=HALT;wake()});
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
$('#halfpause').addEventListener('click',()=>{$('#stop').click();$('#halfpause').textContent='Saved. Page 19 next time.'});

/* ---------- between 15 and 16: one bump, two builds ---------- */
FX.same=(o,p)=>{const q=n=>cl(n),grow=back2(q(p/.12)),[L,Rr]=$$('#same12 .slot'),gap=Rr.offsetLeft-L.offsetLeft,go=eio(q((p-.47)/.2)),mix=q((p-.62)/.16),end=q((p-.8)/.14);
 [[L,1],[Rr,-1]].forEach(([f,s])=>{f.querySelector('.mor').style.transform=`translateX(${s*gap/2*(1-go)}px) scale(${.35+.65*grow})`;f.querySelector('.mor').style.opacity=q(p*14);
  f.querySelector('.m0').style.opacity=1-mix;f.querySelector('.m1').style.opacity=mix;f.querySelector('.m1').style.transform=`scale(${.8+.2*mix})`;f.querySelector('figcaption').style.opacity=q((p-.74)/.12)});
 $('.sameend').style.opacity=end;return p>.7?hide:null};
const back2=t=>1+3.2*(t-1)**3+2.2*(t-1)**2;

/* ---------- 8 weather ---------- */
FX.weather=(o,p)=>{const storm=cl(1-(p-.3)/.25),sun=eio(cl((p-.45)/.3));
 $('#sky').style.background=`linear-gradient(#2A2F3A,${storm>0?'#3B4250':'#5B4BA8'})`;$('#sky').style.opacity=cl(p*6)*(1-cl((p-.85)/.15));
 $('#rain').style.opacity=cl(p*5)*storm;$('#rain').style.backgroundPosition=`${p*400}px ${p*1600}px`;
 $('#sun14').style.transform=`scale(${sun})`;$('#wfill').style.opacity=cl((p-.84)/.16);
 if(sun>.1&&p<.84){const s=rectC($('#sun14'));return{x:s.x,y:s.y,s:18}}
 return p>=.84?hide:null};
$$('.wx').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b)))));

/* ---------- 9 tug ---------- */
// four things pulling on straps tied to the dot. Each has its own symbol, and each takes turns to yank
const TUG=[
 ['group chat',-1,-1,'#FF8FC7','<g class="ch"><path d="M8 66 h52 a12 12 0 0 1 12 12 v6 a12 12 0 0 1 -12 12 H24 L10 108 V96 a12 12 0 0 1 -10 -12 v-6 a12 12 0 0 1 8 -12Z"/></g><g class="ch"><path d="M52 34 h56 a12 12 0 0 1 12 12 v6 a12 12 0 0 1 -12 12 H52 a12 12 0 0 1 -12 -12 v-6 a12 12 0 0 1 12 -12Z"/></g><g class="ch"><path d="M14 0 h62 a12 12 0 0 1 12 12 v6 a12 12 0 0 1 -12 12 H14 a12 12 0 0 1 -12 -12 v-6 a12 12 0 0 1 12 -12Z"/><g fill="#201E1F"><circle cx="30" cy="15" r="4"/><circle cx="45" cy="15" r="4"/><circle cx="60" cy="15" r="4"/></g></g>'],
 ['ads',1,-1,'#FFE14D',`<path class="bst" d="${Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,r=i%2?42:58;return`${i?'L':'M'}${(60+Math.cos(a)*r).toFixed(1)} ${(54+Math.sin(a)*r).toFixed(1)}`}).join('')}Z"/><g fill="none" stroke="#201E1F" stroke-width="8"><circle cx="45" cy="40" r="8"/><circle cx="75" cy="68" r="8"/><path d="M78 32 L42 76" stroke-linecap="round"/></g>`],
 ['trends',-1,1,'#8FD3FF','<path class="clm" pathLength="1" d="M4 98 L36 66 L58 82 L100 26" fill="none" stroke="#8FD3FF" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path class="tipa" d="M68 14 L118 2 L112 54Z"/>'],
 ['pushy people',1,1,'#9EE6C9','<path d="M50 24 H94 a18 18 0 0 1 18 18 V80 a18 18 0 0 1 -18 18 H62 a24 24 0 0 1 -22 -22 V56 H10 a11 11 0 0 1 0 -22 H46Z"/><path d="M58 24 C52 12 60 0 72 6 L88 24Z"/><path d="M42 58 H66 M46 74 H66" stroke="#201E1F" stroke-width="5" stroke-linecap="round"/>']];
$('#tug').innerHTML=`<svg id="straps">${TUG.map(t=>`<path stroke="${t[3]}"/>`).join('')}</svg>`+TUG.map(([t,,,c,g])=>`<div class="tugger" style="color:${c}"><svg viewBox="0 0 120 110" fill="${c}">${g}</svg><b>${t}</b></div>`).join('')+'<b id="youlbl">you</b>';
const pop=t=>1+3*(t-1)**3+2*(t-1)**2;
const tugs=$$('#tug .tugger'),straps=$$('#straps path');
FX.tug=(o,p)=>{const w=vw(),h=VH(),side=w>760,cx=side?w*.715:w*.5,low=h<=520,cy=low?h*.5-17:side?h*.47:h*.68,X=Math.min(side?w*.185:w*.3,290),Y=low?h/2-129:Math.min(h*(side?.25:.17),220),t=o.t;
 const let0=cl((p-.52)/.1),pull=cl((p-.1)/.12)*(1-let0),z=Math.max(low?46:56,Math.min(h*.15,w*.1,124));
 let ox=0,oy=0;const F=TUG.map((_,i)=>Math.max(0,Math.sin(t*2.6-i*Math.PI/2))**2*pull);
 F.forEach((f,i)=>{ox+=TUG[i][1]*f*X*.3;oy+=TUG[i][2]*f*Y*.3});
 const wob=pull*Math.sin(t*23)*3;ox+=wob;
 tugs.forEach((e,i)=>{const [,dx,dy]=TUG[i],inn=pop(cl((p-.02-i*.035)/.06)),out=1+.1*F[i]+.06*let0,x=cx+dx*X*out,y=cy+dy*Y*out;
  css(e,{left:x+'px',top:y+'px',opacity:cl(inn*2),width:z+'px',transform:`translate(-50%,-50%) scale(${Math.max(0,inn)*(1+.12*F[i]-.1*let0)})`});
  // the strap goes tight when that one pulls, and drops off at the end
  const sx=cx+ox,sy=cy+oy,ex=x-dx*z*.62,ey=y-dy*z*(dy<0?.05:.42),sag=(1-F[i])*26*(1-let0);
  straps[i].setAttribute('d',`M${sx} ${sy} Q${(sx+ex)/2} ${(sy+ey)/2+sag} ${sx+(ex-sx)*inn} ${sy+(ey-sy)*inn}`);css(straps[i],{opacity:p<.03?0:1-let0,strokeWidth:4+4*F[i]})});
 const live=1-let0,ch=t*1.5%3.6;$$('#tug .ch').forEach((g,i)=>g.style.opacity=let0||ch>i*.7?1:0);
 css($('#tug .bst'),{fill:live&&t*3%1>.5?'#F4EDE1':''});
 const cm=let0?1:cl(t*.7%1.5);css($('#tug .clm'),{strokeDasharray:1,strokeDashoffset:1-cm});css($('#tug .tipa'),{opacity:cm>.9?1:0});
 css($('#youlbl'),{left:cx+ox+'px',top:cy+oy+22+let0*14+'px',opacity:cl(p*12)});
 if(p<.02)return null;
 return{x:cx+ox,y:cy+oy,s:20+let0*16,own:1,hop:0}};


{
// spot the edits: each switch is one edit, 1 = on. The drawing is rebuilt from the five values.
let who='dan';const K=['skin','waist','arms','light','shots'],V={skin:1,waist:1,arms:1,light:1,shots:1},W={...V},svg=$('#dan'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SW=[['skin','Smooth skin',"Pimple, freckles, laugh lines, arm hair. All back, all standard issue."],['waist','Smaller waist','There goes the waist. Look at the door frame: it was bending too. Doors don\'t do that.'],['arms','Bigger muscles','Those arms took one thumb and four seconds.'],['light','Golden light','Sunset off. Hello bin. Hello seagull.'],['shots','Best of 47 shots','47 photos to get one serious face. This is the one Dan nearly deleted.']];
const L=(a,b,k)=>a+(b-a)*k,f=n=>n.toFixed(1),O='#141213',SK='#C98A5E';
svg.innerHTML=`<defs><linearGradient id="gold" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE14D"/><stop offset=".6" stop-color="#FF8A3D"/><stop offset="1" stop-color="#C2417A"/></linearGradient></defs>
<rect width="300" height="330" fill="#BFD3D6"/><rect y="286" width="300" height="44" fill="#D8C9A6"/><rect x="26" y="26" width="248" height="262" fill="#8FB6BA"/>${[56,86,214,244].map(x=>`<path d="M${x} 26 V288" stroke="#7DA5A9" stroke-width="2"/>`).join('')}
<rect id="dglow" width="300" height="330" fill="url(#gold)"/>
<path id="ddoor" fill="#2F6F78" stroke="${O}" stroke-width="4"/><g id="djunk"><path d="M30 246 h44 l-5 62 h-34z" fill="#3E5B3A" stroke="${O}" stroke-width="3"/><path d="M25 246 q27 -16 54 0z" fill="#587A50" stroke="${O}" stroke-width="3"/><path d="M44 236 l6 -14 10 2 2 12" fill="#F4EDE1" stroke="${O}" stroke-width="2.5"/>
<g transform="translate(248 268)"><path d="M-22 14 C-24 -4 -8 -12 4 -10 C6 -22 20 -24 22 -12 C24 0 14 14 0 16Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M-24 12 C-10 -2 2 0 6 6 C-4 14 -14 16 -24 12Z" fill="#8B9398" stroke="${O}" stroke-width="2.5"/><circle cx="13" cy="-13" r="2.2"/><path d="M4 -13 l-13 4 13 3z" fill="#FFB000" stroke="${O}" stroke-width="2"/><path d="M-4 16 v14 m-5 0 h8 M6 15 v15 m-5 0 h8" stroke="#D9822B" stroke-width="3"/></g></g><g id="dman"></g><rect id="dwash" width="300" height="330" fill="#FFB000"/>`;
function man(){const {skin,waist,light,shots}=W,cx=150,sam=who==='sam',arms=sam?0:W.arms,big=sam?W.arms:0; // the third switch is muscles for Dan, eyes and lips for Sam
 const sw=sam?42:L(45,57,arms),ww=L(45,27,waist),hw=L(43,38,waist),aw=sam?18:L(20,34,arms),fw=sam?15:L(16,22,arms),tilt=L(-7,0,shots);
 const T=`M${cx-22} 122 L${f(cx-sw+5)} 132 C${f(cx-sw+8)} 160 ${f(cx-ww-3)} 178 ${f(cx-ww)} 212 C${f(cx-ww-L(3,0,waist))} 232 ${f(cx-hw)} 240 ${f(cx-hw)} 262 L${f(cx+hw)} 262 C${f(cx+hw)} 240 ${f(cx+ww+L(3,0,waist))} 232 ${f(cx+ww)} 212 C${f(cx+ww+3)} 178 ${f(cx+sw-8)} 160 ${f(cx+sw-5)} 132 L${cx+22} 122 Q${cx} 150 ${cx-22} 122Z`;
 // left arm hangs with the chips, or sits on the hip; right arm lifts a chip, or hangs flexed
 const A=[[cx-sw+6,140],[L(cx-sw-10,cx-sw-22,shots),L(192,190,shots)],[L(cx-sw+4,cx-hw-2,shots),L(236,238,shots)]],B=sam?[[cx+sw-6,140],[L(cx+56,cx+76,shots),L(186,142,shots)],[L(cx+44,cx+34,shots),L(134,92,shots)]]:[[cx+sw-6,140],[L(cx+sw+14,cx+sw+22,shots),L(186,190,shots)],[L(cx+sw+2,cx+hw+2,shots),L(134,238,shots)]];
 // each half of an arm is one swelling shape, and both halves share a round elbow, so nothing pinches where they meet
 const arm=([a,b,c])=>{const e=fw*.5+1,seg=(p,q,r0,rm,r1)=>{const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy)||1,u=-dy/n,v=dx/n,m=[p[0]+dx*.42,p[1]+dy*.42],at=(o,k)=>`${f(o[0]+u*k)} ${f(o[1]+v*k)}`;
   return`<path d="M${at(p,r0)} Q${at(m,rm*1.35)} ${at(q,r1)} L${at(q,-r1)} Q${at(m,-rm*1.35)} ${at(p,-r0)}Z"/>`},dot=(o,r)=>`<circle cx="${f(o[0])}" cy="${f(o[1])}" r="${f(r)}"/>`,
  all=dot(a,aw*.46)+seg(a,b,aw*.46,aw*.5,e)+dot(b,e)+seg(b,c,e,fw*.52,fw*.38)+dot(c,fw*.48);
  return`<g fill="${O}" stroke="${O}" stroke-width="6.500">${all}</g><g fill="${SK}" stroke="none">${all}</g><g opacity="${f(1-skin)}" stroke="#5B3520" stroke-width="1.8">${[.2,.4,.6,.8].map(k=>`<path d="M${f(L(b[0],c[0],k)-3)} ${f(L(b[1],c[1],k))} l-3 5 M${f(L(b[0],c[0],k)+4)} ${f(L(b[1],c[1],k)+1)} l3 5"/>`).join('')}</g>`};
 const r=1-shots,cur=[[-34,48],[-36,28],[-26,10],[-10,0],[8,-1],[24,8],[35,26],[35,46]];
 const legs=`<path d="M${f(cx-hw-1)} 258 L${f(cx-hw-7)} 330 H${cx-5} L${cx} 290 L${cx+5} 330 H${f(cx+hw+7)} L${f(cx+hw+1)} 258Z" fill="#2B2D8C" stroke="${O}" stroke-width="3.5"/><path d="M${cx-4} 262 l-3 15 M${cx+4} 262 l3 15" stroke="#F4EDE1" stroke-width="2.5"/>`;
 const shut=`<path d="M129 70 q7 -8 14 0 M157 70 q7 -8 14 0" stroke-width="3.5"/><path d="M131 84 Q150 89 169 84 Q167 106 150 106 Q133 106 131 84Z" fill="#7A1F2E" stroke-width="3"/><path d="M135 87 Q150 91 165 87 L164 92 Q150 95 136 92Z" fill="#fff" stroke="none"/><path d="M128 60 q7 -5 14 -1 M158 59 q7 -4 14 1" stroke-width="3"/>`;
 const cool=`<path d="M127 61 l17 3 M173 61 l-17 3" stroke-width="4.5"/><path d="M129 71 h14 M157 71 h14" stroke-width="3"/><circle cx="137" cy="74" r="3" fill="${O}" stroke="none"/><circle cx="163" cy="74" r="3" fill="${O}" stroke="none"/><path d="M139 97 q12 1 20 -4" stroke-width="3.5"/>`;
 const bits=`<g opacity="${f(1-skin)}" stroke="none"><circle cx="131" cy="86" r="3.4" fill="#D8433B"/><circle cx="131" cy="85" r="1.2" fill="#F4EDE1"/>${[[143,80],[147,83],[155,80],[160,83],[165,79],[139,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#7A4526"/>`).join('')}<path d="M122 66 l-4 -3 M122 71 h-5 M178 66 l4 -3 M178 71 h5 M136 78 q5 3 9 1 M155 79 q5 2 9 -1" fill="none" stroke="#7A4526" stroke-width="1.8"/></g>`;
 const k2=1+big*.55,HR='#4A1F1A',top=sam?'#FFE14D':'#FF9EC4';
 // Sam: long hair behind the shoulders, a T-shirt with sleeves. The body is the same with every edit except the waist
 const hairB=sam?`<path d="M150 14 C104 12 100 58 104 92 C106 122 92 138 98 164 C112 176 126 166 128 150 H172 C174 166 188 176 202 164 C208 138 194 122 196 92 C200 58 196 12 150 14Z" fill="${HR}" stroke="${O}" stroke-width="3.500"/>`:'';
 const sleeve=([a,b])=>{const q=[L(a[0],b[0],.5),L(a[1],b[1],.5)];a=[L(a[0],b[0],-.35),L(a[1],b[1],-.1)];const d=(w,c)=>`<path d="M${f(a[0])} ${f(a[1])} L${f(q[0])} ${f(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="butt"/>`;return d(33,O)+`<path d="M${f(a[0])} ${f(a[1])} L${f(L(a[0],q[0],.87))} ${f(L(a[1],q[1],.87))}" stroke="${top}" stroke-width="26" stroke-linecap="butt"/>`};
 const samCool=`<path d="M126 ${f(61-3*big)} q9 -6 18 -2 M174 ${f(59-3*big)} q-9 -4 -18 0" stroke-width="3.500"/>${[136,164].map((x,i)=>`<g transform="translate(${x} 73) scale(${f(k2)})"><path d="M-7 0 Q0 -7 7 0 Q0 6 -7 0Z" fill="#fff" stroke-width="2"/><circle r="3" fill="${O}" stroke="none"/><path d="M${i?7:-7} 0 l${i?4:-4} -4 M${i?4:-4} -3 l${i?3:-3} -4" stroke-width="1.800"/></g>`).join('')}<g transform="translate(150 98) scale(${f(1+big*.7)} ${f(1+big*1.1)})"><path d="M-9 0 Q-4 -5 0 -2.500 Q4 -5 9 0 Q0 6 -9 0Z" fill="#C2415C" stroke-width="1.600"/><path d="M-8 0 Q0 2 8 0" stroke-width="1.300"/></g>`;
 const shirt=`<path d="${T}" fill="${top}" stroke="${O}" stroke-width="3.5"/><path d="M${cx-19} 121 Q${cx} 145 ${cx+19} 121 L${cx+13} 116 H${cx-13}Z" fill="${SK}" stroke="none"/>`;
 const crown=sam?`<path d="M117 72 C112 30 188 30 183 72 C178 52 164 44 146 42 C138 54 124 58 117 72Z" fill="${HR}"/><g opacity="${f(1-skin)}" stroke="${HR}" stroke-width="2.500"><path d="M136 16 q-3 -7 -10 -6 M160 14 q3 -8 10 -6 M105 84 q-7 3 -9 10 M196 92 q7 3 8 11"/></g>`:'';
 return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${hairB}${legs}${arm(A)}${sam&&shots>.5?'':arm(B)}${sam?sleeve(A)+(shots>.5?'':sleeve(B)):''}<rect x="135" y="98" width="30" height="34" rx="8" fill="${SK}" stroke="${O}" stroke-width="3"/>${shirt}<path d="M${f(cx-ww+14)} 236 q${f(ww-14)} ${f(L(11,2,waist))} ${f(2*ww-28)} 0" stroke="${O}" stroke-width="2.2" opacity="${f(1-waist)}"/>
 <g transform="rotate(${f(tilt)} 150 110)">${sam?'':`<circle cx="150" cy="38" r="26" fill="#2A1B17"/>${cur.map(([x,y])=>`<circle cx="${150+x*.92}" cy="${26+y}" r="13" fill="#2A1B17"/>`).join('')}`}<path d="M118 66 C118 42 182 42 182 66 C182 92 172 ${f(L(114,117,shots))} 150 ${f(L(114,117,shots))} C128 ${f(L(114,117,shots))} 118 92 118 66Z" fill="${SK}" stroke="${O}" stroke-width="3.5"/>${sam?crown:'<path d="M119 58 Q135 40 150 48 Q165 40 181 58 Q172 34 150 34 Q128 34 119 58Z" fill="#2A1B17"/>'}<path d="M150 74 q6 7 -1 10" stroke="${O}" stroke-width="2.4"/><g stroke="${O}" opacity="${f(cl(1-r*2))}">${sam?samCool:cool}</g><g stroke="${O}" opacity="${f(cl(r*2-1))}">${shut}</g>${bits}</g>${sam&&shots>.5?arm(B)+sleeve(B)+shirt:''}
 <g opacity="${f(r)}"><path d="M${f(B[2][0]-4)} ${f(B[2][1]-4)} l-7 -22" stroke="${O}" stroke-width="10"/><path d="M${f(B[2][0]-4)} ${f(B[2][1]-4)} l-7 -22" stroke="#FFD25A" stroke-width="5.5"/><g transform="translate(${f(A[2][0])} ${f(A[2][1]+6)})"><path d="M-14 -6 l-3 -16 M-4 -8 l0 -18 M6 -8 l5 -16 M12 -6 l9 -11" stroke="${O}" stroke-width="9"/><path d="M-14 -6 l-3 -16 M-4 -8 l0 -18 M6 -8 l5 -16 M12 -6 l9 -11" stroke="#FFD25A" stroke-width="5"/><path d="M-21 -8 H21 L15 20 H-15Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M-19 2 H19" stroke="#E8175D" stroke-width="4"/></g></g></g>`}
function draw(){const w=W.waist*17;
 $('#ddoor').setAttribute('d',`M92 288 V240 C92 226 ${f(92+w)} 224 ${f(92+w)} 208 C${f(92+w)} 190 92 188 92 172 V44 H208 V172 C208 188 ${f(208-w)} 190 ${f(208-w)} 208 C${f(208-w)} 224 208 226 208 240 V288Z`);
 $('#dglow').setAttribute('opacity',W.light*.85);$('#dwash').setAttribute('opacity',W.light*.2);$('#djunk').setAttribute('opacity',1-W.light);$('#dman').innerHTML=man()}
let raf=0;const step=()=>{let live=false;K.forEach(k=>{const g=V[k]-W[k];if(Math.abs(g)>.01&&!calm){W[k]+=g*.14;live=true}else W[k]=V[k]});draw();raf=live?requestAnimationFrame(step):0};
const left=()=>K.filter(k=>V[k]).length;
function sync(msg){$$('#sws button').forEach(b=>b.setAttribute('aria-checked',!!V[b.dataset.k]));const n=left();
 $('#dancap').textContent=n?'Woke up like this.':'Best chips of my life. Seagull got two.';$('#edall').textContent=n?'All off':'Put them all back';
 $('#spotsay').innerHTML=msg||'';if(!raf)raf=requestAnimationFrame(step)}
const EYES=['arms','Bigger eyes and lips','Eyes and lips, back to the size they came in.'],sw=i=>who==='sam'&&i===2?EYES:SW[i];
const DONE=()=>`That's ${who==='sam'?'Sam':'Dan'}. Same day, same beach. Which one would you rather share chips with? <strong>Boobs, bums, abs and jawlines get edited too. So if yours don't look like the photos, neither do theirs.</strong>`;
$('#sws').innerHTML=SW.map(([k,n])=>`<button type="button" role="switch" data-k="${k}" aria-checked="true"><span>${n}</span><i aria-hidden="true"></i></button>`).join('');
$$('#sws button').forEach((b,i)=>b.addEventListener('click',()=>{const k=b.dataset.k;V[k]=V[k]?0:1;sync(V[k]?'Back on. Easy, right? That\'s the trouble.':sw(i)[2].replace('Dan',who==='sam'?'Sam':'Dan')+(left()?'':' '+DONE()))}));
$('#edall').addEventListener('click',()=>{const to=left()?0:1;K.forEach(k=>V[k]=to);sync(to?'Five edits, all on. See them now?':DONE())});
$$('#who15 button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.w===who)return;who=b.dataset.w;K.forEach(k=>V[k]=W[k]=1);$$('#who15 button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $('#handle15').textContent='your.mate.'+who;$('#spot').dataset.who=who;$('#sws [data-k=arms] span').textContent=sw(2)[1];svg.setAttribute('aria-label',`A drawn photo of ${who==='sam'?'Sam in a T-shirt':'Dan in a singlet'} and shorts at the beach`);sync('Five edits, all on. Look at the door frame for a clue.')}));
draw();sync('Look at the door frame for a clue.');
}
const NO=[['no.','16px','italic'],['No.','34px','normal'],['NO.','clamp(56px,12vw,96px)','normal'],['YES!','clamp(60px,13vw,110px)','normal']];
$$('.nos button').forEach(b=>b.addEventListener('click',()=>{const [t,f,st]=NO[b.dataset.no-1],e=$('#nosay');e.textContent=t;css(e,{fontSize:f,fontStyle:st,color:b.dataset.no==4?'#FFE14D':''})}));

/* ---------- 10 freeze ---------- */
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

/* ---------- 11 shame ---------- */
FX.shame=(o,p)=>{const g=eio(cl((p-.28)/.3)),s=eio(cl((p-.64)/.26)),sc=.3+g*.95-s*1.0;
 css($('#shameword'),{opacity:cl((p-.26)*6),transform:`translate(-50%,-50%) scale(${Math.max(.15,sc)})`,filter:`blur(${(1-s)*g*2}px)`});
 const lb=$('#shamelbl');lb.textContent=p<.62?'kept secret':'said out loud';lb.style.opacity=cl((p-.34)*5);
 return p>.3?hide:null};
$('#shgo').addEventListener('click',()=>{const b=$('#shbub');b.style.transition='none';b.style.transform='scale(1)';b.style.opacity=1;b.textContent=$('#shtext').value.trim()||'(said out loud)';void b.offsetWidth;b.style.transition='';b.style.transform='scale(.3)';b.style.opacity=.55;setTimeout(()=>$('#shgo').textContent='Smaller already. Say another?',2400)});

/* ---------- 18 erections, voices and other surprises ---------- */
{
// the scene: a smooth voice, a crack in the middle, then a lower one
const wave=$('#crackv path'),W=Array.from({length:201},(_,i)=>{const x=i/200,e=x<.4?Math.sin(x*100)*22:x<.62?Math.sin(x*265)*(46+30*Math.sin(x*61)):Math.sin(x*48)*60;return[x*400,120+e*Math.min(1,x*8)]});
FX.crack=(o,p)=>{const d=cl((p-.06)/.72),n=Math.max(1,Math.round(d*200));wave.setAttribute('d',d>0?'M'+W.slice(0,n+1).map(q=>q[0]+' '+q[1].toFixed(1)).join('L'):'');
 $('#crackfill').style.opacity=cl((p-.86)/.14);if(p>.86)return hide;return d>0?{...svgPt($('#crackv'),W[n][0],W[n][1]),s:13}:null};
// the same spongy parts filling in two builds. k runs 0 (resting) to 1 (full); each shape is one path at rest and the same path full
{const I='#141213',mix=(a,b,k)=>{const n=b.match(/-?[\d.]+/g);let i=0;return a.replace(/-?[\d.]+/g,v=>(+v+(n[i++]-v)*k).toFixed(1))},m=(a,b,k)=>a+(b-a)*k,T=['#FF5A36','#F28C9A','#FFC94D'];
const flip=d=>{let i=0;return d.replace(/-?[\d.]+/g,v=>i++%2?v:240-v)};
// blood vessels: one main line down the middle of each part, with twigs. Fine and faint at rest, thick and deep red when full
const hex=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(m(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
const DEEP=['#F0452A','#E8637A','#F7AE3A'],tint=(i,k)=>hex(T[i],DEEP[i],k),VR=k=>hex('#C2475E','#A8142F',k);
const line=(d,w,k,o=1)=>`<path d="${d}" fill="none" stroke="${VR(k)}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity="${m(.55,1,k)*o}"/>`;
// P: points down the middle. h: how far the twigs may reach at each point. n: how many twigs
const vein=(P,h,n,k)=>{const at=t=>{const x=t*(P.length-1),i=Math.min(P.length-2,x|0),f=x-i;return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f]};
 let tw='';for(let i=0;i<n;i++){const t=(i+.6)/(n+.4),[x,y]=at(t),[X,Y]=at(Math.min(1,t+.03)),[u,v]=at(Math.max(0,t-.03)),L=Math.hypot(X-u,Y-v)||1,dx=(X-u)/L,dy=(Y-v)/L,s=i%2?1:-1,r=h(t)*(i%3?1:.82),p=(a,b)=>(x+dx*a-dy*b*s).toFixed(1)+' '+(y+dy*a+dx*b*s).toFixed(1);
  tw+=`M${p(0,0)} C${p(r*.9,0)} ${p(r*1.1,r*.9)} ${p(r*2.3,r*.95)}`+(r>7?`M${p(r*1.05,r*.5)} Q${p(r*1.5,r*.3)} ${p(r*2.1,r*.4)}`:'')}
 return line('M'+P.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'),m(1.5,3,k),k)+line(tw,m(1,1.7,k),k)};
const bez=(a,b,c,d)=>Array.from({length:25},(_,i)=>{const t=i/24,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])});
const mir=P=>P.map(([x,y])=>[240-x,y]);
const part=(d,c,w=3)=>`<path d="${d}" fill="${c}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round"/>`;
const leg=(d,w,c)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="${w+6}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// the resting shape, same scale, standing beside the full one
const ghost=(x,y,g,k)=>`<g opacity="${cl((k-.55)/.35).toFixed(2)}"><g transform="translate(${x} ${y})" stroke="${I}" stroke-width="3" stroke-linejoin="round">${g}</g><text x="${120+x}" y="54" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="17" fill="${I}">At rest</text></g>`;
const CB=['M112 116 C100 126 80 166 84 196 C87 212 97 210 98 197 C99 170 107 146 112 116Z','M113 114 C92 120 62 164 67 204 C72 230 100 226 102 203 C103 172 110 146 113 114Z'],CS=['M110 108 C105 88 107 68 120 64 C133 68 135 88 130 108Z','M105 110 C98 86 101 58 120 53 C139 58 142 86 135 110Z'];
const PS=['M103 160 L103 112 L137 112 L137 160 C130 170 110 170 103 160Z','M94 160 L94 62 L146 62 L146 160 C136 173 104 173 94 160Z'],PU=['M114 114 L114 164 C100 182 103 212 120 214 C137 212 140 182 126 164 L126 114Z','M111 64 L111 164 C91 186 95 226 120 228 C145 226 149 186 129 164 L129 64Z'],PT=['M99 115 C97 92 108 78 120 76 C132 78 143 92 141 115 C129 122 111 122 99 115Z','M89 66 C87 34 103 12 120 10 C137 12 153 34 151 66 C134 77 106 77 89 66Z'];
const LC=bez([115,74],[90,78],[60,125],[36,224]).reverse(),LP=bez([115,150],[90,154],[72,178],[54,232]).reverse();
// the slice: soft uneven rooms, squashed slits at rest and plump when full
const R=[];for(let y=-3;y<=3;y++)for(let x=-4;x<=4;x++){const a=x+(y&1?.5:0),b=y*.87;if(Math.hypot(a,b)<3.1){const n=R.length;R.push([a+Math.sin(n*7.1)*.09,b+Math.cos(n*4.7)*.09,n])}}
const room=(x,y,n,g,k)=>{const q=Array.from({length:6},(_,i)=>{const t=i*Math.PI/3+n,j=1+Math.sin(n*3.3+i*2.4)*.13,r=g*j,ex=Math.cos(t)*r*m(.4,.52,k),ey=Math.sin(t)*r*m(.13,.5,k),z=n*1.9*(1-k)+n*.6;return[x+ex*Math.cos(z)-ey*Math.sin(z),y+ex*Math.sin(z)+ey*Math.cos(z)]}),h=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=p=>p.map(v=>v.toFixed(1)).join(' ');
 return'M'+f(h(q[5],q[0]))+q.map((p,i)=>`Q${f(p)} ${f(h(p,q[(i+1)%6]))}`).join('')+'Z'};
const draw=k=>{
 const L='M115 74 C90 78 60 125 36 224',w=m(13,21,k),b=[[110,126],[m(102,98,k),146],[m(94,89,k),170],[m(91,85,k),204]].reverse(),bh=t=>m(3.5,8.5,k)*(1-t*.8);
 $('#fc18').innerHTML=leg(L,w,tint(1,k))+leg(flip(L),w,tint(1,k))+vein(LC,()=>w*.3,7,k)+vein(mir(LC),()=>w*.3,7,k)+part(mix(CB[0],CB[1],k),tint(2,k))+part(mix(flip(CB[0]),flip(CB[1]),k),tint(2,k))+vein(b,bh,4,k)+vein(mir(b),bh,4,k)+part(mix(CS[0],CS[1],k),tint(1,k))+vein([[120,102],[120,m(76,68,k)]],t=>m(5,8,k)*(1-t*.6),2,k)+`<ellipse cx="120" cy="${m(110,112,k)}" rx="${m(8.5,12,k)}" ry="${m(9.5,13,k)}" fill="${tint(0,k)}" stroke="${I}" stroke-width="3"/>`+ghost(104,0,`<path d="${CS[0]}" fill="${T[1]}"/><ellipse cx="120" cy="110" rx="8.5" ry="9.5" fill="${T[0]}"/>`,k);
 const Q='M115 150 C90 154 72 178 54 232',v=m(13,20,k),x=m(108.5,102.5,k),top=m(118,72,k),sh=()=>m(2.2,4.4,k),side=[[x,162],[x,top]],ty=m(116,68,k),tt=m(84,22,k),tw=m(12,20,k);
 $('#fp18').innerHTML=leg(Q,v,tint(1,k))+leg(flip(Q),v,tint(1,k))+vein(LP,()=>v*.3,5,k)+vein(mir(LP),()=>v*.3,5,k)+part(mix(PS[0],PS[1],k),tint(1,k))+vein(side,sh,m(3,5,k)|0,k)+vein(mir(side),sh,m(3,5,k)|0,k)+part(mix(PU[0],PU[1],k),tint(2,k))+vein([[120,m(206,218,k)],[120,top]],t=>t<.2?m(6,10,k):m(2.4,3.6,k),m(5,7,k)|0,k)+part(mix(PT[0],PT[1],k),tint(0,k))+
  line(`M120 ${ty} V${tt+6}`+[-1,1].map(s=>`M120 ${ty-4} Q${120+s*tw*.8} ${ty-8} ${120+s*tw} ${m(98,42,k)}M120 ${m(104,52,k)} Q${120+s*tw*.5} ${m(100,46,k)} ${120+s*tw*.55} ${m(89,28,k)}`).join(''),m(1.2,2.6,k),k)+ghost(82,0,`<path d="M103 112 V160 H137 V112Z" fill="${T[1]}"/><path d="M114 112 V160 H126 V112Z" fill="${T[2]}"/><path d="${PT[0]}" fill="${T[0]}"/>`,k);
 const s=m(62,87,k),o=m(84,95,k),g=s/3.55;
 $('#fs18').innerHTML=`<circle cx="120" cy="125" r="${o}" fill="#F7C6CE" stroke="${I}" stroke-width="7"/><circle cx="120" cy="125" r="${s}" fill="${tint(1,k*.4)}"/><path d="${R.map(([x,y,n])=>room(120+x*g,125+y*g,n,g*m(1,1.04,k),k)).join('')}" fill="${hex('#A3344B','#BF1631',k)}"/>`+
 Array.from({length:8},(_,i)=>`<ellipse cx="0" cy="${-(s+o-3)/2}" rx="${m(12,14,k)}" ry="${m(7,1.6,k)}" fill="#8FD3FF" stroke="${I}" stroke-width="${m(2.5,1.5,k)}" transform="translate(120 125) rotate(${i*45+22})"/>`).join('')};
const SAY=['<b>Resting.</b> A little blood flows in, and the same amount drains out. Tiny muscles keep the rooms small.','<b>Filling.</b> The tiny muscles relax and blood rushes into the rooms. The sponge swells and squashes its own drains, so blood stays in. In a penis the drains get squashed nearly shut, so it goes hard. A clitoris has a stretchier wrapper, so it swells without going as hard.'];
const b=$('#fill18'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,raf=0;
const say=i=>{$('#fsay18').innerHTML=SAY[i]};
b.addEventListener('click',()=>{const to=b.getAttribute('aria-pressed')==='true'?0:1,from=k,t0=performance.now(),ms=to?2400:1600;b.setAttribute('aria-pressed',!!to);b.textContent=to?'Let it drain':'Let the blood in';say(to);
 cancelAnimationFrame(raf);if(calm){draw(k=to);return}
 const f=t=>{const x=cl((t-t0)/ms);draw(k=from+(to-from)*eio(x));if(x<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)});
draw(0);say(0)}
// the wheel of reasons. The pointer sits on the right, so the slice that wins reads the right way up
const O='#141213',NO='No reason',SL=[NO,'Dreaming',NO,'Bladder',NO,'Touch',NO,'A thought',NO,'Puberty'],CO=['#FFE14D','#FF5A36','#9EE6C9','#8FD3FF','#FFE14D','#FF8FC7','#9EE6C9','#FF5A36','#FFE14D','#8FD3FF'],SA=360/SL.length;
const SAY=['No reason. Carry on.','Still no reason.','No reason. In maths. Of course.','Nope. Nothing. It just did.','No reason. Your body is testing the equipment.','No reason. Again.'];
const WHY={1:['Dreaming.','Blood comes and goes down there all night, mostly while you\'re dreaming. You just woke up during one.'],3:['Full bladder.','If you\'ve got a penis, a full bladder can press on a nerve that sets one off. Go and wee.'],5:['Something rubbed.','Undies, a doona, rolling over. Touch can do it without you deciding anything.'],7:['A thought.','A crush, a daydream, a scene in a movie. Your brain can start one too.'],9:['Puberty.','Your hormones are changing, and erections come with that.']};
const at=(d,r)=>{const a=d*Math.PI/180;return(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)};
$('#wheel18').innerHTML='<g transform="translate(146 146)"><g class="rot">'+SL.map((t,i)=>`<path d="M0 0 L${at((i-.5)*SA,140)} A140 140 0 0 1 ${at((i+.5)*SA,140)}Z" fill="${CO[i]}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><text transform="rotate(${i*SA})" x="129" y="6.5" fill="${O}">${t}</text>`).join('')+`</g><circle r="15" fill="#F4EDE1" stroke="${O}" stroke-width="4"/></g><path d="M326 124 V168 L282 146Z" fill="#F4EDE1" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
let turn=0,nth=0,said=0,wt;const PLAN=[0,1,4,3,8,2,5,6,7,9],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#why18').textContent='Ten slices. Have a guess before you spin.';
$('#spin18').addEventListener('click',()=>{const i=PLAN[nth++%PLAN.length];clearTimeout(wt);turn+=720+((360-i*SA-turn%360)+360)%360;$('#wheel18 .rot').style.transform=`rotate(${turn}deg)`;$('#why18').textContent='...';
 wt=setTimeout(()=>{const w=$('#why18');if(WHY[i])w.innerHTML=`<b>${WHY[i][0]}</b> ${WHY[i][1]}`;else w.innerHTML=`<b>${SAY[said++%SAY.length]}</b>`;$('#spin18').textContent='Spin again'},still?0:1600)});
// a throat with a window in it: two cords stretch across, they buzz, and a bird does the noise. Nobody's voice has a shoebill stage, so the words say it's the bird version
const V=[{l:44,w:5,f:17,a:22,m:'Short, thin cords. A higher sound. Bird version: a chick.'},{l:62,w:9,f:0,a:0,m:'Growing cords. You\'re still learning to drive them, so the sound jumps about. Bird version: a shoebill, clacking its beak.'},{l:84,w:15,f:3,a:48,m:'Longer, thicker cords. A lower sound. Bird version: a magpie.'}];
// when each bird makes a noise: [start, length] in seconds. The chick and the magpie also have pitches, in hertz, low enough on the magpie to hear the drop
const CHEEP=[0,.2,.52,.7,.88,1.25,1.43].map(t=>[t,.11]),
 CLACK=(()=>{const o=[];let t=0;for(let i=0;i<23;i++){o.push([t,.034]);t+=i<4?.13-i*.018:i<17?.056:.056+(i-16)*.016}return o})(),
 WARBLE=[[0,.3,[520,700,640]],[.32,.2,[820,780]],[.54,.34,[620,470,520]],[.92,.16,[740,880]],[1.1,.2,[700,560]],[1.32,.62,[500,590,440]]],
 NOTES=[CHEEP,CLACK,WARBLE],LEN=NOTES.map(n=>n.at(-1)[0]+n.at(-1)[1]+.15);
const st=`stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,legs=(x,y,h,c)=>`<path d="M${x-8} ${y} v${h} h9 M${x+8} ${y} v${h} h9" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x-8} ${y} v${h} h9 M${x+8} ${y} v${h} h9" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
// k: beak open, 0 to 1. Feet on the same line, all facing the wave
const BIRD=[
 k=>`${legs(338,158,26,'#FF9A3C')}<g ${st}><path d="M366 116 l17 ${-3-k*7} l-15 11Z" fill="#FF9A3C"/><path d="M364 124 l16 ${k*9} l-18 5Z" fill="#FF9A3C"/><path d="M302 138 l-14 -7 l5 15Z" fill="#FFE14D"/><path d="M334 92 C358 90 372 106 370 124 C376 146 360 164 336 164 C310 164 296 146 300 128 C304 108 314 94 334 92Z" fill="#FFE14D"/><path d="M312 128 q14 -6 24 4 q-6 16 -20 12Z" fill="#FFC21A"/><path d="M328 92 q-4 -10 -10 -10 M334 91 q0 -9 5 -12" fill="none"/></g><circle cx="352" cy="112" r="4" fill="${O}"/>`,
 k=>`${legs(328,146,40,'#8A8F94')}<g ${st}><path d="M340 84 C352 96 354 116 346 138 C338 156 314 156 300 146 L282 158 C284 130 296 112 310 98 L318 76Z" fill="#8FA3B5"/><path d="M308 112 C326 112 334 126 326 144 C312 146 300 140 296 134Z" fill="#6F8496"/><path d="M302 50 l-16 -8 l6 14 l-10 2 l16 8Z" fill="#8FA3B5"/><g transform="rotate(${k*13} 340 72)"><path d="M338 74 L398 78 Q396 92 376 94 Q350 96 336 86Z" fill="#E0B27A"/></g><path d="M300 58 C302 38 334 32 346 48 L352 78 C340 92 306 90 300 58Z" fill="#8FA3B5"/><g transform="rotate(${-k*6} 340 72)"><path d="M344 48 C366 46 392 54 402 72 Q406 84 400 92 Q396 82 388 80 L342 78Z" fill="#F2CC94"/><path d="M366 62 q8 0 14 4" fill="none" stroke-width="2.5"/></g></g><circle cx="334" cy="58" r="7" fill="#FFE14D" stroke="${O}" stroke-width="3"/><circle cx="335" cy="58" r="2.6" fill="${O}"/><path d="M325 49 l16 4" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`,
 k=>`${legs(328,150,34,'#5B5F66')}<g ${st}><path d="M300 134 L266 162 L276 170 L314 152Z" fill="#2A2B33" stroke="#F4EDE1"/><path d="M344 66 C360 80 362 112 354 132 C344 156 312 160 298 144 C290 120 304 96 316 74Z" fill="#2A2B33" stroke="#F4EDE1"/><path d="M316 76 C304 92 296 106 296 122 L330 116 C340 100 334 86 326 72Z" fill="#fff" stroke="none"/><path d="M302 124 q20 -14 36 -4 q-4 22 -26 26Z" fill="#2A2B33" stroke="none"/><g transform="rotate(${-k*15} 352 66)"><path d="M350 56 L396 66 L350 69Z" fill="#C9D3DC"/></g><g transform="rotate(${k*11} 352 70)"><path d="M350 68 L390 69 L350 78Z" fill="#C9D3DC"/></g><path d="M316 70 C312 46 340 38 352 52 C360 64 354 82 340 84 C328 86 318 82 316 70Z" fill="#2A2B33" stroke="#F4EDE1"/></g><circle cx="340" cy="60" r="4.5" fill="#C8622D" stroke="#F4EDE1" stroke-width="1.5"/><circle cx="340" cy="60" r="2" fill="${O}"/>`];
const ZIG=[0,30,-12,52,-46,16,-26,58,-8,34,-56,44,-18,10,-50,26,0];
const vx=$('#vox18');let vi=0,on=0;
function vdraw(t){const v=V[vi],x0=130,n=v.l/2+22,sec=t/1000,hit=on&&(still||NOTES[vi].some(([a,d])=>sec>=a&&sec<a+d));
 const cord=(y,s)=>{const b=on?Math.sin(t/26)*9*s:0,d=`M${x0-v.l/2} ${y} Q${x0} ${y+b} ${x0+v.l/2} ${y}`;return`<path d="${d}" fill="none" stroke="#FF8FC7" stroke-width="${v.w}" stroke-linecap="round"/>`};
 let d='';if(vi===1){const j=on?Math.floor(t/70):0;ZIG.forEach((z,i)=>{const e=i===0||i===16;d+=(i?'L':'M')+(424+i*12)+' '+(100+(e?0:ZIG[1+(i-1+j)%15]))})}
 else for(let i=0;i<=240;i++){const x=i/240,q=on?t/90:0;d+=(i?'L':'M')+(424+x*192).toFixed(1)+' '+(100+Math.sin(x*v.f*2*Math.PI-q)*v.a).toFixed(1)}
 vx.innerHTML=`<g stroke="${O}" stroke-width="5" stroke-linejoin="round"><path d="M${x0-n} 60 V150 Q${x0-n} 176 20 188 V214 H240 V188 Q${x0+n} 176 ${x0+n} 150 V60Z" fill="#C98A5B"/><path d="M62 -8 V34 Q66 82 130 86 Q194 82 198 34 V-8Z" fill="#C98A5B"/><ellipse cx="130" cy="${on?46:44}" rx="${on?22:18}" ry="${on?17:6}" fill="#7A1024"/><rect x="${x0-v.l/2-13}" y="104" width="${v.l+26}" height="56" rx="14" fill="#2B0714"/></g>${cord(122,-1)+cord(142,1)}<g class="bird" transform="translate(0 ${hit&&!still?-4:0})">${BIRD[vi](hit?1:0)}</g><path d="${d}" fill="none" stroke="#FFE14D" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`}
const vb=$$('#voxs button');
// the noises are made on the spot, only when asked for, one at a time
let ac=null,cur=null,vr=0;
function hush(){cancelAnimationFrame(vr);on=0;if(cur){const g=cur.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.015);cur=null}}
function vset(i){hush();vi=i;vb.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#voxm').textContent=V[i].m;vdraw(0)}
vb.forEach((b,i)=>b.addEventListener('click',()=>vset(i)));vset(0);
function sing(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ac=ac||new AC();ac.resume();
 const n=ac.currentTime+.03,out=cur=ac.createGain();out.connect(ac.destination);
 const tone=(type,fs,t,d,vol,to)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(fs[0],t);fs.slice(1).forEach((z,i)=>o.frequency.exponentialRampToValueAtTime(z,t+d*(i+1)/(fs.length-1)));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.03,d*.25));g.gain.setValueAtTime(vol,t+d*.65);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(to);o.start(t);o.stop(t+d+.02);return o};
 if(vi===0)CHEEP.forEach(([t,d],i)=>{const z=i%3===2?1.12:1;tone('sine',[2900*z,4100*z,3100*z],n+t,d,.13,out)});
 else if(vi===1){const N=Math.floor(ac.sampleRate*.05),buf=ac.createBuffer(1,N,ac.sampleRate),c=buf.getChannelData(0);for(let i=0;i<N;i++)c[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*.007));
  // a hollow beak: one sharp knock ringing in two low boxes
  CLACK.forEach(([t],i)=>{const src=ac.createBufferSource();src.buffer=buf;[[620,9,5.2],[1250,7,3.4],[2300,3,1]].forEach(([f,q,v])=>{const b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.frequency.value=f*(1+(i%3-1)*.05);b.Q.value=q;g.gain.value=v*(i%2?.8:1);src.connect(b);b.connect(g);g.connect(out)});src.start(n+t)})}
 else{const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.connect(out);
  // a magpie sings two notes at once, so a second, quieter voice slides about under the first
  WARBLE.forEach(([t,d,fs],i)=>{const o=tone('triangle',fs,n+t,d,.136,lp);tone('sine',fs.map(z=>z*2),n+t,d,.03,lp);tone('sine',[...fs].reverse().map(z=>z*.75),n+t+.02,d,.06,lp);
   const l=ac.createOscillator(),a=ac.createGain();l.frequency.value=i%2?24:13;a.gain.value=i%2?26:14;l.connect(a);a.connect(o.frequency);l.start(n+t);l.stop(n+t+d)})}}
$('#hear18').addEventListener('click',()=>{hush();on=1;try{sing()}catch(e){}
 const s0=performance.now();const go=()=>{const t=performance.now()-s0;if(t>LEN[vi]*1000){on=0;cur=null;vdraw(0);return}if(!still||t<30)vdraw(t);vr=requestAnimationFrame(go)};go()});
}

/* ---------- before 23: the dot finishes the question mark ---------- */
FX.wonder=(o,p)=>{const s=$('#qmark'),d=cl((p-.1)/.4);s.firstElementChild.style.strokeDashoffset=1.05*(1-d);const f0=cl((p-.86)/.14);$('#qfill').style.opacity=f0;
 if(p<.5)return null;if(p>.86)return hide;const f=cl((p-.5)/.14),q=svgPt(s,100,276);return{x:q.x,y:q.y-(1-f*f)*VH()*.4,s:s.getScreenCTM().a*44}};

/* ---------- 19 pleasure ---------- */
FX.sunrise=(o,p)=>{const h=VH(),w=vw(),R=eio(cl((p-.5)/.5))*Math.hypot(w,h*1.2)*1.05;
 $('#sunfill').style.clipPath=`circle(${R}px at 50% ${h*1.2}px)`;
 if(p<.5)return null;return R>h*1.1?hide:{x:w/2,y:Math.max(80,h*1.2-R-12),s:16}};
const GOODS=['Sun on skin','A belly laugh','Dancing','A hug you wanted','Cold water on a hot day','Hot showers','A soft blanket','Music up loud','Fresh sheets','A big stretch','Floating in the sea','Being tickled, when you want it'];
// what you add and what you've ticked are kept on this device, and forgotten 24 hours after the last change. Clear everything takes them too
const KEYG='ybhay-goods',KEYT='ybhay-goodticks',KEYA='ybhay-goodat',DAY=864e5,load=k=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:null}catch(e){return null}},stamp=()=>{goodAt=Date.now();try{localStorage.setItem(KEYA,goodAt)}catch(e){}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}stamp()};
let goodAt=0;
// true once a day has passed. A clock that has gone backwards counts as passed. A list saved before there was a time gets its day from now
const goodsOld=()=>{let t=goodAt;try{t=+localStorage.getItem(KEYA)||t;if(!t&&(localStorage.getItem(KEYG)||localStorage.getItem(KEYT))){stamp();return false}}catch(e){}
 const age=Date.now()-t;return !!t&&!(age>-6e4&&age<DAY)};
const goodsForget=()=>{goodAt=0;[KEYG,KEYT,KEYA].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}})};
if(goodsOld())goodsForget();
let mine=load(KEYG)||[];const ticked=new Set(load(KEYT)||mine);
const goodChip=(g,own)=>{const b=document.createElement('button');b.type='button';b.textContent=g;b.setAttribute('aria-pressed',ticked.has(g));
 b.addEventListener('click',()=>{const on=!ticked.has(g);on?ticked.add(g):ticked.delete(g);b.setAttribute('aria-pressed',on);keep(KEYT,[...ticked])});if(!own)return b;
 const w=document.createElement('span'),x=document.createElement('button');w.className='own';x.type='button';x.className='rmg';x.setAttribute('aria-label','Remove '+g);x.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
 x.addEventListener('click',()=>{mine=mine.filter(m=>m!==g);ticked.delete(g);keep(KEYG,mine);keep(KEYT,[...ticked]);w.remove();$('#goodadd').focus({preventScroll:true})});w.append(b,x);return w};
const drawGoods=()=>$('#goods').replaceChildren(...GOODS.map(g=>goodChip(g)),...mine.map(g=>goodChip(g,true)));drawGoods();
// a tab left open forgets too: when you come back to it, and once a minute while it's showing
const goodsCheck=()=>{if(document.hidden||!goodsOld())return;goodsForget();mine=[];ticked.clear();drawGoods()};
document.addEventListener('visibilitychange',goodsCheck);addEventListener('pageshow',goodsCheck);setInterval(goodsCheck,6e4);
// it feels good, so it arrives ticked. Add something that's already there and that one gets ticked instead
const addGood=()=>{const v=$('#goodadd').value.trim();if(!v)return;$('#goodadd').value='';const old=[...GOODS,...mine].find(g=>g.toLowerCase()===v.toLowerCase());
 if(old){if(!ticked.has(old))[...$$('#goods button')].find(b=>b.textContent===old).click();return}
 mine.push(v);ticked.add(v);keep(KEYG,mine);keep(KEYT,[...ticked]);$('#goods').append(goodChip(v,true))};
$('#goodbtn').addEventListener('click',addGood);$('#goodadd').addEventListener('keydown',e=>{if(e.key==='Enter')addGood()});
// the door. The kid picks the sign, the grown-up reads it and does what it says. Only "Knock and wait" gets a knock. Knocking is asking, so nobody opens the door until the kid answers, and no answer is not a yes.
// SIGN: name, words on the sign, its colour, text colour, what the grown-up says as they leave it alone
{const O='#141213',SIGN=[['Do not disturb',['DO NOT','DISTURB'],'#D62D20','#fff','“I’ll catch you later.”'],['Knock and wait',['KNOCK AND','WAIT'],'#FFE14D',O],['Thinking',['THINKING','...'],'#8FD3FF',O,'“Think away. I’m around.”'],['None of your business (love you)',['NONE OF','YOUR','BUSINESS','(love you)'],'#FF8FC7',O,'“Fair enough. Love you too.”']];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dv=$('#doorsvg'),bt=$('#dbt'),KX=302,KY=150;
dv.innerHTML=`<rect width="480" height="300" fill="#FFE7B0"/><path d="M0 272 H480 V300 H0Z" fill="#B8601F"/><path d="M0 272 H480" stroke="${O}" stroke-width="4"/>
 <path d="M134 272 V20 H346 V272" fill="#FFF7E0" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
 <g><rect x="146" y="32" width="188" height="240" fill="#FFE14D"/><circle cx="286" cy="86" r="54" fill="#FFF3B8"/><path d="M146 246 H334 V272 H146Z" fill="#F0A92E"/><g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M286 32 V60" fill="none"/><path d="M264 82 C266 62 306 62 308 82Z" fill="#FF5A36"/><path d="M208 262 C192 224 220 186 250 192 C282 190 300 226 288 262Z" fill="#6B2FE0"/><path d="M226 214 q22 14 44 0" fill="none"/><path d="M294 250 h34 v12 h-34z M298 238 h28 v12 h-28z" fill="#9EE6C9"/></g></g>
 <g id="dleaf"><rect x="146" y="32" width="188" height="240" fill="#7A3F14" stroke="${O}" stroke-width="5"/><path d="M168 54 H312 V122 H168Z M168 182 H312 V250 H168Z" fill="#8F4E1D" stroke="#5A2C0C" stroke-width="4" stroke-linejoin="round"/>
  <g id="dhang"><path fill-rule="evenodd" d="M${KX-40} ${KY-26} H${KX+40} Q${KX+46} ${KY-26} ${KX+46} ${KY-20} V${KY+92} Q${KX+46} ${KY+98} ${KX+40} ${KY+98} H${KX-40} Q${KX-46} ${KY+98} ${KX-46} ${KY+92} V${KY-20} Q${KX-46} ${KY-26} ${KX-40} ${KY-26}Z M${KX-17} ${KY} a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0Z" stroke="${O}" stroke-width="4"/><g id="dtx"></g></g>
  <circle id="dknob" cx="${KX}" cy="${KY}" r="11" fill="#FF5A36" stroke="${O}" stroke-width="3.500"/></g>
 <g id="dgu"></g><g id="dknock" opacity="0"><text x="66" y="46" transform="rotate(-9 66 46)">knock</text><text x="78" y="88" transform="rotate(5 78 88)">knock</text></g>`;
const run=(e,c)=>{e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)};
function hang(n){const [,l,f,c]=SIGN[n],tall=l.length>2;$('#dhang').style.display='';$('#dhang path').setAttribute('fill',f);
 $('#dtx').innerHTML=l.map((x,i)=>`<text x="${KX}" y="${KY+(tall?38:l[1]==='...'?52:50)+i*(tall?17:22)}" ${x==='WAIT'?'dy="8" ':''}font-size="${tall?12.5:x==='KNOCK AND'?12.5:x==='WAIT'?27:x==='THINKING'||x==='DISTURB'?15:17}" fill="${c}">${x}</text>`).join('');run($('#dhang'),'swing');dv.setAttribute('aria-label',`A closed bedroom door. The sign on the handle says ${SIGN[n][0]}`)}
let ac;const thump=()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ac=ac||new AC();ac.resume();[0,.2,.4].forEach(t=>{const n=ac.currentTime+.02+t,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(210,n);o.frequency.exponentialRampToValueAtTime(70,n+.09);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.55,n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+.13);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+.15)})};
const say=(who,t)=>{$('#dwho').textContent=who;$('#dsay').innerHTML=t};
const but=(list,fn,cls='btn')=>{bt.innerHTML='';list.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=t;b.addEventListener('click',()=>fn(i));bt.append(b)})},first=()=>bt.querySelector('button').focus({preventScroll:true});
let step=0,wt,cur=0;const open=on=>dv.classList.toggle('open',on),fb=$('#dfb'),gu=$('#dgu');
const bar=(ok,t)=>YB.bar(fb,ok,t),nobar=()=>{fb.className='fb';fb.textContent=''};
// the grown-up in the hall: there or not, and which way they face
const hall=(pose,x,flip,walk)=>{gu.innerHTML=pose?`<g class="fig${walk?' walk':''}" transform="scale(${flip?-1.25:1.25} 1.25)">${window.YBcast.kid(2,pose,{mood:'smile'})}</g>`:'';gu.style.transform=`translate(${x}px,288px)`};
const leave=()=>{hall('idle',72,1,1);if(calm)hall('');else{void gu.getBoundingClientRect();gu.style.transform='translate(-60px,288px)'}};
const LAST='<b>Some things are just for you. That’s part of what makes them good.</b>',end=t=>{step=3;say('Grown-up says',t+LAST);but(['Change the sign'],pick,'go');first()};
function pick(){clearTimeout(wt);const again=step;step=0;open(false);nobar();hall('',-60);say('Kid','This is your door. Pick a sign for the handle.');but(SIGN.map(x=>x[0]),i=>{hang(i);ready(i);first()});if(again)first()}
function ready(i){step=1;cur=i;dv.classList.add('tap');hall('idle',-60,0,1);if(!calm)void gu.getBoundingClientRect();gu.style.transform='translate(72px,288px)';clearTimeout(wt);wt=setTimeout(()=>gu.firstChild&&gu.firstChild.classList.remove('walk'),900);say('Grown-up','Read the sign. What do you do?');but(['Knock','Leave them to it'],j=>j?go():knock())}
function go(){if(SIGN[cur][4]){step=3;dv.classList.remove('tap');bar(true,'You read the sign.');leave();end(SIGN[cur][4])}else bar(false,'This sign says you can knock. Then wait.')}
function knock(){if(step!==1)return;if(SIGN[cur][4]){bar(false,'What does the sign say?');run($('#dhang'),'swing');return}
 step=2;dv.classList.remove('tap');nobar();bt.innerHTML='';hall('five',72);try{thump()}catch(e){}run($('#dleaf'),'thud');run($('#dknock'),'pop');clearTimeout(wt);wt=setTimeout(()=>{hall('idle',72);say('Grown-up','You knocked. Now what?');but(['Walk in','Wait for an answer'],j=>j?wait():bar(false,'Knocking isn’t a key. The door stays shut until they answer.'));first()},calm?200:800)}
function wait(){bar(true,'Knock, then wait.');say('Kid','Your door, your answer.');but(['Come in','Give me a sec','Not now','Say nothing'],answer);first()}
function answer(i){nobar();if(i===0){open(true);hall('wave',72);end('“Thanks. I waited because it’s your room.”')}
 else if(i===1){say('Grown-up says','“Take your time.”<b>Kid, take as long as you like. You can still say not now.</b>');but(['Okay, come in','Not now'],j=>answer(j?2:0));first()}
 else if(i===3){leave();end('“No answer isn’t a yes. I’ll try again later.”')}
 else{leave();end('“No worries. Come find me when you’re ready.”')}}
$('#dhang').style.display='none';pick();dv.addEventListener('click',knock);
// the book's dot is the door knob
targets.push(c=>{if(c.dataset.page!=='19')return;const r=$('#dknob').getBoundingClientRect();return onScreen(r)&&!dv.classList.contains('open')?{x:r.left+r.width/2,y:r.top+r.height/2,s:r.width*.8}:{x:r.left+r.width/2,y:r.top+r.height/2,s:0}})}

/* ---------- 21 slow road ---------- */
const STOPS=['Noticing','Talking','Holding hands','Hugging','Kissing','Touching','Sex, much later'];
$('#road').innerHTML=STOPS.map((s,i)=>`<li><button type="button">${s} <small>stop ${i+1}</small></button></li>`).join('');
// the road itself, drawn to fit however tall the signs come out
const rx=(W,i)=>W*.2+W*.095*Math.sin(i*Math.PI/2+.6);// a slow wiggle down the left, signs down the right
const roadArt=()=>{const q=$('.road').getBoundingClientRect(),W=q.width,H=q.height;if(!W)return;const Y=$$('#road li').map(l=>l.offsetTop+l.offsetHeight/2+$('#road').offsetTop),n=Y.length,gap=Y[1]-Y[0];
 // stop number for any height, so the bends keep time with the signs, with extra bends in the long gap
 const at=y=>{if(y<=Y[n-2])return(y-Y[0])/gap;return n-2+(y-Y[n-2])/(Y[n-1]-Y[n-2])*(Y[n-1]>Y[n-2]+gap*1.6?5:1)};
 let d='';for(let y=-20;y<=H+20;y+=6)d+=(d?'L':'M')+rx(W,at(y)).toFixed(1)+' '+y;
 const w=Math.min(46,W*.1),tree=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0 V-22" stroke="#6B3E1E" stroke-width="7"/><path d="M-22 -18 C-34 -34 -20 -50 -8 -46 C0 -60 22 -52 20 -40 C34 -34 26 -16 12 -18Z" fill="#2E8B57" stroke="#141213" stroke-width="3.500"/></g>`;
 roadArt.pt=Y.map(y=>[rx(W,at(y)),y]);
 $('#roadart').setAttribute('viewBox',`0 0 ${W} ${H}`);$('#roadart').innerHTML=`<rect width="${W}" height="${H}" fill="#8FCB2B"/>${roadArt.pt.map(([x,y])=>`<path d="M${x} ${y} H${W*.42}" stroke="#141213" stroke-width="5"/>`).join('')}<path d="${d}" fill="none" stroke="#141213" stroke-width="${w+8}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#4A4446" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F4EDE1" stroke-width="4" stroke-dasharray="16 14"/>${roadArt.pt.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#F4EDE1" stroke="#141213" stroke-width="4"/>`).join('')}${tree(W*.055,Y[2]+16,.8)}${tree(W*.055,Y[n-2]+34,.9)}`};
new ResizeObserver(roadArt).observe($('.road'));
let stopI=-1;
function goStop(i,rushed){stopI=i;$$('#road button').forEach((b,j)=>{b.toggleAttribute('aria-current',j===i);if(j===i)b.setAttribute('aria-current','step');b.classList.toggle('past',j<i)});
 const box=$('#rcheck');box.style.background=rushed?'#D62D20':'#141213';
 box.innerHTML=rushed?`<p style="margin:0"><strong>Whoa. Skipped straight to "${STOPS[i]}".</strong> Skipping stops is a warning sign. That's pressure, and it can be unsafe. Go back, and talk to someone you trust.</p>`:`<p style="margin:0"><strong>${STOPS[i]}.</strong> ${i?'Ask your compass quietly. No need to say it out loud.'+(i>4?' This stop is for much later. Wondering about it now is fine.':' Any answer is fine, and it can change.'):"Are they kind? How do they treat other people? What are you both into? And how do you feel when they're around?"}</p>`;}
$$('#road button').forEach((b,i)=>b.addEventListener('click',()=>goStop(i)));
$('#rush').addEventListener('click',()=>goStop(STOPS.length-1,true));
targets.push(c=>{if(!c.querySelector('#road'))return;const i=Math.max(0,stopI),b=$$('#road button')[i],r=b.getBoundingClientRect(),q=$('.road').getBoundingClientRect(),pt=roadArt.pt&&roadArt.pt[i];return pt&&onScreen(r)?{x:q.left+pt[0],y:q.top+pt[1],s:22}:hide});

/* ---------- 22 FRIES ---------- */
const FR={F:'Freely given. No pressure, no guilt trips, no "if you liked me you would".',R:'Reversible. You can change your mind at any time, even halfway through.',I:'Informed. You know what you\'re agreeing to.',E:'Enthusiastic. A clear, happy yes. Not silence, not "I guess".',S:'Specific. Yes to one thing isn\'t yes to everything.'};
let lastFry=null;
$$('#fries .fry').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');lastFry=b;const all=$$('#fries .fry[aria-pressed=true]').length===5;$('#frymsg').innerHTML=`<strong>${b.textContent}:</strong> ${FR[b.textContent]}`+(all?'<br><strong>All five: that\'s a real yes. Served hot.</strong>':'')}));
targets.push(c=>{if(!c.querySelector('#fries'))return;if(!lastFry)return hide;const r=lastFry.getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top-10,s:12}:hide});

/* ---------- 24 the race: a loose crowd that wanders, stalls and thins out ---------- */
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
// the drawings: soft or friendly things a kid here has held. Nothing sharp, nothing alive
const berry=[[4,62,30],[5,82,38],[4,101,30],[3,119,20],[2,135,10]].map(([n,y,w])=>Array.from({length:n},(_,i)=>[110+(i-(n-1)/2)*w*2/(n-1||1),y]));
const MON=[
 ['the head of a pin',0.2,'2 mm',g(`<path d="M106 78 L74 26 M118 76 L150 40" stroke="#141213" stroke-width="7"/><path d="M106 78 L74 26 M118 76 L150 40" stroke="#E8E4DA" stroke-width="2.5"/><path d="M22 116 C22 84 62 72 110 72 C158 72 198 84 198 116 C198 142 158 152 110 152 C62 152 22 142 22 116Z" fill="#E23B3B"/><path d="M110 74 C84 88 78 126 86 150 M110 74 C136 88 142 126 134 150 M108 74 C64 80 44 104 46 138 M112 74 C156 80 176 104 174 138" stroke="#9E1B1B" stroke-width="2.5"/><path d="M110 70 L86 62 L98 76 L80 88 L104 84 L112 98 L118 84 L142 88 L124 76 L136 62Z" fill="#2E8B57"/><circle cx="150" cy="38" r="9" fill="#2436E8"/><circle cx="70" cy="22" r="17" fill="#FFE14D"/><path d="M60 18 q3 -7 10 -7" stroke="#fff" stroke-width="4"/>`)],
 ['a raspberry',1.6,'1.6 cm',g(`${berry.flat().map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#E0245E" stroke-width="3"/><path d="M${x-6} ${y-4} q2 -4 6 -4" stroke="#FFB3CE" stroke-width="3"/>`).join('')}<path d="M110 40 C98 58 82 60 66 56 C76 50 80 42 92 38 C82 34 78 28 76 20 C90 20 98 26 106 32 L104 10 H116 L114 32 C122 26 130 20 144 20 C142 28 138 34 128 38 C140 42 144 50 154 56 C138 60 122 58 110 40Z" fill="#3E9B45"/>`)],
 ['a kiwifruit',6.7,'About 7 cm',g(`<path d="M8 82 C8 48 36 32 66 34 C98 36 118 54 116 84 C114 114 90 130 60 128 C30 126 8 112 8 82Z" fill="#9A6B3F"/><path d="M24 66 l5 -5 M38 54 l5 -4 M30 88 l6 -3 M46 76 l5 -4 M40 106 l6 -2 M58 58 l6 -3 M60 96 l6 -3 M22 100 l5 0 M64 114 l6 -1" stroke="#5E3C1C" stroke-width="3"/><path d="M10 76 q-6 4 0 12" fill="#5E3C1C"/><ellipse cx="146" cy="88" rx="62" ry="54" fill="#9A6B3F"/><ellipse cx="146" cy="88" rx="54" ry="46" fill="#7ED321" stroke="none"/><ellipse cx="146" cy="88" rx="38" ry="31" fill="#A9EA55" stroke="none"/>${Array.from({length:18},(_,i)=>{const a=i*20*Math.PI/180;return`<path d="M${146+Math.cos(a)*21} ${88+Math.sin(a)*16} L${146+Math.cos(a)*48} ${88+Math.sin(a)*40}" stroke="#D6F7A0" stroke-width="1.6"/><ellipse cx="${146+Math.cos(a+.17)*31}" cy="${88+Math.sin(a+.17)*25}" rx="4.6" ry="2.4" transform="rotate(${i*20+10} ${146+Math.cos(a+.17)*31} ${88+Math.sin(a+.17)*25})" fill="#141213" stroke="none"/>`}).join('')}<ellipse cx="146" cy="88" rx="17" ry="11" fill="#FBF6DC" stroke="none"/>`)],
 ['a big banana',20.4,'About 20 cm',g(`<path d="M34 40 C36 96 84 142 150 134 C176 130 196 118 208 102 L200 90 C182 98 162 102 144 98 C104 92 72 66 56 32Z" fill="#FFE14D"/><path d="M45 38 C56 86 98 122 148 117 C170 115 188 107 203 97" stroke="#C99700" stroke-width="3"/><path d="M34 40 L28 14 L44 8 L56 32 C50 38 42 41 34 40Z" fill="#8FA326"/><path d="M28 14 L44 8" stroke-width="7"/><path d="M200 90 L212 90 L214 100 L208 102Z" fill="#141213"/><path d="M76 94 q4 3 6 8 M112 124 q5 1 9 3 M92 106 h1 M166 108 l7 -2" stroke="#8A5A12" stroke-width="4"/><ellipse cx="117" cy="103" rx="14" ry="9" transform="rotate(24 117 103)" fill="#2436E8" stroke-width="2.5"/><path d="M111 101 l4 4 8 -4" stroke="#fff" stroke-width="2.5"/>`)],
 ['a school ruler',30,'About 30 cm',g(`<path d="M6 66 H214 V112 H6Z" fill="#F2C28B"/><path d="M6 104 H214 V112 H6Z" fill="#D99B57" stroke="none"/><path d="M12.0 66 v16" stroke-width="2.5"/><path d="M18.5 66 v9" stroke-width="1.6"/><path d="M25.1 66 v9" stroke-width="1.6"/><path d="M31.6 66 v9" stroke-width="1.6"/><path d="M38.1 66 v9" stroke-width="1.6"/><path d="M44.6 66 v16" stroke-width="2.5"/><path d="M51.2 66 v9" stroke-width="1.6"/><path d="M57.7 66 v9" stroke-width="1.6"/><path d="M64.2 66 v9" stroke-width="1.6"/><path d="M70.8 66 v9" stroke-width="1.6"/><path d="M77.3 66 v16" stroke-width="2.5"/><path d="M83.8 66 v9" stroke-width="1.6"/><path d="M90.4 66 v9" stroke-width="1.6"/><path d="M96.9 66 v9" stroke-width="1.6"/><path d="M103.4 66 v9" stroke-width="1.6"/><path d="M110.0 66 v16" stroke-width="2.5"/><path d="M116.5 66 v9" stroke-width="1.6"/><path d="M123.0 66 v9" stroke-width="1.6"/><path d="M129.5 66 v9" stroke-width="1.6"/><path d="M136.1 66 v9" stroke-width="1.6"/><path d="M142.6 66 v16" stroke-width="2.5"/><path d="M149.1 66 v9" stroke-width="1.6"/><path d="M155.7 66 v9" stroke-width="1.6"/><path d="M162.2 66 v9" stroke-width="1.6"/><path d="M168.7 66 v9" stroke-width="1.6"/><path d="M175.2 66 v16" stroke-width="2.5"/><path d="M181.8 66 v9" stroke-width="1.6"/><path d="M188.3 66 v9" stroke-width="1.6"/><path d="M194.8 66 v9" stroke-width="1.6"/><path d="M201.4 66 v9" stroke-width="1.6"/><path d="M207.9 66 v16" stroke-width="2.5"/><path d="M6 66 H214 V112 H6Z"/>${[0,10,20,30].map((n,i)=>`<text x="${13+i*65-(i===3?6:0)}" y="100" font-size="15" font-family="Archivo Black,sans-serif" fill="${O}" stroke="none" text-anchor="${i?'middle':'start'}">${n}</text>`).join('')}`)],
 ['a teddy bear',35,'About 35 cm',g(`<g transform="translate(16 0)"><ellipse cx="64" cy="132" rx="20" ry="17" fill="#C98A4B" /><ellipse cx="124" cy="132" rx="20" ry="17" fill="#C98A4B"/><path d="M58 92 C40 92 26 104 30 118 C34 126 48 122 60 112 M130 92 C148 92 162 104 158 118 C154 126 140 122 128 112" fill="#C98A4B"/><path d="M56 108 C56 84 74 76 94 76 C114 76 132 84 132 108 C132 134 116 142 94 142 C72 142 56 134 56 108Z" fill="#C98A4B"/><ellipse cx="94" cy="114" rx="22" ry="20" fill="#F0D2A4" stroke="none"/><ellipse cx="62" cy="135" rx="9" ry="8" fill="#F0D2A4" stroke="none"/><ellipse cx="126" cy="135" rx="9" ry="8" fill="#F0D2A4" stroke="none"/><circle cx="60" cy="22" r="15" fill="#C98A4B"/><circle cx="128" cy="22" r="15" fill="#C98A4B"/><circle cx="60" cy="23" r="7" fill="#F0D2A4" stroke="none"/><circle cx="128" cy="23" r="7" fill="#F0D2A4" stroke="none"/><path d="M50 48 C50 22 70 12 94 12 C118 12 138 22 138 48 C138 72 118 82 94 82 C70 82 50 72 50 48Z" fill="#C98A4B"/><ellipse cx="94" cy="58" rx="20" ry="15" fill="#F0D2A4" stroke="none"/><circle cx="77" cy="42" r="4.500" fill="${O}"/><circle cx="111" cy="42" r="4.500" fill="${O}"/><path d="M87 50 h14 l-7 7z" fill="${O}"/><path d="M94 57 v4 q-6 7 -11 2 M94 61 q6 7 11 2" stroke-width="3"/><path d="M78 80 L94 86 L110 80 V96 L94 90 L78 96Z" fill="#D62D20" stroke-width="3"/><path d="M118 104 h10 M118 110 h10 M121 100 v14 M126 100 v14" stroke-width="2" opacity=".5"/></g>`)],
 ['a school backpack',40,'About 40 cm',g(`<path d="M92 18 C92 0 128 0 128 18" stroke-width="7"/><path d="M50 70 C34 78 34 130 48 142 M170 70 C186 78 186 130 172 142" stroke-width="12"/><path d="M50 70 C34 78 34 130 48 142 M170 70 C186 78 186 130 172 142" stroke="#1F7A6B" stroke-width="5"/><path d="M50 58 C50 28 72 14 110 14 C148 14 170 28 170 58 V140 Q170 152 158 152 H62 Q50 152 50 140Z" fill="#00B3B3"/><path d="M58 62 C60 36 78 26 110 26 C142 26 160 36 162 62" stroke="#F4EDE1" stroke-width="3" stroke-dasharray="6 5"/><path d="M66 92 H154 V140 Q154 144 148 144 H72 Q66 144 66 140Z" fill="#FFE14D"/><path d="M66 106 H154" stroke-width="3"/><path d="M136 106 v13" stroke="#D62D20" stroke-width="6"/><rect x="88" y="48" width="44" height="24" rx="4" fill="#F4EDE1" stroke-width="3"/><path d="M95 57 h30 M95 64 h20" stroke-width="2.500"/>`)],
 ['a couch cushion',45,'About 45 cm',g(`<path d="M44 20 Q110 34 176 20 Q188 14 188 26 Q172 80 188 134 Q188 148 176 142 Q110 128 44 142 Q32 148 32 134 Q48 80 32 26 Q32 14 44 20Z" fill="#6B2FE0"/><path d="M60 36 Q110 45 160 36 Q149 80 160 126 Q110 116 60 126 Q71 80 60 36Z" fill="#B79BFF" stroke-width="3"/><path d="M110 80 q-9 -9 -22 -8 M110 80 q9 -9 22 -8 M110 80 q-6 10 -4 20 M110 80 q6 -10 4 -20" stroke-width="3"/><circle cx="110" cy="80" r="7" fill="#FFE14D"/>`)],
 ['you were, the day you were born',50,'About 50 cm',g(`<path d="M20 86 C20 46 62 40 104 44 C150 48 206 70 210 96 C212 122 160 132 104 132 C58 132 20 124 20 86Z" fill="#9EE6C9"/><path d="M92 46 C124 62 128 112 96 131 M128 50 C158 72 158 108 134 129 M164 60 C184 78 184 104 168 122" stroke="#4FB592" stroke-width="4"/><path d="M24 84 C24 54 48 44 70 46 C98 50 108 70 104 92 C100 118 80 126 58 124 C36 120 24 108 24 84Z" fill="#C9F5E4"/><ellipse cx="64" cy="86" rx="30" ry="29" fill="#D9A070"/><path d="M56 58 q12 -9 14 3 q-5 7 -10 2" stroke="#6B2F1F" stroke-width="4"/><path d="M46 84 q5 5 11 0 M70 84 q5 5 11 0" stroke-width="3.500"/><ellipse cx="46" cy="95" rx="5" ry="3.500" fill="#FF3B1F" opacity=".45" stroke="none"/><ellipse cx="82" cy="95" rx="5" ry="3.500" fill="#FF3B1F" opacity=".45" stroke="none"/><path d="M59 99 q5 5 10 0" stroke-width="3"/><path d="M112 20 h12 l-12 13 h12 M138 6 h16 l-16 17 h16" stroke-width="4"/>`)]];
let m=1;const stage=$('#mst'),big=$('#bigdot'),sec=big.closest('section');
function place(){const a=stage.getBoundingClientRect(),b=sec.getBoundingClientRect();css(big,{left:a.left-b.left+a.width*.27+'px',top:a.top-b.top+a.height*.5+'px'})}
function mon(){m=+$('#mon').value;const [t,cm,l,art]=MON[m-1];place();
 css(big,{width:cm*PX+'px',height:cm*PX+'px'});sec.dataset.bg=m>5?'#FF5A36':'#C9B6FF';
 $('#mm').textContent='Month '+m;$('#mart').innerHTML=art;$('#mtxt').innerHTML=`<b>${l}.</b> ${m===1?'About the size of':'About as long as'} ${t}.`;$('#mon').setAttribute('aria-valuetext',`Month ${m}, ${l.toLowerCase()}, about ${m===1?'the size of':'as long as'} ${t}`)}
$('#mon').addEventListener('input',mon);mon();new ResizeObserver(place).observe(sec);
// the travelling dot lands here, then the page's own full-size dot takes over
targets.push(c=>{if(!c.querySelector('#bigdot'))return;const r=rectC(big);return onScreen(r.r)&&m<3?{x:r.x,y:r.y,s:Math.max(8,r.r.width)}:hide});
}

/* ---------- 23b clapper and the drill ---------- */
// the entries get chalked on one at a time, then it snaps
const chalk=$$('#clap .ck');
FX.clapper=(o,p)=>{const a=cl((p-.3)/.56)*chalk.length;chalk.forEach((c,i)=>c.setAttribute('opacity',cl((a-i)*3)));
 const c=cl((p-.9)/.018),k=c<1?-26*(1-c*c):-3*Math.sin(cl((p-.918)/.02)*Math.PI);$('#clapt').style.transform=`rotate(${k}deg)`;
 $('#clapfill').style.opacity=cl((p-.96)/.04);return p>.95?hide:null};
{
// the drill, acted out: a normal video, a pop-up, close, breathe, tell. The pop-up only ever shows grey blocks.
const W=$('#drill22'),say=$('#d22say'),steps=$$('#three22 p'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,O='#141213';
const CAT=`<svg viewBox="0 0 320 170" aria-hidden="true"><rect width="320" height="170" fill="#22405C"/><path d="M0 0 H54 Q44 70 58 170 H0Z M320 0 H266 Q276 70 262 170 H320Z" fill="#8E2F4A" stroke="#141213" stroke-width="3"/><g stroke="#141213" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M222 112 C262 104 258 62 236 58 C222 58 222 72 234 74" fill="none" stroke-width="15"/><path d="M222 112 C262 104 258 62 236 58 C222 58 222 72 234 74" fill="none" stroke="#FFB04A" stroke-width="9"/>
<path d="M104 120 C98 86 128 72 160 72 C192 72 222 86 216 120Z" fill="#FFB04A"/><path d="M140 120 C140 98 148 90 160 90 C172 90 180 98 180 120Z" fill="#F4EDE1" stroke="none"/><g class="hd22"><path d="M118 48 L116 8 L144 22 Q160 18 176 22 L204 8 L202 48 C204 74 184 86 160 86 C136 86 116 74 118 48Z" fill="#FFB04A"/><path d="M124 32 V18 L136 25Z M196 32 V18 L184 25Z" fill="#FF9EB8" stroke="none"/><path d="M160 22 v12 M150 23 l2 9 M170 23 l-2 9 M119 58 l9 -1 M201 58 l-9 -1" stroke="#D9782D" stroke-width="5"/><circle cx="143" cy="49" r="9.500" fill="#fff"/><circle cx="177" cy="49" r="9.500" fill="#fff"/><circle cx="145" cy="52" r="5" fill="#141213" stroke="none"/><circle cx="175" cy="52" r="5" fill="#141213" stroke="none"/><path d="M160 63 C150 61 144 66 145 72 C147 79 155 80 160 80 C165 80 173 79 175 72 C176 66 170 61 160 63Z" fill="#F4EDE1" stroke="none"/><path d="M155 61 h10 l-5 5z" fill="#FF7FA3" stroke-width="2"/><path d="M160 66 v3 q-5 6 -10 2 M160 69 q5 6 10 2" fill="none" stroke-width="2.500"/><path d="M136 66 L112 62 M136 71 L113 74 M184 66 L208 62 M184 71 L207 74" stroke-width="1.800" stroke="#F4EDE1"/></g>
<rect x="14" y="106" width="292" height="58" rx="5" fill="#D62D20"/><rect x="22" y="116" width="23" height="40" fill="#fff"/><rect x="45" y="116" width="23" height="40" fill="#fff"/><rect x="68" y="116" width="23" height="40" fill="#fff"/><rect x="91" y="116" width="23" height="40" fill="#fff"/><rect x="114" y="116" width="23" height="40" fill="#fff"/><rect x="137" y="116" width="23" height="40" fill="#fff"/><rect x="160" y="116" width="23" height="40" fill="#fff"/><rect x="183" y="116" width="23" height="40" fill="#fff"/><rect x="206" y="116" width="23" height="40" fill="#fff"/><rect x="229" y="116" width="23" height="40" fill="#fff"/><rect x="252" y="116" width="23" height="40" fill="#fff"/><rect x="275" y="116" width="23" height="40" fill="#fff"/><rect x="38" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="61" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="107" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="130" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="153" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="199" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="222" y="116" width="13" height="23" fill="#141213" stroke="none"/><rect x="268" y="116" width="13" height="23" fill="#141213" stroke="none"/><g class="paw a"><path d="M118 92 Q104 104 106 118" fill="none" stroke-width="25"/><path d="M118 92 Q104 104 106 118" fill="none" stroke="#FFB04A" stroke-width="19"/><ellipse cx="106" cy="126" rx="15" ry="10" fill="#F4EDE1"/><path d="M101 128 v6 M108 128 v6" stroke-width="2.500"/></g><g class="paw b"><path d="M202 92 Q216 104 214 118" fill="none" stroke-width="25"/><path d="M202 92 Q216 104 214 118" fill="none" stroke="#FFB04A" stroke-width="19"/><ellipse cx="214" cy="126" rx="15" ry="10" fill="#F4EDE1"/><path d="M210 128 v6 M217 128 v6" stroke-width="2.500"/></g></g>
<g class="nts" fill="#FFE14D" stroke="#141213" stroke-width="2.500"><g><ellipse cx="82" cy="52" rx="8" ry="6"/><path d="M87 52 V24 h4 V52Z"/></g><g><ellipse cx="228" cy="34" rx="7" ry="5.500"/><ellipse cx="248" cy="30" rx="7" ry="5.500"/><path d="M231 34 V10 L255 6 V30 h-4 V13 L235 16 V34Z"/></g></g></svg>`;
const BLK=Array.from({length:40},(_,i)=>`<i style="background:${['#8d8d8d','#6f6f6f','#a5a5a5','#5c5c5c','#7d7d7d'][(i*7+(i>>3)*3)%5]}"></i>`).join('');
const people=()=>{const n=[1,2,3,4,5].map(i=>($('#g'+i).value||'').trim()).filter(Boolean).slice(0,5);return[...(n.length?n:['A parent','A grandparent','An aunt or uncle','A teacher']),'Kids Helpline']};
const WORDS=['Something popped up and I didn\'t like it.','I saw something weird online. Can we talk?','I looked at something and now I feel odd.'];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st=0,who='',words='',T=[];const later=(f,ms)=>T.push(setTimeout(f,ms));
const bar=t=>`<div class="tabs22"><span>${t}</span></div><div class="url22"><i></i><i></i><i></i><b>cat-videos</b></div>`;
function go(n){T.forEach(clearTimeout);T=[];st=n;const had=W.contains(document.activeElement);
 const base=bar('Cat plays piano')+`<div class="vid22${n===0?' play':''}">${CAT}`;
 const V=[
  base+'<div class="cap22">Cat plays piano, take 3</div></div>',
  base+`<div class="pop22" role="group" aria-label="Pop-up window"><div class="ph22"><span>Pop-up</span><button type="button" id="x22" aria-label="Close the pop-up">×</button></div><div class="blk22">${BLK}<b>NOPE</b></div></div></div>`,
  base+'<div class="br22"><div id="pb22"></div></div></div>',
  `<div class="chat22"><p class="to22">Who would you tell?</p><div class="ch22">${people().map(p=>`<button type="button" data-who="${esc(p)}">${esc(p)}</button>`).join('')}</div></div>`,
  `<div class="chat22"><p class="to22">To: ${esc(who)}</p><p style="margin:0">How would you start?</p><div class="ch22 col">${WORDS.map((w,i)=>`<button type="button" data-w="${i}">${w}</button>`).join('')}</div></div>`,
  `<div class="chat22"><p class="to22">To: ${esc(who)}</p><p class="me22">${words}</p><p class="them22">${who==='Kids Helpline'?'You can say it just like that. Call <a href="tel:1800551800">1800 55 1800</a>, free, any time.':'Thanks for telling me. You\'re not in trouble. Want to talk, or just sit here a bit?'}</p></div>`];
 W.innerHTML=V[n];W.dataset.st=n;
 say.innerHTML=['Just a cat and a piano. Lovely. Tap play and see what happens.','<b>Didn\'t ask for that.</b> Find the X and close it. Looked for a second first? That happens. Close it now.','<b>Closed.</b> One slow breath out. Curious, grossed out, tingly? All normal.','<b>Now tell someone.</b> Anyone on your list. It doesn\'t have to be the person next to you.','<b>Pick your first line,</b> or say your own out loud. You don\'t have to describe it.','<b>That\'s the drill.</b> If the first person doesn\'t help, tell the next one.'][n];
 const b=$('#d22go');b.hidden=n!==0&&n!==5;b.textContent=n===5?'Practise again':'Play';
 steps.forEach((s,i)=>s.classList.toggle('now',i===[-1,0,1,2,2,-1][n]));
 const f=W.querySelector('button');if(had||n===1&&document.activeElement===b||document.activeElement===document.body&&n>0)(f||(!b.hidden?b:null))?.focus({preventScroll:true});
 if(n===1)$('#x22').addEventListener('click',()=>go(2));
 if(n===2){requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('#pb22');if(e)e.style.transform='scale(.45)'}));later(()=>go(3),calm?3000:5600)}
 W.querySelectorAll('[data-who]').forEach(x=>x.addEventListener('click',()=>{who=x.dataset.who;go(4)}));
 W.querySelectorAll('[data-w]').forEach(x=>x.addEventListener('click',()=>{words=WORDS[x.dataset.w];go(5)}))}
$('#d22go').addEventListener('click',()=>{if(st===5){go(0);return}W.querySelector('.vid22').classList.add('on');$('#d22go').hidden=true;say.textContent='Plink. Plonk. Plink.';T.forEach(clearTimeout);T=[];later(()=>go(1),1700)});
go(0);
targets.push(c=>{if(!c.querySelector('#drill22'))return;const x=$('#x22');if(!x)return hide;const r=x.getBoundingClientRect();return onScreen(r)?{x:r.left-14,y:r.top+r.height/2,s:12}:hide});
}
const KG='ybhay-grownups';let gg={};try{gg=JSON.parse(localStorage.getItem(KG))||{}}catch(e){}
// the same five names show on the opening page, page 23 and in Help
const five=[1,2,3,4,5],showFive=()=>{const n=five.map(i=>(gg['g'+i]||'').trim()).filter(Boolean),p=$('#sosfive');p.hidden=!n.length;p.textContent='Your people: '+n.join(', ')+'.';handFive()};
// the opening page: a left hand, palm towards you, one finger each. A finger colours in once it has a name. [knuckle, tip, width, colour]
const FING=[[132,318,42,216,44,'#FF8A5C'],[122,250,102,92,40,'#8FD3FF'],[163,240,155,58,41,'#9EE6C9'],[204,244,209,78,40,'#FF8FC7'],[237,284,260,134,37,'#C9B6FF']];
{const L=(f,w,c,x='')=>`<path d="M${f[0]} ${f[1]} L${f[2]} ${f[3]}" stroke="${c}" stroke-width="${w}" ${x}/>`,PALM='M104 262 C100 236 118 226 142 224 L222 224 C250 226 260 244 258 268 C256 304 236 326 232 388 L136 388 C134 352 108 326 104 262Z';
$('#hand5').innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${FING.map(f=>L(f,f[4]+8,'#141213')).join('')}<path d="${PALM}" stroke="#141213" stroke-width="8"/>${FING.map((f,i)=>L(f,f[4],'#FFF7E6')).join('')}<path d="${PALM}" fill="#FFF7E6"/><path d="M112 292 C140 284 158 304 154 350 M124 268 C160 280 200 276 246 258" stroke="#141213" stroke-width="3" opacity=".3"/>${FING.map((f,i)=>L(f,f[4],f[5],`class="fgr" data-f="${i+1}"`)).join('')}</g>`+
 FING.map((f,i)=>{const [a,b,x,y]=f,g=Math.atan2(b-y,a-x)*180/Math.PI,up=i>0;return`<g class="fnm" data-f="${i+1}"><path d="M${a} ${b} L${x} ${y}" stroke="transparent" stroke-width="${f[4]+8}" stroke-linecap="round"/><text transform="translate(${x} ${y}) rotate(${up?g+180:g})" x="${up?-23:23}" y="6.500" text-anchor="${up?'end':'start'}"></text><circle cx="${x}" cy="${y}" r="15.500"/><text class="fno" x="${x}" y="${y+6.500}" text-anchor="middle">${i+1}</text></g>`}).join('');
$$('.fnm').forEach(g=>g.addEventListener('click',()=>$('#t'+g.dataset.f).focus()));
[1,2,3,4,5].forEach(i=>['focus','blur'].forEach(t=>$('#t'+i).addEventListener(t,()=>$(`.fnm[data-f="${i}"]`).classList.toggle('now',t==='focus'))))}
// a long name gets smaller, then trimmed. The full name stays in its box
function handFive(){const c=document.createElement('canvas').getContext('2d');[1,2,3,4,5].forEach(i=>{const [a,b,x,y]=FING[i-1],max=Math.hypot(a-x,b-y)-14,e=$(`.fnm[data-f="${i}"] text`),wide=(t,s)=>{c.font=`600 ${s}px Newsreader,Georgia,serif`;return c.measureText(t).width};
 let t=(gg['g'+i]||'').trim(),s=24;$(`.fgr[data-f="${i}"]`).classList.toggle('on',!!t);while(s>16&&wide(t,s)>max)s--;while(wide(t,s)>max&&t.split(' ').length>2)t=t.replace(/\s+\S+$/,'');if(wide(t,s)>max){while(wide(t+'…',s)>max)t=t.slice(0,-1);t=t.trim()+'…'}e.textContent=t;e.style.fontSize=s+'px'})}
five.forEach(i=>['t','g'].forEach(k=>{const e=$('#'+k+i);e.value=gg['g'+i]||'';e.addEventListener('input',()=>{gg['g'+i]=e.value;$('#'+(k==='t'?'g':'t')+i).value=e.value;showFive();try{localStorage.setItem(KG,JSON.stringify(gg))}catch(x){}})}));showFive();

/* ---------- 25 yours to keep ---------- */
// each line keeps the colour of the page it came from
const VOWS=[['I have a strong yes and a strong no, and I have a say.','#FF5A36','#141213'],['My whole body belongs to me.','#1F3BFF','#F4EDE1'],['My feelings tell me things. I choose what to do.','#9EE6C9','#141213'],['I decide who\'s welcome in my bubble.','#0F5C4D','#F4EDE1'],['Pleasure is normal, and mine is private.','#FF9E6B','#141213'],['My no counts. Every time.','#6B2FE0','#F4EDE1'],['My body is worth celebrating. All of it.','#E8175D','#fff']];
// the scene before it: one small page for every page so far, then all but seven clear away
const DONE=window.YB.chunks.filter(c=>c.classList.contains('plate')&&+c.dataset.page<25).map(c=>c.dataset.bg);
$('#kp25').innerHTML=DONE.map(c=>`<i style="background:${c}"></i>`).join('');
const kp=$$('#kp25 i'),rgb=c=>c.match(/\w\w/g).map(x=>parseInt(x,16)),far=(a,b)=>rgb(a).reduce((t,x,i)=>t+(x-rgb(b)[i])**2,0),
 // the page nearest in colour to each of the seven lines
 stay=VOWS.map(v=>DONE.reduce((m,c,i)=>far(c,v[1])<far(DONE[m],v[1])?i:m,0)).sort((a,b)=>a-b),glide=x=>x*x*(3-2*x);
FX.keep=(o,p)=>{const l=cl((p-.05)/.3)*DONE.length,out=cl((p-.42)/.12),q=glide(cl((p-.5)/.2)),box=$('#kp25'),w=kp[0].offsetWidth,big=innerHeight<=520||innerWidth<600?1.55:1.25,step=w*(big+.35),x0=(box.offsetWidth-step*(stay.length-1)-w)/2,y0=(box.offsetHeight-kp[0].offsetHeight)/2;
 kp.forEach((e,i)=>{const k=stay.indexOf(i),n=cl(l-i),r=(i*37%9)-4;
  css(e,{opacity:n*(k<0?1-out:1),transform:k<0?`translateY(${(1-n)*-26+out*30}px) rotate(${r}deg)`:`translate(${(x0+k*step-e.offsetLeft)*q}px,${(1-n)*-26+(y0-e.offsetTop)*q}px) rotate(${r}deg) scale(${1+q*(big-1)})`})});
 $('#keepfill').style.opacity=cl((p-.88)/.12);
 return p>.4?hide:null};
$('#vows').innerHTML=VOWS.map(([v,c,f])=>`<li><button type="button" aria-pressed="false" style="--on:${c};--of:${f}"><span>${v}</span><b aria-hidden="true">Keep</b></button></li>`).join('');
$$('#vows button').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=on?'Kept':'Keep';
 const n=$$('#vows button[aria-pressed=true]').length;$('#vowsay').textContent=n===VOWS.length?'All yours. Look at you.':n?'Kept. Any you leave can wait.':''}));
$$('#say24 button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed','true')));

/* ---------- 26 completion ---------- */
FX.callback=(o,p)=>{const t=$('#cbtitle');t.style.opacity=cl((p-.42)*4);
 if(p>.55){const s=t.querySelector('.stop2').getBoundingClientRect(),fs=parseFloat(getComputedStyle(t).fontSize);return{x:s.left+s.width*.5,y:s.bottom-fs*.2,s:fs*.19}}
 return null};
/* one last clap */
{
const sec=$('#end'),disc=$('#enddisc'),cov=$('#endcov'),cvs=$('#endconf'),g=cvs.getContext('2d'),btn=$('#endclap'),say=$('#endsay'),sub=$('#endsub'),bye=$('#endbye'),stop=$('#endstop'),tal=$('#endtal');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,DARK='#201E1F',CORAL='#FF5A36',PAPER='#F4EDE1';
// confetti in every page's colour
const COL=[...new Set(window.YB.chunks.filter(c=>c.classList.contains('plate')).map(c=>c.dataset.bg))].filter(c=>c!==CORAL&&c!==DARK);
bye.querySelectorAll('p[data-t]').forEach(p=>{const t=p.dataset.t.split(' ');p.prepend(...t.flatMap((w,i)=>{const e=document.createElement('span');e.className='ew';e.textContent=w;return i<t.length-1?[e,' ']:[e]}))});
const words=[...bye.querySelectorAll('.ew')];
let step=0;const at=words.map(w=>{const t=step;step+=.2+Math.min(9,w.textContent.length)*.02+(/\.$/.test(w.textContent)?.7:0);return t}),said=step-.7;
const WARM=5,OPEN=4.8,SHUT=1.1,TALK=OPEN+SHUT+.5;
let st='off',t=0,bits=[],last=performance.now(),W=0,H=0,txt='',was=0,still=0;
const put=(a,b)=>{if(txt===a+b)return;txt=a+b;say.textContent=a;sub.textContent=b};
const paint=(bg,fg)=>{if(sec.dataset.bg===bg)return;sec.dataset.bg=bg;sec.dataset.fg=fg;sec.style.color=fg};
const ball=(x,y,s)=>disc.style.transform=`translate(${x}px,${y}px) scale(${s/200})`;
function size(){const r=sec.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);if(r.width===W&&r.height===H)return;
 bits.forEach(b=>{b.x*=r.width/W;b.y+=r.height-H;b.f+=r.height-H});W=r.width;H=r.height;cvs.width=W*k;cvs.height=H*k;g.setTransform(k,0,0,k,0,0)}
function reset(){st='rub';t=0;bits=[];paint(DARK,PAPER);sec.style.background=DARK;cov.style.opacity=0;bye.style.visibility='hidden';words.forEach(w=>w.style.opacity=0);stop.style.opacity=0;tal.classList.remove('on');btn.hidden=false;txt='';sec.classList.remove('done');g.clearRect(0,0,W,H)}
// a burst of n pieces from x,y, thrown towards angle a (or every way)
function burst(n,x,y,a,spread){const up=Math.sqrt(H/720),sm=W<900;
 for(let i=0;i<n;i++){const q=a+(Math.random()-.5)*spread,v=(250+Math.random()*950)*up;bits.push({x,y,vx:Math.cos(q)*v*(W/H)*.75,vy:Math.sin(q)*v-420*up,r:Math.random()*6,vr:(Math.random()-.5)*14,s:(sm?6:9)+Math.random()*(sm?6:10),k:i%4,c:COL[i%COL.length],f:H-4-Math.random()**2*H*.1})}}
// a short brass-ish ta-da. It only ever plays from the tap
let ac;function tada(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{ac=ac||new AC();ac.resume();const n=ac.currentTime+.03;
 [[392,0,.13],[392,.15,.13],[523,.3,1.3],[659,.3,1.3],[784,.3,1.3],[1047,.42,1.2]].forEach(([f,a,d])=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),v=ac.createGain();o.type='sawtooth';o.frequency.value=f;l.type='lowpass';l.frequency.setValueAtTime(600,n+a);l.frequency.linearRampToValueAtTime(2200,n+a+.06);v.gain.setValueAtTime(.0001,n+a);v.gain.exponentialRampToValueAtTime(.075,n+a+.03);v.gain.exponentialRampToValueAtTime(.0001,n+a+d);o.connect(l);l.connect(v);v.connect(ac.destination);o.start(n+a);o.stop(n+a+d+.05)})}catch(e){}}
let shots=0;
btn.addEventListener('click',()=>{if(st!=='rub')return;st='clap';t=0;shots=0;btn.hidden=true;
 tal.hidden=!['#tTalk','#tBrave','#tJar'].some(i=>+$(i).textContent>0);tada();if(!calm)burst(W<900?150:260,W/2,H*(H<520?.67:.64),0,Math.PI*2)});
function confetti(dt){g.clearRect(0,0,W,H);
 bits.forEach(b=>{if(b.y<b.f){const d=Math.exp(-1.5*dt);b.vx*=d;b.vy=b.vy*d+1150*Math.sqrt(H/720)*dt;b.x+=b.vx*dt+Math.sin(t*3+b.r)*.5;b.y+=b.vy*dt;b.r+=b.vr*dt;if(b.x<4||b.x>W-4){b.x=cl(b.x,4,W-4);b.vx*=-.5}if(b.y>=b.f)b.y=b.f}
  g.save();g.translate(b.x,b.y);g.rotate(b.r);g.fillStyle=b.c;if(b.k===0){g.beginPath();g.arc(0,0,b.s*.5,0,7);g.fill()}else if(b.k===1)g.fillRect(-b.s*.6,-b.s*.3,b.s*1.2,b.s*.6);else if(b.k===3){g.strokeStyle=b.c;g.lineWidth=b.s*.3;g.lineCap='round';g.beginPath();g.moveTo(-b.s*1.3,0);g.bezierCurveTo(-b.s*.6,-b.s,b.s*.0,b.s,b.s*.5,0);g.quadraticCurveTo(b.s*.9,-b.s*.6,b.s*1.4,0);g.stroke()}else{g.beginPath();g.moveTo(0,-b.s*.6);g.lineTo(b.s*.6,b.s*.5);g.lineTo(-b.s*.6,b.s*.5);g.fill()}g.restore()})}
function stopAt(o){const r=stop.getBoundingClientRect(),fs=parseFloat(getComputedStyle(stop).fontSize);return{x:r.left-o.left+fs*.12,y:r.bottom-o.top-fs*.09,s:fs*.2}}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;
 if(sec.classList.contains('locked'))return;
 const o=sec.getBoundingClientRect(),h=VH(),here=o.top<h*.5&&o.bottom>h*.5;
 document.body.classList.toggle('ending',here);document.body.classList.toggle('ended',here&&st==='end');
 if(o.top>=h||o.bottom<=0){if(st!=='off')st='off';return}
 // stopped a little short: settle it square on the screen
 still=Math.abs(o.top-was)<.5?still+dt:0;was=o.top;if(still>.25&&Math.abs(o.top)>1&&Math.abs(o.top)<70){still=0;scrollBy({top:o.top,behavior:calm?'auto':'smooth'})}
 size();if(st==='off')reset();
 if(o.top<h*.35)t+=dt;
 const cx=W/2,cy=H*(H<520?.67:.64),full=Math.min(H*(H<520?.34:.33),280);
 if(st==='rub'){
  put('One last clap, both of you.','Rub your hands, clap, feel them buzz. Then tap the dot.');
  if(calm){ball(cx,cy,full*.8);return}
  const k=cl(t/WARM),j=k<1?k*3.2:0,s=full*(.16+.84*eio(k))*(k<1?1:1+.035*Math.sin((t-WARM)*5));
  ball(cx+Math.sin(t*41)*j,cy+Math.cos(t*37)*j,s);
  return}
 // calm version: the colour changes, and that's all
 if(calm){cov.style.opacity=t<OPEN?cl(t/1.2):1-cl((t-OPEN)/1.2);if(t<OPEN){paint(CORAL,'#141213');put('You did it.','The whole book, together.');ball(cx,cy,0);return}
  paint(PAPER,'#141213');sec.style.background=PAPER;put('','');bye.style.visibility='visible';words.forEach(w=>w.style.opacity=1);const e=stopAt(o);ball(e.x,e.y,e.s);if(t>OPEN+1.2){st='end';tal.classList.add('on')}return}
 // two more pops from the bottom corners
 if(shots<4&&t>[.55,.95,1.7,2.2][shots]){const l=shots%2;burst(W<900?50:85,l?W-10:10,H*.92,l?-2.1:-1.04,.9);shots++}
 if(bits.some(b=>b.y<b.f)||t<.1)confetti(dt);
 const big=2.1*Math.hypot(W,H)/1;
 if(t<OPEN){const q=cl(t/.5);ball(cx,cy,full+(big-full)*q*q);if(q>=.6){paint(CORAL,'#141213');if(q>=1)sec.style.background=PAPER}
  t>.45?put('You did it.','The whole book, together.'):put('','');return}
 // the colour folds back up into a dot, reads the last line, and lands as its full stop
 paint(PAPER,'#141213');put('','');bye.style.visibility='visible';
 const pos=i=>{const r=words[i].getBoundingClientRect();return{x:r.left-o.left+r.width/2,y:r.top-o.top-6}},p0=pos(0);
 if(t<TALK){const q=eio(cl((t-OPEN)/SHUT));ball(cx+(p0.x-cx)*q,cy+(p0.y-cy)*q,big*(1-q)**2+16);return}
 const u=t-TALK;words.forEach((w,i)=>w.style.opacity=cl((u-at[i])*6));
 const e=stopAt(o);
 if(u>=said){const q=cl((u-said)/.55),a=pos(words.length-1);ball(a.x+(e.x-a.x)*q,a.y+(e.y-a.y)*q-Math.sin(Math.PI*q)*26,16+(e.s-16)*q);if(q>=1){st='end';tal.classList.add('on')}return}
 let i=0;while(i<words.length-1&&at[i+1]<=u)i++;const a=pos(i),b=i<words.length-1?pos(i+1):a,f=cl((u-at[i])/((at[i+1]||said)-at[i])),wrap=b.y-a.y>10;
 ball(a.x+(b.x-a.x)*(wrap?eio(f):f),a.y+(b.y-a.y)*f-4*f*(1-f)*(wrap?10:20),16)}
requestAnimationFrame(tick);
targets.push(c=>{if(c!==sec)return;const r=disc.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,s:0}});
}

/* ---------- 27 your turn, grown-up ---------- */
FX.swap=(o,p)=>{$$('#cups .st').forEach((s,i)=>s.style.strokeDashoffset=1-cl((p-.3-i*.05)/.3));$('#swapfill').style.opacity=cl((p-.84)/.16);
 if(p>.3&&p<.84){const r=$('#cups').getBoundingClientRect();return{x:r.left+r.width*.25,y:r.top+r.height*.5,s:12}}
 return p>=.84?hide:null};
const TQ=['What is sex?','Have you had sex?','What\'s a condom?','Is it normal to touch myself?','What\'s porn?','How did I get made?','Why do I feel weird about my body?','Can I ask you anything?'];
const FORM=['"Good question." Buys you time.','"Thanks for trusting me with this."','"What have you heard about it?"','"Let\'s fill the gaps, or look it up together."','Answer only what was asked. Short, true. "That part\'s private" is a fine answer too.','"Does that answer it? How does it feel?"','"Any other questions?"','"I\'m here any time."'];
$('#qpick').innerHTML=TQ.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('');
$('#formula').innerHTML=FORM.map((f,i)=>`<li><button type="button" aria-pressed="false"><b>${i+1}</b><span>${f}</span></button></li>`).join('');
$$('#qpick button').forEach(b=>b.addEventListener('click',()=>{$$('#qpick button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tq').textContent=b.textContent;$$('#formula button span')[2].textContent=b.textContent===TQ[6]?'"Tell me more about that."':FORM[2];$$('#formula button').forEach(x=>x.setAttribute('aria-pressed','false'))}));
$$('#formula button').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');if($$('#formula button[aria-pressed=true]').length===8)$('#tq').textContent='Nailed it. Pick another, or swap: grown-up asks, kid tries the formula.'}));
targets.push(c=>{if(!c.querySelector('#formula'))return;const n=$$('#formula button').find(b=>b.getAttribute('aria-pressed')!=='true');if(!n)return hide;const r=n.getBoundingClientRect();return onScreen(r)?{x:r.left-12,y:r.top+r.height/2,s:12}:hide});


/* the notes section is gone, so clear anything saved in it */
try{['n1','n2'].forEach(k=>localStorage.removeItem('ybhay-'+k))}catch(e){}
}
