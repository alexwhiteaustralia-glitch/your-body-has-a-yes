// Page 13, part two: mood bursts. A weather machine with a wind-up dial.
// The feeling is there before the dial moves. Winding it up only makes more weather, and the dial always runs back down by itself.
// Uses the helpers app.js puts on window.YB and the people in cast.js. Nothing here is saved.
{
const {$,targets,cl,D}=window.YB,{kid}=window.YBcast,O='#141213',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const box=$('#mood'),svg=box.querySelector('.sky'),dial=$('#mdial'),say=$('#moodsay'),up=$('#mup'),chips=[...box.querySelectorAll('.mchips button')];
const GY=240,KX=190,lerp=(a,b,t)=>a+(b-a)*t,rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join()})`};
const at=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`,L=`stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- the four moments ---------- */
const M=[
 {k:'rain',sky:['#A9D3EA','#56657F'],say:[
  ['Your friend didn\'t wave back.','Bit of drizzle. That\'s the feeling, and it makes sense.'],
  ['It\'s getting heavier.','Did they see me? Are they cross? Does everyone know?'],
  ['Mood burst!','It feels like the end of the world. It isn\'t. It just feels exactly like it.'],
  ['And it passes.','Puddles, but no more rain. Now you can ask your friend what happened.']]},
 {k:'pups',sky:['#A9D3EA','#6FD0FF'],say:[
  ['You see a puppy.','A little bit of sunshine. That\'s the feeling.'],
  ['A really cute puppy.','Look at its ears. LOOK at them.'],
  ['Mood burst! It\'s raining puppies.','You\'re so happy you could pop. You might even cry. Happy can do that.'],
  ['And it passes.','The puppies have gone home. You still love dogs.']]},
 {k:'wind',sky:['#A9D3EA','#D99A5B'],say:[
  ['Someone ate your leftover pizza.','A bit of a breeze. Fair enough. It was yours.'],
  ['It\'s picking up.','It had your NAME on it.'],
  ['Mood burst! Hold on to your hat.','There goes a sock. There goes the bin. It was REALLY good pizza.'],
  ['And it passes.','It was still your pizza. You can say so, without the whirlwind.']]},
 {k:'sun',sky:['#A9D3EA','#FFD98A'],say:[
  ['You spot a skateboard in a shop.','Ooh. The sun\'s come out. That\'s the feeling.'],
  ['You really, really like it.','It has FLAMES on it.'],
  ['Mood burst! The sun needs sunnies.','Overjoyed. You haven\'t bought it. You might never buy it. Doesn\'t matter.'],
  ['And it passes.','No skateboard. Great afternoon anyway.']]}];

/* ---------- the pictures ---------- */
const pup=(x='')=>`<g ${L}><path d="M-17 -10 q-15 -3 -13 -17" fill="none" stroke-width="9"/><path d="M-17 -10 q-15 -3 -13 -17" fill="none" stroke="#D9A066" stroke-width="4"/><path d="M-19 0 C-24 -22 -6 -32 8 -28 L15 0Z" fill="#D9A066"/><path d="M-15 0 h13 M4 0 h14" stroke-width="9"/><path d="M-15 0 h12 M4 0 h13" stroke="#F4EDE1" stroke-width="4"/>
 <g transform="translate(10 -36)"><path d="M-13 -13 C-29 -18 -29 6 -20 9Z M13 -13 C29 -18 29 6 20 9Z" fill="#7A4526"/><path d="M-17 -4 C-17 -24 17 -24 17 -4 C17 12 10 18 0 18 C-10 18 -17 12 -17 -4Z" fill="#D9A066"/><ellipse cy="8" rx="10" ry="8" fill="#F4EDE1" stroke="none"/><path d="M-4 3 h8 l-4 5z" fill="${O}" stroke-width="1.5"/><path d="M-4 11 q4 3 8 0" fill="none" stroke-width="2"/><path d="M0 13 v4" stroke="#FF8FC7" stroke-width="5"/><circle cx="-7" cy="-5" r="2.6" fill="${O}" stroke="none"/><circle cx="7" cy="-5" r="2.6" fill="${O}" stroke="none"/></g>${x}</g>`;
const duck=`<g ${L}><path d="M-19 -4 q-3 -9 -9 -11 q0 24 24 24 q20 0 20 -17 q-9 -1 -14 -3 q-10 7 -21 7Z" fill="#FFE14D"/><circle cx="9" cy="-15" r="11" fill="#FFE14D"/><path d="M19 -16 q10 0 10 4 q-5 4 -11 1Z" fill="#FF8A00"/><circle cx="11" cy="-18" r="2" fill="${O}" stroke="none"/><path d="M-3 -21 q12 -15 25 -1Z" fill="#D62D20"/><path d="M-7 -21 h31"/></g>`;
const cloudP='M-46 14 C-66 14 -66 -12 -46 -13 C-46 -34 -18 -40 -8 -26 C4 -42 32 -36 32 -18 C54 -22 62 12 42 14Z';
const board=`<g ${L}><path d="M-31 -8 Q-38 -10 -40 -17 M31 -8 Q38 -10 40 -17" fill="none" stroke-width="10"/><path d="M-31 -8 H31" stroke-width="11"/><path d="M-40 -17 Q-38 -10 -31 -8 H31 Q38 -10 40 -17" fill="none" stroke="#6B2FE0" stroke-width="5"/><path d="M-20 -6 q4 -9 8 0 q5 -12 10 0 q4 -8 8 0Z" fill="#FF8A00" stroke="none"/><circle cx="-20" cy="4" r="6" fill="#FFE14D"/><circle cx="20" cy="4" r="6" fill="#FFE14D"/></g>`;
const slice=`<g ${L}><path d="M-11 -9 Q0 -15 11 -9 L0 15Z" fill="#FFC23D"/><path d="M-12 -9 Q0 -16 12 -9" fill="none" stroke-width="7"/><path d="M-12 -9 Q0 -16 12 -9" fill="none" stroke="#B8601F" stroke-width="3"/><circle cx="-2" cy="-3" r="3" fill="#D62D20" stroke-width="1.5"/><circle cx="2" cy="5" r="2.4" fill="#D62D20" stroke-width="1.5"/></g>`;
const FLY=[`<g ${L}><path d="M-15 -20 H15 L11 22 H-11Z" fill="#3FA35B"/><path d="M-19 -26 H19 V-19 H-19Z" fill="#D62D20"/><path d="M-5 -8 v20 M5 -8 v20" fill="none" stroke-width="2"/></g>`,
 `<g ${L}><path d="M-8 -16 H6 V2 Q18 4 18 12 H-2 Q-9 11 -8 2Z" fill="#FF8FC7"/><path d="M-8 -9 H6" stroke="#fff" stroke-width="4"/></g>`,
 `<g ${L}><path d="M-22 5 q22 9 44 0 q-4 -6 -10 -6 q-1 -15 -12 -15 q-11 0 -12 15 q-6 0 -10 6Z" fill="#FFE14D"/><path d="M-12 -1 q12 5 24 0" fill="none"/></g>`,
 `<g ${L}><path d="M-17 -11 H17 V11 H-17Z" fill="#F4EDE1"/><circle r="6" fill="#D62D20" stroke-width="2"/></g>`];
const flower=c=>`<path d="M0 0 V-22" stroke="#2E7D46" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 -26)" stroke="${O}" stroke-width="2">${[0,72,144,216,288].map(r=>`<ellipse cy="-7" rx="5" ry="7" fill="${c}" transform="rotate(${r})"/>`).join('')}<circle r="4.5" fill="#FFE14D"/></g>`;
const DROPS=70,PUPS=[[92,0],[140,0],[250,0],[300,0],[352,0],[398,0],[52,0],[116,30],[276,30],[326,30],[376,30],[72,30],[96,58],[302,58],[350,58]],FLOWERS=[28,70,112,150,236,272,20,300];

