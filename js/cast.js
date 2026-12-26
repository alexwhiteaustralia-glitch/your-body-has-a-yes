/* The cast. Every picture with a person in it draws from here.
   1. One line: #141213, about 3 at full height, round ends and corners. Flat colour inside, no shading.
   2. Same people every time: you (coral hoodie), your friend (yellow stripe, glasses, curls), a grown-up you trust (purple, grey hair), the possum.
      Dan and Sam on page 9 follow the same line and colour.
   3. Full figures have dot eyes and brows. Close-ups and the possum have white eyes, so you can see where they look.
   4. Hands have fingers when the hand is what matters. Otherwise a round mitt.
   5. The picture shows the moment itself, so you can guess it with the words covered. Never anyone undressed. */
{const O='#141213';
// Feet at 0,0, facing right; flip with scale(-1 1). About 124 tall
const KID=[{sk:'#D9A070',top:'#FF5A36',leg:'#2B2D8C',sh:'#F4EDE1',hr:'#6B2F1F',st:'bob'},{sk:'#7D4C33',top:'#FFE14D',leg:'#8FD3FF',sh:'#FF8FC7',hr:'#5E3422',g:1,st:'curl'},{sk:'#C98A5E',top:'#6B2FE0',leg:'#4B4340',sh:'#F4EDE1',hr:'#C9C2BC',st:'curl'}];
const ARMS={idle:[[-13,-75,-20,-60,-17,-45],[13,-75,20,-60,18,-45]],wave:[[-13,-75,-20,-60,-17,-45],[13,-75,28,-78,31,-100]],out:[[-13,-75,-28,-76,-38,-64],[13,-75,28,-74,38,-86]],hmm:[[-13,-75,-20,-60,-17,-45],[13,-75,25,-60,11,-83]],five:[[-13,-75,-21,-61,-18,-46],[13,-75,24,-80,33,-98]]};
// o.arms: two arms as [shoulder, elbow, hand]. o.mood: smile, joy, sad, hmm, oops. o.look: where the eyes slide. o.step: legs apart. o.hot: blushing
const kid=(n,pose,o={})=>{const k=KID[n],mood=o.mood||{out:'sad',hmm:'hmm',wave:'joy',five:'joy'}[pose]||'smile',lk=o.look||0,P=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
 // a sleeve with a hand on the end
 const arm=([a,b,c,d,e,f],cl)=>{const m=`M${a} ${b} Q${c} ${d} ${e} ${f}`,h=`<circle cx="${e}" cy="${f}" r="5.200" fill="${k.sk}" stroke="${O}" stroke-width="2.600"/>`;return`<g class="${cl}" style="transform-origin:${c}px ${d}px">${h}${P(m,O,14.5)}${P(m,k.top,9.5)}<circle cx="${e}" cy="${f}" r="4" fill="${k.sk}" stroke="none"/></g>`};
 const leg=(x,c)=>`<g class="lg ${c}" style="transform-origin:${x}px -40px${o.step?`;transform:rotate(${x<0?o.step:-o.step}deg)`:''}">${P(`M${x} -42 V-7`,O,16)}${P(`M${x} -42 V-8`,k.leg,11,'stroke-linecap="butt"')}<path d="M${x-7} -9 H${x+5} Q${x+12} -7 ${x+12} 0 H${x-7}Z" fill="${k.sh}" stroke="${O}" stroke-width="2.600"/></g>`;
 const [A,B]=o.arms||ARMS[pose],sad=mood==='sad'||mood==='oops',hm=mood==='hmm',joy=mood==='joy';
 const hair=n?`<g fill="${k.hr}" stroke="none">${[[-16,-106,8],[-14,-117,9],[-4,-123,10],[8,-121,9],[15,-112,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:`<path d="M-19 -82 C-25 -112 -18 -124 0 -124 C17 -124 21 -114 19 -103 C10 -104 2 -108 -2 -113 C-5 -106 -10 -101 -13 -99 L-12 -82Z" fill="${k.hr}" stroke="${O}" stroke-width="2.600"/>`;
 const eye=x=>`<circle cx="${x}" cy="-101" r="2.300" fill="${O}" stroke="none"/>`;
 return`<g stroke-linecap="round" stroke-linejoin="round">${leg(-8,'l1')}${leg(8,'l2')}<g class="up">${arm(A,'a1')}
 <path d="M-15 -80 Q0 -86 15 -80 L17 -40 Q0 -36 -17 -40Z" fill="${k.top}" stroke="${O}" stroke-width="3"/>${n===2?'':n?`<path d="M-15.500 -62 H15.500" stroke="#2B2D8C" stroke-width="6" stroke-linecap="butt"/>`:`<path d="M-9 -52 H9 L11 -43 H-11Z" fill="none" stroke="${O}" stroke-width="2"/><path d="M-4 -80 v9 M4 -80 v9" stroke="#F4EDE1" stroke-width="2.200"/>`}
 <g class="hd" transform="rotate(${sad?-7:hm?5:0} 0 -84)"><path d="M-5 -88 V-79 Q0 -76 5 -79 V-88Z" fill="${k.sk}" stroke="${O}" stroke-width="2.600"/>${n?hair:''}<path d="M-16 -104 C-16 -121 17 -121 17 -104 C17 -91 10 -84 1 -84 C-9 -84 -16 -91 -16 -104Z" fill="${k.sk}" stroke="${O}" stroke-width="3"/>${n?`<path d="M-15 -108 Q-6 -117 2 -112 Q10 -117 16 -108 Q12 -120 0 -120 Q-12 -120 -15 -108Z" fill="${k.hr}" stroke="none"/>`:hair}
 ${o.hot?`<g fill="#FF3B1F" stroke="none" opacity=".6"><ellipse cx="-6" cy="-94" rx="4.500" ry="3"/><ellipse cx="13" cy="-94" rx="3.500" ry="3"/></g>`:''}${eye(-1+lk)}${eye(10+lk)}${k.g?`<g fill="none" stroke="${n?'#F4EDE1':O}" stroke-width="2"><circle cx="-1.500" cy="-101" r="5.300"/><circle cx="10.500" cy="-101" r="5.300"/><path d="M-7 -102 L-15 -104"/></g>`:''}
 <path d="${sad?'M-5 -109 l7 -2.500 M14 -108 l-6 -3':hm?'M-5 -109 h6 M7 -112 l6 -1':'M-5 -109 q3 -3 6 -1 M7 -110 q3 -2 6 1'}" stroke="${n?'#17100E':O}" stroke-width="2.200" fill="none"/>
 ${joy?`<path d="M-2 -94 Q5 -92 12 -94 Q10 -86 5 -86 Q0 -86 -2 -94Z" fill="#7A1F2E" stroke="${O}" stroke-width="1.800"/><path d="M0 -93 Q5 -91.500 10 -93 L9.500 -91 Q5 -90 1 -91Z" fill="#fff" stroke="none"/>`:mood==='oops'?`<ellipse cx="5" cy="-90" rx="3" ry="3.600" fill="#7A1F2E" stroke="${O}" stroke-width="1.800"/>`:`<path d="${sad?'M1 -89 q4 -4 8 0':hm?'M1 -90 h8':'M0 -92 q5 4 9 0'}" fill="none" stroke="${n?'#17100E':O}" stroke-width="2.400"/>`}</g>${arm(B,'a2')}</g></g>`};
// close-up hand, thumb and finger pinching at 92,6. Wrist at 0,0, pointing right
const hand=(sk,sl)=>{const f=(d,w=17)=>`<path d="${d}" stroke="${O}" stroke-width="${w+7}" fill="none"/><path d="${d}" stroke="${sk}" stroke-width="${w}" fill="none"/>`;
 return`<g stroke-linecap="round" stroke-linejoin="round">${f('M30 38 Q46 46 38 53 Q30 56 24 50',13)}${f('M38 28 Q58 34 51 44 Q43 48 34 43',14)}${f('M44 16 Q68 20 61 32 Q53 38 42 33',15)}
 <path d="M-14 -20 C6 -28 28 -32 44 -24 C54 -14 54 18 46 34 C36 50 8 40 -14 24Z" fill="${sk}" stroke="${O}" stroke-width="3.500"/>${f('M40 -13 Q74 -26 90 -3',16)}<path d="M8 -14 C22 -20 34 -20 42 -12 L38 4 L10 4Z" fill="${sk}"/>${f('M20 12 Q50 20 87 10',16)}<path d="M4 2 C14 -2 24 2 26 12 L18 22 L4 18Z" fill="${sk}"/><path d="M94 -5 q3 4 0 7" stroke="#fff" stroke-width="2.500" fill="none" opacity=".7"/>
 <path d="M-260 -28 H-22 V32 H-260Z" fill="${sl}" stroke="${O}" stroke-width="3.500"/><path d="M-26 -31 H-10 Q-6 -31 -6 -26 V31 Q-6 35 -10 35 H-26Z" fill="${sl}" stroke="${O}" stroke-width="3.500"/><path d="M-20 -24 V28 M-13 -24 V28" stroke="${O}" stroke-width="2" opacity=".45"/></g>`};
window.YBcast={KID,kid,hand}}
