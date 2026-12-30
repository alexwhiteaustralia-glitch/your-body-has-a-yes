// Three games: page 7, read the bubble. Page 20 part three, a week in the group chat. Page 21, two brakes, one car.
// Everyone in them is made up, and nobody playing answers for themselves. Nothing here is saved.
{
const {$,targets,cl,VH,D}=window.YB,{KID,kid}=window.YBcast,{phead,peye}=window.YBpeople,O='#141213',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const so=(el,t)=>{el.className='fb so';el.innerHTML=`<span>${t}</span>`},clear=el=>{el.className='fb';el.textContent=''};
const unmark=bs=>bs.forEach(b=>{b.querySelector('.mk')?.remove();b.classList.remove('out');b.removeAttribute('aria-label');b.setAttribute('aria-pressed','false')});

/* ---------- 7 read the bubble ---------- */
{const NEW=KID.push({sk:'#F0C3A0',top:'#8FD3FF',leg:'#4B4340',sh:'#FFE14D',hr:'#141213',st:'curl'})-1,COUSIN=KID.push({sk:'#9A6240',top:'#9EE6C9',leg:'#6B2FE0',sh:'#F4EDE1',hr:'#2A1B17',st:'curl'})-1;
 // who, what they say, how far their bubble reaches (0 = it opens right up), and why that was the spot
 const IT=[
  {n:1,who:'Your best friend, Monday',say:'“Come here, you!”',r:0,yes:'Arms out, bubble wide open. Hug on.',far:'That\'s okay too. You only hug if you want to.'},
  {n:1,who:'Same friend, Tuesday',say:'“Rotten day.”',r:128,yes:'Close by, but no hug today. Yesterday\'s yes was for yesterday.'},
  {n:NEW,who:'The new kid at school',say:'“Oh. Hi.”',r:186,yes:'Near enough to chat. People you\'ve just met often need more room.'},
  {n:COUSIN,who:'Your cousin',say:'“Nah, it\'s fine.”',r:236,down:1,yes:'The words said fine. The bubble didn\'t. When they don\'t match, stop and ask.'},
  {n:2,who:'Your grown-up, 6 am',say:'“Mmf. Coffee.”',r:160,pj:1,yes:'Grown-ups have bubbles too.'}];
 const FAR='That\'s okay too. You never have to go closer than you want. They\'d be fine with you a bit nearer.',CX=580,CY=146,MIN=44,MAX=508,box=$('#rbub');
 box.innerHTML=`<div class="rhead"><b></b><q></q><span class="rn"></span></div><svg viewBox="0 0 720 256" role="group" aria-label="You, and someone with a bubble around them"><rect width="720" height="256" fill="#BFEBD6"/><path d="M0 226 H720 V256 H0Z" fill="#00804F"/><path class="bb" stroke="${O}" stroke-width="5"/><g class="pp"></g><g class="grab" tabindex="0" role="slider" aria-label="You, the dot. Arrow keys move you" aria-valuemin="0" aria-valuemax="100"><circle r="44" fill="transparent"/><circle class="foc" r="29" fill="none"/><circle r="21" fill="#FF5A36"/><path class="arr" d="M34 0 h26 m-9 -9 l9 9 -9 9" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><div class="rpan"><div class="rbt"><button class="btn" type="button" data-d="-1">Step back</button><button class="btn" type="button" data-d="1">Step closer</button><button class="go" type="button">Stop here</button></div><p class="fb" aria-live="polite"></p><button class="dnx" type="button">Next one</button></div>`;
 const q=s=>box.querySelector(s),svg=q('svg'),bb=q('.bb'),pp=q('.pp'),g=q('.grab'),fb=q('.fb'),nx=q('.dnx'),go=q('.go');
 let i=0,x=MIN,shown=MIN,R=86,mood='',done=false,raf=0,drag=false,moved=false;
 const spot=()=>IT[i].r?CX-IT[i].r-24:MAX;                                  // where the dot sits against the edge
 const zone=v=>{const s=spot();return!IT[i].r?(v>s-86?'open':'calm'):v>s+16?'dent':v>s-44?'wobble':'calm'};
 // calm: a round bubble. Wobble: it reaches out to meet you. Dent: you've pushed in. Open: it stretches round the two of you
 const draw=t=>{const z=zone(shown),it=IT[i],want=z==='open'?150:z==='calm'?86:it.r;R+=(want-R)*(calm?1:.16);
  const push=z==='dent'?shown+24-(CX-R):0,P=[];
  for(let k=0;k<72;k++){const a=k/72*Math.PI*2,c=Math.cos(a),s=Math.sin(a);let rx=c<0?R:86,ry=96;
   if(z==='wobble'){const w=1+.035*Math.sin(a*5+(calm?0:t/110));rx*=w;ry*=w}
   let px=CX+rx*c,py=CY-4+ry*s;if(push>0&&c<0){const near=Math.exp(-((py-CY-20)**2)/2600);px=Math.min(CX-34,px+push*near)}P.push(px.toFixed(1)+' '+py.toFixed(1))}
  bb.setAttribute('d','M'+P.join('L')+'Z');bb.setAttribute('fill',{calm:'#F4EDE1',wobble:'#FFE14D',dent:'#FF9C8F',open:'#FFF3A6'}[z]);bb.setAttribute('stroke-dasharray',z==='dent'?'4 11':'none');bb.setAttribute('stroke-linecap','round');
  if(z!==mood){mood=z;box.dataset.z=z;const lk={look:it.down&&z!=='dent'?-1.5:1};
   const pose=z==='open'?['wave',{mood:'joy'}]:z==='dent'?['out',{mood:'sad',look:1}]:['idle',{mood:i===1||it.down||it.pj?'hmm':'smile',...lk}];if(it.pj)pose[1].pj=1;
   pp.innerHTML=`<g transform="translate(${z==='dent'?CX+14:CX} 230) rotate(${z==='dent'?7:0}) scale(-1.18 1.18)">${kid(it.n,...pose)}</g>`}
  g.setAttribute('transform',`translate(${shown} ${CY+22})`)};
 const tick=t=>{shown+=(x-shown)*(calm||drag?1:.2);draw(t);const still=Math.abs(x-shown)<.4&&zone(x)!=='wobble'&&Math.abs((zone(x)==='open'?150:zone(x)==='calm'?86:IT[i].r)-R)<.5;
  const r=svg.getBoundingClientRect();raf=still||calm||r.bottom<0||r.top>VH()?0:requestAnimationFrame(tick);if(calm){shown=x;draw(t)}};
 const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const set=v=>{if(done)return;x=cl(v,MIN,MAX);moved=true;box.classList.add('moved');if(fb.classList.contains('no'))clear(fb);const p=Math.round((x-MIN)/(MAX-MIN)*100),z=zone(x);g.setAttribute('aria-valuenow',p);g.setAttribute('aria-valuetext',{calm:'Their bubble is calm',wobble:'Their bubble wobbles',dent:'Their bubble is dented',open:'Their bubble opens up'}[z]);wake()};
 const show=()=>{const it=IT[i];done=false;moved=false;x=shown=MIN;R=86;mood='';box.classList.remove('moved','done');q('.rhead b').textContent=it.who;q('q').textContent=it.say;q('.rn').textContent=`${i+1} of ${IT.length}`;clear(fb);nx.style.visibility='hidden';nx.textContent=i<IT.length-1?'Next one':'Go again';g.setAttribute('aria-valuenow',0);g.setAttribute('aria-valuetext','Their bubble is calm');draw(0);wake()};
 const at=e=>{const m=svg.getScreenCTM();return(e.clientX-m.e)/m.a};
 g.addEventListener('pointerdown',e=>{if(done)return;drag=true;try{g.setPointerCapture(e.pointerId)}catch(_){}g.focus({preventScroll:true});e.preventDefault()});
 g.addEventListener('pointermove',e=>drag&&set(at(e)));['pointerup','pointercancel'].forEach(k=>g.addEventListener(k,()=>drag=false));
 g.addEventListener('keydown',e=>{const k={ArrowRight:14,ArrowUp:14,ArrowLeft:-14,ArrowDown:-14}[e.key];if(!k)return;set(x+k);e.preventDefault();e.stopPropagation()});
 box.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>set(x+b.dataset.d*42)));
 go.addEventListener('click',()=>{if(done)return;const z=zone(x);
  if(!moved){so(fb,'Go for a wander first.');return}
  if(z==='dent'){window.YB.bar(fb,false,'You\'ve dented their bubble. Step back.');return}
  done=true;box.classList.add('done');z==='calm'?so(fb,IT[i].far||FAR):window.YB.bar(fb,true,IT[i].yes);nx.style.visibility=''});
 nx.addEventListener('click',()=>{i=(i+1)%IT.length;show();g.focus({preventScroll:true})});
 new IntersectionObserver(es=>es[0].isIntersecting&&wake()).observe(svg);show();
 // the book's dot is the one you're moving, once the game is on screen and the four circles have gone
 targets.unshift(c=>{if(c.dataset.page!=='7')return;const r=svg.getBoundingClientRect(),b=$('#bubs').getBoundingClientRect();if(r.top<VH()*.7||b.bottom<70)return{x:D.x,y:D.y,s:0}})}

