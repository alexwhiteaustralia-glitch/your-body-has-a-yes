// Page 19, Good company: the rings, the trust bridge, the trees and the cards, the love songs, and the scene before it.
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

const face=(x,y,mood,c=O)=>`<circle cx="${x-10}" cy="${y}" r="3.6" fill="${c}" stroke="none"/><circle cx="${x+10}" cy="${y}" r="3.6" fill="${c}" stroke="none"/><path d="M${x-9} ${y+(mood?16:11)} q9 ${mood?-8:9} 18 0" stroke="${c}"/>`;
// a gum tree, roots and all. x is the middle of the trunk; the ground is at 0
const tree=(c,mood)=>`<path d="M-15 0 C-40 8 -50 6 -70 20 M-10 4 C-18 16 -26 18 -30 30 M0 4 V34 M10 4 C18 16 26 18 30 30 M15 0 C40 8 50 6 70 20" stroke="${O}" stroke-width="12"/><path d="M-15 0 C-40 8 -50 6 -70 20 M-10 4 C-18 16 -26 18 -30 30 M0 4 V34 M10 4 C18 16 26 18 30 30 M15 0 C40 8 50 6 70 20" stroke="#EBDCC4" stroke-width="5"/>
 <path d="M-22 6 C-14 -40 -20 -90 -13 -140 H13 C20 -90 14 -40 22 6Z" fill="#EBDCC4"/><path d="M-12 -24 q8 6 0 16 M8 -112 q-8 8 0 18" stroke="#B99B78" stroke-width="5"/>
 <path d="M-8 -122 C-52 -110 -84 -134 -66 -162 C-84 -192 -44 -214 -24 -200 C-8 -226 34 -222 40 -198 C74 -204 88 -168 66 -152 C76 -124 30 -110 10 -122Z" fill="${c}"/>
 ${face(0,-76,mood)}`;
const possum=`<path d="M-24 2 C-24 -24 24 -24 24 2 C24 16 12 24 0 24 C-12 24 -24 16 -24 2Z M-19 -8 C-33 -28 -13 -36 -8 -17Z M19 -8 C33 -28 13 -36 8 -17Z" fill="#A2968E"/><path d="M0 4 C9 4 16 9 14 15 C12 21 6 24 0 24 C-6 24 -12 21 -14 15 C-16 9 -9 4 0 4Z" fill="#EFE5D9" stroke="none"/><path d="M-3.500 6 h7 l-3.500 4.500z" fill="#F08FA0" stroke-width="2"/>`;
const label=(x,y,t,c='#F4EDE1')=>`<text x="${x}" y="${y}" fill="${c}" stroke="none">${t}</text>`;
const GR=232;
// both=true draws the pair; false draws what's left when one goes. The website holds the two and fades between them.
const trees=both=>{const sky=`<rect width="520" height="280" fill="#8FD3FF"/><path d="M0 ${GR} H520 V280 H0Z" fill="#7A4A28"/><path d="M0 ${GR} H520" stroke="${O}" stroke-width="4"/>`;
 return sky+ink(`<g transform="translate(110 ${GR})">${tree('#2E8B57',!both)}</g>`+(both
 ?`<g class="mv leaver"><g transform="translate(410 ${GR})">${tree('#5FAE4B')}</g></g><g class="both"><path d="M126 138 Q160 168 184 176 M394 138 Q360 168 336 176" stroke="#F4EDE1" stroke-width="5"/><g transform="translate(260 172)">${possum}<path d="M-14 -3 q4 4 8 0 M6 -3 q4 4 8 0" stroke-width="3"/></g><path d="M178 172 Q260 192 342 172 Q328 222 260 222 Q192 222 178 172Z" fill="#FF5A36"/><path d="M206 181 Q212 208 224 217 M260 184 V221 M314 181 Q308 208 296 217" stroke="#FFE14D" stroke-width="6"/></g>`
 :''))};