svg.innerHTML=`<rect class="bg" width="480" height="270"/><g class="sunw"><g class="rays" stroke="#FFC400" stroke-width="7" stroke-linecap="round">${Array.from({length:12},(_,i)=>`<path d="M0 -37 V-48" transform="rotate(${i*30})"/>`).join('')}</g><circle r="29" fill="#FFE14D" ${L}/><g class="shut" fill="none" ${L}><path d="M-13 -3 q4 -5 8 0 M5 -3 q4 -5 8 0 M-9 8 q9 8 18 0"/></g><g class="shades" ${L}><path d="M-22 -9 H-2 V-3 Q-3 5 -11 5 Q-20 5 -22 -3Z M2 -9 H22 V-3 Q20 5 11 5 Q3 5 2 -3Z" fill="${O}"/><path d="M-26 -9 H26 M-10 13 q10 8 20 0" fill="none"/><path d="M-17 -5 l4 0 M7 -5 l4 0" stroke="#fff" stroke-width="2"/></g></g>
<g class="bow" fill="none" stroke-width="9">${['#FF3B1F','#FF8A00','#FFE14D','#3FA35B','#2E7BFF'].map((c,i)=>`<path d="M${40+i*9} 250 A${200-i*9} ${190-i*9} 0 0 1 ${440-i*9} 250" stroke="${c}"/>`).join('')}</g>
<path class="hill" d="M0 ${GY-8} Q120 ${GY-20} 240 ${GY-8} T480 ${GY-10} V270 H0Z" fill="#7BC62D" ${L}/>
<g class="back"></g><g class="me"></g><g class="front"></g>`;
const q=c=>svg.querySelector('.'+c),bg=q('bg'),sunw=q('sunw'),rays=q('rays'),shades=q('shades'),shutE=q('shut'),bow=q('bow'),me=q('me'),bk=q('back'),fr=q('front');
let m=0,v=0,peak=0,want=null,hold=0,T=0,stage=-1,drag=false,over=false;

