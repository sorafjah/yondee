// ── 保存・効果音・読み上げ ──
const store={get(k,d){try{const v=localStorage.getItem('yondee_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('yondee_'+k,JSON.stringify(v))}catch(e){}}};
let soundOn=store.get('sound',true),ac=null;
function audio(){try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;ac=new A()}if(ac.state!=='running')ac.resume()}catch(e){}return ac}
const SFX={tone(f,t,d,v=.06,type='sine'){if(!soundOn||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}catch(e){}},
  tap(){this.tone(620,0,.08,.035)},page(){this.tone(440,0,.1,.03);this.tone(560,.06,.12,.03)},put(){this.tone(300,0,.1,.06,'triangle');this.tone(460,.05,.14,.05,'triangle')},good(){this.tone(523,0,.28);this.tone(659,.1,.28);this.tone(784,.2,.5)},soft(){this.tone(440,0,.3,.045);this.tone(494,.15,.35,.045)}};
// ぴよよみあげ（同じサイトの /tts/）の声。用意ができるまでと、使えないときは、端末の日本語の声
const Voice={w:null,state:'none',id:0,wait:new Map(),node:null,ja:null,run:0,playing:false,WAIT:15000,late:0,subs:[],jm:null,
  init(){const pick=()=>{try{const v=speechSynthesis.getVoices();this.ja=v.find(x=>x.lang==='ja-JP'&&x.localService)||v.find(x=>/^ja/.test(x.lang))||null;this.jm=v.find(x=>/^ja/.test(x.lang)&&/Otoya|Hattori|Ichiro|Keita/i.test(x.name))||null}catch(e){}};pick();try{speechSynthesis.addEventListener('voiceschanged',pick)}catch(e){}},
  load(){if(this.state!=='none')return;this.state='loading';
    try{const base=new URL('/tts/',location.href);if(!/^http/.test(base.protocol))throw 0;
      const w=this.w=new Worker(new URL('assets/tts.worker.js',base),{type:'module'});
      w.onmessage=({data:m})=>{if(m.type==='ready'){this.state='ready';this.tell()}else if(m.type==='init-error'){this.state='error';this.fail()}else if(m.type==='audio'){this.wait.get(m.id)?.(m);this.wait.delete(m.id)}else if(m.type==='speak-error'){this.wait.get(m.id)?.(null);this.wait.delete(m.id)}};
      w.onerror=()=>{this.state='error';this.fail()};
      w.postMessage({type:'init',model:{url:new URL('models/chibi-tts-oneesan-int4.gguf',base).href,sha256:'b7e62f7cca89b875d5cdd4d6bb6bb857cc5bbb11abed5bf267f8f3b594f136f2'}});
    }catch(e){this.state='error';this.fail()}},
  tell(){const L=this.subs;this.subs=[];L.forEach(f=>f())},
  // 声の用意の途中なら待つ。WAITをこえたら、その後は端末の声でつなぐ
  up(){return new Promise(r=>{if(this.state!=='loading'||this.late)return r();const t=setTimeout(()=>{this.late=1;r()},this.WAIT);this.subs.push(()=>{clearTimeout(t);r()});toast('声を準備しているよ。少し待ってね。')})},
  fail(){this.tell();for(const f of this.wait.values())f(null);this.wait.clear()},
  make(text,v){return new Promise(r=>{const id=++this.id;this.wait.set(id,r);try{this.w.postMessage({type:'speak',id,text,voice:v==='m'?'yamato':'oneesan',speed:.95})}catch(e){this.wait.delete(id);r(null)}})},
  dev(text,v){return new Promise(r=>{let done=0;const end=()=>{if(!done){done=1;clearTimeout(to);r()}};const to=setTimeout(end,2500+text.length*330);try{const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.9;const jv=v==='m'&&this.jm||this.ja;if(jv)u.voice=jv;if(v==='m'&&!this.jm)u.pitch=.6;u.onend=end;u.onerror=end;this._u=u;speechSynthesis.speak(u)}catch(e){end()}})},
  play(m){return new Promise(r=>{try{const b=ac.createBuffer(1,m.audio.length,m.sampleRate);b.copyToChannel(m.audio,0);const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.onended=()=>r();this.node=s;s.start()}catch(e){r()}})},
  mark(el){document.querySelectorAll('.reading').forEach(x=>x.classList.remove('reading'));if(el)el.classList.add('reading')},
  stop(){this.run++;this.playing=false;this.src=null;try{speechSynthesis.cancel()}catch(e){}if(this.node){try{this.node.onended=null;this.node.stop()}catch(e){}this.node=null}this.mark(null)},
  // items:[{el,text}]。タップの中で呼ぶこと（iPadの音の解錠のため、最初に無音を出す）
  async read(items,src){this.stop();audio();try{speechSynthesis.speak(new SpeechSynthesisUtterance(''))}catch(e){}this.load();const me=++this.run;this.playing=true;this.src=src;this.mark(items[0]?.el);await this.up();if(me!==this.run)return;
    let next=null;const mk=i=>this.state==='ready'&&items[i]?this.make(items[i].text,items[i].v):null;
    for(let i=0;i<items.length;i++){if(me!==this.run)return;const{el,text,v}=items[i];this.mark(el);
      const cur=next||mk(i);next=null;const m=cur?await cur:null;if(me!==this.run)return;if(m){next=mk(i+1);await this.play(m)}else await this.dev(text,v)}
    if(me===this.run)this.stop()}};
// 声の使い分け：男性の絵の人の言葉は v:'m'（やまと）、女性の絵の人の言葉と、説明の文は「おねえさん」
Voice.init();
