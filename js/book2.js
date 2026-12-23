// Pages 9 to 24: scene changes (FX) and page activities. Uses the helpers app.js puts on window.YB.
{
const {FX,targets,cl,eio,vw,VH,svgPt,D,$,$$,store}=window.YB;
const hide={x:D.x,y:D.y,s:0};
const rectC=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,r}};
const onScreen=r=>r&&r.bottom>0&&r.top<VH()&&r.width>0;
const css=(e,o)=>Object.assign(e.style,o);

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
function drawLoop(k){const [st,msg]=CRIT[k];l9.innerHTML=st.map((s,i)=>{const a=(i*60-90)*Math.PI/180,x=Math.cos(a)*120,y=Math.sin(a)*120;return`<circle cx="${x}" cy="${y}" r="${i===2?14:9}" fill="${i===2?'#FFE14D':'#F4EDE1'}"/><text x="${Math.cos(a)*152}" y="${Math.sin(a)*(Math.abs(x)<10?160:144)+9}" text-anchor="${Math.abs(x)<10?'middle':x>0?'start':'end'}" font-family="Archivo Black" font-size="25" fill="#F4EDE1">${s}</text>`}).join('');$('#critmsg').textContent=msg}
$$('#crit button').forEach(b=>b.addEventListener('click',()=>{$$('#crit button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawLoop(b.textContent)}));drawLoop('You');
targets.push(c=>{if(!c.querySelector('#loop9'))return;const a=(120-90)*Math.PI/180,pt=svgPt(l9s,Math.cos(a)*120+340,Math.sin(a)*120+196);return{...pt,s:12}});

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
$$('#share12 button').forEach((b,i)=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');$('#sharemsg').textContent=SHARE[i][1]?`${SHARE[i][0]}: on both maps.`:`${SHARE[i][0]}: only on one map.`}));

/* ---------- 13 periods ---------- */
FX.drop=(o,p)=>{const h=VH(),w=vw(),fall=cl((p-.5)/.22),spread=eio(cl((p-.72)/.28));
 $('#dropfill').style.clipPath=`circle(${spread*Math.hypot(w,h)*1.05}px at 50% 100%)`;
 if(p<.5)return null;if(spread>.02)return hide;
 return{x:w/2,y:h*.42+(h*.56)*fall*fall,s:16+fall*18}};
const ring=$('#cring');ring.innerHTML=Array.from({length:29},()=>'<span></span>').join('');
const PH=d=>d<=5?['Period: the lining leaves.',25]:d<=13?['The lining builds up again.',35+d*4]:d<=16?['An egg is released.',92]:d<=24?['The lining waits.',72]:['Cramps and mood changes can show up.',40];
function cyc(){const d=+$('#cyc').value,[t,m]=PH(d);$('#cday').textContent='Day '+d;$('#cphase').textContent=t;$('#cmood').style.width=m+'%';[...ring.children].forEach((s,i)=>{s.className=i<5?'bl':'';if(i===d-1)s.className+=' on'})}
$('#cyc').addEventListener('input',cyc);cyc();
targets.push(c=>{if(!c.querySelector('#cring'))return;const d=+$('#cyc').value,s=ring.children[d-1].getBoundingClientRect();return onScreen(s)?{x:s.left+s.width/2,y:s.top-12,s:12}:hide});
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

const ED=['Filtered, posed, lit and smoothed.','Some of the edits coming off.','Real bodies have rolls, hair, pimples, stretch marks and bad angles. All of them.'];
$('#edit').addEventListener('input',e=>{const v=+e.target.value;$('#real').setAttribute('opacity',v/100);$('#editmsg').textContent=ED[v<34?0:v<80?1:2]});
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
let stopI=-1;
function goStop(i,rushed){stopI=i;$$('#road button').forEach((b,j)=>{b.toggleAttribute('aria-current',j===i);if(j===i)b.setAttribute('aria-current','step');b.classList.toggle('past',j<i)});
 const box=$('#rcheck');box.style.background=rushed?'#D62D20':'#141213';
 box.innerHTML=rushed?`<p style="margin:0"><strong>Whoa. Skipped straight to "${STOPS[i]}".</strong> Skipping stops is a warning sign. That's pressure, and it can be unsafe. Go back, and talk to someone you trust.</p>`:`<p style="margin:0"><strong>${STOPS[i]}.</strong> Check your compass quietly: yes, no or not yet? Keep the answer to yourself. Any answer is fine, and it can change.</p>`;
 box.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{const m={Yes:'Good to know. That can change too.',No:'That\'s a full answer. You never need a reason.','Not yet':'That\'s your stop for now, and that\'s fine. Stops can be years apart.'};box.querySelector('.opts').outerHTML=`<p style="margin:8px 0 0">${m[b.textContent]}</p>`}))}
$$('#road button').forEach((b,i)=>b.addEventListener('click',()=>goStop(i)));
$('#rush').addEventListener('click',()=>goStop(5,true));
targets.push(c=>{if(!c.querySelector('#road'))return;const b=$$('#road button')[Math.max(0,stopI)],r=b.getBoundingClientRect();return onScreen(r)?{x:r.left+12,y:r.top+r.height/2,s:stopI<0?0:14}:hide});

/* ---------- 20 FRIES ---------- */
const FR={F:'Freely given. No pressure, no guilt trips, no "if you liked me you would".',R:'Reversible. You can change your mind at any time, even halfway through.',I:'Informed. You know what you\'re agreeing to.',E:'Enthusiastic. A clear, happy yes. Not silence, not "I guess".',S:'Specific. Yes to one thing isn\'t yes to everything.'};
let lastFry=null;
$$('#fries .fry').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed','true');lastFry=b;const all=$$('#fries .fry[aria-pressed=true]').length===5;$('#frymsg').innerHTML=`<strong>${b.textContent}:</strong> ${FR[b.textContent]}`+(all?'<br><strong>All five: that\'s a real yes. Served hot.</strong>':'')}));
targets.push(c=>{if(!c.querySelector('#fries'))return;if(!lastFry)return hide;const r=lastFry.getBoundingClientRect();return onScreen(r)?{x:r.left+r.width/2,y:r.top-10,s:12}:hide});

/* ---------- 21 the race ---------- */
const racer=$('#racer');for(let i=0;i<22;i++){const e=document.createElement('i');css(e,{position:'absolute',width:'7px',height:'7px',borderRadius:'50%',background:'#F4EDE1',left:0,top:0,opacity:0});e.dataset.v=(.55+Math.random()*.4).toFixed(3);e.dataset.y=(Math.random()*2-1).toFixed(3);e.dataset.ph=(Math.random()*6).toFixed(2);racer.append(e)}
const swimmers=$$('#racer i');
FX.race=(o,p)=>{const w=vw(),h=VH(),eg=rectC($('#egg')),t=cl((p-.28)/.5);
 swimmers.forEach(e=>{const v=+e.dataset.v,x=w*.04+(eg.x-w*.04-eg.r.width*.6)*Math.min(1,t/v)*v,y=eg.y+(+e.dataset.y)*h*.22*(1-t*.5)+Math.sin(t*20+(+e.dataset.ph))*8;css(e,{transform:`translate(${x}px,${y}px)`,opacity:cl(t*8)*(1-cl((p-.8)/.08))})});
 const g=cl((p-.8)/.1);$('#egg').style.boxShadow=`0 0 ${g*80}px ${g*20}px #C9B6FF`;$('#egg').style.transform=`scale(${1+g*.25})`;
 $('#racefill').style.opacity=cl((p-.9)/.1);
 if(t<=0)return null;if(p>.8)return{x:eg.x,y:eg.y,s:g>.6?0:16};
 return{x:w*.04+(eg.x-w*.04)*eio(t),y:eg.y+Math.sin(t*18)*10,s:14}};
const MON=[['a poppy seed',6],['a raspberry',16],['a lime',32],['an avocado',48],['a banana',64],['a corn cob',82],['an eggplant',100],['a pineapple',124],['a small watermelon',156]];
function mon(){const m=+$('#mon').value,[t,s]=MON[m-1];$('#mm').textContent='Month '+m;css($('#msz'),{width:s+'px',height:s+'px',background:'transparent',border:'3px dashed #141213'});$('#mtxt').textContent=`About the size of ${t}.`}
$('#mon').addEventListener('input',mon);mon();
targets.push(c=>{if(!c.querySelector('#msz'))return;const s=rectC($('#msz'));return onScreen(s.r)?{x:s.x,y:s.y,s:Math.max(8,s.r.width-10)}:hide});

/* ---------- 22 clapper and the drill ---------- */
FX.clapper=(o,p)=>{const c=cl((p-.44)/.06);$('#clapt').style.transform=`rotate(${-28+28*c}deg)`;$('#clapn').textContent=c>=1?'(also fake)':'(edited)';
 $('#clapfill').style.opacity=cl((p-.85)/.15);
 if(c>0&&c<1){const r=$('#clapt').getBoundingClientRect();return{x:r.right-8,y:r.top+8,s:14}}
 return p>.85?hide:null};
let ph=0,phT=null;
function phone(){const P=$('#phone');clearTimeout(phT);
 const S=[`<p style="margin:0;opacity:.7">Scrolling videos…</p><button class="btn" type="button" data-p style="color:#F4EDE1">Something pops up</button>`,
 `<div class="pop"><button type="button" data-p aria-label="Close it">×</button><p style="margin:18px 0 0">Something you didn't want to see.</p></div><p style="margin:0">Step 1: close it.</p>`,
 `<p style="margin:0;font-family:'Archivo Black';font-size:22px">Closed.</p><p style="margin:0">Step 2: breathe. Curious, grossed out, tingly? Normal.</p><div id="pb" style="width:70px;height:70px;border-radius:50%;background:#FF5A36;margin:0 auto;transition:transform 4s ease-in-out"></div>`,
 `<p style="margin:0">Step 3: tell your grown-up.</p><button class="btn" type="button" data-p style="color:#F4EDE1">We told them</button>`,
 `<p style="margin:0;font-family:'Archivo Black';font-size:22px">That's the drill.</p><p style="margin:0">You're not in trouble. Ever.</p><button class="btn" type="button" data-p style="color:#F4EDE1">Practise again</button>`];
 P.innerHTML=S[ph];const b=P.querySelector('[data-p]');if(b)b.addEventListener('click',()=>{ph=(ph+1)%5;phone()});
 if(ph===2){requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('#pb');if(e)e.style.transform='scale(1.6)'}));phT=setTimeout(()=>{ph=3;phone()},4500)}}
phone();
targets.push(c=>{if(!c.querySelector('#phone'))return;const x=c.querySelector('.pop button');if(!x)return hide;const r=x.getBoundingClientRect();return onScreen(r)?{x:r.left-10,y:r.top+r.height/2,s:12}:hide});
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

/* help notes stay on this device */
['n1','n2'].forEach(id=>{const e=$('#'+id),k='ybhay-'+id;try{e.value=localStorage.getItem(k)||''}catch(x){}e.addEventListener('input',()=>{try{localStorage.setItem(k,e.value)}catch(x){}})});
$('#tostart').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
}
