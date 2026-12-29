// Page 13, parts two and three: be the monkey, the comebacks, the snack packet and the phone bed.
// Uses the helpers app.js puts on window.YB and the people in cast.js. Nothing here is saved.
{
const {$,targets,cl,D}=window.YB,{KID,kid}=window.YBcast,O='#141213',K=KID[0],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg',el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
// eyes shut: swap the dot eyes for two sleepy lines
const shutEyes=g=>{g.querySelectorAll('circle[r="2.300"]').forEach(c=>{const x=+c.getAttribute('cx');c.replaceWith(el('path',{d:`M${x-3.5} -101 q3.5 3 7 0`,fill:'none',stroke:O,'stroke-width':2.2}))});return g};

/* ---------- be the monkey ----------
   One kid with the same bones in every pose. Only the joints move, never the shape of the body:
   nobody should read this as moving to get thinner. */
{
const box=$('#monk'),svg=box.querySelector('svg'),say=$('#monksay'),btn=[...box.querySelectorAll('button')],S=1.12,GY=204,BR=36,TX=262;
const leaf=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`,crown=[[318,-6,44],[262,-14,40],[206,-16,30],[150,-18,26],[96,-14,24]];
const tree=(bark,edge,lf)=>`<path d="M${TX-15} 226 C${TX-8} 150 ${TX-10} 90 ${TX-14} ${BR+9} H70 Q60 ${BR} 70 ${BR-8} H${TX-12} V-10 H${TX+20} C${TX+16} 90 ${TX+16} 160 ${TX+26} 226Z" fill="${bark}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M${TX} 62 q5 12 0 24 M${TX+6} 112 q-5 12 0 26 M96 ${BR+1} h26 M168 ${BR+2} h34" fill="none" stroke="${edge}" stroke-width="3" stroke-linecap="round"/><g fill="${lf}" stroke="${O}" stroke-width="3">${crown.map(c=>leaf(...c)).join('')}</g><g fill="${lf}">${crown.map(([x,y,r])=>leaf(x,y-3,r-2)).join('')}</g>`;
svg.innerHTML=`<g class="day"><rect width="320" height="226" fill="#8FD3FF"/><circle cx="40" cy="52" r="17" fill="#FFE14D"/><path d="M0 ${GY-6} Q80 ${GY-16} 160 ${GY-6} T320 ${GY-8} V226 H0Z" fill="#7BC62D" stroke="${O}" stroke-width="3"/>${tree('#D9A066','#A8713C','#3FA35B')}</g>
<g class="night"><rect width="320" height="226" fill="#14213D"/><circle cx="40" cy="48" r="15" fill="#F4EDE1"/><circle cx="47" cy="43" r="13" fill="#14213D"/><g fill="#F4EDE1">${[[84,72],[120,96],[176,70],[204,108],[30,104],[298,90],[148,118]].map(([x,y],i)=>leaf(x,y,i%2?1.5:2.2)).join('')}</g><path d="M0 ${GY-62} Q80 ${GY-72} 160 ${GY-62} T320 ${GY-64} V226 H0Z" fill="#2C5A3C" stroke="${O}" stroke-width="3"/>${tree('#6B4E3D','#4A3529','#245A3A')}
<rect x="34" y="134" width="196" height="78" rx="16" fill="#5C7A4A" stroke="${O}" stroke-width="3"/><rect x="42" y="141" width="180" height="64" rx="11" fill="#F4EDE1" stroke="${O}" stroke-width="2.5"/><rect x="50" y="147" width="66" height="52" rx="12" fill="#8FD3FF" stroke="${O}" stroke-width="2.5"/></g><g id="mk"></g><g id="mkf"></g>`;
const fig=$('#mk'),fx=$('#mkf');
// each limb is two bones: an ink line, the colour, then the pipe the messages ride in
const limb=(w,c,cap)=>{const g=el('g',{fill:'none','stroke-linejoin':'round','stroke-linecap':'round'},fig),a=el('path',{stroke:O,'stroke-width':w+5.5},g),b=el('path',{stroke:c,'stroke-width':w,'stroke-linecap':cap||'round'},g);return{g,a,b}};
const shoe=()=>el('path',{d:'M-7 -9 H5 Q12 -7 12 0 H-7Z',fill:K.sh,stroke:O,'stroke-width':2.6,'stroke-linejoin':'round'},fig);
const hnd=()=>el('circle',{r:5.2,fill:K.sk,stroke:O,'stroke-width':2.6},fig);
const LEG=[limb(11,K.leg),limb(11,K.leg)],SH=[shoe(),shoe()],HL=hnd(),AL=limb(9.5,K.top);
const body=el('g',{},fig);body.innerHTML=`<path d="M-15 -80 Q0 -86 15 -80 L17 -40 Q0 -36 -17 -40Z" fill="${K.top}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
const HR=hnd(),AR=limb(9.5,K.top),pipes=el('g',{fill:'none',stroke:'#FFF3E0','stroke-width':4.6,'stroke-linejoin':'round','stroke-linecap':'round'},fig),PP=[0,1,2,3].map(()=>el('path',{},pipes));
const heart=el('g',{},fig);heart.innerHTML=`<circle r="8" fill="#FFF3E0" stroke="${O}" stroke-width="2"/><circle class="hb" r="4.8" fill="#FF5A36"/>`;const hb=heart.querySelector('.hb');
const dots=el('g',{},fig);
// the same head the rest of the book uses, awake, puffing or asleep
const tmp=el('g',{});const head=m=>{tmp.innerHTML=kid(0,'idle',{mood:m});const h=tmp.querySelector('.hd').cloneNode(true);h.setAttribute('transform','');return h};
const hw=el('g',{'stroke-linecap':'round','stroke-linejoin':'round'},fig),HD={smile:head('smile'),joy:head('joy'),zz:shutEyes(head('smile'))};for(const k in HD)hw.append(HD[k]);
const glow=el('circle',{r:9,fill:'none',stroke:'#FFE14D','stroke-width':2.5,opacity:0},hw);
// drawing order: arms and pipes go behind the head, so a raised arm never covers the face
fig.append(AL.g,HL,...LEG.map(l=>l.g),...SH,body,AR.g,HR,pipes,heart,dots,hw);

// two bones, bending the way we ask
const ik=(ax,ay,bx,by,l1,l2,s)=>{let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01;const m=l1+l2-.05;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}
 const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return[ax+dx/d*a-dy/d*h*s,ay+dy/d*a+dx/d*h*s,bx,by]};
// pose: x,y where the feet stand; r turn; d how far the hips sink; then left hand, right hand, left foot, right foot
const POSE={
 idle:t=>{const b=Math.sin(t*1.8)*.7;return{p:[122,GY,0,-b*.5,-20,-23+b,20,-23+b,-8,-7,8,-7],m:'smile',q:0}},
 jump:t=>{const u=(t%.95)/.95;if(u<.3){const k=Math.sin(u/.3*Math.PI/2);return{p:[122,GY,0,13*k,-32,-38+8*k,32,-38+8*k,-11,-7,11,-7],m:'joy',q:k}}
  const v=(u-.3)/.7,h=4*v*(1-v);return{p:[122,GY-26*h,0,(1-h)*3,-24-20*h,-36-68*h,24+20*h,-36-68*h,-9-6*h,-7-9*h,9+6*h,-7-6*h],m:'joy',q:v<.2?1:.2}},
 climb:t=>{const c=Math.sin(t*4.4),k=c*.5+.5,up=26+20*Math.sin(t*1.050-1.2);return{p:[TX-40,GY-12-up,3,0,25,-74-30*k,27,-104+30*k,21,-6-16*(1-k),23,-22+16*(1-k)],m:'smile',q:Math.abs(c)}},
 hang:t=>{const a=Math.sin(t*2.3)*9,k=cl(Math.sin(t*1.150)*1.4),r=a*Math.PI/180,L=130*S;return{p:[122-Math.sin(r)*L,BR+Math.cos(r)*L,a,0,-27,-128,27,-128,-8+4*k,-7-15*k,8+4*k,-7-15*k],m:'joy',q:k}},
 sleep:t=>{const b=Math.sin(t*1.1);return{p:[208,173,-90,0,-21-b*.4,-24,21+b*.4,-24,-9,-7,9,-7],m:'zz',q:0}}};
const SAY={idle:['Standing still.','Your heart never stops, so the messages always get around. Now pick a move.'],jump:['Boing.','Your legs squeeze and your heart thumps harder. Look at the messages go.'],climb:['Up you go.','Arms and legs take turns. Every squeeze gives the flow a push.'],hang:['Just hanging around.','Hands grip, belly works, deep breaths. Your breathing helps push things along too.'],sleep:['Shhh. This is the growing shift.','A lot of growing gets organised while you sleep. The growth messages set out from your brain, mostly when you\'re deep asleep.']};
const FLOW={idle:.3,jump:1.1,climb:.95,hang:.8,sleep:.34};
let act='idle',t0=0,until=0,P=POSE.idle(0).p.slice(),flow=.3,T=0,beat=0,bits=[],rip=[],owe=0,turn=0;
let J=null;
function draw(m,q){
 const [x,y,r,d,lx,ly,rx,ry,ax,ay,bx,by]=P;fig.setAttribute('transform',`translate(${x} ${y}) scale(${S}) rotate(${r})`);
 const sy=-75+d,hy=-43+d,A=ik(-12,sy,lx,ly,28,27,ly<sy?-1:1),B=ik(12,sy,rx,ry,28,27,act==='climb'||ry<sy?1:-1),C=ik(-8,hy,ax,ay,18.1,18.1,act==='climb'?-1:1),E=ik(8,hy,bx,by,18.1,18.1,-1);
 const ln=(sx,sy,J)=>`M${sx.toFixed(1)} ${sy.toFixed(1)}L${J.slice(0,2).map(v=>v.toFixed(1)).join(' ')}L${J.slice(2).map(v=>v.toFixed(1)).join(' ')}`;
 [[AL,-12,sy,A],[AR,12,sy,B],[LEG[0],-8,hy,C],[LEG[1],8,hy,E]].forEach(([l,sx,yy,j])=>{const p=ln(sx,yy,j);l.a.setAttribute('d',p);l.b.setAttribute('d',p)});
 HL.setAttribute('transform',`translate(${A[2]} ${A[3]})`);HR.setAttribute('transform',`translate(${B[2]} ${B[3]})`);
 [[SH[0],C],[SH[1],E]].forEach(([s,j])=>s.setAttribute('transform',`translate(${j[2]} ${j[3]+7})`));
 body.setAttribute('transform',`translate(0 ${d})`);hw.setAttribute('transform',`translate(0 ${d})`);heart.setAttribute('transform',`translate(0 ${-60+d})`);
 const h=[0,-60+d];J=[[h,[-9,sy+3],A.slice(0,2),A.slice(2)],[h,[9,sy+3],B.slice(0,2),B.slice(2)],[h,[-7,hy],C.slice(0,2),C.slice(2)],[h,[7,hy],E.slice(0,2),E.slice(2)]];
 J.forEach((p,i)=>PP[i].setAttribute('d','M'+p.map(v=>v.map(n=>n.toFixed(1)).join(' ')).join('L')));
 for(const k in HD)HD[k].style.display=k===m?'':'none';
 hb.setAttribute('transform',`scale(${(1+.28*Math.max(0,Math.sin(beat))**3).toFixed(3)})`)}
const along=(p,s)=>{let i=0,l;for(;i<p.length-1;i++){l=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);if(s<=l)return[p[i][0]+(p[i+1][0]-p[i][0])*s/l,p[i][1]+(p[i+1][1]-p[i][1])*s/l];s-=l}return null};
const pool=[],use=(i,x,y,r)=>{const c=pool[i]||(pool[i]=el('circle',{fill:'#FF5A36',stroke:O,'stroke-width':.9},dots));c.style.display='';c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('r',r)};
const rpool=[],ring=(i,x,y,k)=>{const c=rpool[i]||(rpool[i]=el('circle',{fill:'none',stroke:'#FFF3E0','stroke-width':2.2},dots));c.style.display='';c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',6+k*8);c.setAttribute('opacity',(1-k).toFixed(2))};
const night=()=>act==='sleep';
function messages(){let n=0;const rad=night()?3.9:3;bits=bits.filter(b=>{
  // at night they start in the head, slip down behind the face and out through the heart
  if(b.s<0){const y=-60+P[3]+b.s;if(y>-82)use(n++,0,y,rad);return true}
  const q=along(J[b.b],b.s);if(!q){const e=J[b.b][3];rip.push([b.b,0]);return false}use(n++,q[0],q[1],rad);return true});
 for(;n<pool.length;n++)if(pool[n])pool[n].style.display='none';
 let m=0;rip=rip.filter(r=>r[1]<1);rip.forEach(([b,k])=>ring(m++,...J[b][3],k));for(;m<rpool.length;m++)rpool[m].style.display='none'}
function step(dt){
 T+=dt;if(act!=='idle'&&act!=='sleep'&&T>until){set('idle')}
 const o=POSE[act](T-t0),k=1-Math.pow(act==='sleep'?.02:.00004,dt);
 P=P.map((v,i)=>v+(o.p[i]-v)*k);
 flow+=(FLOW[act]*(1+o.q*.35)-flow)*(1-Math.pow(.06,dt));beat+=dt*(3.5+flow*9);
 owe+=dt*(1.6+flow*9);while(owe>1){owe--;bits.push({b:turn++%4,s:night()?-54:6})}
 const v=16+flow*105;bits.forEach(b=>b.s+=v*dt);rip.forEach(r=>r[1]+=dt*2.2);
 glow.setAttribute('cx',0);glow.setAttribute('cy',-116);const g=(T*.7)%1;glow.setAttribute('r',5+g*13);glow.setAttribute('opacity',night()?(1-g).toFixed(2):0);
 draw(o.m,o.q);messages()}
// motion turned off in the settings: one still picture for each move, with more messages on the go when moving
const STILL={idle:0,jump:.6,climb:1.6,hang:.6,sleep:0};
function still(){const o=POSE[act](STILL[act]);P=o.p.slice();draw(o.m,0);bits=[];rip=[];const n=act==='idle'?2:act==='sleep'?3:6;for(let b=0;b<4;b++)for(let i=0;i<n;i++)bits.push({b,s:10+i*(78/n)});messages();glow.setAttribute('cy',-116);glow.setAttribute('opacity',night()?1:0)}
function set(a){const was=act;act=a;t0=T;if((a==='sleep')!==(was==='sleep'))bits=[];box.classList.toggle('dark',a==='sleep');
 if(a!=='idle'||was!=='idle'&&was==='sleep')say.innerHTML=`<b>${SAY[a][0]}</b>${SAY[a][1]}`;
 btn.forEach(b=>b.classList.toggle('on',b.dataset.a===a&&a!=='sleep'));const l=btn[3];l.setAttribute('aria-pressed',a==='sleep');l.textContent=a==='sleep'?'Wake up':'Lights out';if(calm)still()}
const go=a=>{if(a==='sleep'){set(act==='sleep'?'idle':'sleep');return}
 // tapping the same move again keeps it going
 if(act===a)until=Math.min(until+1.9,T+7.6);else{set(a);until=T+({jump:2.850,climb:5.5,hang:5.5})[a]}};
btn.forEach(b=>b.addEventListener('click',()=>go(b.dataset.a)));
{const order=['jump','climb','hang'];svg.addEventListener('click',()=>go(act==='sleep'?'sleep':act==='idle'?order[Math.floor(T)%3]:act))}
say.innerHTML=`<b>${SAY.idle[0]}</b>${SAY.idle[1]}`;
if(calm)still();else{draw('smile',0);let last=0,seen=false,run=false;const loop=n=>{if(!seen){run=false;return}const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);requestAnimationFrame(loop)};
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!run){run=true;last=performance.now();requestAnimationFrame(loop)}}).observe(svg)}
}
// the book's dot has gone inside: it's one of the messages here
targets.push(c=>/^13[bc]$/.test(c.dataset.page)?{x:D.x,y:D.y,s:0}:undefined);

