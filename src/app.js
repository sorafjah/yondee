// ── 画面の動き ──
const $=(s,b=document)=>b.querySelector(s),$$=(s,b=document)=>[...b.querySelectorAll(s)];
const main=$('#main'),intro=$('#intro');
let ruby=store.get('ruby',true),talk=store.get('talk',true);
let cfg=Object.assign({faces:0,ev:'lv',opt3:3},store.get('cfg',{}));
const done=new Set(store.get('done',[]));const markDone=k=>{done.add(k);store.set('done',[...done])};
let acts={},backTo=null,alive=0;
const sp=t=>`<button type="button" class="say" data-say="${esc(t)}" aria-label="読み上げを聞く">${ic('sp')}</button>`;
const T=(s,cls='',tag='p',say)=>`<${tag} class="tx ${cls}"><span>${R(s)}</span>${sp(say||s)}</${tag}>`;
const B=(act,label,cls='',icon='',arg='')=>`<button type="button" class="btn ${cls}" data-act="${act}" data-arg="${esc(arg)}">${icon?ic(icon):''}<span>${R(label)}</span></button>`;
// 読み上げる文を、男性の会話（「」）とそれ以外に分ける
const voiced=(s,el)=>{const L=[];for(const t of s.split(/(「[^」]*」)/)){if(!/[^\s。、]/.test(t))continue;const v=MEN.has(SAID[t])?'m':'',p=L[L.length-1];if(p&&p.v===v)p.t+=t;else L.push({t,v})}return L.map(x=>({el,text:P(x.t),v:x.v}))};
function setNow(t){$('#now span').innerHTML=R(t);$('#now .say').dataset.say=t}
function toast(t){const e=$('#toast');e.innerHTML=R(t);e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3600)}
function screen(html,{now,back,on,cls=''}){Voice.stop();alive++;cancelAnimationFrame(zoomTo.f);main.className=cls;main.innerHTML=html;main.scrollTop=0;acts=on||{};backTo=back||null;$('#back').hidden=!back;setNow(now);fit()}
// 舞台は、いつも 8:5。空いている所いっぱいに広げる
function fit(){more();const w=$('.stw'),b=w&&w.firstElementChild;if(!b)return;b.style.width=b.style.height='0px';const W=Math.floor(Math.min(w.clientWidth-8,(w.clientHeight-10)*1.6));b.style.width=W+'px';b.style.height=W/1.6+'px'}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250))
const cap={place:'どこで',who:'だれが',act:'何をして',feel:'どう感じた',ev:'根拠の文'};
const tagOf=(k,t)=>`<b class="tg ${k}">${ic(k)}<span>${R(t||cap[k])}</span></b>`;
const TERM=k=>`<div class="term"><small>${R('教科書の言葉')}</small>${T(TERMS[k][0],'tn','strong')}${T(TERMS[k][1])}</div>`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const bust=(w,f='normal')=>w==='inu'?`<svg viewBox="-20 -112 92 86" aria-hidden="true">${dog()}</svg>`:faceSvg(w,f);
const poseSvg=(w,p,f='normal')=>p==='sleep'?`<svg viewBox="-125 -110 270 130" aria-hidden="true">${person(w,p,f)}</svg>`:`<svg viewBox="-125 -${p==='maru'||p==='stretch'?290:p==='umbrella'?325:265} 270 ${p==='maru'||p==='stretch'?300:p==='umbrella'?335:275}" aria-hidden="true">${person(w,p,f)}</svg>`;
const paper=t=>`<div class="paper">${t}</div>`;
// ── 最初の画面 ──
function home(){
  const hero=stageSvg({bg:'park',time:'day',cast:[{w:'minato',sp:'bench',pose:'sit',face:'ureshii'},{w:'saki',sp:'bench',pose:'give',face:'ureshii'}],label:'公園のベンチの場面の絵'});
  screen(`<div class="homein"><section class="hero"><div class="htx"><h1>${R('読んで絵に')}</h1><p class="sub">${R('物語の文から、場面を組み立てるよ。')}</p><div class="hsen"><span><mark class="place">${R('公園のベンチで')}</mark>、<mark class="who">${R('サキ')}</mark>が</span><span><mark class="act">${R('紙ぶくろをさし出した')}</mark>。</span></div></div><div class="hst">${hero}</div></section>
  <div class="gates">${[['watch','見るだけ','文が絵になるところを見るよ',stageSvg({bg:'river',time:'day',cast:[{w:'sora',sp:'mizu',pose:'stretch',face:'ureshii'}],vb:'250 120 360 270'})],['try','さわって試す','絵をかえると、文がかわるよ',stageSvg({bg:'classroom',time:'eve',cast:[{w:'aoi',sp:'kokuban',pose:'wave',face:'ureshii'}],vb:'220 130 360 270'})],['quiz','問題','物語を読んで、場面を作るよ',stageSvg({bg:'station',time:'day',cast:[{w:'aoi',sp:'tokei',pose:'stand',face:'normal'}],vb:'220 150 360 270'})]].map(([k,t,d,s])=>`<button type="button" class="gate ${k}" data-act="${k}">${s}<strong>${R(t)}</strong><small>${R(d)}</small></button>`).join('')}</div>
  <button type="button" class="adult" data-act="adult">${ic('gear')}<span>先生・家の人へ（設定）</span></button></div>`,
  {now:'やりたいものを選んでね',cls:'home',on:{watch:watchMenu,try:tryStart,quiz:quizMenu,adult}})}