/* ---------- 20c a week in the group chat ---------- */
{const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],G='Lunch crew',P='Just Kai and Billie';
 // each day: where, the messages, what happened in a few words, and 1 for good, 0 for hurt, null for neither
 const START=[
  [G,[['Billie','kai rang home crying at camp 😂'],['Noor','wait what'],['Frankie','😂😂'],['Kai','i told you that in private']],'Billie spreads a secret',0],
  [P,[['Kai','that was private. i didn\'t like it. please don\'t do that again'],['Billie','it was a JOKE'],['Kai','not to me']],'Kai says it straight',1],
  [P,[['Billie','ok. i\'m sorry. i shouldn\'t have told them'],['Kai','thanks']],'Billie says sorry',1]],
 WEEK={Bump:[
  [G,[['Frankie','billie what else happened at camp 👀'],['Billie','not my news to tell'],['Billie','who\'s bringing the ball tomorrow']],'Billie keeps it quiet',1],
  [P,[['Kai','going to noor\'s on saturday so can\'t do our thing'],['Billie','no worries, have fun! sunday?'],['Kai','yep']],'Other friends? No drama',1],
  [P,[['Billie','how was noor\'s'],['Kai','so good. we made a slime volcano'],['Billie','jealous. show me tomorrow']],'Billie\'s glad for Kai',1],
  [P,[['Kai','can i tell you something? it\'s private'],['Billie','yep. stays with me']],'Kai trusts Billie again',1]],
 'Bad news':[
  [G,[['Frankie','billie what else happened at camp 👀'],['Billie','kai took a toy giraffe 😂😂'],['Kai','billie.'],['Billie','can\'t you take a joke']],'Billie does it again',0],
  [P,[['Kai','going to noor\'s on saturday so can\'t do our thing'],['Billie','wow. go to noor\'s and we\'re finished'],['Kai','ok i\'ll stay home']],'Billie threatens to end it',0],
  [P,[['','Kai types a message, then deletes it. Four times.'],['Kai','are you in a good mood today?']],'Kai tiptoes',0],
  [P,[['Billie','sorry sorry i\'m the worst. best friends?'],['Kai','ok'],['*',G],['Billie','guess what else kai told me 😂']],'Sorry, then again',0]]},
 WHY={Bump:'Billie hurt Kai once, said sorry, and then did it differently all week. That\'s a bump, fixed.','Bad news':'Same hurt, same sorry, same hurt. Add a threat and tiptoeing, and that\'s bad news. Kai could tell a grown-up.'};
 const box=$('#gchat');let kind,day,second=false,mode,saw=0,runs=0;
 box.innerHTML=`<div class="gtop"><b></b><span class="gdays" role="group" aria-label="Days you've read">${DAYS.map((d,j)=>`<button type="button" aria-label="${d}">${d[0]}</button>`).join('')}</span></div><div class="gmsgs" aria-live="polite" tabindex="-1"></div><div class="gpan"><p class="gask"></p><div class="gop"></div><p class="fb" aria-live="polite"></p><button class="dnx" type="button"></button></div>`;
 const q=s=>box.querySelector(s),ds=[...box.querySelectorAll('.gdays button')],fb=q('.fb'),nx=q('.dnx'),week=()=>[...START,...WEEK[kind]];
 const read=j=>{const [where,ms]=week()[j];q('.gtop b').textContent=where;ds.forEach((b,k)=>{b.disabled=k>saw;b.setAttribute('aria-pressed',k===j)});
  let n=0;q('.gmsgs').innerHTML=`<p class="gday">${DAYS[j]}</p>`+ms.map(([w,t])=>w==='*'?`<p class="gday">Later, in ${t}</p>`:!w?`<p class="gnote" style="--n:${n++}">${t}</p>`:`<p class="gm ${w.toLowerCase()}" style="--n:${n++}"><b>${w}</b><span>${t}</span></p>`).join('')};
 const ask=(t,ops,fn)=>{q('.gask').textContent=t;q('.gop').innerHTML=ops.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('');const bs=[...q('.gop').children];bs.forEach(b=>b.addEventListener('click',()=>fn(b,bs)));nx.hidden=true};
 const noAsk=()=>{q('.gask').textContent='';q('.gop').innerHTML='';clear(fb)};
 const next=t=>{nx.hidden=false;nx.textContent=t};
 const tally=()=>{box.classList.add('over');q('.gtop b').textContent='The whole week';q('.gmsgs').innerHTML='<ol class="gsum">'+week().map(([,,t,ok],j)=>`<li class="${ok?'y':'n'}"><i>${window.YB.sign(!!ok)}</i><b>${DAYS[j].slice(0,3)}</b><span>${t}</span></li>`).join('')+'</ol>'};
 const go=()=>{saw=Math.max(saw,day);read(day);noAsk();
  if(day===2&&!second){mode='guess';ask('There\'s the sorry. What does Billie do next?',['Fixes it','Does it again'],(b,bs)=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));so(fb,'Locked in. A sorry can\'t tell you yet. Keep reading.');next('Thursday')})}
  else if(day===6){let ok=false;ask('That\'s the week. Bump, or bad news?',['Bump','Bad news'],(b,bs)=>{if(ok)return;if(b.textContent!==kind){window.YB.mark(b,false);b.classList.add('out');window.YB.bar(fb,false,'Look at what happened after the sorry.');return}
   ok=true;b.setAttribute('aria-pressed','true');window.YB.mark(b,true);tally();window.YB.bar(fb,true,WHY[kind]+(second?' Both weeks started the same way.':''));next(second?'Start again':'See the other week')})}
  else next(DAYS[day+1])};
 const begin=(k,from)=>{kind=k;day=from;saw=from;box.classList.remove('over');go()};
 ds.forEach((b,j)=>b.addEventListener('click',()=>{box.classList.remove('over');read(j)}));
 nx.addEventListener('click',()=>{if(day<6){day++;go()}else if(!second){second=true;begin(kind==='Bump'?'Bad news':'Bump',3);q('.gmsgs').insertAdjacentHTML('afterbegin','<p class="gnote">Same Monday to Wednesday. Different Thursday.</p>')}
  else{second=false;begin(Math.random()<.5?'Bump':'Bad news',0)}
  q('.gmsgs').focus({preventScroll:true})});
 begin(Math.random()<.5?'Bump':'Bad news',0)}