// the kid is always the same kid. Only the face and arms change
const ANGRY=[[-13,-75,-25,-63,-23,-48],[13,-75,25,-63,23,-48]],CHEER=[[-13,-75,-28,-84,-30,-106],[13,-75,28,-84,30,-106]],POINT=[[-13,-75,-20,-60,-17,-45],[13,-75,26,-72,41,-74]],BROL=[[-13,-75,-20,-60,-17,-45],[13,-75,26,-68,24,-88]];
const FACE={rain:[['wave',{mood:'hmm'}],['idle',{mood:'sad'}],['idle',{mood:'sad',arms:BROL}],['idle',{mood:'smile'}]],
 pups:[['idle',{mood:'smile'}],['idle',{mood:'joy',arms:POINT}],['idle',{mood:'joy',arms:CHEER}],['idle',{mood:'smile'}]],
 wind:[['idle',{mood:'hmm'}],['idle',{mood:'hmm',arms:ANGRY,mad:1}],['idle',{mood:'hmm',arms:ANGRY,mad:1,hot:1}],['idle',{mood:'smile'}]],
 sun:[['idle',{mood:'smile'}],['idle',{mood:'joy',arms:POINT}],['idle',{mood:'joy',arms:CHEER}],['idle',{mood:'smile'}]]};
function drawKid(s){const [p,o]=FACE[M[m].k][s];me.innerHTML=kid(0,p,o);
 if(o.mad)me.querySelectorAll('.hd path').forEach(e=>{if(/^M-5 -109/.test(e.getAttribute('d')))e.setAttribute('d','M-6 -111 l8 4 M16 -111 l-7 4')})}