// ── 文を並べる ──
const senText=(s,marks)=>{if(!marks)return R(s);let h='',rest=s;for(const[a,k]of [...marks].sort((x,y)=>s.indexOf(x[0])-s.indexOf(y[0]))){const i=rest.indexOf(a);if(i<0)continue;h+=R(rest.slice(0,i))+`<mark class="${k}">${R(a)}</mark>`;rest=rest.slice(i+a.length)}return h+R(rest)};
const sen=(s,i,cls='',marks)=>`<div class="sen ${cls}" data-i="${i}"><i>${i+1}</i><p>${senText(s,marks)}</p>${sp(s)}</div>`;
// ── 見るだけ ──
const demoCast=(d,k)=>{let a=[];for(let i=0;i<=k;i++)if(d.s[i][3].cast)a=d.s[i][3].cast;return a};
const demoOver=x=>x==='tree'?OVR(()=>balloon(596,150,612,226)):x==='hand'?OVR(()=>balloon(604,122,592,206)):'';
const OVR=f=>{OUT=true;const a=f();OUT=false;return a+f()};
function watchMenu(){screen(`<div class="menu demos">${DEMOS.map((d,i)=>{const c=demoCast(d,d.s.length-1);return `<button type="button" class="dcard" data-act="go" data-arg="${i}">${stageSvg({bg:d.bg,time:d.time,cast:c})}<span><strong>${R(d.title)}</strong><small>${R(d.lead)}</small></span>${done.has(d.id)?`<em class="okm">${ic('ok')}${R('見たよ')}</em>`:''}</button>`}).join('')}</div>`,{now:'見たいものを選んでね',back:home,cls:'scroll',on:{go:i=>watch(+i,0)}})}
function watch(i,k){const d=DEMOS[i],end=k===d.s.length,kk=Math.min(k,d.s.length-1),cur=d.s[kk],cast=demoCast(d,kk);if(end)markDone(d.id);
  const list=[];for(let j=0;j<=kk;j++){const x=d.s[j],p=list.findIndex(q=>q[0]===x[0]);p>=0?list[p]=x:list.push(x)}
  const st=stageSvg({bg:d.bg,time:d.time,cast,over:demoOver(cur[3].balloon)});
  screen(`<section class="text"><h2><span>${R(d.title)}</span></h2><div class="sens scroll">${list.map((x,j)=>sen(x[0],j,!end&&j===list.length-1?'cur':'',x[1])).join('')}</div></section>
   <section class="right"><div class="stw"><div class="stagebox ${end?'':'fresh'}">${st}${cur[3].tag&&!end?`<div class="ftag">${bust('sora',cur[3].tag)}<b>${R(FEEL[cur[3].tag])}</b></div>`:''}</div></div>
   <div class="tray note">${end?T(d.end,'big')+TERM(d.term):`<div class="legend">${[...new Set(cur[1].map(m=>m[1]))].map(m=>tagOf(m)).join('')}</div>`+T(cur[2],'big')}
   <div class="foot">${k?B('k','もどる','sub','back',k-1):''}${end?(i<DEMOS.length-1?B('d','次の説明','main','next',i+1):B('q','問題をやってみる','main','next'))+B('m','ほかを選ぶ','sub'):B('k',k===d.s.length-1?'まとめ':'次の文','main','next',k+1)}</div></div></section>`,
   {now:end?'わかったことを、たしかめてね':'文の言葉と、絵を見くらべてね',back:watchMenu,cls:'work',on:{k:x=>{SFX.page();watch(i,+x)},d:x=>watch(+x,0),m:watchMenu,q:quizMenu}});
  const c=$('.sen.cur')||$('.sen:last-child');c&&($('.sens').scrollTop=1e4)}
// ── 問題をえらぶ ──
function quizMenu(){screen(`<div class="menu lv">${LEVELS.map(L=>`<section><header><b>レベル${L.n}</b><strong>${R(L.t)}</strong><small>${R(L.d)}</small></header><div class="sgrid">${STORIES.map((s,i)=>[s,i]).filter(([s])=>s.lv===L.n).map(([s,i])=>`<button type="button" class="scard" data-act="go" data-arg="${i}"><span class="icn">${icon(s.icon)}</span><strong>${R(s.title)}</strong>${done.has(s.id)?`<em class="okm">${ic('ok')}${R('できた')}</em>`:`<em>${s.s.length}${R('文')}</em>`}</button>`).join('')}</div></section>`).join('')}</div>`,{now:'読みたい物語を選んでね',back:home,cls:'scroll',on:{go:i=>start(+i)}})}
// ── 問題 ──
let P0s=null;const STP=['place','who','act','feel','ev','cmp'];
const useEv=lv=>cfg.ev==='on'||cfg.ev==='lv'&&lv>1;
function start(i){const st=STORIES[i];P0s={i,st,c:0,res:[],pick:null};scene(0)}
function scene(c){const q=P0s;q.c=c;q.d=q.st.sc[c];q.pick={bg:null,cast:[],pose:null,face:null,ev:null};q.fix=false;q.hint=false;
  let f=[...q.d.feel.opt];if(cfg.faces===3){const ok=Object.keys(q.d.feel.ok);f=f.filter(k=>k===ok[0]||!ok.includes(k)).sort((a,b)=>(b===ok[0])-(a===ok[0])).slice(0,3)}q.faces=shuffle(f);
  read(q.d.from)}
const quizBack=()=>quizMenu();
function textPanel(q,o={}){const{from,to}=q.d,up=o.up??to;return `<section class="text"><h2><span>${R(q.st.title)}</span>${q.st.sc.length>1?`<small>${R('場面')} ${q.c+1} / ${q.st.sc.length}</small>`:''}</h2><div class="sens scroll ${o.pick?'pickable':''}">${q.st.s.slice(0,up+1).map((s,i)=>sen(s,i,i<from?'dim':o.cur===i?'cur':(o.lit||[]).includes(i)?'lit':'')).join('')}</div>${o.foot||`<div class="all"><button type="button" class="btn sub sm" data-act="all">${ic('sp')}<span>${R('全部聞く')}</span></button></div>`}</section>`}
function scrollSen(i){const b=$('.sens'),t=b&&$(`.sen[data-i="${i}"]`,b);if(t)b.scrollTop=Math.max(0,t.offsetTop-b.offsetTop-10)}
function read(k){const q=P0s,{from,to}=q.d,last=k>=to;
  screen(textPanel(q,{up:k,cur:k,foot:`<div class="foot">${last?B('go','場面を作る','main','next'):B('n','次の文','main','next')+B('a','全部出す','sub')}</div>`})+
  `<section class="right"><div class="four"><p class="big">${R(q.c?'場面が変わったよ。もう一度、4つをさがしてね。':'この4つを、さがしながら読んでね。')}</p><ul>${['place','who','act','feel'].map(m=>`<li class="${m}">${ic(m)}<b>${R({place:'どこで',who:'だれが',act:'何をして',feel:'どう感じた'}[m])}</b><span>？</span></li>`).join('')}</ul></div></section>`,
  {now:last?'頭の中に、場面がうかんだかな？':'1文ずつ、読んでね',back:quizBack,cls:'work reading-s',on:{n:()=>{SFX.page();read(k+1)},a:()=>read(to),go:()=>step('place')}});
  scrollSen(k===to&&k-from>3?k-1:Math.max(from,k-2))}
