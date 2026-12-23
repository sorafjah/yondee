// ── 絵の部品（切り絵の人形と舞台）── すべて自作のSVG
let OUT=false; // true のときは、切り絵の白いふちを描く
const p=(d,f,x='')=>OUT?`<path d="${d}" fill="#fff" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>`:`<path d="${d}" fill="${f}" ${x}/>`;
const l=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${OUT?'#fff':c}" stroke-width="${OUT?w+11:w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const e=(x,y,rx,ry,f)=>OUT?`<ellipse cx="${x}" cy="${y}" rx="${rx+5.5}" ry="${ry+5.5}" fill="#fff"/>`:`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const r=(x,y,w,h,f,q=0)=>OUT?`<rect x="${x-5.5}" y="${y-5.5}" width="${w+11}" height="${h+11}" rx="${q+4}" fill="#fff"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const n=s=>OUT?'':s; // ふちには要らない細かい線
const G=(t,s)=>`<g transform="${t}">${s}</g>`;
const INK='#2b3350',SKIN='#f8d3b4',SKIN2='#e9b490',BLUSH='#f08a7d';
const LOOK={
 aoi:{sk:SKIN,hair:'#33406b',top:'#f6b93b',top2:'#dd9c1c',pants:'#3f5c8f',shoe:'#e2574c',s:1},
 minato:{sk:'#f0c29c',hair:'#262a38',top:'#2f9e7c',top2:'#227d61',pants:'#6b6f80',shoe:'#f2efe6',s:1.02},
 saki:{sk:SKIN,hair:'#8a4b2f',top:'#ee7564',top2:'#cf5847',pants:'#54639a',shoe:'#f4d35e',s:1},
 sora:{sk:'#e3ae84',hair:'#5b4334',top:'#7a6bc0',top2:'#6051a3',pants:'#39415f',shoe:'#5bb3d6',s:1.02,glasses:1},
 kota:{sk:SKIN,hair:'#3b2f2b',top:'#58b4dc',top2:'#3c97c0',pants:'#c98b4b',shoe:'#ee7564',s:.76,kid:1},
 mori:{sk:'#f3caa6',hair:'#5d6272',top:'#4f7f9c',top2:'#3b667f',pants:'#4a4a58',shoe:'#2f3245',s:1.12,adult:1},
 baba:{sk:SKIN,hair:'#d9dbe3',top:'#a86c9a',top2:'#8b527e',pants:'#6d6a86',shoe:'#7c5a4a',s:.95,adult:1},
 hito:{sk:'#f0c29c',hair:'#6a5a4c',top:'#c3c8d4',top2:'#a4abbb',pants:'#4b5263',shoe:'#8a90a0',s:1.03}};
// 髪（頭の中心が 0,0。顔は 35×34）
const HAIR={
 aoi:{b:c=>p('M-39 4C-44-28-24-46 2-46S46-28 41 4C43 20 40 30 34 34H-32C-40 28-41 18-39 4Z',c),f:c=>p('M-36 0C-38-26-20-41 3-41S40-26 37 0C32-6 29-13 27-20 20-13 4-9-12-11-20-10-28-6-36 0Z',c)},
 minato:{b:c=>p('M-38-2L-45-14-37-20-41-34-27-35-24-49-9-43 2-54 12-43 27-48 28-34 42-32 37-18 45-9 37 0Z',c),f:c=>p('M-36-2C-37-24-20-38 2-38S38-24 36-2L30-14 22-8 15-19 5-9-3-20-13-9-20-18-27-6Z',c)},
 saki:{b:c=>p('M-26-28C-52-40-66-20-60 4-58 18-62 26-66 30-48 32-38 18-38 0Z',c)+p('M-38 2C-42-28-22-45 2-45S44-28 39 4L34 12H-34Z',c)+n(`<circle cx="-35" cy="-22" r="7" fill="#f4d35e"/>`),f:c=>p('M-36 2C-39-26-20-41 3-41S41-26 37 2C34-8 28-19 14-25 2-14-18-8-28-9-32-6-34-3-36 2Z',c)},
 sora:{b:c=>e(-26,-20,17,17,c)+e(-34,-3,13,14,c)+e(-8,-34,18,16,c)+e(14,-34,18,16,c)+e(31,-20,15,17,c)+e(37,-3,11,13,c),f:c=>n(e(-26,-16,13,10,c)+e(-9,-24,14,11,c)+e(9,-24,14,11,c)+e(26,-17,12,10,c)+r(-28,-34,56,14,c,7))},
 kota:{b:c=>p('M-39 2C-42-28-24-43 1-43S42-28 39 2Z',c),f:c=>p('M-37-2C-38-26-20-39 2-39S39-26 37-2L30-12H-28Z',c)+p('M0-40C-2-50 6-54 12-52 8-48 8-44 8-39Z',c)},
 mori:{b:c=>p('M-37 2C-42-28-22-45 3-45S43-28 38 2Z',c),f:c=>p('M-36 2C-38-24-24-40 6-40S40-24 36 2C34-8 30-14 26-19 8-14-10-18-16-24-20-14-30-10-36 2Z',c)},
 baba:{b:c=>e(-6,-46,17,14,c)+p('M-38 4C-43-26-22-43 2-43S43-26 38 4Z',c),f:c=>p('M-36 2C-39-24-22-39 2-39S39-24 36 2C32-12 20-22 4-28-8-20-28-14-36 2Z',c)},
 hito:{b:c=>p('M-38 0C-42-28-22-44 2-44S43-28 38 0Z',c),f:c=>p('M-36 0C-38-24-20-39 2-39S39-24 36 0C30-8 26-16 24-22 10-10-14-12-26-16-30-12-34-6-36 0Z',c)}};
// 顔。気持ちごとに、まゆ・目・口をかえる
function faceF(k,lk){const I=INK,ex=[-11,17];
  const dot=(dx=0,dy=0,rx=4,ry=5.4)=>ex.map(x=>`<ellipse cx="${x+dx}" cy="${3+dy}" rx="${rx}" ry="${ry}" fill="${I}"/><circle cx="${x+dx+1.3}" cy="${1+dy}" r="1.5" fill="#fff"/>`).join('');
  const st=(d,w=3.2,c=I)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ck=(o=.55,rx=7,ry=4.4)=>`<g fill="${BLUSH}" opacity="${o}"><ellipse cx="-20" cy="14" rx="${rx}" ry="${ry}"/><ellipse cx="26" cy="14" rx="${rx}" ry="${ry}"/></g>`;
  const tear=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-8C5-1 6 2 6 5A6 6 0 01-6 5C-6 2-5-1 0-8Z" fill="#59b7ea" stroke="#fff" stroke-width="1.6"/>`;
  const F={
   normal:()=>ck(.4)+st('M-18-9Q-11-12-5-9M11-9Q17-12 23-9',2.8)+dot()+st('M-2 18Q3 20 8 18'),
   ureshii:()=>ck(.8,8,5)+st('M-19-10Q-11-16-4-11M10-11Q17-16 25-10',2.8)+st('M-18 5Q-11-5-4 5M10 5Q17-5 24 5',3.8)+`<path d="M-9 13H15Q14 28 3 28T-9 13Z" fill="#a33b3b"/><path d="M-4 24Q3 19 10 24 7 28 3 28T-4 24Z" fill="#f28b82"/>`,
   namida:()=>ck(.8,8,5)+st('M-19-9Q-11-15-4-13M10-13Q17-15 25-9',2.8)+st('M-18 4Q-11-4-4 4M10 4Q17-4 24 4',3.8)+st('M-5 17Q3 25 11 17',3.4)+tear(-17,14,.95)+tear(24,15,.8),
   kanashii:()=>ck(.4)+st('M-20-7Q-13-9-5-15M11-15Q19-9 26-7',3.2)+dot(0,2,3.8,4.6)+st('M-17-1Q-11-4-5-2M11-2Q17-4 23-1',2.6)+st('M-4 22Q3 14 10 22',3.4)+tear(-18,15,1)+tear(24,17,.7),
   kuyashii:()=>ck(.6)+st('M-21-13L-4-5M27-13L10-5',4.4)+st('M-18 0L-6 4-18 8M24 0L12 4 24 8',3.4)+`<rect x="-8" y="14" width="22" height="11" rx="4" fill="#fff" stroke="${I}" stroke-width="3"/>`+st('M-1 15V24M7 15V24M-7 19.5H13',1.8),
   odoroki:()=>st('M-19-17Q-11-23-4-18M10-18Q17-23 25-17',3)+ex.map(x=>`<circle cx="${x}" cy="1" r="9.5" fill="#fff" stroke="${I}" stroke-width="2.6"/><circle cx="${x}" cy="1" r="3.4" fill="${I}"/>`).join('')+`<ellipse cx="3" cy="22" rx="6.5" ry="8" fill="#a33b3b" stroke="${I}" stroke-width="2.4"/>`,
   shinpai:()=>st('M-20-8Q-13-9-6-15M12-15Q19-9 26-8',3.2)+dot(1.5,1,3.8,4.8)+st('M-6 20Q-2 15 2 19T10 18',3.2)+tear(33,-14,1.15),
   hazukashii:()=>`<g fill="#ee5a52" opacity=".72"><ellipse cx="-19" cy="13" rx="12" ry="7.5"/><ellipse cx="26" cy="13" rx="11" ry="7.5"/></g>`+st('M-25 16L-21 10M-19 17L-15 11M20 17L24 11M26 17L30 11',1.8,'#b93630')+st('M-19-9Q-12-11-6-14M12-14Q18-11 25-9',2.8)+dot(-4,2,3.8,4.4)+st('M-3 20Q0 17 3 20T9 20',3),
   hotto:()=>ck(.6)+st('M-19-8Q-12-12-5-10M11-10Q18-12 25-8',2.8)+st('M-18 2Q-11 9-4 2M10 2Q17 9 24 2',3.4)+`<ellipse cx="4" cy="19" rx="5.5" ry="4" fill="#a33b3b"/>`+`<g fill="#fff" stroke="#8fb9d2" stroke-width="2.2"><path d="M42 22C40 16 46 12 50 15 53 10 61 12 60 18 65 20 63 27 58 27H46C42 27 41 24 42 22Z"/></g>`+st('M20 21L34 21',2.4,'#8fb9d2'),
   okoru:()=>ck(.7)+st('M-22-13L-4-4M28-13L10-4',4.8)+dot(0,2,4,4.6)+st('M-6 23Q3 13 12 23',3.6)+`<path d="M22-36q2 8-6 8M28-36q-1 9 8 8M28-20q0-8 8-7M22-20q1-8-6-7" fill="none" stroke="#d8362f" stroke-width="3.4" stroke-linecap="round"/>`};
  return (F[k]||F.normal)()+(lk.glasses?`<g fill="none" stroke="#2b3350" stroke-width="2.4"><rect x="-23" y="-7" width="22" height="19" rx="7"/><rect x="7" y="-7" width="22" height="19" rx="7"/><path d="M-1 0h8M-23-1l-9-3M29-1l5-2"/></g>`:'')+(lk===LOOK.baba?st('M-27 20Q-25 25-20 26M33 20Q31 25 26 26',1.8,SKIN2):'')}
function headF(w,face,back){const k=LOOK[w],h=HAIR[w];
  let s=h.b(k.hair);
  s+=e(-35,4,7,8,face==='hazukashii'?'#ee7a6c':k.sk)+e(0,2,35,33,k.sk);
  if(back)return s+n(e(0,-2,38,36,k.hair)+(w==='sora'?'':h.f(k.hair)));
  return s+h.f(k.hair)+n(faceF(face,k))}
// 顔だけの絵（えらぶボタン・見くらべ用）
const faceSvg=(w,face)=>`<svg viewBox="-66 -60 132 116" aria-hidden="true">${headF(w,face)}</svg>`;
// ── 小道具 ──
const book=(x,y)=>G(`translate(${x} ${y})`,p('M-20-12L0-7 20-12V12L0 17-20 12Z','#3f74b8')+n(`<path d="M-16-13L0-8 16-13V7L0 12-16 7Z" fill="#fff"/><path d="M0-8V12" stroke="#b9c3d6" stroke-width="2"/>`));
const desk=(x=0,y=0)=>G(`translate(${x} ${y})`,l('M34-84V-4M112-84V-4','#8d6847',9)+r(16,-96,114,13,'#c99562',5));
const stool=()=>l('M-18-54L-23-4M14-54L19-4','#8d6847',7)+r(-28,-62,54,11,'#c99562',5);
const pot=(x,y)=>G(`translate(${x} ${y})`,r(-34,-30,68,34,'#d9574c',9)+r(-39,-34,78,9,'#b84238',4));
const umb=(x,y,c)=>G(`translate(${x} ${y})`,l('M0 0V96','#5b6275',6)+l('M0 96Q0 106-9 105','#5b6275',6)+p('M-84 4C-80-46-42-70 0-70S80-46 84 4C70-8 54-8 42 4 28-8 14-8 0 4-14-8-28-8-42 4-54-8-70-8-84 4Z',c)+n('<path d="M0 4C-6-30-4-52 0-70M-42 4C-38-34-20-60 0-70M42 4C38-34 20-60 0-70" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"/>'));
const bag=(x,y,c='#e9c46a')=>G(`translate(${x} ${y})`,l('M-10-24Q-10-38 0-38T10-24','#b28a35',4)+r(-23,-26,46,52,c,4)+n('<path d="M0 12C-14 2-12-10-4-10-1-10 0-7 0-6 0-7 1-10 4-10 12-10 14 2 0 12Z" fill="#ee7564"/>'));
const sbag=(x,y,rot=0)=>G(`translate(${x} ${y}) rotate(${rot})`,l('M-14-16Q-14-32 0-32T14-16','#2f3f66',5)+r(-28,-18,56,40,'#3f5c8f',7)+n('<path d="M-28 0H28" stroke="#2f3f66" stroke-width="4"/><rect x="-5" y="-4" width="10" height="9" rx="2" fill="#f4d35e"/>'));
const balloon=(x,y,x2,y2)=>l(`M${x} ${y+34}Q${(x+x2)/2+8} ${(y+34+y2)/2} ${x2} ${y2}`,'#7f869a',2.5)+e(x,y,26,31,'#e2574c')+n(`<ellipse cx="${x-9}" cy="${y-11}" rx="5" ry="8" fill="#fff" opacity=".55"/><path d="M${x-5} ${y+36}L${x} ${y+29}L${x+5} ${y+36}Z" fill="#c33f35"/>`);
const pianoP=()=>r(44,-150,76,146,'#2f3245',5)+r(20,-94,52,14,'#2f3245',3)+r(24,-82,12,78,'#23263a',2)+n('<rect x="20" y="-98" width="40" height="7" fill="#fff"/><rect x="60" y="-138" width="44" height="30" rx="2" fill="#4a5070"/><path d="M30-98v7M40-98v7M50-98v7" stroke="#2f3245" stroke-width="2"/>');
// ── からだ ──  a1:手前のうで a2:向こうのうで l1,l2:あし [ひじ/ひざ x,y, 手/足 x,y]
const SITL={h:-66,l1:[24,-62,24,-4],l2:[38,-64,40,-4]};
const PZ={
 stand:{},
 read:{a1:[-16,-122,16,-126],a2:[30,-124,34,-128],f2:1,hd:[4,-203,8],post:()=>book(25,-132)},
 write:{...SITL,n:[6,-140],a1:[8,-104,46,-101],a2:[36,-112,66,-100],hd:[14,-178,10],pre:o=>o.seat?'':stool(),post:o=>(o.desk?'':desk())+n('<path d="M44-98L78-98 86-103 52-103Z" fill="#fff"/>')+l('M58-104L66-122','#f0b429',4)},
 sweep:{n:[8,-162],a1:[4,-122,30,-112],a2:[34,-134,38,-138],f2:1,hd:[10,-202,8],post:()=>l('M42-164L22-28','#c99562',7)+p('M8-30L36-26 40-4H-6Z','#e9c46a')},
 watch:{a1:[-24,-122,10,-134],a2:[30,-124,-2,-120],f2:1,hd:[3,-202,10],post:()=>r(0,-142,15,15,'#fff',4)+n('<rect x="0" y="-142" width="15" height="15" rx="4" fill="#fff" stroke="#2b3350" stroke-width="3"/><path d="M7.500-139v5l3 2" stroke="#2b3350" stroke-width="2" fill="none"/>')},
 umbrella:{a1:[-27,-124,-25,-92],a2:[36,-140,50,-158],f2:1,pre:()=>umb(50,-238,'#3f74b8')},
 phone:{a1:[-27,-124,-25,-92],a2:[42,-140,38,-186],f2:1,hd:[0,-205,-3],post:()=>G('translate(40 -196) rotate(10)',r(-7,-20,14,34,'#2b3350',4))},
 stir:{a1:[-20,-122,26,-112],a2:[38,-142,60,-160],f2:1,hd:[6,-203,10],post:o=>l('M60-172L68-128','#8d6847',6)+pot(68,-116)},
 spoon:{...SITL,n:[0,-138],a1:[-28,-104,-22,-88],a2:[34,-110,42,-138],f2:1,hd:[0,-178,-3],pre:o=>o.seat?'':stool(),post:()=>l('M42-132V-166','#aab2c4',5)+e(42,-174,7,10,'#c6ccda')},
 fist:{n:[2,-160],a1:[-31,-122,-27,-94],a2:[31,-122,27,-94],hd:[7,-198,15],post:()=>n('<path d="M-42-98l-8 5M-42-88l-8-1M42-98l8 5M42-88l8-1" stroke="#2b3350" stroke-width="3" stroke-linecap="round"/>')},
 wave:{a1:[-27,-124,-25,-92],a2:[52,-158,72,-206],f2:1,hd:[-3,-205,-3],post:()=>n('<path d="M88-222q9 8 7 20M100-228q11 12 8 30" fill="none" stroke="#2b3350" stroke-width="3" stroke-linecap="round"/>')},
 run:{n:[16,-160],h:[-2,-92],a1:[-20,-128,-34,-104],a2:[44,-134,58,-156],hd:[24,-202,6],l1:[-28,-62,-62,-52],l2:[30,-66,34,-10],post:()=>n('<path d="M-62-140h-28M-66-114h-36M-70-88h-22" stroke="#8b93aa" stroke-width="5" stroke-linecap="round"/>')},
 bangs:{n:[2,-160],a1:[-27,-122,-25,-92],a2:[42,-150,24,-206],f2:1,hd:[6,-198,15]},
 crouch:{h:[-8,-34],n:[6,-102],a1:[6,-68,30,-44],a2:[36,-74,46,-48],hd:[12,-140,8],l1:[24,-50,8,-4],l2:[36,-48,28,-4],f2:1},
 hug:{h:[-4,-56],n:[14,-124],a1:[34,-88,66,-84],a2:[48,-104,78,-100],hd:[24,-162,12],l1:[16,-8,-36,-6],l2:[36,-46,38,-4],f2:1},
 sleep:{rot:-90,off:[104,-14],hd:[0,-205,0],a1:[-24,-124,-20,-92],a2:[24,-124,22,-92],post:()=>'',z:1},
 maru:{a1:[-48,-196,-18,-252],a2:[48,-196,18,-252],f2:1,hd:[0,-205,0]},
 paper:{a1:[-22,-124,10,-126],a2:[32,-124,38,-126],f2:1,hd:[2,-204,3],post:()=>G('translate(24 -134)',p('M-18-20L18-20 20 18-16 20Z','#fff')+n('<path d="M-18-20L18-20 20 18-16 20Z" fill="#fff" stroke="#b9c3d6" stroke-width="2"/><path d="M-10-10l8 4 8-5 6 4M-10 2l7-4 9 5 7-3M-8 12l10-3 10 3" stroke="#9aa5bd" stroke-width="2.4" fill="none"/>'))},
 kick:{...SITL,n:[-2,-138],a1:[-26,-104,-18,-72],a2:[24,-104,20,-72],hd:[4,-176,14],l1:[24,-62,20,-4],l2:[42,-60,66,-14],pre:o=>o.seat?'':stool(),post:()=>e(96,-7,10,7,'#8b8f9c')+n('<path d="M112-10h16M110-18l12-6" stroke="#8b93aa" stroke-width="4" stroke-linecap="round"/>')},
 give:{n:[4,-162],a1:[14,-128,50,-130],a2:[38,-134,62,-134],f2:1,hd:[6,-203,4],post:()=>bag(68,-118)},
 sit:{...SITL,n:[-2,-138],a1:[-26,-104,8,-78],a2:[26,-104,30,-80],f2:1,hd:[0,-178,0],pre:o=>o.seat?'':stool()},
 lookout:{back:1,a1:[-27,-124,-25,-92],a2:[27,-124,25,-92],hd:[0,-205,0]},
 drop:{a1:[-36,-128,-46,-100],a2:[36,-128,46,-100],hd:[0,-206,0],post:()=>sbag(62,-26,18)+n('<path d="M44-78v16M62-84v18M80-78v16" stroke="#8b93aa" stroke-width="4" stroke-linecap="round"/>')},
 ground:{h:[-12,-16],n:[-14,-90],a1:[4,-60,30,-46],a2:[24,-66,40,-50],f2:1,hd:[-10,-130,-3],l1:[26,-52,40,-4],l2:[36,-54,52,-4]},
 stretch:{a1:[-48,-196,-52,-246],a2:[48,-196,52,-246],f2:1,hd:[0,-203,-3]},
 piano:{h:-66,n:[4,-138],a1:[10,-104,36,-102],a2:[34,-110,46,-103],f2:1,hd:[10,-176,10],l1:[24,-62,24,-4],l2:[38,-64,40,-4],pre:()=>stool()+pianoP()},
 pianoend:{h:-66,n:[-4,-138],a1:[-14,-102,20,-76],a2:[18,-102,28,-76],f2:1,hd:[-2,-178,-4],l1:[24,-62,24,-4],l2:[38,-64,40,-4],pre:()=>stool()+pianoP()},
 clap:{a1:[-18,-126,20,-142],a2:[40,-128,30,-146],f2:1,hd:[0,-205,0],post:()=>n('<path d="M44-164l10-8M48-150h13M40-172l3-12" stroke="#2b3350" stroke-width="3.4" stroke-linecap="round"/>')},
 balloon:{a1:[-24,-122,4,-120],a2:[36,-134,40,-166],f2:1,hd:[0,-205,-3],l1:[-14,-48,-20,-10],l2:[16,-50,26,-14],pre:()=>balloon(52,-262,40,-166)}};
function person(w,pose='stand',face='normal',o={}){
  if(w==='inu')return dog(pose,face);
  const k=LOOK[w],z=PZ[pose]||{};const draw=()=>{
    const N=z.n||[0,-162],H=Array.isArray(z.h)?z.h:[0,z.h||-90];
    const ang=Math.atan2(H[1]-N[1],H[0]-N[0])-Math.PI/2,ox=Math.cos(ang),oy=Math.sin(ang);
    const S1=[N[0]-19*ox,N[1]+7-19*oy],S2=[N[0]+19*ox,N[1]+7+19*oy],H1=[H[0]-9*ox,H[1]-9*oy],H2=[H[0]+9*ox,H[1]+9*oy];
    const arm=(S,a)=>l(`M${S}L${a[0]} ${a[1]} ${a[2]} ${a[3]}`,k.top2,16)+e(a[2],a[3],8.5,8.5,k.sk);
    const leg=(P,a,c)=>{const back=a[2]<a[0]-20;return l(`M${P}L${a[0]} ${a[1]} ${a[2]} ${a[3]-5}`,c,19)+(back?e(a[2]-3,a[3]-5,8,12,k.shoe):p(`M${a[2]-10} ${a[3]+4}V${a[3]-7}Q${a[2]} ${a[3]-13} ${a[2]+9} ${a[3]-6}Q${a[2]+20} ${a[3]-4} ${a[2]+20} ${a[3]+4}Z`,k.shoe))};
    const a1=z.a1||[-27,-124,-25,-92],a2=z.a2||[27,-124,25,-92],l1=z.l1||[-11,-46,-13,-4],l2=z.l2||[11,-46,11,-4],hd=z.hd||[0,-205,0];
    const dk={'#3f5c8f':'#33507f','#6b6f80':'#5c6070','#54639a':'#465489','#39415f':'#2f3650','#c98b4b':'#b2773a','#4a4a58':'#3e3e4a','#6d6a86':'#5d5a75','#4b5263':'#3f4555'}[k.pants];
    let s=(z.pre?z.pre(o):'');
    if(w==='hito')s+=r(N[0]-42,N[1]+2,34,60,'#2f6fd0',12)+n(`<rect x="${N[0]-40}" y="${N[1]+30}" width="22" height="22" rx="5" fill="#2559ab"/>`);
    if(!z.f2)s+=arm(S2,a2);
    s+=leg(H2,l2,dk)+leg(H1,l1,k.pants);
    const w2=OUT?25:14;
    s+=`<path d="M${S1}L${S2}L${H2[0]+3} ${H2[1]}L${H1[0]-3} ${H1[1]}Z" fill="${OUT?'#fff':k.top}" stroke="${OUT?'#fff':k.top}" stroke-width="${w2}" stroke-linejoin="round"/>`;
    if(w==='mori')s+=n(`<path d="M${N[0]-7} ${N[1]}L${N[0]+2} ${N[1]+22} ${N[0]+11} ${N[1]}Z" fill="#fff"/><path d="M${N[0]+2} ${N[1]+8}V${N[1]+34}" stroke="#d9574c" stroke-width="7" stroke-linecap="round"/>`);
    if(w==='baba')s+=n(`<path d="M${S1[0]-3} ${S1[1]+30}L${S2[0]+3} ${S2[1]+30}L${H2[0]+4} ${H2[1]}L${H1[0]-4} ${H1[1]}Z" fill="#f4eee2" stroke="#f4eee2" stroke-width="10" stroke-linejoin="round"/>`);
    if(w==='aoi')s+=n(`<path d="M${N[0]-15} ${N[1]+3}Q${N[0]} ${N[1]+20} ${N[0]+15} ${N[1]+3}" stroke="${k.top2}" stroke-width="7" fill="none" stroke-linecap="round"/>`);
    if(w==='minato')s+=n(`<path d="M${(S1[0]+H1[0])/2-4} ${(S1[1]+H1[1])/2-4}L${(S2[0]+H2[0])/2+4} ${(S2[1]+H2[1])/2-4}" stroke="#fff" stroke-width="8"/>`);
    if(w==='saki')s+=n(`<path d="M${N[0]-8} ${N[1]+1}L${N[0]+1} ${N[1]+20} ${N[0]+10} ${N[1]+1}Z" fill="#fff"/><path d="M${N[0]+1} ${N[1]+20}L${H[0]} ${H[1]}" stroke="${k.top2}" stroke-width="3"/>`);
    if(w==='kota')s+=n(`<circle cx="${(N[0]+H[0])/2+2}" cy="${(N[1]+H[1])/2}" r="10" fill="#f4d35e"/>`);
    s+=l(`M${N[0]} ${N[1]+2}L${N[0]+(hd[0]-N[0])*.4} ${N[1]-12}`,SKIN2,14);
    s+=G(`translate(${hd[0]} ${hd[1]+(k.adult?-3:0)}) rotate(${hd[2]}) scale(${k.kid?1.12:k.adult?.94:1})`,headF(w,face,z.back));
    if(z.f2)s+=arm(S2,a2);
    s+=arm(S1,a1)+(z.post?z.post(o):'');
    if(z.z)s+=''; return s};
  OUT=true;const a=draw();OUT=false;const b=draw();
  const t=`scale(${k.s})`+(z.rot?` translate(${z.off}) rotate(${z.rot})`:'');
  return G(t,a+b)}
function dog(pose){const c='#c98a4a',d='#a86d34';const draw=()=>l('M-34-28Q-58-34-56-58',c,12)+l('M22-30V-6M-26-24V-6M10-28V-6','#b97b3d',13)+p('M-40-10C-46-46-14-54 10-62 34-60 34-26 28-8L-20-4Z',c)+e(14,-34,11,17,'#f4e3cb')+p('M2-96C-8-94-12-72-6-62 0-62 4-70 6-78Z',d)+e(20,-78,25,22,c)+e(34,-70,15,11,'#f4e3cb')+p('M34-98C44-98 50-82 46-70 40-70 36-78 32-86Z',d)+n('<ellipse cx="43" cy="-75" rx="5" ry="4" fill="#2b3350"/><path d="M12-82q5-6 10 0M28-83q5-6 9 0" stroke="#2b3350" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M30-64q6 6 12 0" stroke="#2b3350" stroke-width="3" fill="none" stroke-linecap="round"/>')+l('M0-54Q14-46 30-52','#e2574c',7);
  OUT=true;const a=draw();OUT=false;return G('scale(1.05)',a+draw())}
// ── 場所 ── time: day / eve / night / rain / nightrain
const SKY={day:['#bfe3f5','#fff'],eve:['#f9c08a','#ffe2bd'],night:['#2f3b6b','#4b5a94'],rain:['#a9b9c8','#c9d3dc'],nightrain:['#2c3760','#475585']};
const R0=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const C0=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const P0=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const L0=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cloud=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,P0('M-50 14C-64 12-62-8-46-8-44-26-18-30-10-16 2-30 28-22 28-6 48-8 54 12 38 14Z',c));
function sky(t,x,y,w,h){const id='k'+(sky.i=(sky.i||0)+1);let s=R0(x,y,w,h,SKY[t][0]);
  if(t==='day')s+=cloud(x+w*.36,y+h*.34,Math.min(1,w/260),'#fff')+cloud(x+w*.76,y+h*.2,Math.min(.8,w/320),'#eef8fd');
  if(t==='eve')s+=C0(x+w*.72,y+h*.62,Math.min(38,w*.16),'#f2784b')+cloud(x+w*.3,y+h*.3,Math.min(.9,w/260),'#ffe2bd');
  if(t==='night')s+=C0(x+w*.74,y+h*.28,Math.min(24,w*.12),'#fff2b3')+[[.15,.2],[.35,.5],[.52,.18],[.9,.55],[.25,.75],[.6,.62]].map(a=>C0(x+w*a[0],y+h*a[1],2.6,'#fff')).join('');
  if(/rain/.test(t))s+=cloud(x+w*.3,y+h*.2,Math.min(1.1,w/220),SKY[t][1])+cloud(x+w*.78,y+h*.16,Math.min(1,w/240),SKY[t][1]);
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${s}${/rain/.test(t)?rain(x,y,w,h):''}</g>`}
const rain=(x,y,w,h)=>{let d='';for(let j=0;j<h/34+1;j++)for(let i=0;i<w/34+1;i++)d+=`M${(x+i*34+(j%2)*17+(i*7%9)).toFixed(0)} ${(y+j*34+(i*13%17)).toFixed(0)}l-5 17`;return `<path d="${d}" stroke="#e8f1f8" stroke-width="2.6" stroke-linecap="round" opacity=".85" fill="none" class="rainl"/>`};
const win=(t,x,y,w,h)=>sky(t,x,y,w,h)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="12"/><path d="M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}" stroke="#fff" stroke-width="7"/>`+R0(x-14,y+h+4,w+28,11,'#dfe4ee',4);
const clock=(x,y,q,hh=10,mm=35)=>{const a=(mm/60)*2*Math.PI,b=((hh%12+mm/60)/12)*2*Math.PI;return C0(x,y,q+6,'#3b4a78')+C0(x,y,q,'#fff')+[0,1,2,3].map(i=>L0(`M${x+Math.sin(i*Math.PI/2)*q*.82} ${y-Math.cos(i*Math.PI/2)*q*.82}l0 0`,INK,4)).join('')+L0(`M${x} ${y}L${x+Math.sin(b)*q*.48} ${y-Math.cos(b)*q*.48}`,INK,5)+L0(`M${x} ${y}L${x+Math.sin(a)*q*.74} ${y-Math.cos(a)*q*.74}`,INK,3.4)};
const tree=(x,y,s,c='#5fb36b',c2='#4b9c5a')=>G(`translate(${x} ${y}) scale(${s})`,P0('M-20 0C-12-50-14-100-18-150H18C14-100 12-50 22 0Z','#9a6b45')+L0('M0-120L44-170M0-110L-42-160','#9a6b45',14)+C0(-60,-190,58,c2)+C0(58,-195,60,c2)+C0(0,-236,72,c)+C0(-34,-176,50,c)+C0(40,-172,50,c));
const mdesk=(x,y)=>L0(`M${x-40} ${y-76}V${y}M${x+40} ${y-76}V${y}M${x-40} ${y-30}H${x+40}`,'#a4abbb',6)+R0(x-50,y-84,100,13,'#d9a56f',4)+R0(x-40,y-71,80,16,'#b8bfcc',3);
const T0=(x,y,s,sz=24,f='#fff')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="700" fill="${f}" text-anchor="middle" font-family="'BIZ UDPGothic','Hiragino Sans',sans-serif">${s}</text>`;
const mats=(y,c,c2)=>R0(0,y,800,500-y,c)+R0(0,y,800,10,c2);
// spots: 人物を置ける所  x,y=足の位置 s=大きさ seat=すわる所がある desk=つくえがある stove=コンロ
const BG={
 library:{spots:{mado:{x:130,y:455,t:'まどのそば'},tsukue:{x:362,y:462,t:'つくえの前',seat:1,desk:1},tana:{x:655,y:458,t:'本だなの前'}},
  d:t=>{const cs=['#e2574c','#3f74b8','#f4b942','#2f9e7c','#8a6bbd','#ef9a5a'];let b='';for(let j=0;j<4;j++){let x=526,i=0;while(x<770){const w=13+((i*7+j*5)%4)*4,h=46+((i*5+j*3)%4)*6;if((i+j*2)%9!==7)b+=R0(x,92+j*78+66-h,w-2,h,cs[(i*3+j*2)%6],2);x+=w;i++}}
   return R0(0,0,800,400,'#f6ecd6')+mats(392,'#d8b98e','#c6a274')+win(t,40,90,190,190)+R0(270,120,200,150,'#c99562',6)+R0(280,130,180,130,'#fdf8ec',4)+R0(296,146,64,44,'#a8d5ea',3)+R0(374,146,70,8,'#d3c6ae',4)+R0(374,164,56,8,'#d3c6ae',4)+R0(296,206,144,8,'#d3c6ae',4)+R0(296,224,110,8,'#d3c6ae',4)+R0(510,70,276,340,'#a87345',6)+[0,1,2,3].map(j=>R0(522,86+j*78,252,72,'#7f5432',3)).join('')+b+T0(648,58,'本 だ な',24,'#8d6847')}, 
  m:()=>L0('M344 408L339 458M376 408L381 458','#8d6847',7)+R0(332,398,56,11,'#c99562',5),f:()=>G('translate(362 462)',desk())},
 classroom:{spots:{mado:{x:120,y:452,t:'まどのそば'},kokuban:{x:400,y:440,t:'黒板の前'},door:{x:690,y:452,t:'ドアのそば'}},
  d:t=>R0(0,0,800,400,'#f3f0e4')+mats(388,'#d9b88a','#c8a372')+win(t,30,80,180,190)+R0(256,84,300,176,'#a87345',6)+R0(266,94,280,156,'#2f6b57',3)+L0('M296 128h70M296 152h110M296 176h52','#dff0e6',5)+L0('M436 200q24-60 48 0t40-30','#f7e08a',4)+R0(300,258,60,8,'#f2efe6',3)+clock(406,48,24,...(t==='eve'?[3,40]:/night/.test(t)?[7,30]:[8,20]))+R0(620,96,140,300,'#c9a06c',4)+R0(632,110,54,120,'#dff0f7',4)+R0(696,110,54,120,'#dff0f7',4)+R0(684,96,10,300,'#a87f4e')+C0(676,270,6,'#6f5231')+mdesk(256,432)+mdesk(548,432),f:()=>''},
 gym:{spots:{stage:{x:190,y:326,s:.86,t:'ステージの上'},shita:{x:420,y:466,t:'ステージの下'},goal:{x:660,y:460,t:'ゴールの下'}},
  d:t=>R0(0,0,800,400,'#efe3c8')+mats(392,'#e0ab69','#c98f4c')+L0('M-10 470H810','#fff',5)+L0('M560 400Q600 440 800 440','#fff',5)+R0(30,30,390,300,'#8b3440')+R0(30,30,390,46,'#b8404c')+P0('M30 76H420V60H30Z','#d9574c')+R0(30,76,46,252,'#c64a52')+R0(374,76,46,252,'#c64a52')+L0('M46 80V322M62 80V322M390 80V322M406 80V322','#a63b45',4)+R0(14,326,424,66,'#b9834f')+R0(14,326,424,12,'#d9a56f')+[0,1,2].map(i=>R0(438,392-22*(i+1)+0,30-i*0+(2-i)*24,22,'#a87345')).join('')+R0(480,60,74,90,'#cfe7f2',4)+L0('M517 60V150M480 105H554','#fff',6)+R0(596,70,150,104,'#fff',6)+`<rect x="596" y="70" width="150" height="104" rx="6" fill="none" stroke="#5b6275" stroke-width="7"/><rect x="644" y="106" width="54" height="42" fill="none" stroke="#e2574c" stroke-width="6"/>`+L0('M640 172L652 208 660 176 672 210 682 176 692 208 702 172M646 192h50','#fff',4)+L0('M634 172H708','#e2574c',9),f:()=>''},
 entrance:{spots:{getabako:{x:150,y:456,t:'げた箱の前'},door:{x:420,y:452,t:'ドアの前'},kasatate:{x:672,y:456,t:'かさ立てのそば'}},
  d:t=>{let b='';for(let j=0;j<5;j++)for(let i=0;i<4;i++)b+=R0(32+i*56,90+j*60,48,52,'#8a5f3b',3)+((i*3+j)%5<3?P0(`M${38+i*56} ${138+j*60}v-10q10-10 18-2 16 2 16 12Z`,['#fff','#e2574c','#5bb3d6','#f4d35e'][(i+j*2)%4]):'');
   return R0(0,0,800,400,'#f1efe6')+mats(388,'#b9c2cc','#a3adb9')+R0(20,76,240,316,'#c99562',5)+b+R0(292,56,270,336,'#7b8797',4)+sky(t,304,70,118,318)+sky(t,432,70,118,318)+R0(304,340,118,48,'#7fae84')+R0(432,340,118,48,'#7fae84')+C0(412,236,6,'#fff')+C0(442,236,6,'#fff')+R0(604,120,150,110,'#fff',4)+R0(620,136,60,8,'#c6ccda',4)+R0(620,154,110,8,'#c6ccda',4)+R0(620,172,96,8,'#c6ccda',4)+R0(620,190,110,8,'#c6ccda',4)+L0('M612 310V276M640 312V268M700 312V272M728 310V280','#5b6275',5)+P0('M604 312L612 372 620 312ZM690 312L700 374 710 312Z','#e2574c')+P0('M630 312L640 372 650 312ZM718 312L728 372 738 312Z','#3f74b8')+L0('M592 330H752M596 330V392M748 330V392M592 366H752','#5b6275',6)}, f:()=>''},
 park:{spots:{bench:{x:140,y:452,t:'ベンチの前',seat:1},ike:{x:400,y:468,t:'池のそば'},ki:{x:655,y:456,t:'大きな木の下'}},
  d:t=>sky(t,0,0,800,330)+P0('M0 290Q160 240 330 282T640 262 800 284V340H0Z',/eve/.test(t)?'#c7b26d':/night/.test(t)?'#3c5a63':'#a6d3a0')+R0(0,320,800,180,/eve/.test(t)?'#b9c46e':/night/.test(t)?'#4a7a68':'#8ccb7e')+`<ellipse cx="410" cy="372" rx="126" ry="30" fill="${/night/.test(t)?'#4b6fa8':/eve/.test(t)?'#f3b98a':'#7cc6e8'}" stroke="#e9e2cc" stroke-width="9"/>`+L0('M350 368h40M420 380h52','#fff',4)+L0('M276 344V170','#5b6275',9)+clock(276,152,30,...(t==='eve'?[5,10]:/night/.test(t)?[7,30]:[10,35]))+tree(700,416,1.24)+L0('M52 352V318M228 352V318','#7a5637',9)+R0(36,376-44,208,12,'#c99562',5)+R0(36,376-68,208,12,'#c99562',5), f:null,
  m:()=>L0('M56 446V396M224 446V396','#7a5637',10)+R0(32,386,216,14,'#c99562',5)},
 river:{spots:{dote:{x:180,y:318,s:.86,t:'土手の上'},mizu:{x:430,y:440,s:.96,t:'水のそば'},hashi:{x:675,y:452,s:.96,t:'橋の下'}},
  d:t=>{const nt=/night/.test(t),ev=t==='eve',g=ev?'#c0bf69':nt?'#4a7a68':'#8ccb7e',g2=ev?'#aaa95a':nt?'#3d6a5a':'#78b86c',w=nt?'#4b6fa8':ev?'#f6b27c':'#7cc6e8';
   return sky(t,0,0,800,320)+P0('M0 268Q200 236 420 262T800 250V340H0Z',nt?'#36506a':ev?'#c79a6a':'#a9cfae')+R0(0,320,800,180,w)+L0('M420 350h90M560 368h60M460 384h40M660 352h70',ev?'#fff0d2':'#dff3fb',5)+P0('M0 300H330Q430 330 520 436L800 446V500H0Z',g)+P0('M330 300Q430 330 520 436L560 438Q470 320 360 298Z',g2)+R0(0,296,336,12,g2,6)+L0('M60 360l6-14M66 360l0-16M140 420l6-14M146 420l0-16M250 386l6-14M256 386l0-16',g2,5)+R0(520,150,280,34,'#a4abbb')+R0(520,142,280,12,'#858da0')+R0(744,184,40,260,'#959db0')+L0('M530 142V112M580 142V112M630 142V112M680 142V112M730 142V112M780 142V112M520 112H800','#858da0',6)}, f:null},
 busstop:{spots:{yane:{x:220,y:454,t:'屋根の下'},kanban:{x:470,y:456,t:'かんばんの横'},oudan:{x:680,y:460,t:'横断歩道の前'}},
  d:t=>sky(t,0,0,800,400)+[[0,170,120],[120,130,90],[330,160,120],[470,110,100],[590,180,110],[710,140,90]].map((b,i)=>R0(b[0],b[1],b[2],250,/night/.test(t)?'#3a4774':['#c9d3de','#b8c5d3'][i%2])+[0,1,2,3].map(j=>R0(b[0]+16,b[1]+18+j*44,b[2]-32,20,/night/.test(t)?'#f4d98a':'#e6edf3',2)).join('')).join('')+mats(376,'#b5bcc8','#8e97a8')+R0(0,484,800,16,'#6f7788')+[0,1,2,3].map(i=>P0(`M${600+i*48} 376h28l16 108h-32Z`,'#fff')).join('')+R0(70,176,280,206,'#dcebf3',4)+R0(70,176,12,214,'#5f7fa0')+R0(338,176,12,214,'#5f7fa0')+P0('M44 180L66 144H356L378 180Z','#3f74b8')+R0(120,350,180,12,'#c99562',4)+L0('M140 362V390M280 362V390','#7a5637',8)+L0('M532 384V210','#5b6275',10)+C0(532,180,42,'#e2574c')+C0(532,180,32,'#fff')+T0(532,189,'バス',24,'#e2574c')+R0(504,238,56,74,'#fff',4)+L0('M514 254h36M514 270h36M514 286h36','#a4abbb',4)+(/rain/.test(t)?rain(0,0,800,140)+rain(382,140,418,320):''),f:null},
 station:{spots:{bench:{x:140,y:454,t:'ベンチの前',seat:1},tokei:{x:400,y:456,t:'時計の下'},kaidan:{x:660,y:456,t:'階段の前'}},
  d:t=>sky(t,0,0,800,300)+R0(0,0,800,52,'#5f7fa0')+R0(0,48,800,12,'#48657f')+R0(0,206,560,150,'#dfe5ec')+R0(0,206,560,60,'#2f9e7c')+[0,1,2,3,4].map(i=>R0(24+i*108,218,82,60,'#cfe9f5',8)).join('')+R0(0,300,560,10,'#f4b942')+mats(352,'#cdd2db','#aeb6c4')+R0(0,366,800,14,'#f4c542')+L0('M400 58V96','#48657f',8)+clock(400,128,34,...(t==='eve'?[5,10]:/night/.test(t)?[7,30]:[7,50]))+R0(196,84,130,44,'#2b4a8b',5)+T0(261,114,'ホーム',22)+R0(560,60,240,300,'#c4cad5')+[0,1,2,3,4,5,6].map(i=>R0(590+i*15,340-i*36,210-i*15,36,i%2?'#a5adbc':'#939cae')).join('')+L0('M578 330L686 80','#f4b942',9)+L0('M60 356V330M222 356V330','#5b6275',8)+R0(38,322,206,12,'#5bb3d6',5), f:null,
  m:()=>L0('M58 448V398M222 448V398','#5b6275',9)+R0(32,388,216,14,'#5bb3d6',5)},
 kitchen:{spots:{konro:{x:150,y:456,t:'コンロの前',stove:1},table:{x:430,y:448,t:'テーブルの前',seat:1,desk:1},reizo:{x:690,y:458,t:'れいぞうこの前'}},
  d:t=>R0(0,0,800,400,'#fdf3df')+[...Array(9)].map((_,i)=>[...Array(4)].map((_,j)=>R0(4+i*42,176+j*42,38,38,(i+j)%2?'#fbe3c0':'#fff',2)).join('')).join('')+mats(390,'#d3a878','#bd9060')+R0(0,356,380,40,'#e6eaf0')+R0(0,344,380,14,'#a4abbb')+R0(172,334,100,11,'#5b6275',4)+R0(108,44,150,48,'#a4abbb',4)+P0('M88 122L112 90H254L278 122Z','#c6ccda')+win(t,430,90,150,130)+R0(622,96,150,300,'#e9f1f5',10)+R0(622,206,150,6,'#a4abbb')+L0('M642 150V188M642 228V286','#a4abbb',8)+pot(222,334), f:null,
  m:()=>L0('M400 440V390M462 440V390','#8d6847',7)+R0(396,384,72,10,'#c99562',4),
  f:()=>L0('M350 400V476M560 400V476','#8d6847',12)+R0(324,376,262,20,'#d9a56f',7)+`<ellipse cx="506" cy="372" rx="40" ry="9" fill="#fff"/><path d="M478 370q28-22 56 0Z" fill="#ef9a5a"/><ellipse cx="374" cy="373" rx="28" ry="7" fill="#fff"/><path d="M356 371q18-14 36 0Z" fill="#8ccb7e"/>`},
 room:{spots:{bed:{x:140,y:456,t:'ベッドのそば'},mado:{x:372,y:452,t:'まどのそば'},tsukue:{x:580,y:460,t:'つくえの前',desk:1}},
  d:t=>R0(0,0,800,400,/night/.test(t)?'#8f97c4':'#e3e9f6')+mats(390,/night/.test(t)?'#9a7a62':'#d8b98e',/night/.test(t)?'#866850':'#c6a274')+win(t,290,84,170,190)+P0('M268 70H312Q300 200 272 300H262Z','#f4b942')+P0('M482 70H438Q450 200 478 300H488Z','#f4b942')+R0(256,60,238,14,'#8d6847',6)+R0(14,250,26,150,'#8d6847',6)+R0(30,310,220,60,'#fff',10)+R0(84,300,170,76,'#58a4cf',12)+R0(40,292,64,34,'#fff',12)+R0(26,370,226,18,'#a87345',4)+R0(560,120,190,14,'#a87345',4)+[0,1,2,3,4,5].map(i=>R0(574+i*20,120-44-(i%3)*6,16,44+(i%3)*6,['#e2574c','#3f74b8','#2f9e7c'][i%3],2)).join('')+C0(720,98,20,'#8ccb7e')+R0(706,104,28,16,'#d9574c',3),
  f:()=>G('translate(580 460)',desk())+L0('M704 364V330L682 306','#5b6275',6)+P0('M664 316L688 290 704 306Z','#e2574c')}};
// ── 舞台の組み立て ──  cast:[{w,sp|x,y,pose,face}]  人物ごとに <g data-w> でくくる
function where(bg,cast,i){const c=cast[i],B=BG[bg],s=c.sp?B.spots[c.sp]:{x:c.x,y:c.y};let x=s.x,flip=x>470;
  const mates=c.sp?cast.map((q,k)=>[q,k]).filter(q=>q[0].sp===c.sp):[];
  if(mates.length>1){const k=mates.findIndex(q=>q[1]===i),nn=mates.length,g=mates.some(m=>m[0].w==='inu')?72:nn>2?84:104;x+=(k-(nn-1)/2)*g+(s.x<160?26:s.x>640?-20:0);flip=k>=nn/2;if(mates.every(m=>m[0].pose==='ground'))flip=false}
  if(c.pose==='piano'||c.pose==='pianoend'||c.pose==='write')flip=false;
  if(c.pose==='sleep')flip=x>470;
  const seat=s.seat&&mates.findIndex(q=>q[1]===i)<1||s.seat&&!s.desk;
  return{x,y:s.y,s:s.s||1,flip,o:{seat,desk:s.desk&&!s.table,stove:s.stove}}}
function actor(bg,cast,i){const c=cast[i],q=where(bg,cast,i);
  if(bg==='kitchen'&&c.sp==='table'&&!['sit','spoon','write'].includes(c.pose))q.y-=14;
  return `<g class="actor ${c.shake?'shake':''} ${c.cls||''}" data-w="${c.w}" transform="translate(${q.x} ${q.y}) scale(${(q.flip?-1:1)*q.s} ${q.s})">${person(c.w,c.pose,c.face,q.o)}</g>`}
function stageSvg({bg,time='day',cast=[],vb='0 0 800 500',label='',over='',cls=''}){const B=BG[bg];
  const ord=cast.map((c,i)=>[i,where(bg,cast,i).y]).sort((a,b)=>a[1]-b[1]);
  const infront=c=>c.sp&&B.spots[c.sp].desk&&!['sit','spoon','write'].includes(c.pose)&&bg!=='kitchen';
  const seatNeeded=B.m?B.m():'';
  const back=ord.filter(([i])=>!infront(cast[i])),fr=ord.filter(([i])=>infront(cast[i]));
  return `<svg class="stage ${cls}" viewBox="${vb}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${B?B.d(time)+seatNeeded:''}${/night/.test(time)?'<rect width="800" height="500" fill="#1d2650" opacity=".16"/>':time==='eve'?'<rect width="800" height="500" fill="#ff9a4d" opacity=".09"/>':''}${back.map(([i])=>actor(bg,cast,i)).join('')}${B&&B.f?B.f():''}${fr.map(([i])=>actor(bg,cast,i)).join('')}${over}</svg>`}
// 人物の頭のまわりへ寄る
function zoomBox(bg,cast,i){const q=where(bg,cast,i),k=(LOOK[cast[i].w]||{s:1}).s*q.s,z=PZ[cast[i].pose]||{},h=z.hd||[0,-205];const w=400,hh=250,x=q.x+(q.flip?-1:1)*h[0]*k,y=q.y+h[1]*k+34;return[Math.max(0,Math.min(400,x-w/2)),Math.max(-10,Math.min(250,y-hh/2)),w,hh]}
// ── 絵文字のかわりの小さな絵 ──
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${{
 back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',sp:'<path d="M4 10v4h4l5 4V6L8 10H4Z" fill="currentColor"/><path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
 snd:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="16" r="2.500" fill="currentColor"/>',q:'<path d="M8.500 9a3.500 3.500 0 117 0c0 2.500-3.500 2.500-3.500 5"/><path d="M12 18.500v.1" stroke-width="3"/>',
 place:'<path d="M12 21C7 15 5.500 12.500 5.500 9.500a6.500 6.500 0 0113 0C18.500 12.500 17 15 12 21Z"/><circle cx="12" cy="9.500" r="2.300"/>',who:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.5-4.500 3.500-6.500 7.500-6.500s7 2 7.500 6.500"/>',act:'<circle cx="14.500" cy="4.500" r="2.200"/><path d="M6 10l5-2 3 3 4 1M11 8l-1 6 4 2.500-1 5M10 14l-1.500 3L4 18"/>',feel:'<circle cx="12" cy="12" r="8.500"/><path d="M8 14.500q4 4 8 0M9 9.500v.1M15 9.500v.1"/>',ev:'<path d="M4 20l1-4L16 5l3 3L8 19l-4 1Z"/><path d="M12 20.500h8"/>',cmp:'<rect x="3" y="6" width="8" height="12" rx="1.500"/><rect x="13" y="6" width="8" height="12" rx="1.500"/>',
 hint:'<path d="M9 17h6M10 20.500h4M8.500 14A6 6 0 1115.500 14q-.8.800-.8 3h-5.400q0-2.200-.8-3Z"/>',redo:'<path d="M5 12a7 7 0 107-7H7"/><path d="M10 1.500L6.500 5 10 8.500"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',home:'<path d="M4 11.500L12 4.500l8 7M6.500 10v9.500h11V10"/>'}[k]}</svg>`;
// 物語の一覧に出す小さな絵（答えが先にわからないもの）
const icon=k=>{const S={book:()=>G('translate(60 62) scale(2)',book(0,-2)),watch:()=>r(44,6,32,108,'#8d6847',8)+C0(60,60,34,'#3b4a78')+clock(60,60,26,8,10),pot:()=>G('translate(60 82) scale(1.25)',pot(0,0))+L0('M44 30q-6-8 0-16M62 30q-6-8 0-16M80 30q-6-8 0-16','#a4abbb',5),ball:()=>C0(60,60,42,'#ef8a3c')+L0('M18 60H102M60 18V102M30 30Q56 60 30 90M90 30Q64 60 90 90','#8a4316',4),umbrella:()=>G('translate(60 66) scale(.62)',umb(0,0,'#3f74b8')),rucksack:()=>L0('M44 24Q44 10 60 10T76 24','#2559ab',7)+r(26,22,68,84,'#2f6fd0',20)+r(36,62,48,32,'#2559ab',8)+L0('M36 46H84','#fff',4),dog:()=>G('translate(46 118) scale(1.150)',dog()),paper:()=>G('rotate(-6 60 60)',r(26,14,68,92,'#fff',5)+L0('M38 36H82M38 52H82M38 68H70M38 84H78','#a4abbb',5)),cookie:()=>P0('M60 104C6 66 14 22 38 20 52 20 60 32 60 38 60 32 68 20 82 20 106 22 114 66 60 104Z','#d99a55')+C0(42,46,5,'#7a4a24')+C0(74,44,5,'#7a4a24')+C0(58,66,5,'#7a4a24')+C0(78,64,4,'#7a4a24')+C0(56,86,4,'#7a4a24'),letter:()=>r(14,30,92,62,'#fff',6)+L0('M18 36L60 68 102 36','#a4abbb',5)+C0(60,72,9,'#e2574c'),note:()=>L0('M44 90V30L92 20V80','#2b3350',8)+e(34,92,14,11,'#2b3350')+e(82,82,14,11,'#2b3350'),pencil:()=>G('rotate(40 60 60)',r(50,10,20,76,'#f4b942',2)+r(50,2,20,14,'#ee7564',4)+P0('M50 86H70L60 108Z','#f8d3b4')+P0('M56 99H64L60 108Z','#2b3350'))};return `<svg viewBox="0 0 120 120" aria-hidden="true">${S[k]()}</svg>`};