/* what each moment adds to the scene, and how it answers the dial */
const SET={
 rain:{back:()=>at(408,GY,1.25,kid(1,'idle',{step:13})),front:()=>`<g class="wet"><path d="M-10 0 Q35 -9 80 0 T170 0 T260 0 T350 0 T440 0 T530 0 V90 H-10Z" fill="#4C8FC7" ${L}/></g><g class="dk">${duck}</g><g class="dr" stroke="#EAF6FF" stroke-width="3" stroke-linecap="round">${'<path/>'.repeat(DROPS)}</g><path class="zap" d="M8 0 L-14 44 H4 L-10 86 L28 32 H8 L24 0Z" fill="#FFE14D" ${L}/><path class="cl" d="${cloudP}" ${L} vector-effect="non-scaling-stroke"/><g class="um" ${L}><path d="M0 0 V-78" fill="none" stroke-width="4"/><path class="ok" d="M-46 -72 Q0 -124 46 -72 Q34 -80 23 -72 Q12 -80 0 -72 Q-12 -80 -23 -72 Q-34 -80 -46 -72Z" fill="#6B2FE0"/><path class="ko" d="M0 -72 L-42 -112 Q-24 -103 -17 -118 Q-6 -106 0 -118 Q6 -106 17 -118 Q24 -103 42 -112Z" fill="#6B2FE0"/></g>`,
  go(v){const k=over?0:lerp(.62,3,v),ky=lerp(.62,1.35,v),y=lerp(46,52,v),cx=KX+8,c=fr.querySelector('.cl');c.setAttribute('transform',`translate(${cx} ${y}) scale(${k} ${ky})`);c.style.display=over?'none':'';c.setAttribute('fill',mix('#F4F7FA','#3E4657',v));
   const n=over?0:Math.round(lerp(9,DROPS,v)),hw=46*k,lv=over?6:v*36;
   fr.querySelectorAll('.dr path').forEach((d,i)=>{if(i>=n){d.style.display='none';return}d.style.display='';const f=(rnd(i+9)+T*lerp(.8,1.7,v)*(1+rnd(i)*.3))%1,x=cx+(rnd(i)*2-1)*hw-f*12*v,y0=y+13*ky,Y=lerp(y0,GY-lv,f),l=lerp(6,17,v);d.setAttribute('d',`M${x.toFixed(1)} ${Y.toFixed(1)} l${(-l*.2*v).toFixed(1)} ${l.toFixed(1)}`)});
   fr.querySelector('.wet').setAttribute('transform',`translate(${(Math.sin(T*1.3)*8).toFixed(1)} ${GY+34-lv})`);
   const dk=fr.querySelector('.dk'),du=cl((v-.42)/.2);dk.setAttribute('transform',`translate(${lerp(-40,86,du)+Math.sin(T*.8)*7} ${GY+30-lv+Math.sin(T*2.3)*2}) rotate(${Math.sin(T*2)*5})`);dk.style.display=du?'':'none';
   const um=fr.querySelector('.um');um.style.display=stage===2?'':'none';um.setAttribute('transform',`translate(${KX+24*1.25} ${GY-86*1.25}) rotate(${6+Math.sin(T*9)*3})`);const flip=v>.86;um.querySelector('.ok').style.display=flip?'none':'';um.querySelector('.ko').style.display=flip?'':'none';
   // one slow bolt every couple of seconds and no screen flash, so it's safe for eyes that don't like flicker
   const z=fr.querySelector('.zap');z.style.display=v>.8&&(calm||T%2.6<.55)?'':'none';z.setAttribute('transform',`translate(${T%5.2<2.6?84:308} ${y+14*ky-4})`)}},
 pups:{back:()=>`<g class="p0">${pup()}</g>`,front:()=>PUPS.map(()=>`<g class="pp">${pup()}</g>`).join(''),
  go(v,dt){bk.firstChild.setAttribute('transform',`translate(330 ${GY+4-Math.abs(Math.sin(T*5))*v*9}) scale(-1.2 1.2)`);
   fr.querySelectorAll('.pp').forEach((g,i)=>{const on=!over&&v>.42+.5*i/PUPS.length;g.q=cl((g.q||0)+(calm?(on?1:-1):dt*(on?1.7:-1.5)));g.on=on;if(!g.q){g.style.display='none';return}g.style.display='';const [x,h]=PUPS[i],s=x<KX?1:-1;let X=x,Y=GY+14-h*1.02+(i<7?i%3*5:0),r=0;
    if(on||g.fell!==true&&g.q<1){const f=g.q,b=f<.6?(f/.6)**2:1-Math.sin((f-.6)/.4*Math.PI)*.07;Y=lerp(-30,Y,b);r=f<.6?(rnd(i)-.5)*70*(1-f/.6):0;g.fell=f>=1}
    else{X=x-s*(1-g.q)*(x<KX?x+60:540-x);Y=lerp(GY+8,Y,g.q)-Math.abs(Math.sin(g.q*22))*9;if(g.q<=.02)g.fell=false}
    g.setAttribute('transform',`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s*(over||!on&&g.fell?-1:1)} 1)`)})}},
 wind:{back:()=>at(384,GY,1.25,`<g transform="scale(-1 1)">${kid(2,'idle',{mood:'oops',arms:[[-13,-75,-20,-60,-17,-45],[13,-75,26,-66,27,-84]]})}<g transform="translate(29 -94) rotate(18)">${slice}</g></g>`)+at(292,GY+8,1,`<g ${L}><path d="M-28 -8 H28 V2 H-28Z" fill="#F4EDE1"/><path d="M-28 -8 L-20 -44 H36 L28 -8Z" fill="#F4EDE1"/><circle cx="8" cy="-26" r="9" fill="#D62D20" stroke-width="2"/></g>`),
  front:()=>`<g class="tw" fill="none" stroke="#fff" stroke-linecap="round">${'<path/>'.repeat(9)}</g>${FLY.map(f=>`<g class="fy">${f}</g>`).join('')}<g class="gu" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"><path d="M0 0 h60 q16 0 16 -11 q0 -9 -9 -9"/><path d="M0 0 h44 q13 0 13 10 q0 8 -8 8"/><path d="M0 0 h70"/></g>`,
  go(v){const A=cl((v-.3)/.6),cx=78+Math.sin(T*1.1)*12*A;
   fr.querySelectorAll('.tw path').forEach((p,i)=>{const h=i/8,w=(9+h*56)*A,y=GY+2-h*196*A,x=cx+Math.sin(T*3+h*4)*9*A,a=T*7+i;p.style.display=A>.03?'':'none';p.setAttribute('d',`M${(x-w).toFixed(1)} ${y.toFixed(1)} a${w.toFixed(1)} ${(w*.26).toFixed(1)} 0 1 0 ${(w*2).toFixed(1)} 0 a${w.toFixed(1)} ${(w*.26).toFixed(1)} 0 0 0 ${(-w*1.5).toFixed(1)} ${(-w*.2).toFixed(1)}`);p.setAttribute('stroke-width',(3+h*4*A).toFixed(1));p.setAttribute('stroke-dasharray',`${(w*2.6).toFixed(0)} ${(w*.7+1).toFixed(0)}`);p.setAttribute('stroke-dashoffset',(-a*w*.6).toFixed(0));p.setAttribute('stroke-opacity',.9)});
   fr.querySelectorAll('.fy').forEach((g,i)=>{const on=cl((v-.48-i*.09)/.14);g.style.display=on?'':'none';const a=T*(3+i*.35)+i*1.7,h=.3+i*.21;g.setAttribute('transform',`translate(${(cx+Math.cos(a)*(30+h*34)*on).toFixed(1)} ${(GY-h*196*on+Math.sin(a)*11).toFixed(1)}) rotate(${(a*50%360).toFixed(0)}) scale(${(.95*on).toFixed(2)})`)});
   [...fr.querySelector('.gu').children].forEach((p,i)=>{const f=(T*lerp(.28,.8,v)+i*.37)%1;p.style.opacity=over?0:Math.sin(f*Math.PI)*lerp(.75,1,v);p.setAttribute('transform',`translate(${lerp(-40,360,f).toFixed(0)} ${[72,118,42][i]}) scale(${lerp(.7,1.25,v).toFixed(2)})`)})}},
 sun:{back:()=>`<g ${L}><path d="M306 ${GY+4} V96 H470 V${GY+4}Z" fill="#FF8FC7"/><path d="M324 142 H452 V${GY-20} H324Z" fill="#DDF3FF"/><path d="M298 96 H478 L468 130 H308Z" fill="#fff"/>${[0,2,4].map(i=>`<path d="M${298+i*36} 96 h36 l-2 34 h-32Z" fill="#D62D20" stroke="none"/>`).join('')}<path d="M298 96 H478 L468 130 H308Z" fill="none"/><path d="M316 ${GY-20} H460" stroke-width="7"/></g><g class="gl" stroke="#FFC400" stroke-width="4" stroke-linecap="round">${[-60,-30,0,30,60].map(r=>`<path d="M0 -40 V-52" transform="rotate(${r})"/>`).join('')}</g><g class="bd">${board}</g>`,
  front:()=>FLOWERS.map((x,i)=>`<g class="fl">${flower(['#FF5A36','#FF8FC7','#6B2FE0','#fff'][i%4])}</g>`).join(''),
  go(v){bk.querySelector('.bd').setAttribute('transform',`translate(388 ${GY-36-Math.abs(Math.sin(T*4))*7*v}) rotate(${Math.sin(T*4)*6*v}) scale(1.15)`);const gl=bk.querySelector('.gl');gl.style.opacity=cl(v*2.4);gl.setAttribute('transform',`translate(388 ${GY-30}) scale(${1+Math.sin(T*4)*.07})`);
   fr.querySelectorAll('.fl').forEach((g,i)=>{const s=cl((v-.32-i*.07)/.13);g.setAttribute('transform',`translate(${FLOWERS[i]} ${GY+8+i%3*7}) scale(${(s*1.15).toFixed(2)}) rotate(${Math.sin(T*2.4+i)*7*v})`)})}}};