const steps=q=>STP.filter(s=>s!=='ev'||useEv(q.st.lv));
const bar=(q,s)=>`<ol class="bar">${steps(q).map(k=>`<li class="${k} ${k===s?'on':steps(q).indexOf(k)<steps(q).indexOf(s)?'was':''}" ${k===s?'aria-current="step"':''}>${ic(k)}<span>${R(k==='cmp'?'見くらべる':cap[k])}</span></li>`).join('')}</ol>`;
// いまの自分の絵
function myCast(q,s){const p=q.pick,d=q.d;return p.cast.map(c=>{const t=d.cast.find(x=>x.w===c.w);let pose='stand';
  if(t&&['act','feel','ev','cmp'].includes(s)){pose=c.w===d.act.w?(p.pose||'stand'):t.pose;}
  return{w:c.w,sp:c.sp,pose,face:c.w===d.feel.w&&p.face?p.face:'normal'}})}
function trueCast(q,face){const d=q.d;return d.cast.map(c=>({w:c.w,sp:c.sp,pose:c.pose,face:c.w===d.feel.w?face:'normal'}))}
const mainFace=q=>q.d.feel.ok[q.pick.face]?q.pick.face:Object.keys(q.d.feel.ok)[0];
function shell(q,s,{now,stage,tray,lit,pick,on}){
  screen(textPanel(q,{lit,pick})+`<section class="right">${bar(q,s)}<div class="stw"><div class="stagebox">${stage}</div></div><div class="tray">${tray}</div></section>`,{now,back:()=>prev(s),cls:'work build s-'+s,on:{hint:()=>{q.hint=!q.hint;step(s,true)},all:()=>readAll(q),...on}});
  lit&&lit.length?scrollSen(Math.max(q.d.from,Math.min(...lit)-1)):s==='feel'?$('.sens').scrollTop=1e4:scrollSen(q.d.from);more()}
// まだ下に文があるとき、しるしを出す
function more(){const b=$('.sens');if(!b)return;const f=()=>b.parentElement.classList.toggle('more',b.scrollHeight-b.clientHeight-b.scrollTop>14);b.onscroll=f;f()}
function readAll(q){if(Voice.playing){Voice.stop();return}const it=$$('.sen:not(.dim)').flatMap(e=>voiced($('.say',e).dataset.say,e));Voice.read(it,'all')}
function prev(s){const q=P0s;if(q.fix)return step('cmp');const L=steps(q),i=L.indexOf(s);q.hint=false;i>0?step(L[i-1]):read(q.d.to)}
function next(s){const q=P0s;q.hint=false;SFX.page();if(q.fix&&s==='feel'&&useEv(q.st.lv)&&q.pick.ev==null)return step('ev');if(q.fix){q.fix=false;return step('cmp')}const L=steps(q);step(L[L.indexOf(s)+1])}
const foot=(q,ok,label='これにする')=>`<div class="foot">${B('hint',q.hint?'ヒントを消す':'ヒント','sub hint'+(q.hint?' on':''),'hint')}<button type="button" class="btn main" data-act="ok" ${ok?'':'disabled'}>${ic('ok')}<span>${R(label)}</span></button></div>`;
const optSay=(t,L)=>T(t,'ask','p',t+'\n'+L.join('、'));
function step(s,keep){const q=P0s,d=q.d,p=q.pick;if(!keep)q.hint=false;
  const lit=k=>q.hint?k:[];const nm=w=>WHO[w];
  if(s==='place'){const draw=()=>shell(q,s,{now:'場所を選んでね',lit:lit(d.place.ev),
    stage:p.bg?stageSvg({bg:p.bg,time:d.time,label:PLACE[p.bg]}):paper(`<p>${R('ここに、場面の絵ができるよ')}</p>`),
    tray:optSay('この場面は、どこかな？',d.place.opt.map(b=>PLACE[b]))+`<div class="opts pl">${d.place.opt.map(b=>`<button type="button" class="opt ${p.bg===b?'on':''}" aria-pressed="${p.bg===b}" data-act="p" data-arg="${b}">${stageSvg({bg:b,time:d.time})}<span>${R(PLACE[b])}</span></button>`).join('')}</div>${foot(q,p.bg)}`,
    on:{p:b=>{if(p.bg!==b){const o=p.bg;if(o)p.cast=p.cast.filter(c=>BG[b].spots[c.sp]);p.bg=b}SFX.put();draw()},ok:()=>{if(q.fix&&d.cast.some(c=>!p.cast.find(x=>x.w===c.w))){q.fix=true;return step('who')}next(s)}}});return draw()}
  if(s==='who')return whoStep(q,lit);
  if(s==='act'){const w=d.act.w,draw=()=>shell(q,s,{now:`${nm(w)}の動きを選んでね`,lit:lit(d.act.ev),stage:stageSvg({bg:p.bg,time:d.time,cast:myCast(q,s)}),
    tray:optSay(`${nm(w)}は、何をしているかな？`,d.act.opt.map(b=>POSE[b]))+`<div class="opts po">${d.act.opt.map(b=>`<button type="button" class="opt ${p.pose===b?'on':''}" aria-pressed="${p.pose===b}" data-act="p" data-arg="${b}">${poseSvg(w,b)}<span>${R(POSE[b])}</span></button>`).join('')}</div>${foot(q,p.pose)}`,
    on:{p:b=>{p.pose=b;SFX.put();draw()},ok:()=>next(s)}});return draw()}
  if(s==='feel'){const w=d.feel.w;let first=true;const draw=()=>{const c=myCast(q,s),i=c.findIndex(x=>x.w===w),z=zoomBox(p.bg,c,i);const f=first&&!keep;first=false;
    shell(q,s,{now:`${nm(w)}の表情を選んでね`,lit:lit(d.feel.ok[Object.keys(d.feel.ok)[0]]),stage:stageSvg({bg:p.bg,time:d.time,cast:c,vb:(f?[0,0,800,500]:z).join(' ')}),
    tray:optSay(`最後の文のとき、${nm(w)}は、どんな気持ちかな？`,q.faces.map(b=>FEEL[b]))+`<div class="opts fa">${q.faces.map(b=>`<button type="button" class="opt ${p.face===b?'on':''}" aria-pressed="${p.face===b}" data-act="p" data-arg="${b}">${faceSvg(w,b)}<span>${R(FEEL[b])}</span></button>`).join('')}</div>${foot(q,p.face)}`,
    on:{p:b=>{if(p.face!==b)p.ev=null;p.face=b;SFX.put();draw()},ok:()=>next(s)}});if(f)zoomTo($('.stagebox .stage'),[0,0,800,500],z)};return draw()}
  if(s==='ev'){const w=d.feel.w,c=myCast(q,s),z=zoomBox(p.bg,c,c.findIndex(x=>x.w===w));const evs=d.feel.ok[p.face]||d.feel.ok[Object.keys(d.feel.ok)[0]];
    const draw=()=>{const y=$('.sens')?$('.sens').scrollTop:0;shell(q,s,{now:'気持ちがわかる文を、タップしてね',pick:1,lit:lit(evs),stage:stageSvg({bg:p.bg,time:d.time,cast:c,vb:z.join(' ')}),
    tray:T(`「${FEEL[p.face]}」と思ったのは、どの文からかな？`,'ask')+`<div class="evpick">${p.ev==null?`<p class="empty">${R('文をタップすると、ここに出るよ')}</p>`:`<p><i>${p.ev+1}</i><span>${R(q.st.s[p.ev])}</span></p>`}</div>${foot(q,p.ev!=null)}`,
    on:{sen:i=>{if(i<d.from)return;p.ev=i;SFX.tap();draw();$('.sens').scrollTop=y},ok:()=>next(s)}});if(p.ev!=null){$(`.sen[data-i="${p.ev}"]`).classList.add('chosen');$('.sens').scrollTop=y}};return draw()}
  if(s==='cmp')return compare(q)}