/* ---------- 21 two brakes, one car ---------- */
{const STOPS=['Noticing','Talking','Holding hands','Hugging','Kissing'],OPT=['Go','Stay parked','Turn round'];
 // which stop, when, what each of them says, the answer, why, and whether each of them is on go (1) or brake (0)
 const IT=[
  [0,'Day one',['Pip','You\'re funny. Want to talk?'],['Banjo','I\'d love to.'],0,'Two yeses. Worth noticing first: are they kind? How do they treat other people?',1,1],
  [1,'Months later',['Banjo','Want to hold hands?'],['Pip','Yes! I hoped you\'d ask.'],0,'Both of them want it.',1,1],
  [2,'That winter',['Pip','Hug?'],['Banjo','Not yet.'],1,'One brake stops the car. No reason needed.',1,0],
  [2,'Spring',['A ute going past','Everyone\'s way ahead of you! Skip to the end!'],['Banjo','No thanks.'],1,'Nobody outside the car gets a pedal. Skipping stops is pressure.',0,0],
  [2,'Next summer',['Banjo','I\'d like that hug now.'],['Pip','Yes please.'],0,'A not yet can turn into a yes. Or it can stay a no.',1,1],
  [3,'A year on',['Pip','Kiss?'],['Banjo','I guess. If you want.'],1,'“I guess” isn\'t a yes. Stay put.',1,0],
  [3,'Years later',['Banjo','Can I kiss you?'],['Pip','Yes!'],0,'Two yeses, and probably a nose bump.',1,1],
  [4,'A month after',['Pip','I want to go back to just hugs.'],['Banjo','Okay. I like hugs.'],2,'You can turn round any time, even after a yes.',1,1]];
 const box=$('#cargame'),GY=196,N=IT.length;
 const sign=(x,t,on)=>{const f=t.length>11?15:19,w=t.length*f*.65+24;return`<g transform="translate(${x} ${GY})"><path d="M0 4 V-74" stroke="${O}" stroke-width="7"/><rect x="${-w/2}" y="-104" width="${w}" height="36" rx="6" fill="${on?'#FFE14D':'#F4EDE1'}" stroke="${O}" stroke-width="4"/><text y="${f<19?-81:-79}" font-size="${f}">${t}</text></g>`};
 // the last two stops: small, up on the far hills, and never any closer
 const FARS=`<g font-size="12.500"><path d="M298 78 V52 M413 60 V36" stroke="${O}" stroke-width="3"/><rect x="260" y="34" width="76" height="21" rx="4" fill="#F4EDE1" stroke="${O}" stroke-width="2.500"/><text x="298" y="49">Touching</text><rect x="352" y="16" width="122" height="21" rx="4" fill="#F4EDE1" stroke="${O}" stroke-width="2.500"/><text x="413" y="31">Sex, much later</text></g>`;
 const tree=(x,z)=>`<g transform="translate(${x} ${GY-10}) scale(${z})" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M0 0 V-34" stroke="#6B3E1E" stroke-width="8"/><path d="M-22 -28 C-34 -44 -20 -60 -8 -56 C0 -70 22 -62 20 -50 C34 -44 26 -26 12 -28Z" fill="#2E8B57"/></g>`;
 const wheel=x=>`<g transform="translate(${x} -15)"><g class="whl"><circle r="16" fill="#3A3436" stroke="${O}" stroke-width="4"/><circle r="6" fill="#F4EDE1"/><path d="M0 -12 V12 M-12 0 H12" stroke="#F4EDE1" stroke-width="2.500"/></g></g>`;
 const face=m=>peye(m==='down'?0:2,m==='down'?3:0)+(m==='joy'?'<path d="M-8 12 q8 9 16 0" stroke-width="2.500"/>':m==='down'?'<path d="M-5 15 h10" stroke-width="2.500"/>':'<path d="M-6 13 q6 5 12 0" stroke-width="2.500"/>');
 // Pip has the red cap, Banjo has brown fur and a yellow scarf
 const car=(m,l)=>`<g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><g transform="translate(-34 -70)"><path d="M-22 40 C-26 14 26 14 22 40Z" fill="#A2968E"/>${phead(0,0,0,face(m))}<path d="M-27 -10 C-26 -34 26 -34 27 -10 Q0 -18 -27 -10Z M22 -12 L42 -8 L26 -4Z" fill="#D62D20"/></g>
  <g transform="translate(36 -70)">${`<path d="M-22 40 C-26 14 26 14 22 40Z" fill="#A2968E"/>${phead(0,0,0,face(m))}`.replaceAll('#A2968E','#A8713F')}<path d="M-20 22 Q0 34 20 22 L22 32 Q0 44 -22 32Z" fill="#FFE14D"/></g>
  <path d="M-112 -18 V-42 Q-112 -50 -100 -50 H72 Q112 -48 116 -28 V-16 H-112Z" fill="#6B2FE0"/><path d="M0 -50 V-16" stroke-width="3"/><circle cx="108" cy="-33" r="5" fill="#FFE14D" stroke-width="2.500"/></g>${wheel(-70)}${wheel(74)}
  ${l?[-34,36].map((x,j)=>`<g class="brk" transform="translate(${x} -128)"><circle r="14" fill="${l[j]?'#00804F':'#D62D20'}" stroke="${O}" stroke-width="3.500"/><path d="${l[j]?'M-6 1 L-2 6 L7 -5':'M-6 0 H6'}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(''):''}`;
 const world=s=>`${tree(24,.9)}${tree(232+s*17%60,.7)}${tree(462,1)}${sign(88,STOPS[s],1)}${STOPS[s+1]?sign(394,STOPS[s+1]):''}`;
 box.innerHTML=`<svg viewBox="0 0 480 236" role="img"><rect width="480" height="236" fill="#8FD3FF"/><path d="M-10 150 C60 90 130 100 200 118 C270 60 350 60 400 62 C440 48 470 50 500 60 V236 H-10Z" fill="#9ADBA6"/>${FARS}<path d="M-10 ${GY} V160 C90 130 190 168 280 148 S430 136 500 156 V${GY}Z" fill="#5FB865"/><g class="world"></g><rect x="-10" y="${GY-2}" width="500" height="50" fill="#3A3436"/><path d="M0 ${GY+20} H480" stroke="#F4EDE1" stroke-width="4" stroke-dasharray="24 20"/><g class="ute"></g><g transform="translate(236 ${GY+12})"><g class="car"></g></g><g class="extra"></g></svg>
 <div class="cpan"><p class="cwhen"></p><div class="csay" aria-live="polite" tabindex="-1"></div><div class="cop" role="group" aria-label="What does the car do?">${OPT.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="dnx" type="button"></button></div>`;
 const q=s=>box.querySelector(s),bs=[...box.querySelectorAll('.cop button')],fb=q('.fb'),nx=q('.dnx'),C=q('.car'),W=q('.world');let i=0,done=false,run=0;
 const say=([w,t])=>`<p class="${w.split(' ')[0].toLowerCase()}"><b>${w}</b><span>${t}</span></p>`;
 const show=()=>{const [s,when,a,b]=IT[i];done=false;box.classList.remove('fin');W.innerHTML=world(s);C.innerHTML=car(i===5?'':'smile');C.style.transform='';q('.extra').innerHTML='';
  q('.ute').innerHTML=i===3?`<g transform="translate(66 ${GY+34}) scale(.62)" stroke="${O}" stroke-width="5" stroke-linejoin="round"><path d="M-104 -20 V-48 H-10 V-84 H40 L62 -50 L100 -44 V-20Z" fill="#FF8A00"/><path d="M0 -76 H34 L50 -52 H0Z" fill="#F4EDE1"/>${wheel(-62)}${wheel(62)}</g>`:'';
  q('svg').setAttribute('aria-label',`A car with two possums in it, parked at ${STOPS[s]}. Two more signs, Touching, and Sex, much later, are far away on the hills`);
  q('.cwhen').textContent=when;q('.csay').innerHTML=say(a)+say(b);unmark(bs);clear(fb);nx.style.visibility='hidden';nx.textContent=i<N-1?'Drive on':'See where they park'};
 // the answer plays out: the scenery slides past, or the car stays put and rocks on its brakes
 const act=a=>{const s=IT[i][0],to=a===0?s+1:a===2?s-1:s;C.innerHTML=car(a===1?'':'joy',[IT[i][6],IT[i][7]]);const me=++run;
  if(a===1){if(!calm)C.animate([{transform:'none'},{transform:'translateX(9px) rotate(2deg)'},{transform:'none'}],{duration:420});return}
  if(calm){W.innerHTML=world(to);return}
  const d=a===2?1:-1;box.classList.add('roll');if(a===2)C.style.transform='scaleX(-1)';C.querySelectorAll('.brk').forEach(l=>a===2&&l.setAttribute('transform',l.getAttribute('transform')+' scale(-1 1)'));
  W.animate([{transform:'none'},{transform:`translateX(${d*480}px)`}],{duration:700,easing:'ease-in',fill:'forwards'}).finished.then(o=>{o.cancel();if(me!==run)return;W.innerHTML=world(to);return W.animate([{transform:`translateX(${-d*480}px)`},{transform:'none'}],{duration:800,easing:'ease-out'}).finished}).then(()=>{if(me===run)box.classList.remove('roll')}).catch(()=>{})};
 bs.forEach((b,j)=>b.addEventListener('click',()=>{if(done)return;const a=IT[i][4];
  if(j!==a){window.YB.mark(b,false);b.classList.add('out');window.YB.bar(fb,false,'Read what they both said.');return}
  done=true;b.setAttribute('aria-pressed','true');window.YB.mark(b,true);window.YB.bar(fb,true,IT[i][5]);act(a);nx.style.visibility=''}));
 const fin=()=>{run++;box.classList.remove('roll');box.classList.add('fin');W.getAnimations().forEach(a=>a.cancel());W.innerHTML=world(3);C.style.transform='';C.innerHTML=car('joy');
  q('.extra').innerHTML=`<g transform="translate(410 ${GY+30})" stroke="${O}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"><path d="M-46 0 L-32 -14 H38 L50 0Z" fill="#FF8FC7"/><path d="M-20 -8 V-28 H4 V-8Z" fill="#C98A5B"/><path d="M-16 -28 Q-8 -42 0 -28" fill="none"/><path d="M12 -8 L34 -10 L22 -26Z" fill="#FFE14D"/></g>`;
  q('.cwhen').textContent='Parked at Hugging, with snacks';q('.csay').innerHTML='<p class="cend">They might stay for years. The last two signs are a long way off, and some people never go there. That\'s a whole road too.</p>';clear(fb);nx.textContent='Drive it again';nx.style.visibility='';i=N};
 nx.addEventListener('click',()=>{if(i>=N){i=0;show()}else if(i===N-1)fin();else{i++;run++;W.getAnimations().forEach(a=>a.cancel());box.classList.remove('roll');show()}q('.csay').focus({preventScroll:true})});
 show();targets.push(c=>c.dataset.page==='21'||c.dataset.page==='18b'?{x:D.x,y:D.y,s:0}:undefined)}
}