/* ---------- pick a comeback ---------- */
{const box=$('#cbk'),SAYS=[["You're getting big!"],["You're so skinny!"],["Gee, you're small","for your age."],["Haven't you","shot up!"]],OK=["I'm good,","thanks."],NO=["Please don't talk","about my body."],BUSY=["It's busy","growing."],
 // two replies made for each comment, then the three that always work. Cheeky is fine, a dig at anyone's size or looks isn't.
 BACK=[[["You're getting","small."],["That's the plan."]],[["You're so chatty!"],["This is my size."]],[["Great for","hide and seek."],["I'm right","on time."]],[["Taller than you","soon."],["I ate magic","beans."]]].map(x=>[...x,OK,BUSY,NO]);
 let i=0,r=-1;
 const bub=(x,y,w,l,f,flip,cls)=>{const h=l.length*23+24;return`<g transform="translate(${x} ${y})"><g class="${cls}"><path d="M${-w/2+14} ${-h} H${w/2-14} Q${w/2} ${-h} ${w/2} ${-h+14} V-14 Q${w/2} 0 ${w/2-14} 0 ${flip?`H${w/2-34} L${w/2-22} 19 L${w/2-58} 0`:`H${-w/2+58} L${-w/2+16} 17 L${-w/2+34} 0`} H${-w/2+14} Q${-w/2} 0 ${-w/2} -14 V${-h+14} Q${-w/2} ${-h} ${-w/2+14} ${-h}Z" fill="${f}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${l.map((t,n)=>`<text class="bub" y="${-h+31+n*23}" fill="${O}">${t}</text>`).join('')}</g></g>`};
 box.innerHTML=`<svg viewBox="0 0 480 214" role="img"></svg><div class="cpan"><div class="rp" role="group" aria-label="Pick a comeback">${BACK[0].map(()=>'<button type="button" aria-pressed="false"></button>').join('')}</div><button type="button" class="dnx">Next comment</button></div>`;
 const s=box.querySelector('svg'),b=[...box.querySelectorAll('.rp button')];
 const show=()=>{const a=r<0?null:BACK[i][r];s.setAttribute('aria-label',`Someone says: ${SAYS[i].join(' ')} ${a?'You say: '+a.join(' '):''}`);
  s.innerHTML=`<rect width="480" height="214" fill="#9EE6C9"/><path d="M0 196 H480 V214 H0Z" fill="#00A86B" stroke="${O}" stroke-width="3.5"/>${bub(118,92,208,SAYS[i],'#F4EDE1',false,r<0?'in':'')}<g transform="translate(262 198) scale(1.150)">${kid(0,a?'wave':'hmm',a?{mood:'smile'}:{look:-1.5})}</g>${a?bub(381,78,190,a,'#FFE14D',false,'in'):''}`;
  b.forEach((x,j)=>{x.textContent=BACK[i][j].join(' ');x.setAttribute('aria-pressed',j===r)})};
 b.forEach((x,j)=>x.addEventListener('click',()=>{r=j;show()}));box.querySelector('.dnx').addEventListener('click',()=>{i=(i+1)%SAYS.length;r=-1;show()});show()}