function zoomTo(svg,a,b){if(!svg)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){svg.setAttribute('viewBox',b.join(' '));return}let t=0,l=performance.now();const my=alive;const go=n=>{if(my!==alive)return;const dt=Math.min((n-l)/1000,1/30);l=n;t=Math.min(1,t+dt/.8);const k=1-(1-t)**3;svg.setAttribute('viewBox',a.map((v,i)=>(v+(b[i]-v)*k).toFixed(1)).join(' '));if(t<1)zoomTo.f=requestAnimationFrame(go)};zoomTo.f=requestAnimationFrame(go)}
// ── 人物を置く（指で動かす。タップだけでも置ける）──
const spotBtns=bg=>Object.entries(BG[bg].spots).map(([k,s])=>{const w=(s.s||1)*17;return `<button type="button" class="spot ${s.x>630?'r':s.x<170?'l':''}" data-act="s" data-arg="${k}" style="left:${s.x/8}%;top:${Math.min(s.y,452)/5}%;width:${w}%"><span>${R(s.t)}</span></button>`}).join('');
function whoStep(q,lit){const d=q.d,p=q.pick;let sel=null;
  const draw=()=>{const cast=myCast(q,'who');shell(q,'who',{now:'登場人物を、いる場所に置いてね',lit:lit(d.cev),stage:stageSvg({bg:p.bg,time:d.time,cast})+`<div class="spots ${sel?'sel':''}">${spotBtns(p.bg)}</div>`,
    tray:T('この場面に、だれがいるかな？ 全員を置いてね。','ask')+`<div class="chips">${d.tray.map(w=>{const on=p.cast.find(c=>c.w===w);return `<div class="chip ${on?'put':''} ${sel===w?'sel':''}" data-drag="${w}" role="button" tabindex="0" aria-pressed="${sel===w}" aria-label="${WHO[w]}">${bust(w)}<span>${R(WHO[w])}</span>${on?`<em>${R('置いたよ')}</em>`:''}</div>`}).join('')}${sel&&p.cast.find(c=>c.w===sel)?B('off','はずす','sub sm'):''}</div>${foot(q,p.cast.length)}`,
    on:{s:k=>{if(sel){put(sel,k)}else toast('先に、下の人物を選んでね。指で引っぱって置くこともできるよ。')},off:()=>{p.cast=p.cast.filter(c=>c.w!==sel);sel=null;draw()},
      ok:()=>{const need=[d.act.w,d.feel.w].some(w=>!p.cast.find(c=>c.w===w));if(need){toast('この場面には、まだだれかいるみたい。文を読み返してみてね。');q.hint=true;return draw()}next('who')}}});
    dragOn(p.bg,{tap:w=>{sel=sel===w?null:w;SFX.tap();draw()},drop:put,off:w=>{p.cast=p.cast.filter(c=>c.w!==w);sel=null;draw()}})};
  const put=(w,k)=>{p.cast=p.cast.filter(c=>c.w!==w);p.cast.push({w,sp:k});sel=null;SFX.put();draw()};
  draw()}