function build(){bk.innerHTML=SET[M[m].k].back();fr.innerHTML=SET[M[m].k].front();stage=-1}
function paint(dt){
 const S=M[m],k=S.k,s=over?3:v<.3?0:v<.72?1:2;
 if(s!==stage){stage=s;drawKid(s);const [b,t]=S.say[s];say.innerHTML=`<b>${b}</b>${t}`;box.dataset.s=s}
 bg.setAttribute('fill',over?'#A9DDF5':mix(S.sky[0],S.sky[1],v));
 const bad=k==='rain'||k==='wind',sz=over?.9:bad?0:k==='sun'?lerp(.62,1.75,v):lerp(.62,1.05,v);
 sunw.style.display=sz?'':'none';sunw.setAttribute('transform',`translate(${over&&bad?66:lerp(58,k==='sun'?88:62,v)} ${lerp(54,k==='sun'?84:58,v)}) scale(${sz})`);rays.setAttribute('transform',`rotate(${(T*lerp(8,30,v)%360).toFixed(1)})`);
 const cool=k==='sun'&&s===2;shades.style.display=cool?'':'none';shutE.style.display=cool?'none':'';
 bow.style.opacity=over&&k==='rain'?1:0;
 const hop=(k==='pups'||k==='sun')&&s===2&&!calm?Math.abs(Math.sin(T*6))*13:0,shk=k==='wind'&&s===2&&!calm?Math.sin(T*38)*1.3:0;
 me.setAttribute('transform',`translate(${KX+shk} ${GY-hop}) scale(1.25)`);
 SET[k].go(v,dt);paintDial()}