/* ---------- the packet: find what never came out of a kitchen ---------- */
{const box=$('#pack'),IT=[['Oats',0,'That\'s porridge.'],['sugar',0,'Most kitchens have it. It\'s second on this list, and lists start with whatever there\'s most of.'],['maltodextrin',1,'A powder made from starch. Cheap, and good for bulking things out.'],['sunflower oil',0,'Next to the stove.'],['humectant (420)',1,'420 is sorbitol. It holds on to water, so the bar stays soft on a shelf for months.'],['honey (2%)',0,'It\'s real honey, all right. Two per cent of it.'],['emulsifier (471)',1,'471 stops the oil and water splitting up, so it all looks smooth.'],['salt',0,'On the table.'],['artificial flavour',1,'Made to taste like strawberry. Now find the strawberries on the list.'],['colour (129)',1,'Approved additives get a code. 129 is a red dye. A number where a strawberry should be.']],N=IT.filter(x=>x[1]).length;
 const loud='font-family="Archivo Black,sans-serif"';
 box.innerHTML=`<h3>Packet detectives</h3><p>A made-up snack with very real tricks. Tap the ingredients you'd never find in a kitchen.</p>
 <svg class="bar" viewBox="0 0 480 150" role="img" aria-label="A muesli bar wrapper: Turbo Bar, strawberry and honey, made with real honey"><path d="M16 14 l8 8 8 -8 8 8 8 -8 V136 l-8 8 -8 -8 -8 8 -8 -8Z M432 14 l8 8 8 -8 8 8 8 -8 V136 l-8 8 -8 -8 -8 8 -8 -8Z" fill="#C2185B" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M40 12 Q240 2 440 12 V138 Q240 148 40 138Z" fill="#FF4FA3" stroke="${O}" stroke-width="4"/><path d="M42 100 Q240 60 438 110 V137 Q240 146 42 137Z" fill="#FFE14D"/>
 <g transform="translate(98 76)" stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M-30 -14 C-34 -34 34 -34 30 -14 C28 14 12 36 0 42 C-12 36 -28 14 -30 -14Z" fill="#D62D20"/><path d="M-22 -26 L-8 -30 L0 -44 L8 -30 L22 -26 L8 -20 L0 -12 L-8 -20Z" fill="#3FA35B"/><path d="M-24 -4 H-2 V4 Q-13 14 -24 4Z M2 -4 H24 V4 Q13 14 2 4Z" fill="${O}"/><path d="M-10 18 Q2 28 12 16" fill="none"/><path d="M-33 6 l-18 -12 M32 6 l16 -18" fill="none"/><circle cx="50" cy="-16" r="6" fill="#fff"/></g>
 <g ${loud}><text x="156" y="68" font-size="42" fill="#fff" stroke="${O}" stroke-width="9" stroke-linejoin="round" paint-order="stroke" transform="rotate(-3 156 68)">TURBO BAR</text><text x="160" y="92" font-size="17" fill="${O}">strawberry &amp; honey</text><g transform="translate(322 119) rotate(-3)"><rect x="-108" y="-17" width="216" height="33" rx="16" fill="#00804F" stroke="${O}" stroke-width="3.5"/><text y="7" font-size="17" fill="#fff" text-anchor="middle">WITH REAL HONEY!</text></g></g></svg>
 <div class="ing"><b>Ingredients:</b><div>${IT.map(([t])=>`<button type="button">${t}</button>`).join('')}</div></div><p class="fb so" aria-live="polite">Five of these came from a factory. Found any?</p>`;
 const b=[...box.querySelectorAll('.ing button')],fb=box.querySelector('.fb');let got=0;
 b.forEach((x,i)=>x.addEventListener('click',()=>{const [t,f,n]=IT[i],nw=!x.classList.contains('fac');
  if(f){if(nw){x.classList.add('fac');got++;YB.mark(x,true)}YB.bar(fb,true,n+(nw&&got===N?' <strong>That\'s all five.</strong> And the front only bragged about the honey.':''))}
  else{if(!x.querySelector('.mk')){x.classList.add('kit');YB.mark(x,false)}YB.bar(fb,false,n)}}))}