function dragOn(bg,{tap,drop,off}){const box=$('.stagebox');const bind=(el,w)=>{el.addEventListener('pointerdown',ev=>{if(ev.button)return;ev.preventDefault();audio();const x0=ev.clientX,y0=ev.clientY,id=ev.pointerId;let g=null,near=null;
    const find=(x,y)=>{const r=box.getBoundingClientRect();if(x<r.left-20||x>r.right+20||y<r.top-20||y>r.bottom+20)return null;const X=(x-r.left)/r.width*800,Y=(y-r.top)/r.height*500;let b=null,m=1e9;for(const[k,s]of Object.entries(BG[bg].spots)){const q=Math.hypot(X-s.x,(Y-(s.y-90))*.6);if(q<m){m=q;b=k}}return b};
    const mv=e=>{if(e.pointerId!==id)return;if(!g&&Math.hypot(e.clientX-x0,e.clientY-y0)<8)return;if(!g){g=document.createElement('div');g.className='ghost';g.innerHTML=`<svg viewBox="-80 -265 160 275">${person(w,w==='inu'?'sit':'stand')}</svg>`;const h=box.getBoundingClientRect().height*.55;g.style.height=h+'px';document.body.append(g);el.classList.add('lift');$('.spots').classList.add('sel')}
      g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';near=find(e.clientX,e.clientY);$$('.spot').forEach(s=>s.classList.toggle('near',s.dataset.arg===near))};
    const up=e=>{if(e.pointerId!==id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!g){if(e.type==='pointerup')tap(w);return}g.remove();if(e.type==='pointerup'&&near)drop(w,near);else{el.classList.remove('lift');if(el.classList.contains('actor')&&e.type==='pointerup')off(w);else $('.spots')&&$('.spots').classList.remove('sel');$$('.spot').forEach(s=>s.classList.remove('near'))}};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(w)}})};
  $$('[data-drag]').forEach(el=>bind(el,el.dataset.drag));$$('.stagebox .actor').forEach(el=>bind(el,el.dataset.w))}
// ── 見くらべる ──
function judge(q){const d=q.d,p=q.pick,okF=!!d.feel.ok[p.face];const r={place:p.bg===d.place.bg,who:p.cast.length===d.cast.length&&d.cast.every(c=>p.cast.find(x=>x.w===c.w&&x.sp===c.sp))&&p.bg===d.place.bg,act:p.pose===d.cast.find(c=>c.w===d.act.w).pose,feel:okF};
  if(useEv(q.st.lv))r.ev=(d.feel.ok[okF?p.face:Object.keys(d.feel.ok)[0]]).includes(p.ev);return r}
function compare(q){const d=q.d,p=q.pick,J=judge(q),keys=Object.keys(J),bad=keys.filter(k=>!J[k]);let sel=bad[0]||'feel';if(!q.seen){q.seen=1}
  bad.length?SFX.soft():SFX.good();const mf=mainFace(q),spn=(bg,k)=>BG[bg].spots[k].t;
  const info={place:{v:PLACE[p.bg],lit:d.place.ev,why:d.place.why,ng:`あなたの絵は「${PLACE[p.bg]}」、物語は「${PLACE[d.place.bg]}」だよ。`},
   who:{v:p.cast.map(c=>WHO[c.w]).join('、'),lit:d.cev,why:d.cwhy,ng:whoNg(q)},
   act:{v:POSE[p.pose],lit:d.act.ev,why:d.act.why,ng:`あなたの絵は「${POSE[p.pose]}」だね。`},
   feel:{v:FEEL[p.face],lit:d.feel.ok[mf],why:J.feel?d.feel.why[p.face]:d.feel.why[mf],ng:d.feel.no[p.face]||`「${FEEL[p.face]}」と読める言葉は、見つかるかな？`},
   ev:{v:p.ev==null?'':(p.ev+1)+'の文',lit:d.feel.ok[mf],why:J.ev?`${p.ev+1}の文は、「${FEEL[mf]}」と読める根拠になるね。`:`「${FEEL[mf]}」と読める言葉があるのは、光っている文だよ。`,ng:p.ev==null?'':`${p.ev+1}の文も、大事な文だね。`}};
  const others=Object.keys(d.feel.ok).filter(k=>k!==mf);
  const draw=()=>{const I=info[sel],ok=J[sel],y=0;
   screen(textPanel(q,{lit:I.lit})+`<section class="right">${bar(q,'cmp')}<div class="two"><figure><figcaption>${R('あなたの絵')}</figcaption>${stageSvg({bg:p.bg,time:d.time,cast:myCast(q,'cmp')})}<div class="fbub">${faceSvg(d.feel.w,p.face)}</div></figure><figure class="tr"><figcaption>${R('物語の絵')}</figcaption>${stageSvg({bg:d.place.bg,time:d.time,cast:trueCast(q,mf)})}<div class="fbub">${faceSvg(d.feel.w,mf)}</div></figure></div>
   <div class="tray"><div class="rows">${keys.map(k=>`<button type="button" class="row ${k} ${sel===k?'on':''} ${J[k]?'ok':'ng'}" aria-pressed="${sel===k}" data-act="r" data-arg="${k}">${ic(k)}<b>${R(cap[k])}</b><em>${J[k]?`${ic('ok')}${R('合ったよ')}`:R('見直す')}</em></button>`).join('')}</div>
   <div class="why scroll ${ok?'ok':''}">${ok?'':T(I.ng)}${T(I.why)}${sel==='feel'&&others.length?`<div class="also"><small>${R('ほかの読み方も、正解だよ')}</small>${others.map(k=>`<div>${faceSvg(d.feel.w,k)}<b>${R(FEEL[k])}</b>${T(d.feel.why[k])}</div>`).join('')}</div>`:''}</div>
   <div class="foot">${!ok?B('fix','ここを直してみる','main','redo'):''}${B('go',q.c<q.st.sc.length-1?'次の場面へ':'まとめへ',ok?'main':'sub','next')}</div></div></section>`,
   {now:bad.length?'2つの絵を、見くらべてね':'場面が、できたよ',back:()=>prev('cmp'),cls:'work cmpare',on:{r:k=>{sel=k;SFX.tap();draw()},all:()=>readAll(q),fix:()=>{q.fix=true;step(sel==='who'&&!J.place?'place':sel)},go:()=>{q.res[q.c]={face:mf};q.c<q.st.sc.length-1?scene(q.c+1):finish(q)}}});
   scrollSen(Math.max(d.from,Math.min(...I.lit)-1))};draw();
  function whoNg(q){const miss=d.cast.filter(c=>!p.cast.find(x=>x.w===c.w)),ex=p.cast.filter(c=>!d.cast.find(x=>x.w===c.w)),mv=d.cast.filter(c=>{const m=p.cast.find(x=>x.w===c.w);return m&&m.sp!==c.sp});
   if(ex.length)return `${WHO[ex[0].w]}は、この場面にいるかな？`;if(miss.length)return `${WHO[miss[0].w]}も、この場面にいるよ。`;if(p.bg!==d.place.bg)return '場所を直すと、人物の位置も合わせられるよ。';return mv.length?`${WHO[mv[0].w]}は「${spn(d.place.bg,mv[0].sp)}」にいるね。`:''}}
