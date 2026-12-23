// 開発用：ふりがなのない漢字を探す。「node src/lint.mjs 1」で、読みの一覧も出す
import fs from 'fs';const rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const{toks,Yomi}=new Function(rd('ruby.js')+';return{toks,Yomi}')();
let src=rd('data.js')+rd('app.js').replace(/function adult\(\)[\s\S]*?\/\/ ── 最初の説明/,'')+[...rd('art.js').matchAll(/,t:'[^']+'/g)].map(m=>m[0]).join('\n');src=src.replace(/^\s*\/\/.*$/gm,'').replace(/ ?aria-label="[^"]*"|label:'[^']*'/g,'');
const set=new Set();for(const m of src.matchAll(/'([^'\n]*)'|`([^`]*)`/g)){let s=m[1]??m[2];for(const t of s.split(/<[^>]*>|\$\{[^}]*\}|\\n/))if(/[\u4e00-\u9fff]/.test(t)&&!/[{}=]/.test(t))set.add(t)}
let bad=0;for(const s of set){const b=toks(s).filter(t=>!t.r&&/[\u4e00-\u9fff々]/.test(t.t.replace(/[0-9]+[年月日時分秒]/g,''))).map(t=>t.t);if(b.length){bad++;console.log('×',b.join('/'),'←',s)}}
console.log('ふりがななし',bad,'/',set.size);if(process.argv[2])for(const s of set)console.log(Yomi(s));
