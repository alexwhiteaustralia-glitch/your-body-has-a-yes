// One game or drawing per page: the sorting decks, and the pictures for pages 5, 9, 10, 12 and 16.
// Uses the helpers app.js puts on window.YB. Nothing here is saved.
{
const {$,$$}=window.YB,{shape}=window.YBbody,O='#141213',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ink=(s,w=4)=>`<g fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;

/* ---------- sorting decks: a line in big type, and a picture that answers back ---------- */
// One picture language for every deck: the coral dot is you, the cream dot is someone else. Flat shapes, no outlines.
// Each stage gets the index of the right answer (-1 while the card is waiting) and the number of the card.
// Anything with class mv slides from where it was to where the answer puts it.
const YOU='#FF5A36',ELSE='#F4EDE1',DIM='#4A4345',c=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`,
 mv=(x,y,inner,extra='')=>`<g class="mv" style="transform:translate(${x}px,${y}px) ${extra||'scale(1)'}">${inner}</g>`,
 type=(x,y,z,t,f=ELSE,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" class="tx" style="fill:${f};text-anchor:${a}">${t}</text>`;
// page 8: the dot has the feeling the card names
const FEEL=[
 ()=>`${c(0,0,50,'#FFB000','class="g2" opacity=".28"')}${c(0,0,42,'#FF8A3D','class="g1" opacity=".6"')}`+c(0,0,34,YOU),
 ()=>`<g class="pinch"><ellipse rx="42" ry="20" fill="${YOU}"/></g><g class="clampT"><rect x="-50" y="-40" width="100" height="14" rx="7" fill="#8FD3FF"/></g><g class="clampB"><rect x="-50" y="26" width="100" height="14" rx="7" fill="#8FD3FF"/></g>`,
 ()=>`<g class="beat">${c(0,0,34,YOU)}</g>`,()=>`<g class="gigl">${c(0,0,34,YOU)}</g>`,
 ()=>`${c(0,0,33,'none',`stroke="${DIM}" stroke-width="2.500"`)}<g class="shrk">${c(0,0,34,YOU)}</g>`,
 ()=>c(0,0,34,YOU)+[[-30,-12],[2,30],[31,-4]].map(([x,y],i)=>c(x,y+10,6,'#8FD3FF',`class="swt" style="animation-delay:${i*.45}s"`)).join(''),
 ()=>`<g class="inch">${c(0,0,34,YOU)}</g>`,()=>`<g class="inch bk">${c(0,0,34,YOU)}</g>`];
// page 11: flat heads for the six moments. look = where the pupils point, mouth = a path or a name
const MO={flat:'M-13 27 H13',sad:'M-13 31 Q0 20 13 31',grin:'M-16 22 Q0 40 16 22',wob:'M-15 28 q5 -6 10 0 t10 0 t10 0'};
const face=(x,y,z,o={})=>{const {skin='#D9A070',hair='#6B2F1F',cut='short',look=[0,0],lid=0,brow=0,mouth='flat',hot=0,rot=0,over=''}=o;
 return mv(x,y,`<g>${cut==='long'?`<path d="M-52 50 C-60 -20 -50 -62 0 -62 C50 -62 60 -20 52 50Z" fill="${hair}" stroke="#141213" stroke-width="4"/>`:''}<path d="M-42 -10 C-42 -60 42 -60 42 -10 C42 34 24 52 0 52 C-24 52 -42 34 -42 -10Z" fill="${skin}" stroke="#141213" stroke-width="4"/>
 ${cut==='curl'?[[-36,-32],[-20,-48],[0,-54],[20,-48],[36,-32]].map(([a,b])=>c(a,b,17,hair)).join(''):`<path d="M-46 -6 C-52 -66 52 -66 46 -6 C38 -26 14 -30 -6 -34 C-18 -26 -38 -24 -46 -6Z" fill="${hair}" stroke="#141213" stroke-width="4" stroke-linejoin="round"/>`}
 ${hot?[-27,27].map(a=>`<ellipse class="${hot>1?'cool':''}" cx="${a}" cy="14" rx="12" ry="9" fill="#FF3B1F" opacity="${hot>1?0:.75}"/>`).join(''):''}
 ${[-16,16].map((a,i)=>lid?`<path d="M${a-8} 0 q8 ${lid>1?-8:6} 16 0" fill="none" stroke="#141213" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${a}" cy="0" r="9.500" fill="#fff"/><circle cx="${a+look[0]*5}" cy="${look[1]*5}" r="4.500" fill="#141213"/>`).join('')}
 ${brow?`<path d="M-25 ${-14-(brow>0?-2:5)} L-9 ${-14-(brow>0?6:0)} M25 ${-14-(brow>0?-2:5)} L9 ${-14-(brow>0?6:0)}" stroke="#141213" stroke-width="4" stroke-linecap="round"/>`:''}
 ${mouth==='open'?'<ellipse cx="0" cy="29" rx="11" ry="13" fill="#5E1220"/><path d="M-8 22 h16" stroke="#fff" stroke-width="4"/>':mouth==='laugh'?'<path d="M-18 20 H18 Q16 42 0 42 T-18 20Z" fill="#5E1220"/><path d="M-16 21 H16 V26 H-16Z" fill="#fff"/>':`<path d="${MO[mouth]}" fill="none" stroke="#141213" stroke-width="4.500" stroke-linecap="round"/>`}${over}</g>`,`rotate(${rot}deg) scale(${z})`)};
const tee=(x,y,w,f)=>`<path d="M${x-w} 212 V${y+22} Q${x-w} ${y} ${x-w+24} ${y} H${x+w-24} Q${x+w} ${y} ${x+w} ${y+22} V212Z" fill="${f}" stroke="#141213" stroke-width="4"/>`;
// shame: a heavy scribble that hangs over you, and shrinks once somebody else knows
const gloom=(x,y,z)=>mv(x,y,'<path class="glm" d="M-58 14 C-74 -14 -38 -36 -22 -22 C-10 -46 34 -42 36 -20 C62 -30 74 4 54 16 C44 32 -44 32 -58 14Z" fill="#6B5A78"/><path class="glm" d="M-40 4 q14 -18 26 0 t26 0 t26 0" fill="none" stroke="#3B2F45" stroke-width="6" stroke-linecap="round"/>',`scale(${z})`);
const SKIN2='#7D4C33',SKIN3='#F0C3A0';
const MOMENT=[
 // face down in front of everyone. The eyes in the dark are the class; when it passes, they've gone back to their own business
 on=>{const eyes=[[40,30],[100,20],[160,34],[222,20],[284,32],[346,20],[408,32]].map(([x,y],i)=>on&&i!==3?`<path d="M${x-14} ${y} q7 5 14 0 M${x+6} ${y} q7 5 14 0" fill="none" stroke="#6F666A" stroke-width="4" stroke-linecap="round"/>`:[-7,13].map(d=>c(x+d,y,9.5,'#F4EDE1')+c(x+d+(240-x)/60,y+4,4,'#141213')).join('')).join('');
  return`${eyes}<path d="M-200 190 H680 V212 H-200Z" fill="#3A3436"/><path d="M196 150 H300 Q326 150 326 168 V190 H196Z" fill="#8FD3FF"/><path d="M312 178 L372 172 L384 112" fill="none" stroke="#3D57A8" stroke-width="25" stroke-linejoin="round" stroke-linecap="round"/><path d="M384 112 L386 92" stroke="#F4EDE1" stroke-width="17" stroke-linecap="round"/>${mv(on?440:424,on?181:88,'<path d="M-20 8 H22 Q22 -4 8 -5 L-4 -16 H-20Z" fill="#FFE14D"/><path d="M-20 8 H22" stroke="#F4EDE1" stroke-width="5"/>',on?'rotate(0deg)':'rotate(38deg)')}
  <path d="M206 176 L122 186" stroke="#C98A5E" stroke-width="17" stroke-linecap="round"/>${face(166,136,1,on?{lid:2,mouth:'laugh',hot:2,rot:-6}:{look:[0,-1],mouth:'wob',hot:1,brow:1,rot:-12})}`},
 // the least convincing innocent face in the house
 on=>{const smear='<path d="M-24 24 C-30 12 -12 14 -4 17 C6 12 28 10 25 26 C28 40 12 44 0 41 C-14 46 -30 40 -24 24Z" fill="#4A2412"/><circle cx="-31" cy="18" r="4" fill="#4A2412"/><circle cx="30" cy="8" r="5" fill="#4A2412"/><circle cx="16" cy="47" r="4" fill="#4A2412"/>';
  const bar='<g transform="rotate(-8)"><rect x="-19" y="-30" width="38" height="34" fill="#4A2412"/><path d="M0 -30 V4 M-19 -14 H19" stroke="#6E3B20" stroke-width="3"/><path d="M-23 -4 L-14 -10 L-5 -4 L5 -10 L14 -4 L23 -10 V38 H-23Z" fill="#8E5BD6"/><path d="M-23 12 H23" stroke="#FFE14D" stroke-width="8"/></g>';
  return`${tee(150,164,76,'#00B3B3')}${mv(150,104,'<g></g>')}${face(150,104,1.28,on?{look:[1,.2],brow:1,mouth:'grin'}:{look:[-1,-.8],brow:1,over:smear+'<path d="M-9 30 q9 -7 18 0" fill="none" stroke="#F4EDE1" stroke-width="3.500" stroke-linecap="round"/>'})}
  ${on?'':'<path d="M186 186 h30 v26 h-30Z" fill="#008C8C"/><g transform="translate(202 186) rotate(12)"><path d="M-12 8 V-22 L-6 -28 L0 -22 L6 -28 L12 -22 V8Z" fill="#8E5BD6"/><path d="M-12 -8 H12" stroke="#FFE14D" stroke-width="6"/></g>'}
  ${tee(376,186,52,'#FF8FC7')}${face(376,138,.98,{skin:'#C98A5E',cut:'curl',...(on?{look:[-1,.4],mouth:'laugh'}:{look:[-1,0],brow:-1,mouth:'flat'})})}${mv(on?272:272,on?164:290,bar,'rotate(0deg)')}`},
 // everyone else, as far as you can tell. Then the bubbles show what they're all thinking
 on=>`${[[62,SKIN3,'long','#7A3B1E'],[152,SKIN2,'curl','#1E1412'],[328,'#D9A277','short','#5A3A22'],[418,SKIN2,'long','#1E1412']].map(([x,skin,cut,hair],i)=>tee(x,184,38,['#8FD3FF','#FFE14D','#9EE6C9','#FF8FC7'][i])+face(x,146,.7,{skin,cut,hair,...(on?{look:[i<2?-.6:.6,-1],brow:1,mouth:'wob'}:{lid:2,mouth:'grin'})})+(on?`${c(x-6,94,4,'#fff')}${c(x-2,82,6,'#fff')}<ellipse cx="${x}" cy="48" rx="35" ry="26" fill="#fff"/>${type(x,60,33,'?','#6B5A78')}`:'')).join('')}
  ${tee(240,186,46,YOU)}${face(240,140,.92,on?{look:[-1,-.6],mouth:'grin'}:{look:[-.7,.9],brow:1,mouth:'sad',hot:1})}${gloom(240,on?70:52,on?.34:1.05)}`,
 // a perfectly good sentence, and then that
 on=>`${tee(108,176,66,'#9EE6C9')}${face(108,116,1.2,on?{skin:SKIN2,lid:2,mouth:'laugh',hot:2}:{skin:SKIN2,look:[1,.3],mouth:'open',hot:1,brow:1})}
  ${on?'<path class="wv" pathLength="1" d="M186 140 q14 -26 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#FFE14D" stroke-width="9" stroke-linecap="round"/>':'<path class="wv" pathLength="1" d="M186 140 q12 -22 24 0 t24 0 t24 0 L276 34 L292 190 L310 12 L328 198 L346 24 L362 176 L376 104 L388 140 q10 -16 20 0 t20 0 t20 0" fill="none" stroke="#FFE14D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'}`,
 // the words land, and you both know it. Then better ones go over
 on=>`${tee(100,180,62,'#FFE14D')}${face(100,120,1.15,on?{skin:SKIN3,hair:'#7A3B1E',cut:'long',look:[1,0],brow:1,mouth:'grin'}:{skin:SKIN3,hair:'#7A3B1E',cut:'long',look:[1,.5],brow:1,mouth:'wob',hot:1})}${tee(384,180,62,'#8FD3FF')}${face(384,120,1.15,on?{skin:SKIN2,cut:'curl',look:[-1,0],mouth:'grin'}:{skin:SKIN2,cut:'curl',look:[0,1],brow:1,mouth:'sad'})}
  ${on?mv(242,72,`<path d="M-52 -30 H52 Q66 -30 66 -16 V14 Q66 28 52 28 H-30 L-50 46 L-46 28 H-52 Q-66 28 -66 14 V-16 Q-66 -30 -52 -30Z" fill="#F4EDE1"/>${type(0,10,32,'sorry','#141213')}`):mv(272,78,'<path d="M-64 -8 L-40 -18 L-46 -42 L-20 -30 L-4 -54 L10 -30 L38 -44 L34 -18 L64 -4 L36 8 L46 34 L16 24 L0 46 L-12 24 L-42 36 L-36 10Z" fill="#D62D20"/><path d="M-22 -14 l14 14 m0 -14 l-14 14 M8 -14 l14 14 m0 -14 l-14 14 M-14 14 h30" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>')}`,
 // all the way inside the hoodie. Then the hood comes back, because somebody's there
 on=>{const x=on?168:240,y0=on?122:136,hood=on?'':'<path d="M-62 62 C-74 -20 -52 -82 0 -82 C52 -82 74 -20 62 62Z" fill="#6B8FD6"/><path d="M-34 26 C-42 -28 -24 -44 0 -44 C24 -44 42 -28 34 26 C20 34 -20 34 -34 26Z" fill="#1F1A2B"/>'+[-14,14].map(a=>c(a,-4,9.5,'#fff')+c(a+1,-1,4.5,'#141213')).join('')+'<path d="M-24 -18 L-9 -23 M24 -18 L9 -23" stroke="#C98A5E" stroke-width="4" stroke-linecap="round"/><path d="M-12 40 V66 M12 40 V60" stroke="#F4EDE1" stroke-width="5" stroke-linecap="round"/>';
  return`${on?`<path d="M${x-60} 190 C${x-66} 130 ${x+66} 130 ${x+60} 190Z" fill="#4F70B4"/>`:''}${tee(x,168,72,'#6B8FD6')}${on?face(x,122,1.05,{look:[1,-.1],mouth:'grin'}):face(x,y0,1.05,{look:[0,.5]})}${on?'':mv(x,y0,hood)}
  ${on?tee(326,150,72,'#FF8FC7')+face(326,92,1.15,{skin:'#C98A5E',hair:'#5A3A22',cut:'long',look:[-1,.4],mouth:'grin'}):''}${gloom(x,on?40:44,on?.3:.9)}`}];
// a chip: squared ends, a slight bend, pale inside down one side, and sometimes a browner tip
const chip=(l,brown,b=3)=>ink(`<path d="M-8 1 L7 -2 Q${8+b} ${l/2} 8 ${l} L-7 ${l} Q${-8+b} ${l/2} -8 1Z" fill="#FFC23D"/><path d="M2 1 L6 0 Q${7+b} ${l/2} 6.500 ${l-2} L2 ${l-2} Q${2+b} ${l/2} 2 1Z" fill="#FFE9A6" stroke="none"/>${brown?`<path d="M-7 2 L6 -0.500 L7 9 Q0 13 -6.500 8Z" fill="#C97F24" stroke="none"/>`:''}<path d="M-8 1 L7 -2 Q${8+b} ${l/2} 8 ${l} L-7 ${l} Q${-8+b} ${l/2} -8 1Z"/>`,3);
// page 23: before you answer, the moment. After, what happens next. Nobody undressed, nothing behind the door
const {kid}=window.YBcast||{},who=(n,x,y,z,pose,o={},flip)=>mv(x,y,`<g transform="scale(${flip?-z:z} ${z})">${kid(n,pose,o)}</g>`),
 room=(wall,floor,y=184)=>`<rect x="-300" y="-20" width="1080" height="300" fill="${wall}"/><path d="M-300 ${y} H780 V280 H-300Z" fill="${floor}"/><path d="M-300 ${y} H780" stroke="${O}" stroke-width="3.500"/>`,
 cloud=(x,y,z,inner,f='#fff')=>mv(x,y,ink(`<path d="M-62 30 C-92 30 -92 -8 -62 -10 C-60 -40 -20 -46 -6 -28 C10 -50 54 -40 52 -12 C86 -12 88 30 56 30Z" fill="${f}"/>`,3.5)+inner,`scale(${z})`),
 puff=(...a)=>ink(a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(''),3),
 say=(x,y,w,t,tail,z=22,f='#fff')=>mv(x,y,ink(`<path d="M${-w} -24 H${w} Q${w+10} -24 ${w+10} -14 V12 Q${w+10} 22 ${w} 22 H${tail<0?-w+34:w-14} L${tail<0?-w+4:w-4} 40 L${tail<0?-w+14:w-34} 22 H${-w} Q${-w-10} 22 ${-w-10} 12 V-14 Q${-w-10} -24 ${-w} -24Z" fill="${f}"/>`,3.5)+(t[0]==='<'?t:type(0,7,z,t,O))),
 heart=(x,y,z,f='#FF5A36')=>`<g transform="translate(${x} ${y}) scale(${z})">${ink('<path d="M0 12 C-22 -4 -12 -20 0 -8 C12 -20 22 -4 0 12Z" fill="'+f+'"/>',3)}</g>`,
 door=(x,sign)=>ink(`<path d="M${x-60} 20 H${x+60} V148 H${x-60}Z" fill="#FF8FC7"/><path d="M${x-44} 72 H${x+44} M${x-44} 88 H${x+44} M${x-44} 104 H${x+44} M${x-44} 120 H${x+44}" stroke-width="2.500"/><path d="M${x-74} 10 V186 M${x+74} 10 V186" stroke-width="12"/><rect x="${x-46}" y="32" width="92" height="26" rx="4" fill="#fff"/><circle cx="${x-49}" cy="96" r="5" fill="#D62D20"/>`,3.5)+type(x-2,51,16,sign,O);
const WONDER=[
 // lying in bed at night, wondering
 on=>`${room('#3D57A8','#2B3A78',196)}${ink(`<rect x="24" y="22" width="84" height="74" rx="4" fill="#1D2650"/><path d="M76 40 a18 18 0 1 0 14 30 a15 15 0 0 1 -14 -30Z" fill="#FFE14D"/><path d="M66 22 V96 M24 60 H108" stroke-width="3"/><path d="M118 96 V206 M118 172 H452 V206 M452 150 V206" stroke-width="7"/><path d="M122 150 H450 V184 H122Z" fill="#F4EDE1"/><path d="M128 134 Q160 122 190 136 V156 H128Z" fill="#fff"/>`,3.5)}
  ${mv(302,146,`<g transform="rotate(-90) scale(1.18)">${kid(0,'idle',on?{mood:'smile'}:{mood:'hmm'})}</g>`)}${ink('<path d="M226 148 C240 116 268 120 300 122 C350 126 420 120 446 148 V184 H226Z" fill="#6B2FE0"/><path d="M226 150 C238 128 252 124 268 124 L262 184 H226Z" fill="#B79BFF"/>',3.5)}
  ${puff([196,96,5],[214,80,8])}${cloud(312,52,on?1.12:1,heart(-24,-2,1.1)+type(24,14,46,'?',O))}${on?heart(420,60,.8,'#FF8FC7')+heart(212,34,.7,'#FF8FC7'):''}`,
 // the change room door is shut, there are feet under it, and someone's sneaking up. Then they turn round and go
 on=>`${room('#9EE6C9','#4E9E86')}${ink(`<ellipse cx="333" cy="181" rx="17" ry="5" fill="#FFE14D"/><ellipse cx="367" cy="181" rx="17" ry="5" fill="#FFE14D"/><path d="M325 140 V172 Q325 178 332 178 H345 Q344 170 337 168 V140Z M359 140 V172 Q359 178 366 178 H379 Q378 170 371 168 V140Z" fill="#7D4C33"/><path d="M331 178 Q337 168 344 177 M365 178 Q371 168 378 177" stroke="#D62D20" stroke-width="3.500"/>`,3)}${door(350,'TAKEN')}
  ${on?who(0,120,190,1.22,'idle',{mood:'oops',hot:1,look:1.5,step:14,arms:[[-13,-75,-24,-62,-12,-52],[13,-75,26,-68,20,-96]]},1):who(0,196,190,1.22,'idle',{mood:'hmm',look:2,step:20,arms:[[-13,-75,-26,-66,-20,-88],[13,-75,26,-68,28,-90]]})}
  ${on?'':ink('<path d="M118 168 q-10 -6 -4 -14 M100 176 q-12 -8 -6 -18 M136 196 h-16" stroke-width="3"/>',3)}`,
 // chin in hand at school, and somebody turns up in the daydream
 on=>`${room('#FFE3A3','#C98A5E')}${ink('<rect x="22" y="16" width="112" height="62" rx="4" fill="#1F6B4F"/><path d="M36 36 h40 M36 52 h64" stroke="#F4EDE1" stroke-width="3"/>',3.5)}
  ${who(0,150,214,1.35,'idle',{mood:on?'joy':'smile',look:1.5,hot:1,arms:[[-13,-75,-22,-58,2,-52],[13,-75,28,-58,14,-84]]})}${ink('<path d="M76 146 H250 V160 H76Z" fill="#F2C28B"/><path d="M92 160 V216 M234 160 V216" stroke-width="8"/><path d="M184 146 l6 -12 h38 l-4 12Z" fill="#8FD3FF"/>',3.5)}
  ${puff([206,82,5],[226,72,8])}${cloud(348,84,1.62,`<g transform="translate(-6 28) scale(.52)">${kid(1,'wave')}</g>`,'#FFD9EC')}${heart(302,82,on?1:.7)}${heart(396,72,on?1.1:.7)}${on?heart(384,112,.7)+heart(320,46,.7):''}`,
 // the words come out and the other one wants to leave. Kept in your own head, everyone's fine
 on=>`${room('#FFE3A3','#5FA04B')}${on?who(0,130,196,1.28,'idle',{mood:'smile',look:-1,hot:1,arms:[[-13,-75,-20,-60,-17,-45],[13,-75,26,-64,8,-90]]}):who(0,130,196,1.28,'out',{mood:'joy'})}
  ${on?who(1,356,196,1.28,'idle',{mood:'smile'},1):who(1,376,196,1.28,'idle',{mood:'sad',look:-3,step:10,arms:[[-13,-75,-18,-60,8,-60],[13,-75,22,-58,-6,-66]]},1)}
  ${on?puff([150,34,3.5])+cloud(204,36,.62,`<path d="M-44 0 q9 -13 18 0 t18 0 t18 0 t18 0 t18 0" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`):say(252,46,62,`<g stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"><path d="M-54 -8 q8 -11 16 0 t16 0 t16 0"/><path d="M-54 9 q8 -11 16 0 t16 0"/></g><g transform="translate(36 23) scale(.36)">${kid(1,'idle')}</g>`,-1)}
  ${on?'':ink('<path d="M424 70 l14 -10 M430 88 h18 M424 106 l14 8" stroke-width="4"/>',4)}`,
 // a word in a book, and a grown-up on the couch who doesn't flinch
 on=>`${room('#FFC2B0','#A85B45')}${ink('<path d="M232 108 Q232 84 256 84 H444 Q468 84 468 108 V190 H232Z" fill="#00B3B3"/>',3.5)}${mv(352,200,`<g transform="scale(-1.3 1.3)">${kid(2,on?'wave':'idle',{mood:on?'joy':'smile'})}</g>`)}${ink('<path d="M226 150 H474 V204 H226Z" fill="#008C8C"/><path d="M216 126 Q216 114 230 114 Q246 114 246 128 V204 H216Z M454 128 Q454 114 470 114 Q484 114 484 126 V204 H454Z" fill="#00B3B3"/>',3.5)}
  ${who(0,122,198,1.24,'idle',{mood:on?'joy':'hmm',look:on?1:0,arms:[[-13,-75,-18,-58,8,-62],[13,-75,28,-62,22,-64]]})}${ink('<path d="M118 114 L148 122 L178 112 V142 L148 152 L118 144Z" fill="#fff"/><path d="M148 122 V152 M126 124 l14 4 M126 132 l14 4 M156 128 l14 -5" stroke-width="2.500"/><path d="M156 137 l15 -5" stroke="#D62D20" stroke-width="4"/>',3)}
  ${on?say(236,30,92,'Good question.',1,19):say(208,34,22,'?',-1,30)}`,
 // hands in someone's hair without asking. Then hands back, and a question first
 on=>`${room('#C9B8FF','#5B4A8A')}${who(1,on?348:300,196,1.32,'idle',on?{mood:'smile'}:{mood:'sad',look:-2,step:8,arms:[[-13,-75,-22,-60,-24,-44],[13,-75,24,-78,24,-94]]},1)}
  ${on?who(0,140,196,1.32,'idle',{mood:'smile',arms:[[-13,-75,-22,-60,-6,-50],[13,-75,22,-60,6,-50]]}):who(0,180,196,1.32,'idle',{mood:'joy',look:1.5,arms:[[-13,-75,-20,-60,-17,-45],[13,-75,46,-84,72,-113]]})}
  ${on?say(224,36,46,'Can I?',-1,23):ink('<path d="M322 22 l10 -12 M344 36 l16 -6 M346 58 l16 4" stroke-width="4"/>',4)}`];
const STAGE={
 // 8: towards someone, away from someone, or wavering
 lean:(k,i)=>{const x=[266,62,166][k]??166,both=k===2;
  return`${c(362,76,34,ELSE)}${both?[86,266].map(g=>c(g,76,33,'none',`stroke="${YOU}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"`)).join(''):''}
  ${mv(x,76,`<g class="${both?'wavr':''}">${FEEL[i]()}</g>`,k===0?'scale(1.12,.94)':k===1?'scale(.86,1.06)':'')}${type(362,146,19,'them')}${mv(x,0,`<g class="${both?'wavr':''}">${type(0,146,19,'you',YOU)}</g>`)}`},
 // 9: whoever sits in the middle has the wheel. 2 = could be either: both have a hand on it and it rocks
 wheel:k=>`${mv(240,80,`<g class="${k===2?'rock':''}">${c(0,0,66,'none',`stroke="#7B7073" stroke-width="19"`)}<path d="M-62 0 H62 M0 0 V62" stroke="#7B7073" stroke-width="19"/>${c(0,0,37,'#141213')}</g>`,`rotate(${k===0?-52:0}deg)`)}
  ${mv(k===0?240:k===1?372:k===2?306:408,80,c(0,0,29,ELSE))}${mv(k===0?88:k===2?174:240,k===0?112:80,c(0,0,29,YOU)+type(0,6,17,'you','#141213'),k===0?'scale(.9)':'')}`,
 // 11: the moment itself, then how that feeling moves: embarrassment passes, guilt gets fixed, shame shrinks
 face:(k,i)=>`<rect x="-300" y="-20" width="1080" height="260" fill="${['#4B3F72','#FFB38A','#5B5480','#3F6B8A','#5F8F73','#4B3F72'][i]}"/>`+MOMENT[i](k>=0),
 // 23: six moments, each one its own picture
 wonder:(k,i)=>WONDER[i](k>=0),
 // 22: a rumour, then the verdict
 stamp:k=>k<0?type(240,112,104,'psst'):`<rect x="-300" y="-300" width="1080" height="800" fill="${k?'#C4281C':'#00804F'}"/><g class="stmp">${type(240,k?116:117,k?104:108,k?'NOPE':'TRUE','#fff')}</g>`,
 // 22b: a real yes gets you a chip
 chips:k=>{const yes=k===0,no=k===1,all=[[-52,62,-24,66,1],[-36,30,-9,96,0],[-20,46,5,84,1],[-4,18,-4,104,1],[13,40,9,88,0],[28,24,3,98,1],[44,44,17,84,0],[60,66,31,62,1]];
  return`<rect x="-300" y="-300" width="1080" height="800" fill="${yes?'#00804F':no?'#C4281C':'none'}"/>${yes?type(24,40,34,'REAL YES','#fff','start'):no?type(24,40,34,'NOT A YES','#fff','start'):''}
  ${ink(`<path d="M298 96 Q356 74 414 96 L408 120 H304Z" fill="#9E1C12"/>`,3.5)}${all.map(([x,y,r,l,b],i)=>yes&&i===1?'':mv(356+x,no?y+76:y,chip(no?l*.5:l,b,i%2?3:-3),`rotate(${r}deg)`)).join('')}
  ${ink(`<path d="M290 92 Q356 122 422 92 L406 176 H306Z" fill="#D62D20"/><path d="M306 128 Q356 146 406 128" stroke="#F4EDE1" stroke-width="7"/>`,3.5)}
  ${yes?mv(236,34,chip(88,1,3),'rotate(22deg)'):''}${mv(yes?112:no?20:56,no?112:100,window.YBcast.hand('#D9A070',YOU),`rotate(${yes?-6:0}deg)`)}`},
 // 20c: over it and on you go, or the road runs out and you turn round
 bump:k=>k===1?`<path d="M-200 124 H232" stroke="${ELSE}" stroke-width="9"/><path d="M248 130 l34 12 M296 150 l22 12" stroke="${ELSE}" stroke-width="9"/>${mv(84,94,c(0,0,25,YOU))}${type(284,66,37,'TURN','#FFE14D','start')}${type(284,104,37,'BACK','#FFE14D','start')}`
  :`<path d="M-200 124 H168 C206 124 206 ${k===0?72:124} 246 ${k===0?72:124} S286 124 324 124 H680" fill="none" stroke="${ELSE}" stroke-width="9" ${k<0?'stroke-dasharray="432 12 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14 6 14"':''}/>${k<0?mv(84,94,c(0,0,25,YOU)):`<g class="roll">${mv(410,94,c(0,0,25,YOU))}</g>`}`,
 // 23c: open it, or tell someone
 box:k=>k===1?`${c(120,82,34,YOU)}${[0,1,2].map(i=>`<path class="shout" style="animation-delay:${i*.15}s" d="M${172+i*20} ${58-i*12} Q${190+i*26} 82 ${172+i*20} ${106+i*12}" fill="none" stroke="#FFE14D" stroke-width="8" stroke-linecap="round"/>`).join('')}${type(358,106,68,'TELL')}`
  :`<rect x="186" y="78" width="108" height="78" fill="#8FD3FF"/><rect x="230" y="78" width="20" height="78" fill="${ELSE}"/>${k===0?mv(240,40,c(0,0,24,YOU))+[[120,52,'#FFE14D'],[152,20,'#FF8FC7'],[196,46,'#9EE6C9'],[300,34,'#FFE14D'],[330,20,'#8FD3FF'],[366,62,'#FF8FC7'],[104,104,'#9EE6C9'],[392,112,'#FFE14D']].map(([x,y,f])=>c(x,y,8,f)).join(''):''}
  ${mv(k===0?336:240,k===0?128:68,`<rect x="-64" y="-14" width="128" height="28" fill="#8FD3FF"/><rect x="-10" y="-14" width="20" height="28" fill="${ELSE}"/>`,k===0?'rotate(62deg)':'rotate(0deg)')}${k<0?type(240,136,44,'?','#141213'):''}`};
$$('.sort[data-items]').forEach(s=>{const opts=s.dataset.opts.split('|'),items=JSON.parse(s.dataset.items),st=STAGE[s.dataset.stage];let i=0,done=false;
 s.innerHTML=`<p class="dq" tabindex="-1"></p><svg class="dst" viewBox="0 0 480 ${{face:212,wonder:212,chips:180}[s.dataset.stage]||164}" aria-hidden="true"></svg><div class="dcard"><div class="op" role="group">${opts.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="dnav"><button type="button" class="dnx">Next one</button></div></div><span class="dct"></span>`;
 const long=Math.max(...items.map(x=>x[0].length));s.classList.add(long<26?'t1':long<46?'t2':'t3');
 const q=e=>s.querySelector(e),btn=[...s.querySelectorAll('.op button')];
 const say=(c,t)=>{q('.fb').className='fb '+c;q('.fb').innerHTML=t};
 const show=()=>{const [t]=items[i];done=false;s.querySelectorAll('.mk').forEach(m=>m.remove());btn.forEach(b=>{b.classList.remove('out');b.removeAttribute('aria-label')});q('.dst').innerHTML=st(-1,i);q('.dq').textContent=t;say('','');btn.forEach(b=>b.setAttribute('aria-pressed','false'));q('.dct').textContent=`${i+1} of ${items.length}`;q('.dnx').textContent=i<items.length-1?'Next one':'Go again';q('.dnx').style.visibility='hidden'};
 const soft='soft' in s.dataset;
 btn.forEach((b,j)=>b.addEventListener('click',()=>{const [,a,n]=items[i],k=opts.indexOf(a),ok=j===k;if(done)return;
  // an answer of "Both": either button is right, so no tick or cross
  const both=a==='Both';
  // data-soft: questions about feelings (pages 8 and 11) have no wrong answer, so no ticks or crosses
  if(!ok&&!soft&&!both){YB.mark(b,false);b.classList.add('out');say('no',YB.sign(false)+'<b>Try again.</b>');return}
  done=true;btn.forEach(x=>x.setAttribute('aria-pressed',x===b));if(ok&&!soft)YB.mark(b,true);
  const was=[...s.querySelectorAll('.dst .mv')].map(e=>getComputedStyle(e).transform);q('.dst').innerHTML=st(both?2:k,i);
  if(!calm)s.querySelectorAll('.dst .mv').forEach((e,n)=>was[n]&&e.animate([{transform:was[n]},{transform:e.style.transform}],{duration:520,easing:'cubic-bezier(.3,1.35,.5,1)'}));
  both?say('so',`<span><b>Could be both.</b> ${n}</span>`):ok&&!soft?say('yes',YB.sign(true)+`<span><b>Yes, you got it.</b> ${n||''}</span>`):say('so',`<span><b>${ok?'Often, yes.':'Maybe.'}</b> ${ok?'':`For lots of people ${a==='Could be both'?'it could be both':`it's ${a.toLowerCase()}`}. `}${n||''}</span>`);q('.dnx').style.visibility=''}));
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