/* ---------- the dial: a kitchen timer for hormones. Wind it up, let go, it ticks back down ---------- */
const A0=-125,A1=125,ang=x=>lerp(A0,A1,x),pol=(a,r)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r],arc=(a,b,r)=>{const p=pol(a,r),e=pol(b,r);return`M${p[0].toFixed(1)} ${p[1].toFixed(1)} A${r} ${r} 0 ${b-a>180?1:0} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`};
dial.innerHTML=`<circle r="86" fill="#F4EDE1" stroke="${O}" stroke-width="3"/><path d="${arc(A0,A1,68)}" fill="none" stroke="#CFC4B2" stroke-width="13" stroke-linecap="round"/><path class="fillr" fill="none" stroke="#FF5A36" stroke-width="13" stroke-linecap="round"/>
<g stroke="${O}" stroke-width="3" stroke-linecap="round">${Array.from({length:11},(_,i)=>{const a=ang(i/10),b=pol(a,56),c=pol(a,i%5?51:46);return`<path d="M${b.map(n=>n.toFixed(1)).join(' ')}L${c.map(n=>n.toFixed(1)).join(' ')}"/>`}).join('')}</g>
<g class="knob"><circle r="39" fill="#6B2FE0" stroke="${O}" stroke-width="3.5"/>${Array.from({length:12},(_,i)=>`<path d="M0 -39 v5" stroke="${O}" stroke-width="3" transform="rotate(${i*30+15})"/>`).join('')}<path d="M-8 -30 L0 -47 L8 -30 V24 Q0 31 -8 24Z" fill="#F4EDE1" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cy="-24" r="5.5" fill="#FF5A36"/></g>
<text y="67" text-anchor="middle" font-size="13.5" font-family="Archivo Black,sans-serif" fill="${O}">hormones</text>`;
const fillr=dial.querySelector('.fillr'),knob=dial.querySelector('.knob');let lastV=-1;
const WORD=x=>x<.3?'a little':x<.72?'more':'full burst';
function paintDial(){if(Math.abs(v-lastV)<.002)return;lastV=v;knob.setAttribute('transform',`rotate(${ang(v).toFixed(1)})`);fillr.setAttribute('d',v>.01?arc(A0,ang(v),68):'');dial.setAttribute('aria-valuenow',Math.round(v*100));dial.setAttribute('aria-valuetext',WORD(v))}
const label=()=>{up.textContent=calm&&v>=.99?'Let it pass':'Wind it up'};
const HOLD=3.2,RUN=5.5;
function wind(x){v=cl(x);if(v>0)over=false;peak=Math.max(peak,v);hold=HOLD;want=null}
function pass(){over=peak>.3;peak=0;v=0}
function step(dt){
 T+=dt;
 if(want!==null){v=Math.min(want,v+dt*.55);peak=Math.max(peak,v);if(v>=want){want=null;hold=HOLD}}
 else if(!drag&&v>0){if(hold>0)hold-=dt;else{v=Math.max(0,v-dt/RUN);if(v<=.02)pass()}}
 paint(dt)}
