const fs=require('fs'),vm=require('vm');
const ROOT='/home/claude/xixistudio/hanzi-ai/';
const ctx={window:{}};vm.createContext(ctx);
for(const f of ['cow-dict.js','kaikki-dict.js'])vm.runInContext(fs.readFileSync(ROOT+f,'utf8'),ctx);
for(const f of fs.readdirSync(ROOT+'syn').filter(f=>/^syn-w\d+\.js$/.test(f)))vm.runInContext(fs.readFileSync(ROOT+'syn/'+f,'utf8'),ctx);
const C=ctx.window.COW_D.w,K=ctx.window.KAIKKI_D.w,W=ctx.window.SYN_W;
const R={};const ok=(n,c,d)=>{R[n]=c?'PASS':'FAIL';if(!c)console.log('FAIL',n,JSON.stringify(d||'').slice(0,300))};
const norm=(list)=>JSON.stringify(list.map(c=>[c.ty,c.w.join('/')]).sort());
// D1 exact binding: every COW cr equals the raw rel of the entry with the same id, minus self
let bad=0,bound=0;
for(const h of Object.keys(W))for(const s of W[h].s){if(!s.cr)continue;const cs=s.cr.filter(c=>c.src==='cow');if(!cs.length)continue;
  const raw=(C[h]||[]).find(e=>e.id===s.id);
  if(!raw||!raw.rel){bad++;continue}
  const exp=[];for(const k of Object.keys(raw.rel))for(const t of raw.rel[k]){const w=t.w.filter(x=>x!==h);if(w.length)exp.push({ty:k,w})}
  if(norm(exp)!==norm(cs.map(c=>({ty:c.ty,w:c.w})))){bad++}bound++}
ok('D1 quan hệ COW gắn đúng entry gốc (không lan sang nghĩa khác)',bad===0,{bad});
ok('D1b số nghĩa có quan hệ COW gắn',bound>3000,{bound});
// D2 every COW entry with rel whose id has a syn sense is bound (no lost relation)
let lost=0;for(const h of Object.keys(C))for(const e of C[h]){if(!e.rel)continue;const s=(W[h]&&W[h].s||[]).find(x=>x.id===e.id);if(s&&!(s.cr||[]).some(c=>c.src==='cow')){const tg=[];for(const k of Object.keys(e.rel))for(const t of e.rel[k])tg.push(...t.w.filter(x=>x!==h));if(tg.length)lost++}}
ok('D2 không mất quan hệ COW đã có Sense (0 mất)',lost===0,{lost});
// D3 Kaikki stable key independent of order
const {kkStableKey}=require(ROOT+'tools/kk-stable-key.js');
let orderBad=0,checked=0;
for(const h of ['行','重','乐','长','姓','坏','好','媒体'].concat(Object.keys(K).slice(0,0))){const ents=K[h]||[];
  const base={};ents.forEach(e=>e.s.forEach(s=>base[e.id+'|'+s.id]=kkStableKey(h,e,s)));
  const sh=ents.slice().reverse().map(e=>({...e,s:e.s.slice().reverse()}));
  sh.forEach(e=>e.s.forEach(s=>{checked++;if(base[e.id+'|'+s.id]!==kkStableKey(h,e,s))orderBad++}))}
ok('D3 khóa Kaikki không đổi khi đảo thứ tự',orderBad===0&&checked>0,{orderBad,checked});
// D4 duplicate kid groups are exactly the kamb flagged senses
let kambBad=0,kambCnt=0;
for(const h of Object.keys(W)){const kk=W[h].s.filter(s=>s.kid);const cnt={};kk.forEach(s=>cnt[s.kid]=(cnt[s.kid]||0)+1);
  kk.forEach(s=>{const dup=cnt[s.kid]>1;if(dup)kambCnt++;if(dup!==!!s.kamb)kambBad++})}
ok('D4 cờ kamb khớp đúng các nhóm trùng khóa',kambBad===0,{kambBad,kambCnt});
// D5 every syn sense from Kaikki has kid and kid is unique unless kamb
let noKid=0;for(const h of Object.keys(W))for(const s of W[h].s)if(s.src==='kk'&&!s.kid)noKid++;
ok('D5 mọi nghĩa Kaikki có khóa kid',noKid===0,{noKid});
// D6 rt-based relations bound to kk senses only with rt targets
let rtBad=0;for(const h of Object.keys(W))for(const s of W[h].s)for(const c of (s.cr||[]))if(c.src==='kk'&&c.ty!=='rt')rtBad++;
ok('D6 quan hệ Kaikki chỉ từ rt của chính nghĩa',rtBad===0,{rtBad});
for(const k of Object.keys(R))console.log(R[k],k);
console.log('SUMMARY',Object.values(R).filter(v=>v==='PASS').length,'/',Object.keys(R).length);
