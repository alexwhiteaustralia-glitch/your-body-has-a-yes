// Page 20, Good company: the rings, the trust bridge, the trees and the cards, the love songs, and the scene before it.
// Uses the helpers app.js puts on window.YB. Nothing here is saved. The drawings are plain strings, so the print book uses the same ones.
{
const O='#141213',ink=(s,w=4)=>`<g fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;

/* ---------- drawings ---------- */
const rings=[[230,'#8FD3FF','one day, maybe',-196],[172,'#FF8FC7','people you pick',-129],[114,'#FFE14D','family',-80],[56,'#FF5A36','you',-20]]
 .map(([r,c,t,y])=>`<path d="M${240-r} 246 A${r} ${r} 0 0 1 ${240+r} 246Z" fill="${c}" stroke="${O}" stroke-width="4"/><text x="240" y="${246+y}">${t}</text>`).join('');

// the bridge: six planks on a sagging rope
const sag=x=>112+26*(1-((x-240)/150)**2),PX=[0,1,2,3,4,5].map(i=>94+i*50);
const bridge=planks=>`<path d="M0 112 H90 L78 200 H0Z M480 112 H390 L402 200 H480Z" fill="#7BC62D" stroke="${O}" stroke-width="4"/><path d="M0 128 H88 L78 200 H0Z M480 128 H392 L402 200 H480Z" fill="#8A5A34" stroke="${O}" stroke-width="4"/>
 <path d="M84 112 V62 M396 112 V62" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M84 68 Q240 122 396 68" fill="none" stroke="#F4EDE1" stroke-width="4"/><path d="M88 112 Q240 164 392 112" fill="none" stroke="#F4EDE1" stroke-width="5"/>
 ${PX.map(x=>{const y=sag(x+21);return`<path d="M${x+21} ${y-2} V${68+27*(1-((x-219)/156)**2)}" stroke="#F4EDE1" stroke-width="2.5"/>`}).join('')}
 ${PX.map((x,i)=>{const y=sag(x+21);return`<g transform="translate(${x} ${y-7})"><rect class="plk${planks[i]?' '+planks[i]:''}" width="44" height="14" rx="3" fill="#F2C28B" stroke="${O}" stroke-width="3.5"/></g>`}).join('')}`;

// the two friends on the bridge, about 12. Feet at 0,0, facing right; the second one is flipped. Same line and flat colour as Dan and Sam
const KID=[{sk:'#D9A070',top:'#FF5A36',leg:'#2B2D8C',sh:'#F4EDE1',hr:'#6B2F1F'},{sk:'#7D4C33',top:'#FFE14D',leg:'#8FD3FF',sh:'#FF8FC7',hr:'#5E3422',g:1},{sk:'#C98A5E',top:'#6B2FE0',leg:'#4B4340',sh:'#F4EDE1',hr:'#C9C2BC'}];
const ARMS={idle:[[-13,-75,-20,-60,-17,-45],[13,-75,20,-60,18,-45]],wave:[[-13,-75,-20,-60,-17,-45],[13,-75,28,-78,31,-100]],out:[[-13,-75,-28,-76,-38,-64],[13,-75,28,-74,38,-86]],hmm:[[-13,-75,-20,-60,-17,-45],[13,-75,25,-60,11,-83]],five:[[-13,-75,-21,-61,-18,-46],[13,-75,24,-80,33,-98]]};
const kid=(n,pose)=>{const k=KID[n],P=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
 // a sleeve with a hand on the end
 const arm=([a,b,c,d,e,f],cl)=>{const m=`M${a} ${b} Q${c} ${d} ${e} ${f}`,h=`<circle cx="${e}" cy="${f}" r="5.200" fill="${k.sk}" stroke="${O}" stroke-width="2.600"/>`;return`<g class="${cl}" style="transform-origin:${c}px ${d}px">${h}${P(m,O,14.5)}${P(m,k.top,9.5)}<circle cx="${e}" cy="${f}" r="4" fill="${k.sk}" stroke="none"/></g>`};
 const leg=(x,c)=>`<g class="lg ${c}" style="transform-origin:${x}px -40px">${P(`M${x} -42 V-7`,O,16)}${P(`M${x} -42 V-8`,k.leg,11,'stroke-linecap="butt"')}<path d="M${x-7} -9 H${x+5} Q${x+12} -7 ${x+12} 0 H${x-7}Z" fill="${k.sh}" stroke="${O}" stroke-width="2.600"/></g>`;
 const [A,B]=ARMS[pose],sad=pose==='out',hm=pose==='hmm',joy=pose==='wave'||pose==='five';
 const hair=n?`<g fill="${k.hr}" stroke="none">${[[-16,-106,8],[-14,-117,9],[-4,-123,10],[8,-121,9],[15,-112,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:`<path d="M-19 -82 C-25 -112 -18 -124 0 -124 C17 -124 21 -114 19 -103 C10 -104 2 -108 -2 -113 C-5 -106 -10 -101 -13 -99 L-12 -82Z" fill="${k.hr}" stroke="${O}" stroke-width="2.600"/>`;
 const eye=x=>`<circle cx="${x}" cy="-101" r="2.300" fill="${O}" stroke="none"/>`;
 return`<g stroke-linecap="round" stroke-linejoin="round">${leg(-8,'l1')}${leg(8,'l2')}<g class="up">${arm(A,'a1')}
 <path d="M-15 -80 Q0 -86 15 -80 L17 -40 Q0 -36 -17 -40Z" fill="${k.top}" stroke="${O}" stroke-width="3"/>${n===2?'':n?`<path d="M-15.500 -62 H15.500" stroke="#2B2D8C" stroke-width="6" stroke-linecap="butt"/>`:`<path d="M-9 -52 H9 L11 -43 H-11Z" fill="none" stroke="${O}" stroke-width="2"/><path d="M-4 -80 v9 M4 -80 v9" stroke="#F4EDE1" stroke-width="2.200"/>`}
 <g class="hd" transform="rotate(${sad?-7:hm?5:0} 0 -84)"><path d="M-5 -88 V-79 Q0 -76 5 -79 V-88Z" fill="${k.sk}" stroke="${O}" stroke-width="2.600"/>${n?hair:''}<path d="M-16 -104 C-16 -121 17 -121 17 -104 C17 -91 10 -84 1 -84 C-9 -84 -16 -91 -16 -104Z" fill="${k.sk}" stroke="${O}" stroke-width="3"/>${n?`<path d="M-15 -108 Q-6 -117 2 -112 Q10 -117 16 -108 Q12 -120 0 -120 Q-12 -120 -15 -108Z" fill="${k.hr}" stroke="none"/>`:hair}
 ${eye(-1)}${eye(10)}${k.g?`<g fill="none" stroke="${n?'#F4EDE1':O}" stroke-width="2"><circle cx="-1.500" cy="-101" r="5.300"/><circle cx="10.500" cy="-101" r="5.300"/><path d="M-7 -102 L-15 -104"/></g>`:''}
 <path d="${sad?'M-5 -109 l7 -2.500 M14 -108 l-6 -3':hm?'M-5 -109 h6 M7 -112 l6 -1':'M-5 -109 q3 -3 6 -1 M7 -110 q3 -2 6 1'}" stroke="${n?'#17100E':O}" stroke-width="2.200" fill="none"/>
 ${joy?`<path d="M-2 -94 Q5 -92 12 -94 Q10 -86 5 -86 Q0 -86 -2 -94Z" fill="#7A1F2E" stroke="${O}" stroke-width="1.800"/><path d="M0 -93 Q5 -91.500 10 -93 L9.500 -91 Q5 -90 1 -91Z" fill="#fff" stroke="none"/>`:`<path d="${sad?'M1 -89 q4 -4 8 0':hm?'M1 -90 h8':'M0 -92 q5 4 9 0'}" fill="none" stroke="${n?'#17100E':O}" stroke-width="2.400"/>`}</g>${arm(B,'a2')}</g></g>`};

const face=(x,y,mood,c=O)=>`<circle cx="${x-10}" cy="${y}" r="3.6" fill="${c}" stroke="none"/><circle cx="${x+10}" cy="${y}" r="3.6" fill="${c}" stroke="none"/><path d="M${x-9} ${y+(mood?16:11)} q9 ${mood?-8:9} 18 0" stroke="${c}"/>`;
// a gum tree, roots and all. x is the middle of the trunk; the ground is at 0
const tree=(c,mood)=>`<path d="M-15 0 C-40 8 -50 6 -70 20 M-10 4 C-18 16 -26 18 -30 30 M0 4 V34 M10 4 C18 16 26 18 30 30 M15 0 C40 8 50 6 70 20" stroke="${O}" stroke-width="12"/><path d="M-15 0 C-40 8 -50 6 -70 20 M-10 4 C-18 16 -26 18 -30 30 M0 4 V34 M10 4 C18 16 26 18 30 30 M15 0 C40 8 50 6 70 20" stroke="#EBDCC4" stroke-width="5"/>
 <path d="M-22 6 C-14 -40 -20 -90 -13 -140 H13 C20 -90 14 -40 22 6Z" fill="#EBDCC4"/><path d="M-12 -24 q8 6 0 16 M8 -112 q-8 8 0 18" stroke="#B99B78" stroke-width="5"/>
 <path d="M-8 -122 C-52 -110 -84 -134 -66 -162 C-84 -192 -44 -214 -24 -200 C-8 -226 34 -222 40 -198 C74 -204 88 -168 66 -152 C76 -124 30 -110 10 -122Z" fill="${c}"/>
 ${face(0,-76,mood)}`;
// the same possum as page 10. asleep in the hammock it's a head and two paws; on the ground it's all there
const limb=(d,w=12,c='#6E645F')=>`<path d="${d}" stroke-width="${w+6}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
const phead=(x,y,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-21 -10 C-36 -32 -14 -40 -8 -20Z M21 -10 C36 -32 14 -40 8 -20Z" fill="#F2B8B5"/><path d="M-26 0 C-26 -30 26 -30 26 0 C26 17 12 26 0 26 C-12 26 -26 17 -26 0Z" fill="#A2968E"/><path d="M0 2 C9 2 17 8 16 15 C14 22 7 26 0 26 C-7 26 -14 22 -16 15 C-17 8 -9 2 0 2Z" fill="#EFE5D9" stroke="none"/>${f}<path d="M-4.500 3 h9 l-4.500 5.500z" fill="#F08FA0" stroke-width="2"/></g>`;
const peye=(px,py)=>[-10,10].map(x=>`<circle cx="${x}" cy="-3" r="6.500" fill="#fff" stroke-width="2.500"/><circle cx="${x+px}" cy="${-3+py}" r="2.800" fill="${O}" stroke="none"/>`).join('');
const label=(x,y,t,c='#F4EDE1')=>`<text x="${x}" y="${y}" fill="${c}" stroke="none">${t}</text>`;
const GR=232;
// both=true draws the pair; false draws what's left when one goes. The website holds the two and fades between them.
const trees=both=>{const sky=`<rect width="520" height="280" fill="#8FD3FF"/><path d="M0 ${GR} V206 C90 178 170 204 250 210 C340 182 440 176 520 200 V${GR}Z" fill="#9EE6C9"/><path d="M226 74 a17 17 0 0 1 8 -32 a24 24 0 0 1 45 -4 a18 18 0 0 1 14 36Z" fill="#fff"/><path d="M0 ${GR} H520 V280 H0Z" fill="#7A4A28"/><path d="M0 ${GR} H520" stroke="${O}" stroke-width="4"/>`;
 return sky+ink(`<g transform="translate(110 ${GR})">${tree('#2E8B57',!both)}</g>`+(both
 ?`<g class="mv leaver"><g transform="translate(410 ${GR})">${tree('#5FAE4B')}</g></g><g class="both"><path d="M126 138 Q160 168 184 176 M394 138 Q360 168 336 176" stroke="#F4EDE1" stroke-width="5"/>${phead(228,163,-12,`<path d="M-15 -4 q5 5 10 0 M5 -4 q5 5 10 0" stroke-width="3"/><path d="M-4 15 q4 4 8 0" stroke-width="2.500"/>`)}<path d="M178 172 Q260 192 342 172 Q328 222 260 222 Q192 222 178 172Z" fill="#FF5A36"/><path d="M206 181 Q212 208 224 217 M260 184 V221 M314 181 Q308 208 296 217" stroke="#FFE14D" stroke-width="6"/><g fill="#6E645F"><ellipse cx="258" cy="190" rx="8" ry="6"/><ellipse cx="204" cy="184" rx="8" ry="6"/></g><path d="M330 176 q18 34 34 20 q8 -10 -4 -12" stroke-width="12"/><path d="M330 176 q18 34 34 20 q8 -10 -4 -12" stroke="#4B4340" stroke-width="6"/></g>`
 :''))};
// what's left has company: the possum hugging the trunk with the hammock for a blanket, a surfboard, a cockatoo on a ball
const treesLeft=ink(`<g class="only">
 <g transform="translate(318 238) rotate(6)"><path d="M17 -40 q24 6 20 32 q-10 -8 -22 -8Z" fill="#2B2D8C"/><path d="M0 -176 C27 -138 31 -62 16 0 Q0 6 -16 0 C-31 -62 -27 -138 0 -176Z" fill="#FF8FC7"/><path d="M-25.500 -98 Q0 -86 25.500 -98 L26 -78 Q0 -66 -26 -78Z" fill="#FFE14D" stroke-width="3"/><path d="M0 -170 V0" stroke="#F4EDE1" stroke-width="3"/></g>
 <g transform="translate(436 ${GR})"><circle cy="-20" r="20" fill="#fff"/><path d="M0 -30 l9 7 -3.500 11 h-11 l-3.500 -11z" fill="${O}" stroke-width="2"/><path d="M0 -30 V-40 M9 -23 L18.500 -26 M5.500 -12 L11 -3 M-5.500 -12 L-11 -3 M-9 -23 L-18.500 -26" stroke-width="2.500"/>
  <path d="M-6 -40 v-10 M6 -40 v-10" stroke-width="4"/><path d="M20 -62 L40 -40 L14 -50Z" fill="#F4EDE1" stroke-width="3"/><path d="M-22 -100 C-24 -122 10 -124 14 -102 C28 -92 32 -62 14 -50 C0 -44 -16 -50 -18 -66 C-20 -78 -16 -84 -22 -100Z" fill="#fff"/><path d="M4 -86 C22 -86 24 -64 14 -56 C4 -60 -2 -74 4 -86Z" fill="#E9E1D3" stroke-width="3"/><path d="M-8 -115 C-12 -134 -2 -142 10 -146 C8 -138 10 -136 20 -138 C15 -130 16 -126 22 -124 C14 -118 8 -114 2 -114Z" fill="#FFE14D" stroke-width="3"/><path d="M-21 -106 C-34 -104 -34 -92 -26 -88 C-24 -94 -20 -94 -18 -96Z" fill="#6E645F" stroke-width="3"/><circle cx="-9" cy="-104" r="3.200" fill="${O}" stroke="none"/></g>
 <g transform="translate(103 108) scale(.85)">${limb('M112 138 C150 150 168 124 150 108',6,'#4B4340')}<path d="M58 146 C50 98 62 76 82 76 C102 76 116 98 108 146Z" fill="#A2968E"/>${limb('M72 104 C56 98 42 94 28 90')}<path d="M62 92 C78 104 96 102 106 90 C122 106 126 132 134 148 H48 C46 128 52 106 62 92Z" fill="#FF5A36"/><path d="M76 99 C70 116 70 132 70 146 M98 97 C106 114 110 132 112 146" stroke="#FFE14D" stroke-width="7"/>${phead(80,56,-14,peye(-2.5,-1)+'<path d="M-5 14 q5 5 10 0" stroke-width="2.500"/>')}${limb('M66 122 C52 122 42 118 30 116')}</g></g>`);
// a little house of cards. you and them are the bottom pair, and everything else has been stacked on top
const HC=[
 ['you','you',[196,232,16],[124,228,-86],[86,232,0]],['them','them',[324,232,-16],[660,226,70],[660,226,70]],
 ['wk','my weekends',[260,120,0],[318,214,3],[346,215,0]],['md','my mood',[213,104,13],[470,230,-14],[296,198,0]],
 ['hb','my hobbies',[307,104,-13],[176,229,12],[396,198,0]],['fr','my other friends',[260,28,0],[326,176,-7],[346,121,0]]];
const hcard=(k,t)=>{const T=(y,x,z)=>`<text y="${y}" font-size="${z}" fill="${O}" stroke="none" style="font-size:${z}px">${x}</text>`;
 if(k==='you'||k==='them')return`<rect x="-40" y="-112" width="80" height="112" rx="10" fill="#F4EDE1"/><path d="M0 -76 C-22 -93 -17 -109 0 -98 C17 -109 22 -93 0 -76Z" fill="${k==='you'?'#FF5A36':'#2B2D8C'}" stroke-width="3"/><circle cx="-10" cy="-58" r="3.600" fill="${O}" stroke="none"/><circle cx="10" cy="-58" r="3.600" fill="${O}" stroke="none"/><path class="hmo" d="M-9 -42 q9 -5 18 0" stroke-width="3.500"/>${T(-14,t,24)}`;
 const flat=k==='wk'||k==='fr';if(flat)return`<rect x="-112" y="-17" width="224" height="34" rx="8" fill="${k==='wk'?'#FFE14D':'#9EE6C9'}"/>${T(8,t,22)}`;
 return`<rect x="-46" y="-60" width="92" height="60" rx="8" fill="${k==='md'?'#8FD3FF':'#FFB000'}"/>${T(-35,'my',21)}${T(-13,t.slice(3),21)}`};
const hpos=(c,st)=>{const [x,y,r]=c[2+st];return`translate(${x}px,${y}px) rotate(${r}deg)`};
const cards=(st=0)=>`<rect width="520" height="280" fill="#FF8FC7"/><path d="M0 232 H520 V280 H0Z" fill="#6B2FE0"/><path d="M0 232 H520" stroke="${O}" stroke-width="4"/>`+ink(HC.map(c=>`<g class="hc ${c[0]}" style="transform:${hpos(c,+st)}">${hcard(c[0],c[1])}</g>`).join(''),3.5);
const treesPair=trees(true)+label(112,78,'you')+`<g class="both">${label(412,78,'them')}</g>`;
const treesOne=trees(false)+treesLeft+label(112,78,'you');
window.YBpeople={rings,bridge,treesPair,treesOne,cards};

if(window.YB){
const {$,$$,FX,targets,cl,eio,vw,VH,D}=window.YB,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hide={x:0,y:0,s:0};
const pt=(svg,x,y)=>{const m=svg.getScreenCTM();return{x:m.e+x*m.a,y:m.f+y*m.d,k:m.a}};
$('#rings').innerHTML=rings;

/* ---------- the scene: a crowd, a handful, then you ---------- */
{const C=['#FFE14D','#FF8FC7','#9EE6C9','#8FD3FF','#C9B6FF','#FFB000'],rnd=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)},N=90;
 const sv=$('#crowd');sv.innerHTML=Array.from({length:N},(_,i)=>`<circle r="${i<6?17:7+rnd(i+3)*7}" fill="${i<6?C[i]:'#6F6A68'}" opacity="0"/>`).join('');const cs=[...sv.children];
 FX.people=(o,p)=>{const w=vw(),h=VH(),wide=w>760,cx=w*(wide?.75:.5),cy=h*(wide?.5:.74),T=calm?0:performance.now()/1000;
  const seen=cl((p-.03)/.14),few=eio(cl((p-.2)/.16)),you=cl((p-.4)/.1),fill=cl((p-.74)/.26),R=Math.min(w*(wide?.17:.3),h*.27);
  cs.forEach((c,i)=>{const x0=w*(wide?.52+.47*rnd(i+11):rnd(i+11)),y0=h*(wide?.06+.88*rnd(i+57):.52+.44*rnd(i+57)),a=i/6*Math.PI*2+T*.12;
   const x=x0+Math.sin(T*.5+i)*9,y=y0+Math.cos(T*.4+i*2)*9;
   c.setAttribute('cx',i<6?x+(cx+Math.cos(a)*R-x)*few:x);c.setAttribute('cy',i<6?y+(cy+Math.sin(a)*R-y)*few:y);
   c.setAttribute('opacity',(cl(seen*3-rnd(i)*2)*(i<6?1:1-few*.88)).toFixed(3))});
  $('#crowdfill').style.clipPath=`circle(${eio(fill)*Math.hypot(w,h)}px at ${cx}px ${cy}px)`;
  if(fill>.5)return hide;
  return p>.5?{x:cx,y:cy,s:26+you*14+(calm?0:Math.sin(T*2)*2)}:null}}

/* ---------- the bridge ---------- */
{const OPT=['Plank in','Plank out','Too soon to tell'],IT=[
  ['Saved you a seat, like they said they would.',0,'Small promise, kept.','in',2],
  ['Asked what you felt like doing.',0,'You both get a say.','in',3],
  ['Told the group chat your private news.',1,'That one hurts. Trust drops faster than it builds.','out',3],
  ['“Sorry. I shouldn\'t have done that.”',2,'Good start. That plank hangs by one rope until you see what they do next.','hang',3],
  ['Next time you told them something private, they kept it.',0,'That\'s the second half of sorry. The plank locks back in.','in',3],
  ['Stopped tickling the first time you said stop.',0,'Your no got heard.','in',4],
  ['Turned up when you were having a rotten day.',0,'Bridge built. Meet you in the middle.','in',5]];
 const box=$('#bridge'),start=['','','off','off','off','off'];
 box.classList.add('t2');box.innerHTML=`<p class="dq" tabindex="-1"></p><svg class="dst" viewBox="0 -24 480 212" aria-hidden="true">${bridge(start)}<g class="pal"><g class="fig"></g></g><g class="pal"><g class="fig"></g></g></svg><div class="dcard"><div class="op" role="group">${OPT.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="dnav"><button type="button" class="dnx">Next one</button></div></div><span class="dct"></span>`;
 const q=e=>box.querySelector(e),pl=[...box.querySelectorAll('.plk')],btn=[...box.querySelectorAll('.op button')],pal=[...box.querySelectorAll('.pal')];let i=0,done=false;
 // they stand back or come closer as the planks go; near=0 is by the edge of the frame. Meeting is a high five in the middle
 const fig=[...box.querySelectorAll('.fig')];let near=0,wk;
 const pose=(p,walk)=>fig.forEach((f,n)=>{f.innerHTML=`<g transform="scale(${n?-1.04:1} ${n?1.04:1})">${kid(n,p)}</g>`;f.setAttribute('class','fig '+p+(walk?' walk':''));});
 const place=mid=>pal.forEach((e,n)=>{const x=mid?206:38+near*6,y=mid?129:112;e.style.transform=`translate(${n?480-x:x}px,${y}px)`});
 const react=(act,last)=>{clearTimeout(wk);near=Math.max(-1,near+({in:1,out:-3,hang:0})[act]);const p={in:'wave',out:'out',hang:'hmm'}[act];
  if(last&&!calm){pose('idle',true);place(true);wk=setTimeout(()=>pose('five'),1500)}else if(last){place(true);pose('five')}else{pose(p,act==='in');place(false);wk=setTimeout(()=>fig.forEach(f=>f.classList.remove('walk')),700)}};
 const show=()=>{done=false;if(i===0){start.forEach((c,j)=>pl[j].setAttribute('class','plk '+c));near=0;place(false)}
  if(i!==0||!fig[0].firstChild||fig[0].classList.contains('five')){clearTimeout(wk);pose('idle')}
  q('.dq').textContent=IT[i][0];q('.fb').className='fb';q('.fb').textContent='';btn.forEach(b=>{b.querySelector('.mk')?.remove();b.classList.remove('out');b.removeAttribute('aria-label');b.setAttribute('aria-pressed','false')});
  q('.dct').textContent=`${i+1} of ${IT.length}`;q('.dnx').textContent=i<IT.length-1?'Next one':'Go again';q('.dnx').style.visibility='hidden'};
 btn.forEach((b,j)=>b.addEventListener('click',()=>{if(done)return;const [,a,n,act,slot]=IT[i],fb=q('.fb');
  if(j!==a){YB.mark(b,false);b.classList.add('out');fb.className='fb no';fb.innerHTML=YB.sign(false)+'<b>Try again.</b>';return}
  done=true;b.setAttribute('aria-pressed','true');YB.mark(b,true);fb.className='fb yes';fb.innerHTML=YB.sign(true)+`<span><b>Yes, you got it.</b> ${n}</span>`;
  pl[slot].setAttribute('class','plk '+({in:'',out:'fell',hang:'hang'})[act]);{const last=i===IT.length-1;if(last&&!calm)wk=setTimeout(()=>{if(done)react(act,true)},700);else react(act,last)}q('.dnx').style.visibility=''}));
 q('.dnx').addEventListener('click',()=>{i=(i+1)%IT.length;show();q('.dq').focus({preventScroll:true})});show();
 // the book's dot is you: it slips into the coral hoodie on your side
 targets.push(c=>{if(c.dataset.page!=='20')return;const r=pal[0].getBoundingClientRect();if(r.bottom<76||r.top>VH())return{...hide,x:D.x,y:D.y};return{x:r.left+r.width/2,y:r.top+r.height*.53,s:0}})}

/* ---------- take one away ---------- */
{const T=$('#duoT'),C=$('#duoC');
 const wire=(el,pair,one,draw,take,back)=>{const b=el.querySelector('button'),p=el.querySelector('p');let gone=false;draw(false);p.textContent=pair;b.textContent=take;
  b.addEventListener('click',()=>{gone=!gone;el.classList.toggle('gone',gone);draw(gone);p.textContent=gone?one:pair;b.textContent=gone?back:take})};
 // both states sit in the drawing; only the mouth, the hammock and the leaver change
 T.querySelector('svg').innerHTML=treesPair+treesLeft;C.querySelector('svg').innerHTML=cards(0);
 const TL=T.querySelector('.leaver'),mouth=T.querySelector('svg>g path[d^="M-9 -65"]');
 wire(T,'Roots of their own. They hold something good up together.','Sad. Still standing. You can miss someone a lot and still be you.',g=>{TL.style.transform=g?'translate(240px,0)':'none';TL.style.opacity=g?0:1;mouth.setAttribute('d',g?'M-9 -60 q9 -8 18 0':'M-9 -65 q9 9 18 0')},'Take one tree away','Bring the other tree back');
 // the house: them goes, everything drops, and then you get up on your own
 {const h3=C.querySelector('h3'),p=C.querySelector('p'),b=C.querySelector('button'),el=Object.fromEntries(HC.map(c=>[c[0],C.querySelector('.hc.'+c[0])]));let st=0;
  const more=document.createElement('button');more.type='button';more.textContent='See the trees';more.className='alt';more.hidden=true;b.after(' ',more);
  const go=n=>{const from=st;st=n;C.dataset.st=n;C.querySelectorAll('.hmo').forEach((m,i)=>m.setAttribute('d',i===0&&n===2?'M-9 -46 q9 8 18 0':n===1&&i===0?'M-9 -40 q9 -9 18 0':'M-9 -42 q9 -5 18 0'));
   HC.forEach((c,i)=>{const e=el[c[0]],a=hpos(c,from),z=hpos(c,n),[x,y,r]=c[2+n];e.style.transform=z;if(calm)return;e.getAnimations().forEach(q=>q.cancel());
    if(n===1){const them=c[0]==='them',up=k=>`translate(${x}px,${y-k}px) rotate(${r+k*.5}deg)`;
     e.animate(them?[{transform:a},{transform:z}]:[{transform:a,easing:'cubic-bezier(.55,0,.95,.6)'},{transform:z,offset:.62,easing:'ease-out'},{transform:up(13),offset:.76,easing:'ease-in'},{transform:z,offset:.88,easing:'ease-out'},{transform:up(3),offset:.94,easing:'ease-in'},{transform:z}],{duration:them?700:950,delay:them?0:[300,0,360,440,400,520][i],easing:them?'cubic-bezier(.6,0,.9,.6)':'linear',fill:'backwards'})}
    else e.animate([{transform:a},{transform:z}],{duration:750,delay:n===2?(i?450+i*110:0):[0,0,260,430,430,640][i],easing:'cubic-bezier(.3,1.25,.5,1)',fill:'backwards'})});
   h3.textContent=n===2?'Can stand up alone':'Can\'t stand up alone';
   p.textContent=['Looks close. But neither one can move.','Flat. One person was holding all of you up.','Up again, standing on your own. Want to be close and steady? Try it like the trees.'][n];
   b.textContent=['Take “them” away','Get back up','Build it again'][n];more.hidden=n!==2};
  b.addEventListener('click',()=>go((st+1)%3));more.addEventListener('click',()=>T.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'}));go(0);el.you&&HC.forEach(c=>el[c[0]].getAnimations().forEach(q=>q.cancel()))}
 targets.push(c=>/^20[bc]$/.test(c.dataset.page)?{x:D.x,y:D.y,s:0}:undefined)}

/* ---------- bump or bad news: a road trip to the beach ---------- */
{const box=$('#trip'),IT=JSON.parse(box.dataset.trip),N=IT.length,LAST=N-1,OPT=['Bump','Bad news'],GY=182;
 const wheel=x=>`<g transform="translate(${x} -15)"><g class="whl"><circle r="15" fill="#3A3436" stroke="${O}" stroke-width="4"/><circle r="6" fill="#F4EDE1" stroke="none"/><path d="M0 -11 V11 M-11 0 H11" stroke="#F4EDE1" stroke-width="2.500"/></g></g>`;
 // the possum drives, so nobody's twelve and behind the wheel
 const car=(pose,adult)=>`<clipPath id="incar"><path d="M-140 -260 H140 V-24 H-140Z"/></clipPath><g clip-path="url(#incar)"><g class="riders"><g transform="translate(-56 2) scale(.66)">${kid(0,pose)}</g>${adult?`<g transform="translate(-14 6) scale(.78)">${kid(2,'idle')}</g><g transform="translate(24 2) scale(.66)">${kid(1,pose)}</g>`:`<g transform="translate(-12 2) scale(.68)">${kid(1,pose)}</g>`}<g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><g transform="translate(${adult?62:44} -62) scale(.78)"><path d="M-20 60 C-24 24 24 24 20 60Z" fill="#A2968E"/>${phead(0,0,0,peye(2.5,0)+'<path d="M-6 13 q6 6 12 0" stroke-width="2.500"/>')}<path d="M-27 -10 C-26 -34 26 -34 27 -10 Q0 -18 -27 -10Z M22 -12 L42 -8 L26 -4Z" fill="#D62D20"/></g></g></g></g>
  <g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M70 -46 L84 -72" stroke="#F4EDE1" stroke-width="5"/><path d="M-98 -18 V-40 Q-98 -48 -88 -48 H62 Q100 -46 104 -26 V-16 H-98Z" fill="#2F7FE0"/><path d="M-30 -48 V-16 M24 -48 V-16" stroke-width="3"/><path d="M-24 -38 h10 M30 -38 h10" stroke-width="3"/><circle cx="97" cy="-31" r="5" fill="#FFE14D" stroke-width="2.500"/><path d="M-98 -16 H104" stroke="#F4EDE1" stroke-width="5"/></g>${wheel(-62)}${wheel(66)}`;
 const TREE=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0 V-30" stroke="#EBDCC4" stroke-width="7"/><path d="M-22 -28 C-34 -44 -20 -60 -8 -56 C0 -70 22 -62 20 -50 C34 -44 26 -26 12 -28Z" fill="#2E8B57"/></g>`;
 const LAND=i=>`<path d="M-20 ${GY-18} C60 ${104+i%3*10} 140 ${120-i%2*14} 230 ${GY-34} C320 ${110+i%2*18} 420 ${108+i%3*8} 520 ${GY-22} V${GY} H-20Z" fill="#7BC67E"/>${TREE(40+i*37%90,GY-24,.9)}${TREE(440-i*53%110,GY-22,1.05)}${TREE(200+i*31%80,GY-22,.7)}`;
 const ROAD=`<rect x="-20" y="${GY-2}" width="520" height="40" fill="#3A3436"/><path d="M-20 ${GY-2} H500" stroke="${O}" stroke-width="4"/><path d="M-10 ${GY+17} H490" stroke="#F4EDE1" stroke-width="4" stroke-dasharray="26 20"/>`;
 // a proper speed hump, the yellow and black sort
 const HUMP=`<g class="pop"><clipPath id="hmp"><path d="M196 ${GY} C206 ${GY-26} 264 ${GY-26} 274 ${GY}Z"/></clipPath><g clip-path="url(#hmp)"><rect x="190" y="${GY-30}" width="90" height="34" fill="#FFE14D"/><path d="${[0,1,2,3,4].map(i=>`M${194+i*20} ${GY+2} l14 -30 h9 l-14 30Z`).join(' ')}" fill="${O}"/></g><path d="M196 ${GY} C206 ${GY-26} 264 ${GY-26} 274 ${GY}" fill="none" stroke="${O}" stroke-width="4"/></g>`;
 // a side road that climbs away over the hill
 const SIDE=`<path class="side" d="M120 ${GY} C116 158 60 150 24 128 L36 124 C84 142 178 146 206 ${GY}Z" fill="#3A3436" stroke="${O}" stroke-width="3"/>`;
 const GATE=t=>`<g class="drop"><path d="M318 ${GY+4} V${GY-62} M432 ${GY+4} V${GY-62}" stroke="${O}" stroke-width="9" stroke-linecap="round"/><rect x="300" y="${GY-66}" width="150" height="38" rx="5" fill="#fff" stroke="${O}" stroke-width="4"/><text x="375" y="${GY-40}" fill="#D62D20">${t}</text><rect x="300" y="${GY-24}" width="150" height="15" fill="#fff" stroke="${O}" stroke-width="3.500"/><path d="${[0,1,2,3].map(i=>`M${308+i*37} ${GY-10.5} l12 -12 h14 l-12 12Z`).join(' ')}" fill="#D62D20"/></g>`;
 const SEA=`<path d="M-20 112 H500 V172 H-20Z" fill="#2F9FD0"/><path d="M-20 136 q16 -9 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M-20 164 Q240 148 500 164 V222 H-20Z" fill="#F6D98F"/><circle cx="424" cy="44" r="25" fill="#FFE14D"/><g stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M398 204 L384 108" stroke-width="5"/><path d="M322 130 C332 88 414 74 446 112 Q430 108 418 120 Q400 108 384 124 Q364 112 350 130 Q338 122 322 130Z" fill="#FF5A36"/></g>`;
 box.classList.add('sort');box.innerHTML=`<div class="view"><p class="dq" tabindex="-1"></p><svg viewBox="0 0 480 220" aria-hidden="true"><g id="tback"></g><g id="tcar"><g id="tbod"></g></g><g id="tfront"></g></svg></div><svg class="tmap" viewBox="0 0 480 40" role="img"></svg><div class="dcard"><div class="op" role="group">${OPT.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="dnav"><button type="button" class="dnx">Drive on</button></div></div>`;
 const q=e=>box.querySelector(e),btn=[...box.querySelectorAll('.op button')],back=q('#tback'),front=q('#tfront'),cg=q('#tcar'),bod=q('#tbod'),nx=q('.dnx');let i=0,done=false,busy=0,tm=[];
 const later=(f,ms)=>calm?f():tm.push(setTimeout(f,ms)),stop=()=>{tm.forEach(clearTimeout);tm=[];cg.getAnimations().forEach(a=>a.cancel())};
 const at=(x,y=GY,k=1,f=1,r=0)=>`translate(${x}px,${y}px) rotate(${r}deg) scale(${k*f},${k})`;let P=at(-140);
 const drive=(ks,ms,then,ease='linear')=>{const end=ks[ks.length-1],e=typeof end==='string'?end:end.transform;cg.style.transform=e;
  if(calm){P=e;then&&then();return}box.classList.add('go');const a=cg.animate([{transform:P},...ks.map(k=>typeof k==='string'?{transform:k}:k)],{duration:ms,easing:ease});P=e;a.onfinish=()=>{box.classList.remove('go');then&&then()}};
 const map=n=>{const X=j=>24+j*(400/N);q('.tmap').setAttribute('aria-label',n<N?`Stop ${n+1} of ${N} on the way to the beach`:'At the beach');
  q('.tmap').innerHTML=`<path d="M24 22 H${X(N)}" stroke="#6F666A" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M24 22 H${X(n)}" stroke="#FF5A36" stroke-width="5" stroke-linecap="round"/>${IT.map((_,j)=>`<circle cx="${X(j)}" cy="22" r="${j===n?10:7}" fill="${j<n?'#FF5A36':j===n?'#FFE14D':'#3A3436'}" stroke="${j===n?'#F4EDE1':'#6F666A'}" stroke-width="${j<n?0:3}"/>`).join('')}<g transform="translate(${X(N)+10} 36)"><path d="M0 0 V-24" stroke="#F4EDE1" stroke-width="3"/><path d="M-19 -15 C-15 -37 15 -37 19 -15Z" fill="${n>=N?'#FF5A36':'#FFE14D'}"/></g>`};
 const show=()=>{stop();done=false;q('.op').hidden=false;box.classList.remove('fin');back.innerHTML=LAND(i)+ROAD;front.innerHTML='';bod.innerHTML=car('idle');P=at(-140);drive([{transform:at(104)}],800,null,'cubic-bezier(.2,.7,.4,1)');map(i);
  const d=q('.dq');d.textContent=IT[i][0];d.classList.remove('in');void d.offsetWidth;d.classList.add('in');q('.fb').className='fb';q('.fb').textContent='';nx.style.visibility='hidden';
  btn.forEach(b=>{b.querySelector('.mk')?.remove();b.classList.remove('out');b.removeAttribute('aria-label');b.setAttribute('aria-pressed','false')})};
 const jolt=()=>{const r=bod.querySelector('.riders');if(!calm&&r)r.animate([{transform:'none'},{transform:'translateY(-20px)',offset:.35,easing:'ease-in'},{transform:'translateY(3px)',offset:.75},{transform:'none'}],{duration:480,easing:'ease-out'})};
 const bump=()=>{back.insertAdjacentHTML('beforeend',HUMP);later(()=>{later(()=>{bod.innerHTML=car('wave');jolt()},700);drive([{transform:at(120),offset:.2},{transform:at(176,GY-14,1,1,-9),offset:.4},{transform:at(236,GY-21),offset:.55},{transform:at(296,GY-12,1,1,8),offset:.7},{transform:at(332,GY,1,1,0),offset:.8},{transform:at(338,GY-5),offset:.87},{transform:at(368)}],1700)},300)};
 const bad=()=>{const grown=i===LAST;
  if(grown){back.innerHTML=LAND(i)+ROAD+`<g id="gup" transform="translate(300 ${GY+2}) scale(1.02)"><g transform="scale(-1 1)">${kid(2,'wave')}</g></g>`;bod.innerHTML=car('out');drive([at(150)],900,()=>later(()=>{back.querySelector('#gup').remove();bod.innerHTML=car('idle',1)},1100),'cubic-bezier(.3,.2,.4,1)');return}
  back.innerHTML=LAND(i)+SIDE+ROAD;front.innerHTML=GATE('ROAD CLOSED');bod.innerHTML=car('out');
  drive([at(166)],650,()=>later(()=>{bod.innerHTML=car('idle');drive([{transform:at(166,GY-4,.96,-1),offset:.12},{transform:at(150,GY-10,.86,-1,6),offset:.5},{transform:at(104,GY-30,.6,-1,14)}],1200,null,'ease-in-out')},650),'cubic-bezier(.2,.6,.4,1)')};
 const finish=()=>{stop();q('.op').hidden=true;box.classList.add('fin');back.innerHTML=SEA;front.innerHTML=`<g transform="translate(286 ${GY+22}) scale(.86)">${kid(0,'five')}</g><g transform="translate(346 ${GY+22}) scale(-.88 .88)">${kid(1,'five')}</g><g transform="translate(226 ${GY+20})">${kid(2,'wave')}</g>`;
  bod.innerHTML=car('idle').replace(/<g transform="translate\(-(?:56|12) 2\)[\s\S]*?(?=<g stroke="#141213" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><g transform)/,'');P=at(-140,GY+6,.9);drive([at(96,GY+6,.9)],900,null,'cubic-bezier(.2,.7,.4,1)');map(N);
  const d=q('.dq');d.textContent='Made it. Bumps and all.';d.classList.remove('in');void d.offsetWidth;d.classList.add('in');q('.fb').className='fb';q('.fb').textContent='Good company gets you there. So does knowing when to turn off.';nx.textContent='Drive it again';nx.style.visibility='';d.focus({preventScroll:true})};
 btn.forEach((b,j)=>b.addEventListener('click',()=>{if(done)return;const a=OPT.indexOf(IT[i][1]),fb=q('.fb');
  if(j!==a){YB.mark(b,false);b.classList.add('out');fb.className='fb no';fb.innerHTML=YB.sign(false)+'<b>Try again.</b>';return}
  done=true;stop();P=at(104);b.setAttribute('aria-pressed','true');YB.mark(b,true);fb.className='fb yes';fb.innerHTML=YB.sign(true)+`<span><b>Yes, you got it.</b> ${IT[i][2]}</span>`;a?bad():bump();nx.textContent=i<LAST?'Drive on':'To the beach';nx.style.visibility=''}));
 nx.addEventListener('click',()=>{if(box.classList.contains('fin')){i=0;show();q('.dq').focus({preventScroll:true});return}i++;if(i>=N)finish();else{show();q('.dq').focus({preventScroll:true})}});show()}

/* ---------- fix the love song (made-up lines) ---------- */
{const S=[['Without you I\'m just half a sandwich','I\'m a whole sandwich. You\'re excellent chips.'],['I\'m no one till you text me back','Text me when you can. I\'ll be at netball.'],['I can\'t breathe when you\'re not here','I breathe fine. I like it even better with you around.']];
 $('#song').innerHTML=S.map(([a,b])=>`<button type="button" aria-expanded="false"><i>♪ ${a}</i><b>${b}</b></button>`).join('');
 $$('#song button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')))}
}
}