// ── まとめ ──
const sumSen=(d,face)=>{const A=d.act.w,F=d.feel.w,sp1=BG[d.place.bg].spots[d.cast.find(c=>c.w===A).sp].t;const ap=d.cast.find(c=>c.w===A).pose;return [[PLACE[d.place.bg]+'の'+sp1,'place'],['で、'],[WHO[A],'who'],['が、'],[POSE[ap],'act'],['。'],...(A===F?[]:[[WHO[F],'who'],['は、']]),[FEEL_T[face],'feel'],['。']]};
function finish(q){markDone(q.st.id);SFX.good();const st=q.st,two=st.sc.length>1;
  const nx=(q.i+1)%STORIES.length;
  screen(`<div class="fin ${two?'two2':''}"><h2>${R(st.title)}</h2><div class="fpics">${st.sc.map((d,i)=>{const f=q.res[i].face,S=sumSen(d,f);return `${i?`<div class="arr">${ic('next')}</div>`:''}<figure>${two?`<figcaption>${R('場面')} ${i+1}</figcaption>`:''}${stageSvg({bg:d.place.bg,time:d.time,cast:d.cast.map(c=>({...c,face:c.w===d.feel.w?f:'normal'}))})}<div class="tx sum"><span>${S.map(x=>x[1]?`<mark class="${x[1]}">${R(x[0])}</mark>`:R(x[0])).join('')}</span>${sp(S.map(x=>x[0]).join(''))}</div></figure>`}).join('')}</div>
  <div class="btm">${two?`<div class="chg"><b>${R(WHO[st.sc[0].feel.w]+'の気持ちの変化')}</b>${st.sc.map((d,i)=>`${i?ic('next'):''}<span>${faceSvg(d.feel.w,q.res[i].face)}<em>${R(FEEL[q.res[i].face])}</em></span>`).join('')}</div>`:''}
  ${TERM(two?'shinjo':st.lv===2?'byosha':'bamen')}</div>
  <div class="foot">${B('n','次の物語へ','main','next')}${B('m','物語を選ぶ','sub')}</div></div>`,{now:'物語を、短くまとめたよ',back:quizMenu,cls:'scroll',on:{n:()=>start(nx),m:quizMenu}})}
// ── さわって試す ──
let tr=null;const TABS=[['place','どこで'],['time','いつ'],['who','だれが'],['act','何をして'],['feel','どう感じた']];
function tryStart(){tr=tr||{bg:'library',time:'day',cast:[{w:'aoi',sp:'tana',pose:'read',face:'ureshii'}],i:0,tab:'feel',mode:'desc',v:0,ch:''};tryDraw()}
const tryLines=()=>{const t=tr,tm={day:'昼の',eve:'夕方の',night:'夜の',rain:'雨の日の'}[t.time];const o=[[[tm,'time'],[PLACE[t.bg],'place'],['。']]];
  t.cast.forEach((c,i)=>{o.push([[BG[t.bg].spots[c.sp].t,'place',i],['で、'],[WHO[c.w],'who',i],['が'],[POSE[c.pose],'act',i],['。']]);o.push([[t.mode==='desc'?TRY.desc[c.face][t.v%2]:WHO[c.w]+'は、'+TRY.word[c.face],'feel',i]])});return o};