/* ---------- the phone bed ---------- */
{const box=$('#pbed'),s=box.querySelector('svg'),b=[...box.querySelectorAll('button')],say=$('#pbsay');
 const phone=(x,y,c,zz,i)=>`<g transform="translate(${x} ${y})"><g class="${zz?'tuck':'bz'}" style="animation-delay:${i*.08}s"><rect x="-13" y="-46" width="26" height="50" rx="6" fill="${c}" stroke="${O}" stroke-width="3"/><rect x="-8.5" y="-39" width="17" height="33" rx="2" fill="${zz?'#2B2D8C':'#fff'}"/>${zz?'<path d="M-6 -25 q2.5 2.5 5 0 M1 -25 q2.5 2.5 5 0" fill="none" stroke="#F4EDE1" stroke-width="1.8" stroke-linecap="round"/><path d="M-2 -17 q2 2 4 0" fill="none" stroke="#F4EDE1" stroke-width="1.8" stroke-linecap="round"/>':`<circle cx="-3.5" cy="-27" r="2" fill="${O}"/><circle cx="3.5" cy="-27" r="2" fill="${O}"/><ellipse cy="-18" rx="3" ry="3.5" fill="${O}"/>`}</g></g>`;
 const ping=(x,y,t)=>`<g transform="translate(${x} ${y})"><g class="bz"><circle r="11" fill="#D62D20" stroke="${O}" stroke-width="2.5"/><text y="5" font-size="13" text-anchor="middle" fill="#fff" font-family="Archivo Black,sans-serif">${t}</text></g></g>`;
 // a phone-sized bed on its own little cupboard, so nobody takes it for a kid's: empty while everyone's scrolling, three phones tucked in once a time is picked
 const bed=zz=>`<g stroke="${O}" stroke-width="3.5" stroke-linejoin="round"><path d="M352 188 H456 V224 H352Z" fill="#FFE14D"/><path d="M344 178 H464 V190 H344Z" fill="#F4EDE1"/></g><text x="404" y="212" font-size="13" text-anchor="middle" fill="${O}" font-family="Archivo Black,sans-serif">PHONE BED</text><g transform="translate(404 148) scale(.74)"><path d="M-62 -46 Q-62 -58 -50 -58 H50 Q62 -58 62 -46 V22 H-62Z" fill="#B8601F" stroke="${O}" stroke-width="3.5"/>${zz?phone(-34,2,'#FF5A36',zz,0)+phone(0,2,'#FFE14D',zz,1)+phone(34,2,'#6B2FE0',zz,2):''}<path d="M-62 -14 Q-31 -22 0 -14 T62 -14 V24 H-62Z" fill="#9EE6C9" stroke="${O}" stroke-width="3.5"/><path d="M-62 -4 Q-31 -12 0 -4 T62 -4" fill="none" stroke="${O}" stroke-width="2.5"/><path d="M-70 -30 V38 M70 -30 V38" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M-70 -30 V38 M70 -30 V38" stroke="#D98A45" stroke-width="7" stroke-linecap="round"/>${zz?`<g fill="#F4EDE1" stroke="${O}" stroke-width="3" paint-order="stroke" font-family="Archivo Black,sans-serif"><text class="zz" x="28" y="-66" font-size="17">z</text><text class="zz" style="animation-delay:.5s" x="42" y="-80" font-size="22">z</text><text class="zz" style="animation-delay:1s" x="60" y="-96" font-size="27">Z</text></g>`:''}</g>`;
 const room=(w,f)=>`<rect width="480" height="236" fill="${w}"/><rect y="196" width="480" height="40" fill="${f}"/><path d="M0 196 H480" stroke="${O}" stroke-width="3.5"/>`;
 const win=(sky,x)=>`<g stroke="${O}" stroke-width="3.5"><rect x="190" y="24" width="96" height="78" rx="4" fill="${sky}"/>${x}<path d="M238 24 V102 M190 63 H286" fill="none"/><rect x="190" y="24" width="96" height="78" rx="4" fill="none" stroke-width="5"/></g>`;
 const who=(n,x,y,o,z=1.250)=>`<g transform="translate(${x} ${y}) scale(${z})">${kid(n,'idle',o)}</g>`;
 const scr=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-10" y="-17" width="20" height="33" rx="4" fill="${O}" stroke="${O}" stroke-width="3"/><rect x="-7" y="-13" width="14" height="25" fill="#8FD3FF"/></g>`;
 const table=`<path d="M22 172 H282 V188 H22Z" fill="#D98A45" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M40 188 V232 M264 188 V232" stroke="${O}" stroke-width="13"/><path d="M40 188 V232 M264 188 V232" stroke="#D98A45" stroke-width="6"/>`;
 const bowl=(x,c)=>`<path d="M${x-25} 153 H${x+25} Q${x+22} 173 ${x} 173 Q${x-22} 173 ${x-25} 153Z" fill="${c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`;
 const SC=[
  // morning: straight out of bed, sun coming up, toast. Only the phones are still asleep
  ()=>room('#FFD9A0','#C98A5E')+`<g transform="translate(-66 0)">${win('#FFB38A',`<path d="M190 86 a48 34 0 0 1 96 0 V102 H190Z" fill="#FFE14D"/>`)}</g>`
   +`<g stroke="${O}" stroke-width="3.5" stroke-linejoin="round"><path d="M128 154 H222 V208 H128Z" fill="#D98A45"/><path d="M175 162 V208" fill="none"/><path d="M122 144 H228 V156 H122Z" fill="#F4EDE1"/><path d="M158 118 q0 -9 9 -9 h18 q9 0 9 9 v8 h-36Z" fill="#E0A050"/><path d="M148 144 V130 Q148 120 158 120 H194 Q204 120 204 130 V144Z" fill="#D62D20"/><path d="M204 128 h7" fill="none"/></g>`
   +`<path d="M62 80 L49 66 L62 67 L60 52 L75 63 L82 74Z" fill="#6B2F1F" stroke="${O}" stroke-width="3.4" stroke-linejoin="round"/>`
   +who(0,76,216,{mood:'joy',pj:1,arms:[[-13,-75,-20,-60,-17,-45],[13,-75,34,-62,27,-80]]})
   +`<g transform="translate(111 105) rotate(8)"><path d="M-12 12 V-3 Q-16 -13 -6 -13 H8 Q16 -13 12 -3 V12Z" fill="#E0A050" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M-7 7 V-2 Q-9 -8 -4 -8 H5 Q9 -8 7 -2 V7Z" fill="#FFE14D"/></g>`
   +who(2,280,218,{pj:1,look:-1.5,arms:[[-13,-75,-20,-60,-17,-45],[13,-75,27,-62,17,-74]]},1.300)+`<g transform="translate(303 122)"><path d="M-9 -9 H9 V5 Q9 10 4 10 H-4 Q-9 10 -9 5Z" fill="#F4EDE1" stroke="${O}" stroke-width="3"/><path d="M9 -5 q8 0 8 5 t-8 5" fill="none" stroke="${O}" stroke-width="3"/><path d="M-4 -15 q4 -5 0 -10 M4 -15 q4 -5 0 -10" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g>`,
  ()=>room('#8FD3FF','#5F8F73')+who(0,92,236,{mood:'joy',arms:[[-13,-75,-26,-62,-14,-52],[13,-75,28,-72,34,-90]]})+who(2,218,240,{mood:'joy',look:-1.5,arms:[[-13,-75,-28,-66,-22,-54],[13,-75,26,-62,15,-52]]},1.350)+table+`<g fill="#7BC62D" stroke="${O}" stroke-width="3">${[[80,150],[98,146],[112,151]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g><g fill="#FF5A36" stroke="${O}" stroke-width="3">${[[192,150],[208,145],[224,151]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`+bowl(96,'#F4EDE1')+bowl(208,'#FFE14D'),
  ()=>room('#2B2D8C','#3B2A5C')+win('#14213D',`<circle cx="262" cy="48" r="11" fill="#F4EDE1"/><circle cx="212" cy="46" r="2" fill="#F4EDE1" stroke="none"/><circle cx="222" cy="80" r="2" fill="#F4EDE1" stroke="none"/>`)+`<path d="M30 116 Q30 98 48 98 H252 Q270 98 270 116 V206 H30Z" fill="#E0457B" stroke="${O}" stroke-width="3.5"/>`+who(0,112,238,{pj:1,arms:[[-13,-75,-25,-60,-10,-50],[13,-75,24,-62,22,-52]],look:1})+who(2,190,242,{pj:1,look:-2,arms:[[-13,-75,-26,-62,-22,-52],[13,-75,24,-60,8,-50]]},1.3)+`<g stroke="${O}" stroke-width="3.5" stroke-linejoin="round"><path d="M150 186 L108 178 V152 L150 160 L192 152 V178Z" fill="#FFE14D"/><path d="M150 160 V186" fill="none"/></g><path d="M20 200 Q20 180 36 180 H264 Q280 180 280 200 V242 H20Z" fill="#C2185B" stroke="${O}" stroke-width="3.5"/>`];
 const awake=room('#C9B6FF','#6E5A8A')+who(0,92,236,{mood:'hmm',arms:[[-13,-75,-26,-62,-8,-62],[13,-75,25,-62,12,-62]]})+scr(97,152)+who(2,218,240,{mood:'hmm',arms:[[-13,-75,-26,-62,-8,-62],[13,-75,25,-62,12,-62]]},1.350)+scr(222,150)+table+bowl(60,'#F4EDE1')+bowl(176,'#FFE14D')+ping(124,128,9)+ping(251,124,27);
 const TX=[['First hour after you wake up: no screens.','The phones are having a lie-in. Have your toast.'],['Every meal: no screens.','Food, faces, gossip. Phones can\'t eat anyway.'],['Last hour before bed: no screens.','Phones go to bed first. It helps you fall asleep faster and sleep better.']];
 s.innerHTML=awake+bed(false);say.innerHTML='<b>Everyone\'s here. Nobody\'s home.</b>Tap a time to put the phones to bed.';
 b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));s.innerHTML=SC[i]()+bed(true);say.innerHTML=`<b>${TX[i][0]}</b>${TX[i][1]}`}))}
}