// motion turned off in the settings: still pictures, and the button does the winding down
const still=()=>{T=1.5;if(over)v=0;paint(9);label()};
let grab=0;
const where=e=>{const r=dial.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI};
dial.addEventListener('pointerdown',e=>{e.preventDefault();dial.focus({preventScroll:true});try{dial.setPointerCapture(e.pointerId)}catch(x){}drag=true;want=null;box.classList.add('used');const a=where(e);
 // grab the pointer and it turns with you. Tap the ring and it goes there
 grab=a;const r=dial.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/(r.width/2);if(d>.5)wind((cl(a,A0,A1)-A0)/(A1-A0));if(calm)still()});
dial.addEventListener('pointermove',e=>{if(!drag)return;const a=where(e);let d=a-grab;if(d>180)d-=360;if(d<-180)d+=360;grab=a;wind(v+d/(A1-A0));if(calm)still()});
['pointerup','pointercancel'].forEach(t=>dial.addEventListener(t,()=>{drag=false;hold=HOLD;if(calm)still()}));
dial.addEventListener('keydown',e=>{const d={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1,PageUp:.3,PageDown:-.3}[e.key],x=e.key==='Home'?0:e.key==='End'?1:d?v+d:null;if(x===null)return;e.preventDefault();if(cl(x)===0&&peak>.3){want=null;pass()}else wind(x);if(calm)still()});
up.addEventListener('click',()=>{box.classList.add('used');if(calm){if(v>=.99){peak=1;pass()}else wind(v<.3?.5:1);still();return}over=false;want=1});
chips.forEach((b,i)=>b.addEventListener('click',()=>{m=i;v=0;peak=0;want=null;over=false;drag=false;chips.forEach(x=>x.setAttribute('aria-pressed',x===b));build();paint(0);if(calm)still()}));
build();paint(0);
if(calm)still();else{let last=0,seen=false,run=false;const loop=n=>{if(!seen){run=false;return}const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);requestAnimationFrame(loop)};
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!run){run=true;last=performance.now();requestAnimationFrame(loop)}}).observe(box)}
// the book's dot has gone inside: it's on the dial's pointer
targets.push(c=>c.dataset.page==='13m'?{x:D.x,y:D.y,s:0}:undefined);
}