function tryDraw(){const t=tr,c=t.cast[t.i],L=tryLines(),y=$('.topts')?[$('.topts').scrollLeft,$('.topts').scrollTop,t.tab]:null;
  const cls=k=>k==='time'?'place':k;const all=L.map(l=>l.map(x=>x[0]).join('')).join('');
  const line=l=>`<p>${l.map(x=>x[1]?`<mark class="${cls(x[1])} ${t.ch===x[1]&&(x[2]==null||x[2]===t.i||t.ch==='place'||t.ch==='time')?'flash':''}">${R(x[0])}</mark>`:R(x[0])).join('')}</p>`;
  const op=(k,h,l,on)=>`<button type="button" class="opt ${on?'on':''}" aria-pressed="${on}" data-act="o" data-arg="${k}">${h}<span>${R(l)}</span></button>`;
  const O={place:()=>TRY.place.map(b=>op(b,stageSvg({bg:b,time:t.time}),PLACE[b],b===t.bg)).join(''),time:()=>TRY.time.map(([k,n])=>op(k,stageSvg({bg:'park',time:k}),n,k===t.time)).join(''),
   who:()=>TRY.who.map(w=>op(w,bust(w),WHO[w],!!t.cast.find(x=>x.w===w))).join(''),act:()=>TRY.pose.map(p=>op(p,poseSvg(c.w,p),POSE[p],p===c.pose)).join(''),feel:()=>TRY.face.map(f=>op(f,faceSvg(c.w,f),FEEL[f],f===c.face)).join('')};
  const zoom=t.tab==='feel',vb=zoom?zoomBox(t.bg,t.cast,t.i):[0,0,800,500];
  screen(`<section class="text try"><h2><span>${R('絵からできた文')}</span></h2><div class="gen scroll">${L.map(line).join('')}<div class="gsay">${sp(all)}</div></div>
   <div class="mode"><small>${R('気持ちの書き方')}</small><div class="seg" role="group"><button type="button" class="${t.mode==='desc'?'on':''}" aria-pressed="${t.mode==='desc'}" data-act="md" data-arg="desc">${R('様子の描写')}</button><button type="button" class="${t.mode==='word'?'on':''}" aria-pressed="${t.mode==='word'}" data-act="md" data-arg="word">${R('気持ちの言葉')}</button></div>
   ${T(t.mode==='desc'?'気持ちの言葉を使わなくても、様子で伝わるね。':'気持ちの言葉で、はっきり伝えているね。','mn')}${t.mode==='desc'?B('v','ほかの描写を見る','sub sm','redo'):''}</div></section>
   <section class="right"><div class="stw"><div class="stagebox">${stageSvg({bg:t.bg,time:t.time,cast:t.cast,vb:vb.join(' ')})}${t.tab==='who'?`<div class="spots sel">${spotBtns(t.bg)}</div>`:''}</div></div>
   <div class="tray"><div class="tabs" role="tablist">${TABS.map(([k,n])=>`<button type="button" role="tab" aria-selected="${k===t.tab}" class="${cls(k)} ${k===t.tab?'on':''}" data-act="tab" data-arg="${k}">${R(n)}</button>`).join('')}</div>
   ${['act','feel'].includes(t.tab)&&t.cast.length>1?`<div class="whosel">${t.cast.map((x,i)=>`<button type="button" class="${i===t.i?'on':''}" aria-pressed="${i===t.i}" data-act="w" data-arg="${i}">${bust(x.w,x.face)}<span>${R(WHO[x.w])}</span></button>`).join('')}</div>`:''}
   ${t.tab==='who'?`<p class="tip">${R('3人まで置けるよ。絵の人物は、指で動かせるよ。')}</p>`:''}<div class="topts ${t.tab}">${O[t.tab]()}</div></div></section>`,
  {now:{place:'場所をかえて、文を見てね',time:'時間や天気をかえて、文を見てね',who:'人物をかえて、文を見てね',act:'動きをかえて、文を見てね',feel:'表情をかえて、文を見てね'}[t.tab],back:home,cls:'work trying',on:{
   tab:k=>{t.tab=k;t.ch='';SFX.tap();tryDraw()},md:k=>{t.mode=k;t.ch='feel';SFX.tap();tryDraw()},v:()=>{t.v++;t.ch='feel';SFX.tap();tryDraw()},w:i=>{t.i=+i;t.ch='';SFX.tap();tryDraw()},
   s:k=>{c.sp=k;t.ch='place';SFX.put();tryDraw()},
   o:k=>{t.ch=t.tab;if(t.tab==='place'){const ks=Object.keys(BG[k].spots),old=Object.keys(BG[t.bg].spots);t.cast.forEach(x=>x.sp=ks[Math.max(0,old.indexOf(x.sp))]);t.bg=k}else if(t.tab==='time')t.time=k;else if(t.tab==='act')c.pose=k;else if(t.tab==='feel')c.face=k;
     else{const j=t.cast.findIndex(x=>x.w===k);if(j>=0){if(t.cast.length>1){t.cast.splice(j,1);t.i=0}else return toast('1人は、置いておいてね。')}else{const free=Object.keys(BG[t.bg].spots).find(s=>!t.cast.some(x=>x.sp===s));if(!free)return toast('3人まで置けるよ。だれかをタップして、はずしてね。');t.cast.push({w:k,sp:free,pose:'stand',face:'normal'});t.i=t.cast.length-1}}
     SFX.put();tryDraw()}}});
  if(y&&y[2]===t.tab){$('.topts').scrollLeft=y[0];$('.topts').scrollTop=y[1]}
  if(t.tab==='who')dragOn(t.bg,{tap:w=>{t.i=t.cast.findIndex(x=>x.w===w);t.ch='';tryDraw()},drop:(w,k)=>{const a=t.cast.find(x=>x.w===w),b=t.cast.find(x=>x.sp===k);if(b)b.sp=a.sp;a.sp=k;t.i=t.cast.indexOf(a);t.ch='place';SFX.put();tryDraw()},off:()=>{}});
  if(t.ch==='feel')requestAnimationFrame(()=>{const f=$$('.gen mark.flash').pop();f&&f.scrollIntoView({block:'nearest'})})}
// ── 先生・家の人へ ──
function adult(){const seg=(k,L)=>`<div class="seg">${L.map(([v,t])=>`<button type="button" class="${cfg[k]===v?'on':''}" aria-pressed="${cfg[k]===v}" data-act="set" data-arg="${k}:${v}">${t}</button>`).join('')}</div>`;
  screen(`<div class="adultp"><section><h2>設定</h2><div class="srow"><b>表情の選択肢の数</b>${seg('faces',[[0,'4〜5つ'],[3,'3つ']])}</div><div class="srow"><b>根拠の文を選ぶ問い</b>${seg('ev',[['lv','レベル2・3だけ'],['on','いつも'],['off','なし']])}</div><div class="srow"><b>「できた」の記録</b><button type="button" class="btn sub sm" data-act="clr"><span>記録を消す</span></button></div><p>ふりがな・読み上げボタン・効果音は、画面の上のボタンで切りかえられます。設定はこの端末に残ります。</p></section>
  <section><h2>ねらい</h2><p>文章を読んで、だれが、どこで、何をして、どう感じたかをつかむ教材です。中学校国語の「場面」「描写」「心情」「根拠」という用語に合わせています。</p><p>レベル1は気持ちがはっきり書かれた短い物語、レベル2は様子や会話から読む物語、レベル3は2つの場面で気持ちが変わる物語です。各4本、全部で12本あります。</p></section>
  <section><h2>答えについて</h2><p>答えが1つに決まらない気持ちは、複数を正解にしています。見くらべる画面で、ほかの読み方と根拠も示します。文に根拠があれば、ここにない読み方も授業で取り上げてください。</p><p>物語は、すべてこの教材のために作ったものです。</p></section>
  <section><h2>読み上げの声とクレジット</h2><p>日本語の読み上げは「ぴよよみあげ」を使っています。声は、男性の人物が「やまと」、女性の人物と説明の文が「おねえさん」です。アプリを開いたときに声のデータを読みこみます。用意が間に合わないときや、使えないときは、端末の声で読みます。</p>
  <p>chibi-tts / chibi-runtime / chibi-yomi：Copyright 2026 Sakasegawa (simulacra-inc)、Apache License 2.0<br>「おねえさん」の声：chibi-ttsの声の追加機能で学習したモデル。Copyright 2026 Sakasegawa、Apache License 2.0</p>
  <p class="lic"><a href="/tts/LICENSE.txt" target="_blank" rel="noopener">ライセンスの全文</a><a href="/tts/THIRD-PARTY-NOTICES.txt" target="_blank" rel="noopener">使っているソフトウェアの一覧</a></p></section></div>`,
  {now:'設定と、教材の説明だよ',back:home,cls:'scroll',on:{set:a=>{const[k,v]=a.split(':');cfg[k]=k==='faces'?+v:v;store.set('cfg',cfg);SFX.tap();const y=main.scrollTop;adult();main.scrollTop=y},clr:()=>{done.clear();store.set('done',[]);toast('記録を消したよ。')}}})}