const treesLeft=ink(`<g class="only"><path d="M126 138 q14 6 16 24" stroke="#F4EDE1" stroke-width="5"/><path d="M130 158 q14 -10 26 0 q8 38 4 70 q-16 6 -32 0 q-6 -36 2 -70Z" fill="#FF5A36"/><path d="M143 158 V228" stroke="#FFE14D" stroke-width="6"/><g transform="translate(212 ${GR-24})">${possum}<circle cx="-9" cy="-3" r="3.500" fill="${O}"/><circle cx="9" cy="-3" r="3.500" fill="${O}"/></g></g>`);
const card=(c,mood,t)=>`<rect x="-50" y="-168" width="100" height="168" rx="12" fill="#F4EDE1"/><path d="M0 -112 C-34 -138 -26 -162 0 -146 C26 -162 34 -138 0 -112Z" fill="${c}"/><circle cx="-9" cy="-82" r="4" fill="${O}" stroke="none"/><circle cx="9" cy="-82" r="4" fill="${O}" stroke="none"/><path d="M-9 -64 q9 ${mood} 18 0"/><text y="-22" fill="${O}" stroke="none">${t}</text>`;
const UP='translate(155px,232px) scale(1,1) rotate(21deg)',FLAT='translate(176px,226px) scale(1,.36) rotate(90deg)',R='translate(365px,232px) scale(1,1) rotate(-21deg)';
const cards=both=>`<rect width="520" height="280" fill="#FF8FC7"/><path d="M0 232 H520 V280 H0Z" fill="#6B2FE0"/><path d="M0 232 H520" stroke="${O}" stroke-width="4"/>`+ink(`<g class="mv stayer" style="transform:${both?UP:FLAT}">${card('#D62D20',both?-4:-9,'you')}</g>${both?`<g class="mv leaver" style="transform:${R}">${card('#2B2D8C',-4,'them')}</g>`:''}`);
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
 box.innerHTML=`<svg class="dst" viewBox="0 0 480 200" aria-hidden="true">${bridge(start)}<g class="pal"><circle cx="46" cy="93" r="18" fill="#FF5A36" stroke="${O}" stroke-width="4"/></g><g class="pal"><circle cx="434" cy="93" r="18" fill="#FFE14D" stroke="${O}" stroke-width="4"/></g></svg><div class="dcard"><p class="dq" tabindex="-1"></p><div class="op" role="group">${OPT.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="dnav"><span></span><button type="button" class="dnx">Next one</button></div></div>`;
 const q=e=>box.querySelector(e),pl=[...box.querySelectorAll('.plk')],btn=[...box.querySelectorAll('.op button')],pal=[...box.querySelectorAll('.pal')];let i=0,done=false;
 const meet=on=>{pal[0].style.transform=on?'translate(172px,20px)':'none';pal[1].style.transform=on?'translate(-172px,20px)':'none'};
 const show=()=>{done=false;if(i===0){start.forEach((c,j)=>pl[j].setAttribute('class','plk '+c));meet(false)}
  q('.dq').textContent=IT[i][0];q('.fb').className='fb';q('.fb').textContent='';btn.forEach(b=>{b.querySelector('.mk')?.remove();b.classList.remove('out');b.removeAttribute('aria-label');b.setAttribute('aria-pressed','false')});
  q('.dnav span').textContent=`${i+1} of ${IT.length}`;q('.dnx').textContent=i<IT.length-1?'Next one':'Go again';q('.dnx').style.visibility='hidden'};
 btn.forEach((b,j)=>b.addEventListener('click',()=>{if(done)return;const [,a,n,act,slot]=IT[i],fb=q('.fb');
  if(j!==a){YB.mark(b,false);b.classList.add('out');fb.className='fb no';fb.innerHTML=YB.sign(false)+'<b>Try again.</b>';return}
  done=true;b.setAttribute('aria-pressed','true');YB.mark(b,true);fb.className='fb yes';fb.innerHTML=YB.sign(true)+`<span><b>Yes.</b> ${n}</span>`;
  pl[slot].setAttribute('class','plk '+({in:'',out:'fell',hang:'hang'})[act]);if(i===IT.length-1)setTimeout(()=>{if(done)meet(true)},calm?0:700);q('.dnx').style.visibility=''}));
 q('.dnx').addEventListener('click',()=>{i=(i+1)%IT.length;show();q('.dq').focus({preventScroll:true})});show();
 // the book's dot is you, waiting on your side
 targets.push(c=>{if(c.dataset.page!=='19')return;const r=pal[0].getBoundingClientRect();if(r.bottom<76||r.top>VH())return{...hide,x:D.x,y:D.y};return{x:r.left+r.width/2,y:r.top+r.height/2,s:r.width*.82}})}

/* ---------- take one away ---------- */
{const T=$('#duoT'),C=$('#duoC');
 const wire=(el,pair,one,draw)=>{const b=el.querySelector('button'),p=el.querySelector('p');let gone=false;draw(false);p.textContent=pair;
  b.addEventListener('click',()=>{gone=!gone;el.classList.toggle('gone',gone);draw(gone);p.textContent=gone?one:pair;b.textContent=gone?'Put it back':'Take one away'})};
 // both states sit in the drawing; only the mouth, the hammock and the leaver change
 T.querySelector('svg').innerHTML=treesPair+treesLeft;C.querySelector('svg').innerHTML=cards(true);
 const TL=T.querySelector('.leaver'),CL=C.querySelector('.leaver'),CS=C.querySelector('.stayer'),mouth=T.querySelector('svg>g path[d^="M-9 -65"]');
 wire(T,'Roots of their own. They hold something good up together.','Sad. Still standing. You can miss someone a lot and still be you.',g=>{TL.style.transform=g?'translate(240px,0)':'none';TL.style.opacity=g?0:1;mouth.setAttribute('d',g?'M-9 -60 q9 -8 18 0':'M-9 -65 q9 9 18 0')});
 wire(C,'Looks close. But neither one can move.','Flat. One person was holding all of you up.',g=>{CL.style.transform=g?'translate(620px,232px) scale(1,1) rotate(20deg)':R;CL.style.opacity=g?0:1;CS.style.transform=g?FLAT:UP});
 targets.push(c=>/^19[bc]$/.test(c.dataset.page)?{x:D.x,y:D.y,s:0}:undefined)}

/* ---------- fix the love song (made-up lines) ---------- */
{const S=[['Without you I\'m just half a sandwich','I\'m a whole sandwich. You\'re excellent chips.'],['I\'m no one till you text me back','Text me when you can. I\'ll be at netball.'],['I can\'t breathe when you\'re not here','I breathe fine. I like it even better with you around.']];
 $('#song').innerHTML=S.map(([a,b])=>`<button type="button" aria-expanded="false"><i>♪ ${a}</i><b>${b}</b></button>`).join('');
 $$('#song button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')))}
}
}
