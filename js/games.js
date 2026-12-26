// One game or drawing per page: the sorting decks, and the pictures for pages 5, 9, 10, 12 and 16.
// Uses the helpers app.js puts on window.YB. Nothing here is saved.
{
const {$,$$}=window.YB,{shape}=window.YBbody,O='#141213',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ink=(s,w=4)=>`<g fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;

/* ---------- sorting decks: one card at a time, and a picture that answers back ---------- */
// each stage gets the index of the right answer, or -1 while the card is waiting
const FACE=(x,y,inner)=>`<path d="M${x-46} ${y-12} C${x-46} ${y-66} ${x+46} ${y-66} ${x+46} ${y-12} C${x+46} ${y+38} ${x+24} ${y+58} ${x} ${y+58} C${x-24} ${y+58} ${x-46} ${y+38} ${x-46} ${y-12}Z" fill="#C98A5E"/><path d="M${x-50} ${y-14} C${x-56} ${y-74} ${x+56} ${y-74} ${x+50} ${y-14} C${x+34} ${y-40} ${x-10} ${y-26} ${x-20} ${y-42} C${x-26} ${y-28} ${x-40} ${y-26} ${x-50} ${y-14}Z" fill="#2A1B17"/>${inner}`;
const STAGE={
 // 14: which way does the body lean?
 lean:k=>`<g class="${k===0||k===2?'flap':''}" transform="translate(74 88)">${ink(`<path d="M0 0 C-14 -50 -62 -44 -54 -10 C-50 6 -24 10 0 4 C-20 14 -40 34 -20 46 C-6 50 0 26 0 8 C0 26 6 50 20 46 C40 34 20 14 0 4 C24 10 50 6 54 -10 C62 -44 14 -50 0 0Z" fill="#FF8FC7"/><circle cx="-32" cy="-14" r="8" fill="#FFE14D"/><circle cx="32" cy="-14" r="8" fill="#FFE14D"/><path d="M0 -8 V30" stroke-width="8"/><path d="M0 -10 q-4 -16 -14 -20 M0 -10 q4 -16 14 -20"/>`)}</g>
 <g class="${k===1||k===2?'ring14':''}" transform="translate(406 82)">${ink(`<path d="M-44 40 C-30 26 -36 -36 0 -38 C36 -36 30 26 44 40Z" fill="#FFE14D"/><circle cx="0" cy="52" r="10" fill="#FF5A36"/><path d="M0 -38 v-10"/>`)}</g>
 <path d="M0 194 H480" stroke="#F4EDE1" stroke-width="4"/>
 <g class="tip" style="transform:rotate(${[-19,19,0][k]??0}deg);transform-origin:240px 190px" ><g class="${k===2?'wob':''}" style="transform-origin:240px 190px"><g transform="translate(144 8) scale(.48)">${shape(O,12)}${shape('#F4EDE1',0)}</g></g></g>`,
 // 15: who has hold of the wheel?
 wheel:k=>`<path d="M96 200 L196 26 H284 L384 200Z" fill="${O}" opacity=".18"/><path d="M240 36 v24 M240 160 v40" stroke="#F4EDE1" stroke-width="8"/>
 ${[-1,1].map(s=>`<g class="shove" style="opacity:${k===0?1:0};transform:translateX(${k===0?0:s*60}px)"><path d="M${240+s*208} ${s<0?62:128} h${-s*70} v-16 l${-s*34} 30 l${s*34} 30 v-16 h${s*70}z" fill="#D62D20" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}
 <g class="tip" style="transform:rotate(${k===0?-58:0}deg);transform-origin:240px 106px">${ink(`<circle cx="240" cy="106" r="74" stroke-width="28"/><circle cx="240" cy="106" r="74" stroke="#F4EDE1" stroke-width="16"/><path d="M166 106 H314 M240 106 V180" stroke-width="26"/><path d="M170 106 H310 M240 106 V176" stroke="#F4EDE1" stroke-width="14"/><circle cx="240" cy="106" r="27" fill="#FF5A36"/>`)}</g><text x="240" y="112" class="tx" font-size="16">${k===0?'hey!':'you'}</text>`,
 // 17: three faces that look alike until you look twice
 // a head and the thought above it: a thought floats, a hand gets stopped
 wonder:k=>`${ink(FACE(150,130,k===1?'<path d="M122 112 l18 7 M178 112 l-18 7 M136 148 q14 -9 28 0"/>':`<circle cx="134" cy="116" r="4" fill="${O}"/><circle cx="166" cy="116" r="4" fill="${O}"/><path d="M134 140 q16 ${k===0?16:4} 32 0"/>`))}<g class="tip" style="transform:translate(0px,${k===0?-6:k===1?-2:4}px)">${ink(`<circle cx="214" cy="100" r="7" fill="#fff"/><circle cx="238" cy="86" r="11" fill="#fff"/><path d="M272 106 C244 104 242 66 270 62 C270 30 318 20 336 38 C358 18 402 34 396 62 C424 70 418 106 390 106Z" fill="#fff"/>`)}<text x="332" y="88" text-anchor="middle" font-family="Archivo Black" font-size="50" fill="${O}">?</text></g>${k===1?ink('<path d="M236 144 h62 q8 -12 22 -10 l-4 10 h54 q9 0 9 8 t-9 8 h-22 q8 2 6 9 t-9 6 h-12 q4 9 -8 9 h-24 q-8 0 -14 -8 h-51Z" fill="#C98A5B"/><path d="M412 122 V192" stroke="#D62D20" stroke-width="14"/>'):''}`,
 face:k=>k===2?ink(`<path d="M120 196 C130 60 180 26 240 24 C300 26 350 60 360 196Z" fill="#6B4A8E"/><path d="M196 104 C210 84 270 84 284 104 C288 128 270 138 240 138 C210 138 192 128 196 104Z" fill="#2A1B17"/><circle cx="222" cy="112" r="9" fill="#F4EDE1"/><circle cx="258" cy="112" r="9" fill="#F4EDE1"/><circle cx="222" cy="115" r="3" fill="${O}"/><circle cx="258" cy="115" r="3" fill="${O}"/><path d="M160 192 C166 150 176 130 190 110 M320 192 C314 150 304 130 290 110 M222 196 q4 -26 0 -44" stroke-width="3"/>`)
 :ink(FACE(240,104,k===0?`<ellipse cx="212" cy="118" rx="15" ry="10" fill="#E8175D" stroke="none"/><ellipse cx="268" cy="118" rx="15" ry="10" fill="#E8175D" stroke="none"/><path d="M212 98 q8 -8 16 0 M252 98 q8 -8 16 0"/><path d="M216 132 h48 q-4 14 -24 14 t-24 -14Z" fill="#fff"/><path d="M228 133 v10 M240 133 v12 M252 133 v10" stroke-width="2.500"/><path d="M302 56 q10 14 0 20 q-10 -6 0 -20Z" fill="#8FD3FF"/>`
  :k===1?`<circle cx="220" cy="104" r="4" fill="${O}"/><circle cx="260" cy="104" r="4" fill="${O}"/><path d="M206 92 l18 -8 M274 92 l-18 -8 M224 142 q16 -12 32 0"/><g transform="translate(330 58) rotate(6)"><rect x="-10" y="-22" width="104" height="70" rx="6" fill="#F4EDE1"/><path d="M-10 -22 L42 18 L94 -22"/><text x="42" y="42" class="tx" font-size="18" stroke="none" style="fill:${O}">sorry</text></g>`
  :`<circle cx="220" cy="106" r="4" fill="${O}"/><circle cx="260" cy="106" r="4" fill="${O}"/><path d="M226 138 h28"/>`)),
 // 21: a rumour, stamped
 stamp:k=>`<g transform="rotate(-3 240 100)">${ink(`<path d="M126 22 L200 14 L282 24 L356 14 L352 74 L362 132 L350 186 L262 178 L196 190 L122 180 L130 116 L118 70Z" fill="#F4EDE1"/><path d="M150 56 h176 M150 84 h150 M150 112 h170 M150 140 h110" stroke="#B9AF9F" stroke-width="5"/>`)}</g>${k<0?`<text x="240" y="118" class="tx" font-size="56" style="fill:${O}">psst</text>`:`<g class="stmp"><rect x="138" y="58" width="204" height="86" rx="10" fill="#F4EDE1" stroke="${k?'#D62D20':'#00804F'}" stroke-width="9"/><text x="240" y="120" class="tx" font-size="54" style="fill:${k?'#D62D20':'#00804F'}">${k?'NOPE':'TRUE'}</text></g>`}`,
 // 21b: a real yes gets you a chip
 chips:k=>{const yes=k===0,no=k===1,skin='#C98A5E',L=(d,w,c)=>`<path d="${d}" stroke-width="${w+7}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
  const fries=[[-46,56],[-28,34],[-9,48],[11,28],[31,52],[48,38]].map(([x,y],i)=>L(`M${x} ${y} l${i%2?4:-4} 80`,14,'#F2B705')).join('');
  // a sleeve, a palm, three curled fingers, then a finger and thumb pinching
  const hand=`${yes?L('M190 118 l38 -52',13,'#F2B705'):''}<path d="M-190 74 H52 V150 H-190Z" fill="#8FD3FF"/><path d="M48 68 H72 V156 H48Z" fill="#F4EDE1"/>`
   +`<path d="M72 84 C96 72 122 72 140 80 C168 72 196 84 206 106 C210 118 196 124 189 115 C182 104 168 100 154 104 C158 112 156 118 150 121 C166 118 178 118 190 116 C202 116 204 131 192 134 C172 139 150 144 128 146 C108 148 88 148 72 142Z" fill="${skin}"/><path d="M154 104 C146 103 138 104 132 108 M150 121 C140 124 132 124 124 122" stroke-width="4"/>`;
  return`<rect width="480" height="200" fill="${yes?'#00804F':no?'#A81F15':'none'}"/><g transform="translate(384 0)">${ink(`${no?'':fries}<path d="M-68 92 H68 L52 188 H-52Z" fill="#D62D20"/><path d="M-62 116 H62" stroke="#F4EDE1" stroke-width="9"/>${no?'<path d="M-76 66 H76 V96 H-76Z" fill="#F4EDE1"/><path d="M-22 66 q22 -26 44 0" fill="#F4EDE1"/>':''}`)}</g>
  <g class="tip" style="transform:translate(${yes?78:no?-128:22}px,${yes?18:no?6:-8}px)">${ink(hand)}</g>${yes?'<text x="150" y="52" class="tx" font-size="40">REAL YES</text>':no?'<text x="196" y="94" class="tx" font-size="46">NOT A</text><text x="196" y="142" class="tx" font-size="46">YES</text>':''}`},
 // 19c: a speed bump, or a road you turn back from
 bump:k=>`<path d="M0 158 H480 V200 H0Z" fill="${O}"/><path d="M14 180 H480" stroke="#F4EDE1" stroke-width="5" stroke-dasharray="30 22"/>
 ${k===1?ink(`<path d="M352 158 V96 M424 158 V96" stroke-width="9"/><path d="M330 52 H446 V112 H330Z" fill="#D62D20" stroke-width="6"/>`)+'<text x="388" y="79" class="tx" font-size="23">TURN</text><text x="388" y="103" class="tx" font-size="23">BACK</text>':ink(`<path d="M206 160 Q258 ${k===0?104:112} 310 160Z" fill="#FFE14D"/><path d="M232 146 l14 -20 M262 134 l16 14" stroke-width="8"/>`)}
 <g class="tip" style="transform:${k===0?'translate(258px,64px) rotate(0deg)':k===1?'translate(210px,112px) rotate(0deg)':'translate(104px,112px) rotate(0deg)'}">${ink(`<path d="M-72 24 V2 Q-70 -6 -58 -8 L-36 -10 L-18 -36 H26 L42 -10 L64 -4 Q72 0 72 24Z" fill="#8FD3FF"/><path d="M-24 -10 L-11 -28 H1 V-10Z M10 -28 H22 L32 -10 H10Z" fill="#F4EDE1"/><circle cx="-40" cy="26" r="17" fill="#4A4446"/><circle cx="42" cy="26" r="17" fill="#4A4446"/><circle cx="-40" cy="26" r="6" fill="#F4EDE1"/><circle cx="42" cy="26" r="6" fill="#F4EDE1"/>${k===0?'<path d="M-66 56 q8 10 -2 18 M66 56 q-8 10 2 18" stroke="#F4EDE1"/>':''}`)}</g>${k===0?'<text x="84" y="84" class="tx" font-size="34">bump</text>':k===1?'<text x="98" y="58" class="tx" font-size="34">bad news</text>':''}`,
 // 23b: open it, or tell someone
 box:k=>k===1?ink(`<path d="M86 122 L212 62 V166 L86 140 C66 142 66 120 86 122Z" fill="#FFE14D"/><path d="M104 142 l14 40 h26 l-12 -34" fill="#F4EDE1"/><path d="M212 58 q26 56 0 112" fill="#F4EDE1"/><path class="shout" d="M250 92 l44 -22 M256 116 h56 M250 140 l44 22" stroke="#F4EDE1" stroke-width="9"/>`)+'<text x="394" y="132" class="tx" font-size="44">TELL</text>'
 :ink(`<rect x="178" y="98" width="124" height="90" fill="#8FD3FF"/><path d="M240 98 V188" stroke="#F4EDE1" stroke-width="20" stroke-linecap="butt"/><g class="tip" style="transform:${k===0?'translate(56px,-44px) rotate(26deg)':'none'};transform-origin:240px 80px"><rect x="166" y="70" width="148" height="30" fill="#8FD3FF"/><path d="M240 70 C200 20 178 54 240 70 C302 54 280 20 240 70Z" fill="#F4EDE1"/></g>${k===0?[[120,60,'#FFE14D'],[150,28,'#FF8FC7'],[206,34,'#9EE6C9'],[368,40,'#FFE14D'],[388,96,'#FF8FC7'],[104,112,'#9EE6C9'],[232,58,'#FFE14D']].map(([x,y,c],i)=>`<rect x="${x}" y="${y}" width="14" height="14" fill="${c}" stroke-width="2.500" transform="rotate(${i*23} ${x} ${y})"/>`).join(''):`<text x="240" y="160" class="tx" font-size="44" stroke="none">?</text>`}`)};
$$('.sort[data-items]').forEach(s=>{const opts=s.dataset.opts.split('|'),items=JSON.parse(s.dataset.items),st=STAGE[s.dataset.stage];let i=0,done=false;
 s.innerHTML=`<svg class="dst" viewBox="0 0 480 200" aria-hidden="true"></svg><div class="dcard"><p class="dq" tabindex="-1"></p><div class="op" role="group">${opts.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="dnav"><span></span><button type="button" class="dnx">Next one</button></div></div>`;
 const q=e=>s.querySelector(e),btn=[...s.querySelectorAll('.op button')];
 const say=(c,t)=>{q('.fb').className='fb '+c;q('.fb').innerHTML=t};
 const show=()=>{const [t]=items[i];done=false;s.querySelectorAll('.mk').forEach(m=>m.remove());btn.forEach(b=>{b.classList.remove('out');b.removeAttribute('aria-label')});q('.dst').innerHTML=st(-1);q('.dq').textContent=t;say('','');btn.forEach(b=>b.setAttribute('aria-pressed','false'));q('.dnav span').textContent=`${i+1} of ${items.length}`;q('.dnx').textContent=i<items.length-1?'Next one':'Go again';q('.dnx').style.visibility='hidden'};
 const soft='soft' in s.dataset;
 btn.forEach((b,j)=>b.addEventListener('click',()=>{const [,a,n]=items[i],k=opts.indexOf(a),ok=j===k;if(done)return;
  // data-soft: questions about feelings (pages 14 and 17) have no wrong answer, so no ticks or crosses
  if(!ok&&!soft){YB.mark(b,false);b.classList.add('out');say('no',YB.sign(false)+'<b>Try again.</b>');return}
  done=true;btn.forEach(x=>x.setAttribute('aria-pressed',x===b));if(ok&&!soft)YB.mark(b,true);q('.dst').innerHTML=st(-1);
  // draw the waiting picture first so the change is a move, not a swap
  requestAnimationFrame(()=>{const old=q('.dst .tip'),was=old?getComputedStyle(old).transform:null;q('.dst').innerHTML=st(k);const now=q('.dst .tip');if(old&&now&&!calm)now.animate([{transform:was},{transform:now.style.transform||'none'}],{duration:450,easing:'cubic-bezier(.3,1.5,.5,1)'})});
  ok&&!soft?say('yes',YB.sign(true)+`<span><b>Yes, you got it.</b> ${n||''}</span>`):say('so',`<span><b>${ok?'Often, yes.':'Maybe.'}</b> ${ok?'':`For lots of people ${a==='Could be both'?'it could be both':`it's ${a.toLowerCase()}`}. `}${n||''}</span>`);q('.dnx').style.visibility=''}));
 q('.dnx').addEventListener('click',()=>{i=(i+1)%items.length;show();q('.dq').focus({preventScroll:true})});show()});

/* ---------- 5 volume: loud at first, quieter with each step ---------- */
{const V=$('#vol5'),LV=[.78,.58,.36,.2,.08];let word='Feeling';
 V.innerHTML=`<div class="bars">${Array.from({length:25},(_,i)=>`<i style="--h:${(.35+.65*Math.abs(Math.sin(i*1.9+1))).toFixed(2)};--d:${(i*.13%.9).toFixed(2)}s"></i>`).join('')}</div><b></b>`;
 const set=(l,t)=>{V.style.setProperty('--lv',l);V.querySelector('b').textContent=t||word};set(1,'Loud');
 $$('#big details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open){word=d.querySelector('summary').textContent;set(1,word)}}));
 $$('#loud button').forEach((b,i)=>b.addEventListener('click',()=>set(LV[i],i===4?'Quieter':word==='Feeling'?'Loud':word)));}

/* ---------- 12 a picture for every stage of the loop ---------- */
{const S='#C98A5E',H='#2A1B17',head=(r,o)=>`<circle r="${r}" fill="${S}"/>${o}`,eyes=(d,y=0)=>`<circle cx="${-d}" cy="${y}" r="2" fill="${O}"/><circle cx="${d}" cy="${y}" r="2" fill="${O}"/>`,smile=y=>`<path d="M-6 ${y} q6 6 12 0"/>`;
 const cap=(r,c=H)=>`<path d="M${-r} -1 A${r} ${r} 0 0 1 ${r} -1 Q${r*.4} ${-r*.55} 0 ${-r*.5} Q${-r*.6} ${-r*.5} ${-r} -1Z" fill="${c}"/>`;
 const YOU=[head(15,`<path d="M0 -15 q8 -9 1 -11"/>${eyes(5)}<circle cy="7" r="4" fill="#FF8FC7"/>`),head(18,cap(18)+eyes(6,3)+smile(8)),
  `<circle r="25" cy="-3" fill="${H}"/>`+head(19,`${eyes(6,1)}<path d="M-7 9 h12"/><circle cx="-11" cy="7" r="2" fill="#D62D20" stroke="none"/><circle cx="10" cy="5" r="1.800" fill="#D62D20" stroke="none"/><circle cx="3" cy="-8" r="1.800" fill="#D62D20" stroke="none"/><path d="M-19 -3 Q-8 -14 19 -6 Q14 -24 -4 -23 Q-19 -19 -19 -3Z" fill="${H}"/>`),
  head(21,cap(21)+eyes(7,2)+smile(9)),`<g transform="translate(-8 -4)">${head(17,cap(17)+eyes(5,2)+smile(7))}</g><g transform="translate(14 13)">${head(10,'<path d="M0 -10 q5 -6 1 -8"/>'+eyes(3.500))}</g>`,
  `<circle cx="-16" cy="-6" r="8" fill="#F4EDE1"/><circle cx="16" cy="-6" r="8" fill="#F4EDE1"/>`+head(19,cap(19,'#F4EDE1')+`<circle cx="-7" cy="2" r="5.500"/><circle cx="7" cy="2" r="5.500"/><path d="M-1.500 2 h3 M-6 12 q6 4 12 0"/>`)];
 const stem=(y,b=0)=>`<path d="M0 26 Q${b} 10 ${b} ${y}" stroke="#2E8B57" stroke-width="5"/>`,leaf='<path d="M0 14 q-16 -2 -18 -14 q16 -2 18 14 M0 14 q16 -2 18 -14 q-16 -2 -18 14" fill="#7BC62D"/>',petals=(r,c)=>Array.from({length:10},(_,i)=>`<ellipse cx="0" cy="${-r}" rx="5" ry="9" fill="${c}" transform="rotate(${i*36})"/>`).join('');
 const SUN=['<path d="M0 -18 C12 -4 12 16 0 18 C-12 16 -12 -4 0 -18Z" fill="#4A3B32"/><path d="M0 -10 V12 M-5 0 V10 M5 0 V10" stroke="#F4EDE1" stroke-width="2"/>',stem(12)+leaf,stem(-4)+leaf+'<path d="M0 -24 C13 -14 11 0 0 0 C-11 0 -13 -14 0 -24Z" fill="#7BC62D"/><path d="M0 -24 q5 8 0 12 q-5 -4 0 -12" fill="#FFC400"/>',stem(0)+`<g transform="translate(0 -6)">${petals(14,'#FFC400')}<circle r="10" fill="#6B4A2E"/></g>`,`${petals(17,'#C99700')}<circle r="15" fill="#4A3B32"/>${[[0,0],[6,5],[-6,5],[6,-5],[-6,-5],[0,9],[0,-9]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.600" fill="#F4EDE1" stroke="none"/>`).join('')}`,`<path d="M-8 26 Q-10 -20 8 -18 Q18 -16 15 -2" stroke="#8A7B45" stroke-width="5"/><g transform="translate(14 6) rotate(160) scale(.7)">${petals(13,'#A0782C')}<circle r="10" fill="#4A3B32"/></g>`];
 const fish=(l,c,x='')=>`<path d="M${-l} 0 Q${-l*.2} ${-l*.6} ${l*.6} 0 L${l} ${-l*.36} V${l*.36} L${l*.6} 0 Q${-l*.2} ${l*.6} ${-l} 0Z" fill="${c}"/>${x}<circle cx="${-l*.6}" cy="${-l*.06}" r="${Math.max(1.500,l*.08)}" fill="${O}"/>`;
 const SAL=['<circle cx="-9" cy="5" r="9" fill="#FF8A3D"/><circle cx="9" cy="6" r="9" fill="#FF8A3D"/><circle cy="-9" r="9" fill="#FF8A3D"/><circle cy="-9" r="2.500" fill="'+O+'"/><circle cx="-9" cy="5" r="2.500" fill="'+O+'"/><circle cx="9" cy="6" r="2.500" fill="'+O+'"/>',fish(12,'#C9D6A3'),fish(18,'#D7E1E6'),fish(26,'#9FB6C6','<path d="M-6 -4 h1 M2 -5 h1 M8 -2 h1"/>'),`<g transform="rotate(38)">${fish(23,'#E79A8B')}</g><path d="M-22 20 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0" stroke="#8FD3FF"/>`,fish(26,'#D62D20','<path d="M-26 0 Q-20 -11 -9 -12 Q-4 0 -9 12 Q-20 11 -26 0Z" fill="#4E7A45"/>')];
 const dog=(k,c,o={})=>`<g transform="scale(${k})"><path d="M-14 -14 C-28 -22 -30 ${o.ear||4} -20 ${(o.ear||4)+4} Z M14 -14 C28 -22 30 ${o.ear||4} 20 ${(o.ear||4)+4} Z" fill="#7A4526"/><path d="M-17 -4 C-17 -26 17 -26 17 -4 C17 14 10 22 0 22 C-10 22 -17 14 -17 -4Z" fill="${c}"/><ellipse cy="10" rx="10" ry="9" fill="${o.muz||'#F4EDE1'}"/><path d="M-4 5 h8 l-4 5z" fill="${O}"/><path d="M0 10 v3 M-5 15 q5 4 10 0"/>${o.shut?'<path d="M-11 -5 q3 3 6 0 M5 -5 q3 3 6 0"/>':eyes(8,-5)}${o.x||''}</g>`;
 const DOG=[dog(.6,'#D9A066',{shut:1}),dog(.8,'#D9A066'),dog(.95,'#D9A066',{ear:14}),dog(1.080,'#D9A066'),`<g transform="translate(-7 -3)">${dog(.85,'#D9A066')}</g><g transform="translate(15 14)">${dog(.42,'#D9A066')}</g>`,dog(1,'#C9A27C',{muz:'#fff',shut:1,x:'<path d="M-13 -12 h7 M6 -12 h7" stroke="#fff"/>'})];
 window.YBloop={You:YOU,Sunflower:SUN,Salmon:SAL,Puppy:DOG};
 document.querySelector('#crit button[aria-pressed=true]')?.click()}

/* ---------- 13 a body that lights up with the switches ---------- */
{const L=[[[200,30,60],[175,385,40],[225,385,40]],[[200,122,58]],[[200,34,46]],[[200,228,34]],[[163,112,30],[237,112,30],[200,226,28],[178,310,26],[222,310,26]],[[163,112,34],[237,112,34],[200,14,30]],[[200,24,52]],[[200,66,32]],[[190,120,50]],[[200,212,40]],[[200,232,34]],[[200,232,34]]];
 $('#lit10').innerHTML=`<defs><radialGradient id="glo"><stop offset="0" stop-color="#FFF6B8"/><stop offset=".45" stop-color="#FFE14D"/><stop offset="1" stop-color="#FFE14D" stop-opacity="0"/></radialGradient><mask id="m10">${shape('#fff',0)}</mask></defs>${shape(O,10)}${shape('#3A3436',0)}<g mask="url(#m10)">${L.map((g,i)=>`<g class="lamp" data-i="${i}">${g.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glo)"/>`).join('')}</g>`).join('')}</g>`;
 $$('#board .sw').forEach((b,i)=>b.addEventListener('click',()=>$(`#lit10 [data-i="${i}"]`).classList.toggle('on',b.getAttribute('aria-pressed')==='true')))}

/* ---------- 17 built-in air-con ---------- */
{const A={cold:[-20,'#8FD3FF',26,'Pulled up close to keep warm. Everything shrinks a bit. Normal.'],mild:[4,'#FFE14D',56,'Just hanging about. One usually sits lower than the other.'],hot:[30,'#FF5A36',92,'Dropped down low to cool off.']},sv=$('#air12');
 // same colours as the Inside view on the body map: cream testicles, yellow epididymis, blue sperm tubes. One testicle is a bit bigger, the other hangs a bit lower
 const ball=(id,rx,ry,m)=>`<g id="${id}"><g transform="scale(${m} 1) rotate(7)"><path d="M${rx*.1} ${-ry-7} C${-rx*1.1} ${-ry-9} ${-rx-11} ${-ry*.3} ${-rx-5} ${ry*.45} C${-rx-3} ${ry*.75} ${-rx*.7} ${ry*.9} ${-rx*.6} ${ry*.7}Z" fill="#FFC94D"/><ellipse rx="${rx}" ry="${ry}" fill="#F4E3C8"/><path d="M${-rx*.5} ${-ry*.38} q${rx*.5} 6 ${rx} 0 M${-rx*.55} 0 q${rx*.55} 7 ${rx*1.1} 0 M${-rx*.5} ${ry*.38} q${rx*.5} 6 ${rx} 0" stroke="#C99A5B" stroke-width="2"/></g></g>`;
 sv.innerHTML=`<defs><clipPath id="acc"><rect width="360" height="236" rx="16"/></clipPath></defs><g clip-path="url(#acc)"><rect width="360" height="236" fill="#FFF7F1"/>`+ink(`<path d="M18 -10 H302 V250 H262 C260 170 250 92 224 58 H96 C70 92 60 170 58 250 H18Z" fill="#C98A5E" stroke="none"/><path d="M18 -10 V250 M302 -10 V250 M58 250 C60 170 70 92 100 57 M262 250 C260 170 250 92 220 57"/>
  <path id="ac1" fill="#F2D3BE" stroke-width="16" stroke-linecap="butt"/><path id="ac6" stroke="#C27C58" stroke-width="9" stroke-linecap="butt"/><path id="ac7" stroke-width="9" stroke-dasharray="2 8" stroke-linecap="butt"/><path id="ac8" stroke="#C27C58" stroke-width="4"/><path d="M98 30 H222 V56 Q160 66 98 56Z" fill="#C98A5E" stroke="none"/>
  <path id="ac9" stroke-width="10"/><path id="ac10" stroke="#6FAEE8" stroke-width="5"/>${ball('ac2',22,30,1)}${ball('ac3',19,26,-1)}
  <rect x="322" y="64" width="18" height="110" rx="9" fill="#fff"/><rect id="ac4" x="325" width="12" rx="6" stroke="none"/><circle id="ac5" cx="331" cy="184" r="16"/>`,3.5)+'</g>';
 let y=4,raf=0;const at=(e,k,v)=>$(e).setAttribute(k,v),draw=()=>{const k=(y+20)/50,L=95+k*58,R=L+4+k*12,xl=95-k*3,xr=221+k*3,bl=L+44,br=R+40,n=Math.min(bl,br)-9;
  const d=`M108 44 C108 ${L-40+k*6} ${xl} ${L-28} ${xl} ${L+4} C${xl} ${bl-10} 115 ${bl} 131 ${bl} C147 ${bl} 153 ${n} 161 ${n} C169 ${n} 174 ${br} 188 ${br} C204 ${br} ${xr} ${br-10} ${xr} ${R} C${xr} ${R-30} 212 ${R-42+k*4} 212 44`;
  ['#ac1','#ac6','#ac7'].forEach(e=>at(e,'d',d));at('#ac7','opacity',cl01(-y/20));at('#ac8','d',`M161 60 V${n-6}`);
  const c=`M134 ${L-32} C138 ${L-54} 130 34 122 -8 M185 ${R-26} C182 ${R-50} 190 34 198 -8`;at('#ac9','d',c);at('#ac10','d',c);
  at('#ac2','transform',`translate(133 ${L})`);at('#ac3','transform',`translate(188 ${R})`)},cl01=v=>Math.min(1,Math.max(0,v));
 const set=k=>{const [to,c,h,t]=A[k];$$('#airb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));at('#ac4','y',172-h);at('#ac4','height',h);['#ac4','#ac5'].forEach(e=>at(e,'fill',c));$('#airm').textContent=t;cancelAnimationFrame(raf);const go=()=>{y=calm||Math.abs(to-y)<.3?to:y+(to-y)*.09;draw();if(y!==to)raf=requestAnimationFrame(go)};go()};
 $$('#airb button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.k)));draw();set('mild')}

/* ---------- 10 four possums ---------- */
{const F='#A2968E',D='#6E645F',B='#EFE5D9',T='#4B4340';
 const limb=(d,w=12,c=D)=>`<path d="${d}" stroke-width="${w+6}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`,tail=d=>limb(d,6,T);
 // eyes: [x of the pupil, y of the pupil], so each one is clearly looking somewhere
 const eyes=(px,py,r=2.8)=>[-10,10].map(x=>`<circle cx="${x}" cy="-3" r="6.500" fill="#fff" stroke-width="2.500"/><circle cx="${x+px}" cy="${-3+py}" r="${r}" fill="${O}" stroke="none"/>`).join('');
 const head=(x,y,r,face,k=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-21 -10 C-36 -32 -14 -40 -8 -20Z M21 -10 C36 -32 14 -40 8 -20Z" fill="#F2B8B5"/><path d="M-26 0 C-26 -30 26 -30 26 0 C26 17 12 26 0 26 C-12 26 -26 17 -26 0Z" fill="${F}"/><path d="M0 2 C9 2 17 8 16 15 C14 22 7 26 0 26 C-7 26 -14 22 -16 15 C-17 8 -9 2 0 2Z" fill="${B}" stroke="none"/>${face}<path d="M-4.500 3 h9 l-4.500 5.500z" fill="#F08FA0" stroke-width="2"/></g>`;
 const body=`<path d="M58 146 C50 98 62 76 82 76 C102 76 116 98 108 146Z" fill="${F}"/><path d="M69 146 C65 108 72 92 83 92 C95 92 101 108 97 146Z" fill="${B}"/>`;
 const glove=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-13 -7 h8 v16 h-8z" fill="#fff"/><path d="M-6 -11 C2 -17 20 -15 20 0 C20 14 4 16 -6 12Z" fill="#D62D20"/><path d="M0 -12 C4 -4 12 -4 14 -7" stroke-width="2.500"/></g>`;
 // a fist with three curled fingers and a fat thumb
 const thumb=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-10 -2 C-12 -8 -5 -12 -4 -20 C-3 -29 8 -28 7 -19 C7 -14 5 -11 5 -9 H14 C20 -9 20 -2 16 -1 C21 1 20 7 15 8 C19 10 17 16 12 16 H-4 C-10 16 -12 10 -10 -2Z" fill="${D}"/><path d="M7 -1 h9 M7 8 h8" stroke-width="2.500"/></g>`;
 const paw=(x,y,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="8.500" ry="6" fill="${D}" transform="rotate(${r} ${x} ${y})"/>`;
 const P=[
  // fight: boxing gloves, a shout, one punch landing
  `<path d="M150 22 l5 13 13 -5 -6 13 9 9 -14 2 0 14 -11 -9 -11 9 0 -14 -13 -3 10 -9 -5 -12 13 4z" fill="#FFE14D"/>`+tail('M66 122 C28 134 14 104 30 94')+body
   +limb('M64 94 C48 96 40 88 42 78')+glove(42,72,-78)+`<g class="jab">${limb('M100 92 C114 88 120 74 128 60')}${glove(134,52,-38)}</g>`
   +head(80,54,-6,eyes(2.5,.5)+`<path d="M-20 -15 L-4 -8 M20 -15 L4 -8" stroke-width="5"/><path d="M-9 12 h18 q-1 12 -9 12 t-9 -12Z" fill="#7A1024" stroke-width="2.500"/><path d="M-6 13 l2.500 4 2.500 -4 M1 13 l2.500 4 2.500 -4" fill="#fff" stroke="#fff" stroke-width="1"/>`),
  // flight: mid gallop, looking back over its shoulder at whatever it's leaving
  `<path d="M6 126 H166" stroke-width="3"/><path d="M130 48 h30 M138 64 h28 M134 104 h24" stroke="#fff" stroke-width="6"/><g fill="#fff"><circle cx="150" cy="118" r="8"/><circle cx="163" cy="114" r="6"/><circle cx="138" cy="121" r="5"/></g><g class="gal">`
   +tail('M118 74 C136 66 128 38 146 30')+limb('M60 90 C48 98 40 96 26 92',11,T)+limb('M108 88 C120 98 130 96 142 100',11,T)
   +`<path d="M46 76 C54 54 112 54 124 76 C126 98 100 98 84 96 C64 100 46 96 46 76Z" fill="${F}"/>`
   +limb('M66 92 C58 106 44 106 32 112',11)+paw(29,113,-20)+limb('M106 92 C116 104 122 110 134 114',11)+paw(136,115,20)
   +head(50,56,8,eyes(3.4,0,2.6)+`<path d="M-18 -15 q7 -6 12 -2 M18 -15 q-7 -6 -12 -2" stroke-width="3"/><ellipse cy="17" rx="5" ry="6" fill="#7A1024" stroke-width="2.500"/>`)+`</g>`,
  // freeze: flat on its back, paws flopped, tongue out, holding a daisy
  `<path d="M6 122 H166" stroke-width="3"/>`+tail('M138 112 C158 118 164 108 158 98')
   +limb('M88 92 C86 76 90 70 98 72',10,T)+paw(101,74,30)+limb('M124 96 C122 80 128 76 134 78',10,T)+paw(137,80,30)
   +`<path d="M58 106 C58 82 84 82 104 84 C128 84 146 94 144 108 C142 122 120 121 98 121 C76 121 58 122 58 106Z" fill="${F}"/><path d="M76 92 C92 86 118 87 130 96 C120 105 86 105 76 92Z" fill="${B}" stroke-width="2.500"/>`
   +`<path d="M78 84 C80 66 80 58 78 46" stroke="#00804F" stroke-width="4"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="78" cy="33" rx="4.500" ry="7" fill="#fff" stroke-width="2" transform="rotate(${a} 78 41)"/>`).join('')}<circle cx="78" cy="41" r="5" fill="#FFE14D" stroke-width="2"/>`
   +limb('M72 94 C66 82 68 74 76 73',10)+paw(79,73,20)+limb('M112 94 C108 78 112 72 120 73',10)+paw(123,75,30)
   +head(40,96,-68,`<path d="M-15 -8 l10 10 m0 -10 l-10 10 M5 -8 l10 10 m0 -10 l-10 10" stroke-width="4"/><path d="M3 15 q3 15 11 10 q3 -7 -3 -11Z" fill="#F08FA0" stroke-width="2.500"/>`)
   +`<g class="fly"><path d="M40 34 q-7 -9 -1 -10 q5 1 3 9 q5 -8 9 -4 q2 5 -9 6Z" fill="#fff" stroke-width="1.500"/><circle cx="41" cy="36" r="3.500" fill="${O}" stroke="none"/></g>`,
  // please: fixed grin, worried brows, sweat, thumbs up, leaning away while saying it's fine
  `<path d="M92 10 H158 Q166 10 166 18 V40 Q166 48 158 48 H112 L96 58 L100 48 H92 Q84 48 84 40 V18 Q84 10 92 10Z" fill="#fff"/><text x="125" y="35" text-anchor="middle" font-family="Archivo Black" font-size="16" style="fill:${O}" stroke="none">it's fine!</text>`
   +tail('M46 122 C14 130 6 104 20 96')+`<g transform="rotate(-9 80 134) translate(-14 0)">${body}</g>`
   +limb('M50 96 C36 100 32 112 46 116')+paw(50,116,10)+limb('M86 98 C100 112 116 112 124 104')+thumb(130,94,6)
   +`<g class="nod">${head(52,60,-12,eyes(3,1,2.4)+`<path d="M-19 -12 q5 -8 13 -8 M19 -12 q-5 -8 -13 -8" stroke-width="3.500"/><path d="M-15 11 H15 Q14 24 0 24 T-15 11Z" fill="#fff" stroke-width="2.500"/><path d="M-14 17 H14 M-7 11 V22 M0 11 V24 M7 11 V22" stroke-width="1.500"/>`)}</g><path class="drip" d="M20 30 q9 12 0 17 q-9 -5 0 -17Z" fill="#8FD3FF" stroke-width="2.500"/>`];
 $$('.alarms .pos').forEach((s,i)=>s.innerHTML=`<clipPath id="pos${i}"><rect width="172" height="136" rx="12"/></clipPath><g clip-path="url(#pos${i})"><rect width="172" height="136" fill="${['#FF8FC7','#FFE14D','#5BB6EA','#9EE6C9'][i]}"/>${ink(P[i],3)}</g>`)}
}