// ── 最初の説明 ──
const demoStage=(o)=>stageSvg(o);
const SLIDES=[
 {t:'物語の文を読んで、場面を絵にするよ。',a:()=>`<div class="i1"><div class="itx"><p>${R('公園のベンチで、')}</p><p>${R('サキが紙ぶくろを')}</p><p>${R('さし出した。')}</p></div>${ic('next')}<div class="ist">${stageSvg({bg:'park',cast:[{w:'minato',sp:'bench',pose:'sit',face:'ureshii'},{w:'saki',sp:'bench',pose:'give',face:'ureshii'}],vb:'0 150 480 330'})}</div></div>`},
 {t:'この4つがわかると、物語の場面がつかめるよ。',a:()=>`<div class="i2">${[['place',stageSvg({bg:'station',vb:'0 0 800 500'})],['who',bust('aoi')],['act',poseSvg('aoi','wave')],['feel',faceSvg('aoi','ureshii')]].map(([k,s])=>`<div class="${k}">${s}<b>${ic(k)}<span>${R(cap[k])}</span></b></div>`).join('')}</div>`},
 {t:'人物は、指で引っぱって置くよ。タップでも置けるよ。',a:()=>`<div class="i3">${stageSvg({bg:'gym'})}<div class="mvp"><svg viewBox="-80 -265 160 275">${person('sora')}</svg><svg class="hand" viewBox="0 0 60 80"><path d="M20 44V14q0-7 7-7t7 7v24q16 0 20 8 3 6 1 16l-4 14H22L7 54q-4-7 1-10 5-2 12 6Z" fill="#fff" stroke="#2b3350" stroke-width="4" stroke-linejoin="round"/></svg></div><i class="tgt"></i></div>`},
 {t:'できた絵を、物語の絵とくらべるよ。理由の文が光るよ。',a:()=>`<div class="i4"><div class="pair">${stageSvg({bg:'gym',cast:[{w:'sora',sp:'goal',pose:'stand',face:'normal'}],vb:'460 60 340 420'})}${stageSvg({bg:'gym',cast:[{w:'sora',sp:'goal',pose:'fist',face:'kuyashii'}],vb:'460 60 340 420'})}</div><p class="ilit">${R('ソラは下を向いて、両手をぎゅっとにぎった。')}</p></div>`}];
function showIntro(k=0){Voice.stop();const s=SLIDES[k],end=k===SLIDES.length-1;intro.hidden=false;intro.innerHTML=`<div class="ibox" role="dialog" aria-modal="true" aria-label="説明"><div class="iart">${s.a()}</div>${T(s.t,'big')}${k?'':'<p class="cred">こえ：ぴよよみあげ（chibi-tts / chibi-runtime / chibi-yomi）と「おねえさん」のこえ　<br>Copyright 2026 Sakasegawa (simulacra-inc)　Apache License 2.0</p>'}<div class="dots" aria-label="${SLIDES.length}枚中${k+1}枚目">${SLIDES.map((_,i)=>`<i class="${i===k?'on':''}"></i>`).join('')}</div><div class="foot"><button type="button" class="btn sub" data-in="${k?k-1:'x'}"><span>${R(k?'もどる':'説明を飛ばす')}</span></button><button type="button" class="btn main" data-in="${end?'x':k+1}">${ic(end?'ok':'next')}<span>${R(end?'始める':'次へ')}</span></button></div>${k&&!end?`<button type="button" class="skip" data-in="x">${R('説明を飛ばす')}</button>`:''}</div>`}
intro.addEventListener('click',e=>{const b=e.target.closest('[data-in]');if(!b)return;audio();SFX.page();if(b.dataset.in==='x'){Voice.stop();intro.hidden=true;intro.innerHTML='';store.set('seen2',1)}else showIntro(+b.dataset.in)});
// ── 上のボタン・共通の操作 ──
function tools(){document.body.classList.toggle('noruby',!ruby);document.body.classList.toggle('notalk',!talk);
  for(const[id,on,l]of[['ruby',ruby,'ふりがな'],['talk',talk,'読み上げ'],['snd',soundOn,'効果音']]){const b=$('#'+id);b.setAttribute('aria-pressed',on);b.innerHTML=`<i>${id==='ruby'?'<span class="abc">あ</span>':ic(id==='talk'?'sp':'snd')}</i><span class="lb">${R(l)}</span><em>${on?'あり':'なし'}</em>`}
  $('#help').innerHTML=`<i>${ic('q')}</i><span class="lb">${R('説明')}</span>`;$('#back').innerHTML=ic('back')}
$('#ruby').onclick=()=>{ruby=!ruby;store.set('ruby',ruby);tools()};
$('#talk').onclick=()=>{talk=!talk;store.set('talk',talk);if(talk)Voice.load();else Voice.stop();tools()};
$('#snd').onclick=()=>{soundOn=!soundOn;store.set('sound',soundOn);audio();tools();SFX.tap()};
$('#help').onclick=()=>showIntro(0);
$('#back').onclick=()=>{SFX.tap();backTo&&backTo()};
document.addEventListener('click',e=>{const s=e.target.closest('.say');if(s){e.stopPropagation();if(Voice.playing&&Voice.src===s){Voice.stop();return}Voice.read(voiced(s.dataset.say,s.closest('.sen,.tx,.gen,#now')||s),s);return}
  const a=e.target.closest('#main [data-act]');if(a&&!a.disabled){audio();const f=acts[a.dataset.act];f&&f(a.dataset.arg);return}
  const n=e.target.closest('.pickable .sen');if(n&&acts.sen){audio();acts.sen(+n.dataset.i)}});
// 意図しない拡大・スクロールを止める
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
let lt=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lt<300&&!e.target.closest('button,[data-drag],.actor,.pickable .sen'))e.preventDefault();lt=n},{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest('.scroll,.topts,.right'))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
document.addEventListener('visibilitychange',()=>{if(document.hidden)Voice.stop()});
tools();home();if(talk)Voice.load();if(!store.get('seen2',0))showIntro(0);