/* ---------- the two-song tape ----------
   Songs live in this variable and nowhere else: not saved on the device, not sent. No links out to any music site.
   Every suggestion had its words read for a ten-year-old first. Do the same before adding one. */
{
const {$}=window.YB,O='#141213',box=$('#songtape'),SIDE=['Side one: my weather now','Side two: where to next'],WHO=['Grown-up','Kid'];
const PICK=[['Shake it out',['Dance Monkey, Tones and I','Geronimo, Sheppard']],['Sing it loud',['You\'re the Voice, John Farnham','Golden, HUNTR/X']],['Slow it down',['Don\'t Dream It\'s Over, Crowded House','Rainbow, Kacey Musgraves']]];
const songs=[['',''],['','']];let w=0,s=0;
const reel=x=>`<g transform="translate(${x} 152)"><circle r="19" fill="#F4EDE1" stroke="${O}" stroke-width="3"/><g class="reel">${[0,60,120,180,240,300].map(r=>`<path d="M0 -18 V-10" stroke="${O}" stroke-width="5" transform="rotate(${r})"/>`).join('')}</g></g>`;
const sun='<g stroke="#141213" stroke-width="2.500" stroke-linecap="round"><path d="M0 -15 V-19 M0 15 V19 M-15 0 H-19 M15 0 H19 M-11 -11 l-3 -3 M11 -11 l3 -3 M-11 11 l-3 3 M11 11 l3 3"/><circle r="10" fill="#FFE14D"/></g>',rain='<g stroke="#141213" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M-13 5 C-21 5 -20 -6 -12 -6 C-11 -15 2 -16 4 -8 C14 -11 19 5 10 5Z" fill="#8FD3FF"/><path d="M-8 11 l-2 6 M0 11 l-2 6 M8 11 l-2 6"/></g>';
box.innerHTML=`<div class="tw2" role="group" aria-label="Whose tape">${WHO.map((n,i)=>`<button type="button" aria-pressed="${!i}">${n}'s tape</button>`).join('')}</div>
<div class="mtape"><svg viewBox="0 0 340 236" aria-hidden="true"><rect x="3" y="3" width="334" height="230" rx="16" fill="#FF5A36" stroke="${O}" stroke-width="4" class="shell"/><rect x="22" y="18" width="296" height="170" rx="10" fill="#F4EDE1" stroke="${O}" stroke-width="3"/><path class="band" d="M23.500 116 H316.500 V178 Q316.500 186.500 308 186.500 H32 Q23.500 186.500 23.500 178Z" fill="#6B2FE0"/><rect x="82" y="126" width="176" height="52" rx="26" fill="${O}"/>${reel(112)}${reel(228)}<path d="M143 136 H197 V168 H143Z" fill="#5B3A2A"/><path d="M70 233 L82 200 H258 L270 233Z" fill="#D9431F" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><g fill="${O}"><circle cx="106" cy="218" r="5"/><circle cx="234" cy="218" r="5"/><circle cx="16" cy="218" r="3.500"/><circle cx="324" cy="218" r="3.500"/></g><g class="wic" transform="translate(292 38)"></g></svg><label><span></span><textarea rows="2" maxlength="60" autocomplete="off" spellcheck="false" placeholder="Song and artist"></textarea></label></div>
<button type="button" class="go" id="tflip"></button>
<p class="tst">Stuck? Tap one to put it on this side.</p><div class="tpk">${PICK.map(([h,l])=>`<div><b>${h}</b>${l.map(t=>`<button type="button" data-t="${t.replace(', ',',\n')}">${t}</button>`).join('')}</div>`).join('')}</div>`;
const cass=box.querySelector('.mtape'),inp=box.querySelector('textarea'),lab=box.querySelector('label span'),tabs=[...box.querySelectorAll('.tw2 button')],flip=$('#tflip'),pk=[...box.querySelectorAll('.tpk button')];
const COL=[['#FF5A36','#6B2FE0'],['#00B3B3','#FF4FA3']];
const show=()=>{lab.textContent=SIDE[s];inp.value=songs[w][s];inp.setAttribute('aria-label',`${WHO[w]}'s tape, side ${s?'two':'one'}, song and artist`);flip.textContent=s?'Flip to side one':'Flip to side two';
 box.querySelector('.wic').innerHTML=s?sun:rain;box.querySelector('.shell').setAttribute('fill',COL[w][0]);box.querySelector('.band').setAttribute('fill',COL[w][1]);
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===w));pk.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===songs[w][s]))};
const turn=f=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches){f();show();return}cass.classList.add('turn');setTimeout(()=>{f();show();cass.classList.remove('turn')},180)};
inp.addEventListener('input',()=>{songs[w][s]=inp.value;pk.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===inp.value))});
flip.addEventListener('click',()=>turn(()=>{s=1-s}));tabs.forEach((b,i)=>b.addEventListener('click',()=>{if(i!==w)turn(()=>{w=i;s=0})}));
pk.forEach(b=>b.addEventListener('click',()=>{songs[w][s]=songs[w][s]===b.dataset.t?'':b.dataset.t;show();cass.classList.remove('rolling');void cass.offsetWidth;cass.classList.add('rolling')}));
show();
}
