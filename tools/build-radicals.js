#!/usr/bin/env node
/* Dựng kho 214 bộ thủ Khang Hy: hz-radical-214.js (chỉ dữ liệu). KHÔNG bịa nội dung: mọi dòng đều lấy từ nguồn dưới đây
   hoặc suy ra bằng quy tắc kiểm tra được; chỗ nào không có bằng chứng thì ghi "chưa xác minh".
   Chạy:  RAD_SRC=/tmp node tools/build-radicals.js   (ở thư mục gốc repo)
   Nguồn đọc trong repo: hsk-data.js, hsk-vi.js, hz-unihan.js, hz-hv.js, hz-vi.js, cedict-zh.js, hz-radical-data.js (2 bài viết tay 艹, 辶 giữ nguyên).
   Nguồn ngoài (RAD_SRC, mặc định /tmp): b2/Unihan_RadicalStrokeCounts.txt (kRSKangXi), b37/CJKRadicals.txt, b37/tc214.json,
     b37/tudien/dict/TudienThienChuu.tab (CC0), b381/sw.json (Thuyết văn bản điện tử cjkvi-dict, GPLv2), b381/cjkvi-ids/ids.txt (GPLv2),
     b381/cjkvi-variants/cjkvi-simplified.txt, cjkvi-variants.txt.
   Ghi: hz-radical-214.js  (window.HZ_RADICAL_INDEX = chỉ mục 214 bộ, window.HZ_RADICAL_GEN = các bài sinh tự động; hz-radical-course.js gộp vào HZ_RADICAL_COURSE.lessons). */
'use strict';
const fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'..')+'/',S=(process.env.RAD_SRC||'/tmp')+'/';
global.window={};global.localStorage={};
for(const f of ['hsk-data.js','hsk-vi.js','hz-unihan.js','hz-hv.js','hz-vi.js','cedict-zh.js','hz-radical-data.js'])require(R+f);
const W=window,HSK=W.HSK,VI=W.HSK_VI,UNI=W.HZ_UNI,HV=W.HZ_HV,TC=W.HZ_TC,RADVI=W.HZ_RADVI,HAND=W.HZ_RADICAL_COURSE.lessons;
const KX=n=>String.fromCodePoint(0x2F00+n-1).normalize('NFKC');
const isHan=c=>/[\u3400-\u9fff\u{20000}-\u{2ffff}]/u.test(c);
/* ---------- đọc nguồn ---------- */
const cd=new Map();for(const l of W.CEDICT_RAW.split('\n')){const i=l.indexOf('\t');if(i<0)continue;const k=l.slice(0,i);const m=l.slice(i+1).match(/^([^\u001f]*)\u001f(.*)$/)||[];/* cedict-zh: "từ\tpinyin\u001fnghĩa" hoặc nhiều mục */
  if(!cd.has(k))cd.set(k,l.slice(i+1))}
const cedictPy=k=>{const v=cd.get(k);if(!v)return null;const m=v.match(/^([^\u001f\t]*?)(?=[A-Za-z\u4e00-\u9fff(]|$)/);const raw=v.split('\u001f')[0].split('\t')[0];return raw.trim()||null};
const rsKx=new Map();for(const l of fs.readFileSync(S+'b2/Unihan_RadicalStrokeCounts.txt','utf8').split('\n')){const m=l.match(/^U\+([0-9A-F]+)\tkRSKangXi\t(\d+)\.(-?\d+)/);if(m)rsKx.set(String.fromCodePoint(parseInt(m[1],16)),+m[2])}
const radVar=new Map();/* số bộ -> tập glyph (Kangxi, thống nhất, biến thể) */
const glyph2rad=new Map();
for(const l of fs.readFileSync(S+'b37/CJKRadicals.txt','utf8').split('\n')){if(!l||l[0]==='#')continue;const m=l.match(/^(\d+)('?);\s*([0-9A-F]+);\s*([0-9A-F]+)/);if(!m)continue;const n=+m[1];if(!radVar.has(n))radVar.set(n,new Set());
  for(const h of [m[3],m[4]]){const g=String.fromCodePoint(parseInt(h,16));radVar.get(n).add(g);radVar.get(n).add(g.normalize('NFKC'));if(!glyph2rad.has(g))glyph2rad.set(g,n)}}
for(let n=1;n<=214;n++){if(!radVar.has(n))radVar.set(n,new Set());radVar.get(n).add(KX(n));glyph2rad.set(KX(n),n)}
/* biến thể thường dùng mà CJKRadicals không liệt kê cùng mã: nối qua bảng cjkvi (chỉ khi cả hai là dạng bộ phổ biến, kiểm bằng IDS ở dưới) */
const EXTRA={140:['艹','⺿','艸'],162:['辶','⻌','⻍','辵'],130:['月','⺼'],9:['亻'],85:['氵'],61:['忄','⺗'],64:['扌'],149:['讠'],167:['钅','釒'],184:['饣','飠'],120:['纟','糹'],94:['犭'],113:['礻'],145:['衤'],38:['女'],66:['攵'],72:['日'],74:['月'],53:['广'],46:['山'],162:['辶','辵','⻌','⻍'],170:['阝'],163:['阝'],144:['行'],123:['羊'],122:['罒','⺫','网','⺲'],109:['目'],86:['灬','火'],87:['爫','爪'],96:['王','玉'],4:['丿'],3:['丶'],2:['丨'],5:['乚','⺄'],6:['亅'],30:['口'],32:['土'],37:['大'],40:['宀'],42:['小','⺌'],114:['厹'],43:['尢','兀'],50:['巾'],57:['弓'],59:['彡'],60:['彳'],75:['木'],76:['欠'],78:['歹','歺'],79:['殳'],82:['毛'],84:['气'],93:['牛','牜'],102:['田'],104:['疒'],106:['白'],108:['皿'],112:['石'],115:['禾'],116:['穴'],118:['竹','⺮'],119:['米'],128:['耳'],131:['臣'],137:['舟'],142:['虫'],145:['衣'],154:['贝','貝'],157:['足','⻊'],159:['车','車'],169:['门','門'],173:['雨'],177:['革'],181:['页','頁'],195:['鱼','魚'],196:['鸟','鳥'],198:['鹿'],205:['黾','黽'],212:['龙','龍'],213:['龟','龜'],214:['龠']};
for(const k in EXTRA)for(const g of EXTRA[k]){radVar.get(+k).add(g);if(!glyph2rad.has(g))glyph2rad.set(g,+k)}
const tc214=JSON.parse(fs.readFileSync(S+'b37/tc214.json','utf8'));
const tcFull=new Map();for(const l of fs.readFileSync(S+'b37/tudien/dict/TudienThienChuu.tab','utf8').split('\n')){const i=l.indexOf('\t');if(i>0)tcFull.set(l.slice(0,i),l.slice(i+1))}
const SW=JSON.parse(fs.readFileSync(S+'b381/sw.json','utf8'));
const IDS=new Map();for(const l of fs.readFileSync(S+'b381/cjkvi-ids/ids.txt','utf8').split('\n')){if(l[0]==='#'||!l)continue;const f=l.split('\t');if(f.length>=3&&!IDS.has(f[1]))IDS.set(f[1],f[2].replace(/\[[A-Z]+\]/g,''))}
const MM=new Map();try{for(const l of fs.readFileSync(S+'b400/mmh.txt','utf8').split('\n')){if(!l)continue;try{const o=JSON.parse(l);MM.set(o.character,o)}catch(e){}}}catch(e){console.log('thiếu b400/mmh.txt (Make Me a Hanzi) – bỏ qua nguồn thứ hai')}
const trOf=new Map();for(const l of fs.readFileSync(S+'b381/cjkvi-variants/cjkvi-simplified.txt','utf8').split('\n')){const f=l.split(',');if(f.length===3&&f[1]==='cjkvi/traditional'){if(!trOf.has(f[0]))trOf.set(f[0],[]);trOf.get(f[0]).push(f[2])}}
const varOf=new Map();for(const l of fs.readFileSync(S+'b381/cjkvi-variants/cjkvi-variants.txt','utf8').split('\n')){const f=l.split(',');if(f.length===3&&f[1]==='cjkvi/variant'){for(const [a,b] of [[f[0],f[2]],[f[2],f[0]]]){if(!varOf.has(a))varOf.set(a,[]);varOf.get(a).push(b)}}}
function forms(c){const o=[c];for(const t of trOf.get(c)||[]){o.push(t);for(const v of varOf.get(t)||[])o.push(v)}for(const v of varOf.get(c)||[])o.push(v);return [...new Set(o)]}
/* dạng nghiêm: chỉ chính chữ + bản phồn thể/giản thể tương ứng (KHÔNG mở rộng sang dị thể, để không nhầm sang chữ khác) */
function fstrict(c){const o=[c];for(const t of trOf.get(c)||[])o.push(t);const sm=simpOf.get(c);if(sm)o.push(sm);return [...new Set(o)]}
/* ---------- số nét bộ: 214 bộ xếp theo số nét 1..17 (bảng Khang Hy), kiểm chéo với Unihan nếu có ---------- */
const GRP=[6,23,31,34,23,29,20,9,11,8,6,4,4,2,1,2,1];
const strokes=[];GRP.forEach((c,i)=>{for(let k=0;k<c;k++)strokes.push(i+1)});
if(strokes.length!==214)throw new Error('bảng nét sai '+strokes.length);
let bad=[];for(let n=1;n<=214;n++){const u=UNI[KX(n)];if(u&&u.ts!==strokes[n-1])bad.push([n,KX(n),u.ts,strokes[n-1]])}
console.log('lệch số nét so với Unihan trong hz-unihan.js:',JSON.stringify(bad));
/* ---------- phân loại chữ theo bộ ---------- */
/* Bộ Khang Hy: chữ giản thể xếp theo chữ phồn thể tương ứng (Unihan kRSKangXi của chữ phồn thể); chữ không có bản phồn thể thì theo chính nó */
const radOf=c=>{const trs=(trOf.get(c)||[]).filter(t=>rsKx.has(t));if(trs.length){const v=[...new Set(trs.map(t=>rsKx.get(t)))];if(v.length===1)return v[0];/* nhiều bản phồn thể thuộc bộ khác nhau: theo chính chữ nếu có trong Unihan, rồi theo Unihan/Unicode */if(rsKx.has(c))return rsKx.get(c);const u0=UNI[c];if(u0&&u0.rs&&v.includes(u0.rs[0]))return u0.rs[0];return rsKx.get(trs[0])}
  if(rsKx.has(c)&&!trOf.has(c))return rsKx.get(c);const u=UNI[c];if(u&&u.rs)return u.rs[0];if(rsKx.has(c))return rsKx.get(c);for(const f of forms(c))if(rsKx.has(f))return rsKx.get(f);return 0};
/* tần suất: số từ CEDICT chứa chữ */
const freq=new Map();for(const k of cd.keys()){if(k.length>1&&k.length<=4)for(const c of new Set(k))freq.set(c,(freq.get(c)||0)+1)}
/* chữ HSK */
const hskLv=new Map(),hskWords=[];for(const lv of Object.keys(HSK))for(const w of HSK[lv]){const L=lv==='7'?7:+lv;if(w[0].length===1&&!hskLv.has(w[0]))hskLv.set(w[0],L);hskWords.push({w:w[0],py:w[1],lv:L});}
const wordsOf=new Map();for(const o of hskWords){if(o.w.length<2)continue;for(const c of new Set(o.w)){if(!wordsOf.has(c))wordsOf.set(c,[]);wordsOf.get(c).push(o)}}
/* pinyin CEDICT ghi u: -> ü */
const uu=x=>String(x||'').replace(/u:/g,'ü').replace(/U:/g,'Ü');
const cut=(s,n,noEll)=>{s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;const h=s.slice(0,n-1).replace(/[,;:\s(（]+[^,;:)）]*$/,'');return noEll?h:h+'…'};
const firstSense=s=>{if(!s)return '';const f=String(s).split(/[;；]/)[0];return cut(f.replace(/\s*\((huán|hái)\)\s*/,''),90,1).replace(/\s*…$/,'')};
const STOPV=new Set('của và là cái các một những để được có không cho với trong từ ở này đó khi thì mà như'.split(' '));
const stripA=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase();
const tokV=x=>stripA(x).split(/[^a-z]+/).filter(t=>t.length>=2&&!STOPV.has(t));
function overlapVi(a,ref){const ta=new Set(tokV(a));const tr=new Set(tokV(ref));for(const t of ta)if(tr.has(t))return true;return false}
const XREF=/^(Cùng nghĩa|Tục dùng|Cũng như|Như chữ|Lại âm|Một âm|Xem |Dùng như|Cùng với|Tức là chữ|Chữ cổ|Cổ văn|Cũng viết)/i;
function viChar(c){let s=VI[c];if(s)return firstSense(s);let xref=null;
  const cands=[c,...(trOf.get(c)||[]),...forms(c)];const seenC=new Set();
  for(const f of cands){if(seenC.has(f))continue;seenC.add(f);
    const t=TC[f];if(t&&t.s){const v=cut(t.s,90,1);if(!XREF.test(v))return v;xref=xref||v}
    const x=tcFull.get(f);if(x){const ss=x.split('<br>').slice(1).map(z=>z.replace(/<[^>]+>/g,' ').replace(/^\s*\d+\.\s*/,'').trim()).filter(z=>z.length>2);
      const ok=ss.find(z=>!XREF.test(z));if(ok)return cut(ok.split(/[.;]/)[0],90,1);if(ss[0])xref=xref||ss[0]}}
  return xref}
function pyChar(c){for(const lv of Object.keys(HSK))for(const w of HSK[lv])if(w[0]===c)return w[1].split('/')[0].trim();const p=cedictPy(c);return p}
const hskRaw=new Map();for(const lv of Object.keys(HSK))for(const w of HSK[lv])if(w[0].length===1&&!hskRaw.has(w[0]))hskRaw.set(w[0],w[1].trim());
const vote=new Map();for(const lv of Object.keys(HSK))for(const w of HSK[lv]){const cs=[...w[0]];if(cs.length<2)continue;const sy=uu(w[1]).split('/')[0].trim().split(/\s+/);if(sy.length!==cs.length)continue;const wt=8-(lv==='7'?7:+lv);cs.forEach((c,i)=>{if(!vote.has(c))vote.set(c,new Map());const m=vote.get(c);m.set(sy[i],(m.get(sy[i])||0)+wt)})}
for(const [k,v] of cd){if(k.length<2||k.length>4||v.indexOf('\t')>=0)continue;const py=uu(v.split('\u001f')[0]).trim().split(/\s+/);const cs=[...k];if(py.length!==cs.length)continue;cs.forEach((c,i)=>{if(!vote.has(c))vote.set(c,new Map());const m=vote.get(c);m.set(py[i],(m.get(py[i])||0)+1)})}
/* ---------- đa âm: chọn cách đọc THEO TỪ cụ thể, nghĩa tiếng Việt theo đúng cách đọc ---------- */
const allReadings=c=>{const s=new Set();if(hskRaw.has(c))hskRaw.get(c).split('/').forEach(x=>x.trim()&&s.add(uu(x.trim())));const v=cd.get(c);if(v)v.split('\t').forEach(e=>{const p=uu(e.split('\u001f')[0].trim());if(p)s.add(p)});const all=[...s];const low=all.filter(x=>x===x.toLowerCase());return low.length?low:all};
const sylsOf=o=>uu(o.py).split('/')[0].trim().split(/\s+/);
function wordFor(c,r){/* từ HSK có VI, trong đó chữ c đọc là r */
  for(const o of (wordsOf.get(c)||[]).filter(o=>VI[o.w]).sort((a,b)=>a.lv-b.lv||a.w.length-b.w.length)){const sy=sylsOf(o),cs=[...o.w];if(sy.length!==cs.length)continue;if(cs.some((x,i)=>x===c&&sy[i]===r))return o}return null}
function viByReading(c,r,R){const raw=VI[c];if(!raw)return null;const sens=raw.split(/[;；]/).map(x=>x.trim()).filter(Boolean);const T=new Set();
  const tagOf=x=>{for(const m of x.matchAll(/\(([^)]+)\)/g)){const t=m[1].trim();if(R.includes(t))return t}return null};
  const strip=x=>x.replace(/\s*\(([^)]+)\)\s*/g,(m,t)=>R.includes(t.trim())?' ':m).trim();
  const tg=sens.map(x=>{const t=tagOf(x);if(t)T.add(t);return t});
  const mine=sens.filter((x,i)=>tg[i]===r).map(strip);if(mine.length)return cut(mine.slice(0,2).join('; '),70);
  if(T.size&&!T.has(r)&&R.filter(x=>!T.has(x)).length===1){const un=sens.filter((x,i)=>!tg[i]).map(strip);if(un.length)return cut(un.slice(0,2).join('; '),70)}
  return null}
let THIN=false;const entCache=new Map(),entThin=new Map();
function entry(c){if(!entCache.has(c))entCache.set(c,entry0(c));return entCache.get(c)}
function entryThin(c){if(!entThin.has(c)){THIN=true;entThin.set(c,entry0(c));THIN=false}return entThin.get(c)}
function entry0(c){let R=allReadings(c);let fromMM=false,baseOf=null,tcAlt=null,tcFirst=false;
  if(!R.length){const m=forms(c).map(f=>MM.get(f)).find(x=>x&&x.pinyin&&x.pinyin.length);if(m){R=m.pinyin;fromMM=true}}
  if(!R.length&&THIN){/* dị thể: lấy cách đọc của chữ chính khi Thiều Chửu ghi 'dùng như / cùng nghĩa với chữ X' VÀ hai chữ có cùng âm Hán Việt */
    const raw=tcFull.get(c)||'';const head=(raw.split('<br>')[0]||'').split('|').map(x=>x.trim().toLowerCase()).filter(Boolean);
    const body=raw.split('<br>').slice(1).join(' ').replace(/<[^>]+>/g,' ');const mm2=body.match(/(?:dùng như|Cũng như|Cùng nghĩa với|Như) chữ\s*(?:[a-zà-ỹ]+\s*)?([\u3400-\u9fff])/i);const base=mm2&&mm2[1];
    if(base&&base!==c){const hb=((tcFull.get(base)||'').split('<br>')[0]||'').split('|').map(x=>x.trim().toLowerCase());const eb=entry(base);if(eb&&head.some(h=>hb.includes(h))){R=[eb.py];fromMM=true;baseOf=base}}}
  if(!R.length)return null;
  const poly=R.length>1;let r=R[0];
  if(poly){const v=vote.get(c)||forms(c).map(f=>vote.get(f)).find(Boolean);const best=v&&[...v.entries()].filter(e=>R.includes(e[0])).sort((a,b)=>b[1]-a[1])[0];
    if(!best)return null;/* đa âm mà không xác định được cách đọc theo từ cụ thể: bỏ, không đoán */
    r=best[0]}
  let vi=null,how='';
  if(!poly){vi=viChar(c);how=vi?'char':'';
    if(VI[c]){/* HSK_VI đôi khi đặt nghĩa lạ lên đầu (vd. 事 'vật chất'): chỉ nhận nghĩa nào trùng với nghĩa của từ ví dụ hoặc Thiều Chửu, không thì dùng Thiều Chửu */
      const sens=String(VI[c]).split(/[;；]/).map(x=>x.replace(/\(.*?\)/g,' ').trim()).filter(Boolean);
      const wv=(wordsOf.get(c)||[]).filter(o=>VI[o.w]).slice(0,6).map(o=>VI[o.w]).join(' ');
      const t0=(TC[c]&&TC[c].s)||(()=>{const x=tcFull.get(c)||(trOf.get(c)||[]).map(t=>tcFull.get(t)).find(Boolean);return x?(x.split('<br>')[1]||'').replace(/<[^>]+>/g,' ').replace(/^\s*\d+\.\s*/,''):''})();
      const ref=wv+' '+t0;const hit=sens.find(x=>overlapVi(x,ref));
      if(hit){vi=cut(hit,90,1);how='ok'}else{how='unc';tcFirst=false;tcAlt=t0&&!XREF.test(t0.trim())?cut(t0.trim().split(/[.;]/)[0],60,1).replace(/[.…\s]+$/,''):null;vi=firstSense(VI[c]);tcFirst=!!(tcAlt&&overlapVi(tcAlt,wv))}}
    else{const wl=(wordsOf.get(c)||[]).filter(o=>VI[o.w]).sort((a,b)=>a.lv-b.lv||a.w.length-b.w.length);
      if(vi&&wl.length){const wv2=wl.slice(0,6).map(o=>VI[o.w]).join(' ');const t1=vi;if(!overlapVi(t1,wv2)){const w0=wl[0];vi='trong từ '+w0.w+': '+firstSense(VI[w0.w])+'; Thiều Chửu: '+cut(t1,60,1).replace(/[.…\s]+$/,'');how='unc2'}}}if(baseOf&&vi&&/^(Cùng nghĩa với|Tục dùng như|Cũng như|Như chữ|Dùng như)/i.test(vi)){const eb=entry(baseOf);vi='dị thể của '+baseOf+(eb?' ('+eb.vi+')':'');how='var'}}
  else{vi=viByReading(c,r,R);if(vi)how='tag';else{const w=wordFor(c,r);if(w){vi='trong từ '+w.w+': '+firstSense(VI[w.w]);how='word'}}}
  if(vi&&XREF.test(vi)){const bm=vi.match(/[\u3400-\u9fff]/);const eb=bm&&bm[0]!==c?entry(bm[0]):null;if(eb)vi='dị thể của '+bm[0]+' ('+eb.vi+')';else vi=null}/* mục chỉ ghi 'như chữ X' không phải nghĩa */
  if(vi)vi=vi.replace(/\s*…$/,'');
  if(!vi)return null;
  const ws=(wordsOf.get(c)||[]).filter(o=>VI[o.w]).filter(o=>{if(!poly)return true;const sy=sylsOf(o),cs=[...o.w];return sy.length===cs.length&&cs.some((x,i)=>x===c&&sy[i]===r)}).sort((a,b)=>a.lv-b.lv||a.w.length-b.w.length).slice(0,2).map(o=>({han:o.w,py:sylsOf(o).join(' '),vi:firstSense(VI[o.w])}));
  return {py:r,poly,others:R.filter(x=>x!==r),vi,how,words:ws,fromMM,tcAlt,tcFirst}}
function pyInfo(c){if(hskRaw.has(c)){const raw=hskRaw.get(c);const rs=raw.split('/').map(s=>s.trim());if(rs.length===1)return {py:rs[0],poly:false};const v=vote.get(c);if(v){const best=[...v.entries()].filter(e=>rs.includes(e[0])).sort((a,b)=>b[1]-a[1])[0];if(best)return {py:best[0],poly:true}}return {py:rs[0],poly:true}}
  const v=cd.get(c);if(!v)return null;const es=v.split('\t').map(e=>e.split('\u001f')[0].trim()).filter(Boolean);if(!es.length)return null;
  if(es.length===1)return {py:es[0],poly:false};const vt=vote.get(c);if(vt){const best=[...vt.entries()].filter(e=>es.includes(e[0])).sort((a,b)=>b[1]-a[1])[0];if(best)return {py:best[0],poly:true}}return {py:es[0],poly:true}}
const pyOf=c=>{const i=c&&pyInfo(c);return i?i.py:null};
/* ---------- Thuyết văn: vai trò của bộ trong chữ ---------- */
function swRole1(c,n){const G=radVar.get(n);const hasG=s=>[...(s||'')].some(ch=>G.has(ch));let best=null;
  for(const f of [c]){const es=SW[f];if(!es)continue;for(const e of es){const sents=(e.exp||'').split('。');
    let i=sents.findIndex(s=>/(^|[，；])从/.test(s)&&!/^(古文|籒文|或|俗|重文|讀若)/.test(s));if(i<0)continue;
    let tail=sents[i];for(let j=i+1;j<sents.length&&/^从/.test(sents[j]);j++)tail+='。'+sents[j];/* nhiều câu 从X。从Y。 */
    {let k=i+1;while(k<sents.length&&/^从/.test(sents[k]))k++;if(!/聲/.test(tail)&&sents[k]&&/^.{1,3}(省|亦)?聲$/.test(sents[k].replace(/[，；]/g,'')))tail+='。'+sents[k]}
    tail=tail.slice(tail.indexOf('从'));tail=tail.split(/或曰|一曰|或說|或说/)[0];/* bỏ cách giải thích phụ */const quote=cut(tail.replace(/。/g,'，').replace(/，$/,''),40);
    let role='unk',ph=null,sem=null;
    const sm=tail.match(/(.)(?:亦|省)?聲/);
    if(sm){ph=sm[1];sem=tail.slice(1,sm.index);const yi=/亦聲/.test(tail);
      if(G.has(ph))role=yi?'both':'pho';else if(hasG(sem))role='sem';else role='unk'}
    else if(hasG(tail.slice(1)))role='hui';
    const rec={role,quote,form:f,ph,sem};
    if(!best||(best.role==='unk'&&role!=='unk'))best=rec;if(role!=='unk')return best}}
  return best}
const CLS={sem:'S',hui:'S',pho:'P',both:'B',unk:'U'};
/* nguồn cổ tra theo chữ phồn thể (chữ giản thể có thể trùng hình với một chữ cổ khác, vd. 听); nhiều bản phồn thể mà vai trò khác nhau => không kết luận */
const srcForms=c=>{const t=trOf.get(c);return t&&t.length?[...new Set(t)]:[c]};
function agg(fn,c,n){const rs_=srcForms(c).map(f=>fn(f,n)).filter(Boolean);if(!rs_.length)return null;const non=rs_.filter(r=>r.role!=='unk');if(!non.length)return rs_[0];
  if(new Set(non.map(r=>CLS[r.role])).size>1)return {role:'unk',quote:'',form:c};return non[0]}
const swRole=(c,n)=>agg(swRole1,c,n),mmRole=(c,n)=>agg(mmRole1,c,n);
/* ---------- Make Me a Hanzi (nguồn thứ hai, LGPL; dẫn xuất từ Unihan + cjklib): etymology.type/semantic/phonetic ---------- */
function mmRole1(c,n){const G=radVar.get(n);const inG=g=>!!g&&(G.has(g)||G.has(g.normalize('NFKC')));
  for(const f of [c]){const m=MM.get(f);if(!m||!m.etymology)continue;const e=m.etymology;
    if(e.type==='pictophonetic'&&e.semantic&&e.phonetic){let role='unk';if(inG(e.phonetic)&&!inG(e.semantic))role='pho';else if(inG(e.semantic)&&!inG(e.phonetic))role='sem';
      return {role,form:f,sem:e.semantic,ph:e.phonetic,quote:'hình thanh: nghĩa '+(e.semantic||'?')+', âm '+(e.phonetic||'?')}}
    const dec=[...(m.decomposition||'')].filter(x=>!OPS_ALL.has(x));
    if(e.type==='ideographic'||e.type==='pictographic'){return {role:(e.type==='ideographic'&&dec.some(inG))?'hui':'unk',form:f,quote:e.type==='ideographic'?'hội ý':'tượng hình'}}}
  return null}
const OPS_ALL=new Set('⿰⿱⿴⿵⿶⿷⿸⿹⿺⿻⿲⿳？');
/* gộp hai nguồn: trả {role,src,quote,conflict,sw,mm} */
function roleOf(c,n){const a=swRole(c,n),b=mmRole(c,n);const ra=a&&a.role!=='unk'?a.role:null,rb=b&&b.role!=='unk'?b.role:null;
  if(ra&&rb){const ca=CLS[ra],cb=CLS[rb];
    if(b.quote==='hội ý'&&ra!=='hui'&&(ca==='P'||ca==='B'))return {role:ra,src:'sw',quote:a.quote,sw:a,mm:b};/* MMH 'hội ý' là nhãn yếu; Thuyết văn nêu rõ 聲 thì theo Thuyết văn */
    if((ca==='S'&&cb==='P')||(ca==='P'&&cb==='S'))return {role:'conf',src:'conf',quote:a.quote,sw:a,mm:b};
    return {role:ra,src:'sw+mm',quote:a.quote,sw:a,mm:b}}
  if(ra)return {role:ra,src:'sw',quote:a.quote,sw:a,mm:b};
  if(rb&&(rb==='sem'||rb==='hui'))return {role:rb,src:'mm',quote:b.quote,sw:a,mm:b};
  return null}
/* ---------- IDS: vị trí của bộ trong chữ ---------- */
const OPS2=new Set('⿰⿱⿴⿵⿶⿷⿸⿹⿺⿻'),OPS3=new Set('⿲⿳');
function parseIds(s){let i=0;const chars=[...s];function node(){const c=chars[i++];if(OPS2.has(c)){const a=node(),b=node();return {op:c,k:[a,b]}}if(OPS3.has(c)){const a=node(),b=node(),d=node();return {op:c,k:[a,b,d]}}return {g:c}}try{const t=node();return i===chars.length?t:null}catch(e){return null}}
const POS={'⿰':['trái','phải'],'⿲':['trái','giữa','phải'],'⿱':['trên','dưới'],'⿳':['trên','giữa','dưới']};
function posOf(c,n){const G=radVar.get(n);for(const f of fstrict(c)){const ids=IDS.get(f);if(!ids)continue;const t=parseIds(ids);if(!t||!t.k)continue;
  for(let i=0;i<t.k.length;i++){const k=t.k[i];if(k.g&&G.has(k.g)){let p;if(POS[t.op])p=POS[t.op][i];else if('⿴⿵⿶⿷⿸⿹⿺'.includes(t.op))p=(i===0?'bao':'trong');else p='khác';return {p,g:k.g,op:t.op}}}}
  return null}
const PNAME={trái:'bên trái',phải:'bên phải',trên:'phía trên',dưới:'phía dưới',giữa:'ở giữa',bao:'bao ngoài chữ',trong:'nằm trong khung bao',khác:'chồng lên các nét khác'};
/* ---------- dựng từng bộ ---------- */
const ROLEVI={sem:'Thuyết văn: bộ này gợi nghĩa (hình bàng 形旁).',pho:'Thuyết văn: bộ này đóng vai gợi âm (thanh bàng 声旁), KHÔNG gợi nghĩa.',both:'Thuyết văn: bộ này vừa gợi nghĩa vừa gợi âm.',hui:'Thuyết văn: chữ hội ý hoặc tượng hình, không có phần gợi âm; bộ này là thành phần gợi ý nghĩa.',unk:null,conf:null};
const simpOf=new Map();for(const [s,ts] of trOf)for(const x of ts)if(!simpOf.has(x))simpOf.set(x,s);
const ALIAS={47:'川',174:'青',63:'户',201:'黄',140:'草'};
const names=n=>{const t=tc214[n];let nm=t&&t[1]?t[1].split('|')[0]:null;if(!nm){for(const f of [KX(n),ALIAS[n]&&(n===140?null:ALIAS[n]),simpOf.get(KX(n)),...forms(KX(n))]){if(!f)continue;const h=HV[f];if(h&&h[0]){nm=h[0];break}const u=UNI[f];if(u&&u.vn&&u.vn[0]){nm=u.vn[0];break}}}return nm};
const PYOVR={10:'ér',168:'cháng',25:'bǔ',39:'zǐ',40:'mián',51:'gān'};
function radPy(n,K){const cur=pyOf(K)||pyOf(simpOf.get(K)||'')||pyOf(ALIAS[n]||'')||null;const m=forms(K).concat([K]).map(f=>MM.get(f)).find(x=>x&&x.pinyin&&x.pinyin.length);
  const prim=PYOVR[n]||(m&&m.pinyin[0])||cur;const alts=[...new Set([cur,...(m?m.pinyin.slice(0,2):[])].filter(x=>x&&x!==prim&&x!=='r'))];
  return prim?(prim+(alts.length?' (còn đọc '+alts.join(', ')+')':'')):null}
const aloneBy={};
const lessonsGen=[],index=[];
const allCand=new Map();/* n -> danh sách ứng viên đã xếp hạng (dùng cho quiz chọn đáp án nhiễu) */
const byRad=new Map();for(let n=1;n<=214;n++)byRad.set(n,[]);
const seen=new Set();
function addCand(c){if(seen.has(c)||!isHan(c))return;seen.add(c);const n=radOf(c);if(!n||n<1||n>214)return;if(c===KX(n))return;if(radVar.get(n).has(c))return;byRad.get(n).push(c)}
for(const c of hskLv.keys())addCand(c);
for(const k of cd.keys())if(k.length===1)addCand(k);
const score=c=>(hskLv.has(c)?1000-hskLv.get(c)*100:0)+Math.min(freq.get(c)||0,99);
const rank=n=>byRad.get(n).filter(c=>entry(c)).sort((a,b)=>score(b)-score(a));
const cache=new Map();const cands=n=>{if(!cache.has(n)){let r=rank(n);
  if(r.length<4){/* bộ thưa chữ: tìm thêm trong toàn bộ Unihan (cả chữ phồn thể) những chữ có kRSKangXi = n và có đủ pinyin + nghĩa */
    const extra=[];for(const [c,rr] of rsKx)if(rr===n&&radOf(c)===n&&isHan(c)&&!r.includes(c)&&c!==KX(n)&&!radVar.get(n).has(c)&&entryThin(c)){extra.push(c);entCache.set(c,entThin.get(c))}
    extra.sort((a,b)=>(SW[b]?1:0)-(SW[a]?1:0)||(freq.get(b)||0)-(freq.get(a)||0));r=[...r,...extra.slice(0,8)]}
  cache.set(n,r)}return cache.get(n)};
const K0=n=>String.fromCodePoint(0x2F00+n-1).normalize('NFKC');
const SRC={sw:'Thuyết văn',mm:'Make Me a Hanzi',both:'Thuyết văn và Make Me a Hanzi'};
function itemOf(c,n){let e=entry(c);const f=fstrict(c).find(x=>x!==c&&(SW[x]||MM.has(x)));
  const hskVi=e.vi;if(e.how==='unc'&&e.tcAlt)e={...e,vi:e.vi+'; Thiều Chửu: '+e.tcAlt};
  const it={han:c,trad:f&&f!==c?f:null,py:e.py+(e.poly&&e.others.length?' (đa âm, còn đọc '+e.others.slice(0,2).join(', ')+')':''),vi:e.vi,words:e.words,hsk:hskLv.get(c)||0,poly:e.poly,how:e.how};
  const p=posOf(c,n);if(p)it.pos=PNAME[p.p]+(p.g!==KX(n)?' (dạng '+p.g+')':'');
  const r=roleOf(c,n);it.ev=r?r.role:'none';it.src=r?r.src:'';
  let role='';
  if(r&&r.role==='conf')role='Hai nguồn chưa thống nhất: Thuyết văn ('+r.sw.quote+') và Make Me a Hanzi ('+r.mm.quote+'). Cả hai nguồn đều thừa nhận bộ '+K0(n)+' là một thành phần của chữ này, nhưng không thống nhất bộ gợi nghĩa hay gợi âm, nên chưa kết luận.';
  else if(r){const nm={sw:'Thuyết văn',mm:'Make Me a Hanzi','sw+mm':'Thuyết văn và Make Me a Hanzi'}[r.src];role=ROLEVI[r.role].replace(/^Thuyết văn: /,'')+' Nguồn: '+nm+' – '+r.quote+'.'+(r.src==='mm'?' (Chỉ một nguồn thứ cấp, chưa có Thuyết văn đối chiếu.)':'')+(r.dis?' (Make Me a Hanzi ghi khác: '+r.dis.quote+'; ưu tiên Thuyết văn vì nêu rõ cấu trúc.)':'');role=role.charAt(0).toUpperCase()+role.slice(1)}
  else{const mb=mmRole(c,n);role='Chưa xác minh vai trò: chữ được xếp vào bộ để tra từ điển (Khang Hy); '+(mb&&(mb.role==='pho'||mb.role==='both')?'Make Me a Hanzi ghi ('+mb.quote+') nhưng chưa có Thuyết văn đối chiếu nên chưa kết luận.':'chưa tìm được bằng chứng từ điển nào cho biết bộ gợi nghĩa hay gợi âm.')}
  if(e.how==='unc')role+=' Lưu ý nghĩa: danh sách HSK ghi «'+hskVi+'»'+(e.tcAlt?'; Thiều Chửu ghi «'+e.tcAlt+'»; hai nguồn chưa khớp nên ghi cả hai, cần đối chiếu thêm.':'; chưa đối chiếu được với nguồn thứ hai.');
  it.role=role+(it.pos?' Vị trí của bộ: '+it.pos+'.':'');
  return it}
for(let n=1;n<=214;n++){
  const K=KX(n),name=names(n),py=radPy(n,K),st=strokes[n-1];
  const tcd=tcFull.get(K);let mean='';if(tcd){const ss=tcd.split('<br>').slice(1).map(s=>s.replace(/<[^>]+>/g,' ').replace(/^\s*\d+\.\s*/,'').trim()).filter(Boolean);mean=cut(ss.slice(0,1).join(' · '),150)}
  const cs=cands(n);
  /* thống kê vai trò + vị trí trên TOÀN BỘ ứng viên có dữ liệu (tối đa 300) */
  let swN=0;const pool=cs.slice(0,300),stat={sem:0,pho:0,both:0,hui:0,unk:0,none:0,conf:0},posStat={},varStat={};
  for(const c of pool){const r=roleOf(c,n);stat[r?r.role:'none']++;if(r&&/sw/.test(r.src))swN++;const p=posOf(c,n);if(p){posStat[p.p]=(posStat[p.p]||0)+1;const key=p.g;varStat[key]=varStat[key]||{};varStat[key][p.p]=(varStat[key][p.p]||0)+1}}
  const ver=pool.length;
  /* chọn ví dụ: ưu tiên chữ có bằng chứng, đa dạng vai trò */
  const items=[];const take=(pred,max)=>{for(const c of cs){if(items.length>=9||max<=0)break;if(items.some(i=>i.han===c))continue;if(simpOf.get(c)&&cs.includes(simpOf.get(c)))continue;/* bản phồn thể đã hiện ở chữ giản thể */if(!hskLv.has(c)&&(freq.get(c)||0)<2&&cs.filter(x=>hskLv.has(x)||(freq.get(x)||0)>=2).length>=3)continue;/* bỏ chữ quá hiếm khi đã đủ chữ thông dụng */const it=itemOf(c,n);if(pred(it)){items.push(it);max--}}};
  take(i=>i.ev==='sem'||i.ev==='hui',5);take(i=>i.ev==='pho',2);take(i=>i.ev==='both',1);take(i=>i.ev==='unk'||i.ev==='none'||i.ev==='conf',2);
  const main=items.filter(i=>i.ev==='sem'||i.ev==='hui'),cond=items.filter(i=>i.ev==='pho'||i.ev==='both'),warn=items.filter(i=>i.ev==='unk'||i.ev==='none'||i.ev==='conf');
  /* biến thể + vị trí */
  const vars=[...radVar.get(n)].filter(g=>g!==K&&g!==K.normalize('NFKC')&&/[\u2E80-\u2FDF\u3400-\u9FFF]/.test(g)&&!/[A-Za-z]/.test(g));
  const vlist=Object.keys(varStat).map(g=>({g,t:Object.values(varStat[g]).reduce((a,b)=>a+b,0),pos:Object.entries(varStat[g]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>PNAME[x[0]]+' ('+x[1]+')')})).sort((a,b)=>b.t-a.t).slice(0,4);
  const total=Object.values(stat).reduce((a,b)=>a+b,0),withEv=stat.sem+stat.pho+stat.both+stat.hui;
  const hand=HAND.find(l=>l.radical===K||radVar.get(n).has(l.radical));
  const explain=[];
  const alone=[K,simpOf.get(K),ALIAS[n]].filter(Boolean).map(x=>entry(x)&&{x,e:entry(x)}).find(Boolean);
  aloneBy[n]=alone;
  explain.push({h:`Bộ số ${n}: ${K}${name?' – bộ '+name:''}`,p:[alone?`Bộ này cũng là một chữ độc lập: ${alone.x} (${py?py.replace(/ \(còn đọc.*$/,''):alone.e.py}) – ${alone.e.vi}.`:'',`Thứ tự ${n}/214 trong bảng Khang Hy, ${st} nét${py?', pinyin '+py:''}. ${mean?'Nghĩa ghi trong Thiều Chửu: '+mean:'Chưa có mục nghĩa trong Thiều Chửu cho chữ này.'}`,vars.length?`Dạng khác của bộ (theo bảng Unicode): ${vars.slice(0,6).join(' ')}.`:'']});
  let own=null;{for(const f of [K,...forms(K),...(vars||[])]){const es=SW[f];if(!es)continue;const e=es.find(x=>x.exp);if(!e)continue;
      const sents=e.exp.split('。').map(x=>x.trim()).filter(x=>x&&!/之屬皆从/.test(x)&&!/^(古文|籒文|小篆|或|俗|重文)/.test(x));if(!sents.length)continue;
      const txt=cut(sents.slice(0,2).join('。'),90);const kind=/象形/.test(e.exp)?'tượng hình':/指事/.test(e.exp)?'chỉ sự':/會意/.test(e.exp)?'hội ý':null;own={f,txt,kind};break}}
  explain.push({h:'Cách xếp chữ vào bộ',p:['Chữ trong bài được xếp theo bảng Khang Hy (Unihan kRSKangXi). Chữ giản thể xếp theo bộ của chữ phồn thể tương ứng (vd. 点 ← 點 thuộc bộ 黑), nên có thể khác cách xếp của từ điển hiện đại.']});
  if(own)explain.push({h:'Chính chữ '+K+' trong Thuyết văn',p:['Thuyết văn ghi (mục '+own.f+'): «'+own.txt+'».'+(own.kind?' Thuyết văn tự xếp chữ này vào loại '+own.kind+'.':''),'Đây là lời cổ nhân, chỉ dùng để tham khảo; nghĩa hiện đại xem phần chữ ví dụ.']});
  if(vlist.length||Object.keys(posStat).length){const ps=Object.entries(posStat).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`${PNAME[k]} (${v} chữ)`).join('; ');
    explain.push({h:'Vị trí thường gặp trong chữ',p:[`Khảo sát ${ver} chữ thuộc bộ này trong kho dữ liệu (theo cấu trúc IDS), bộ đứng ở: ${ps||'chưa đủ dữ liệu'}.`,...vlist.map(v=>`Dạng ${v.g}: ${v.pos.join('; ')}.`)]})}
  explain.push({h:'Bộ thủ không phải lúc nào cũng gợi nghĩa',p:[withEv?`Trong ${total} chữ khảo sát của bộ này, ${withEv} chữ có bằng chứng từ từ điển (Thuyết văn, Make Me a Hanzi): ${stat.sem} chữ bộ gợi nghĩa, ${stat.hui} chữ hội ý, ${stat.pho} chữ bộ chỉ gợi âm, ${stat.both} chữ vừa nghĩa vừa âm.${stat.conf?' '+stat.conf+' chữ hai nguồn nói khác nhau nên chưa kết luận.':''} ${total-withEv-stat.conf} chữ chưa xác minh được vai trò.`:`Chưa tìm được bằng chứng từ điển nào (Thuyết văn, Make Me a Hanzi) về vai trò của bộ này trong các chữ khác, nên chưa kết luận bộ gợi nghĩa hay gợi âm. Điều đó không có nghĩa bộ vô dụng: bộ vẫn dùng để tra từ điển, chỉ là bộ này ít chữ hoặc chủ yếu đứng độc lập.`,'Bộ thủ trước hết là công cụ phân loại và tra từ điển. Chỉ khi có bằng chứng mới nói bộ là hình bàng 形旁 (gợi nghĩa) hay thanh bàng 声旁 (gợi âm).']});
  if(!items.length)explain.push({h:'Chưa tìm được chữ ví dụ khác',p:['Theo Unihan (kRSKangXi), bộ này gần như chỉ gồm chính chữ '+K+' và các dị thể hiếm; trong kho dữ liệu chưa tìm được chữ nào khác thuộc bộ có đủ pinyin và nghĩa tiếng Việt, nên bài không đưa chữ ví dụ. Không suy đoán thêm.']});
  explain.forEach(e=>e.p=e.p.filter(Boolean));
  const sections=[];
  if(main.length)sections.push({id:'main',kind:'main',title:'Chữ tiêu biểu: bộ gợi nghĩa hoặc là thành phần hội ý',intro:'Các chữ dưới đây có bằng chứng từ từ điển (ghi nguồn ở từng chữ).',items:main});
  if(cond.length)sections.push({id:'cond',kind:'cond',title:'Chữ mà bộ đóng vai gợi âm',intro:'Ở các chữ này bộ KHÔNG nên đoán nghĩa từ hình bộ.',items:cond});
  if(warn.length)sections.push({id:'warn',kind:'warn',title:'Chữ xếp theo bộ nhưng chưa xác minh vai trò',intro:'Chưa có bằng chứng (hoặc hai nguồn mâu thuẫn); chỉ biết bộ dùng để tra từ điển.',items:warn});
  const meta={n,K,name,py,st};
  const quiz=[];
  lessonsGen.push({n,id:hand?hand.id:'r-'+String(n).padStart(3,'0'),radical:K,title:`Bộ ${K} (${name||'chưa có tên'}) – bộ số ${n}`,sub:`${st} nét · ${py||'chưa có pinyin'} · ${items.length?items.length+' chữ ví dụ':'chưa đủ chữ ví dụ'}`,meta,explain,sections,items,stat,vlist:null,quizSeed:null,hand:!!hand,total,withEv});
  index.push({n,r:K,v:vars.slice(0,4),nm:name,py,st,id:hand?hand.id:'r-'+String(n).padStart(3,'0'),ex:items.length,ev:withEv,sw:swN,cf:stat.conf,tot:total,own:own?1:0});
}
/* ---------- quiz (sau khi có ví dụ của mọi bộ để lấy đáp án nhiễu) ---------- */
const NM=n=>names(n)?'bộ '+names(n):'bộ '+KX(n);
const shuffleDet=(arr,seed)=>{const a=arr.slice();let s=seed*9301+49297;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mkQ(id,q,right,wrongs,why,seed){const w=[...new Set(wrongs.filter(x=>x&&x!==right))].slice(0,3);if(w.length<2)return null;const opts=shuffleDet([right,...w],seed);return {id,q,opts,ans:opts.indexOf(right),why}}
for(const L of lessonsGen){const n=L.n,K=L.radical,nm=names(n);const qs=[];
  /* 1. số nét */
  {const st=L.meta.st;const q=mkQ(`r${n}-q1`,`Bộ thủ ${K} (bộ số ${n} trong 214 bộ Khang Hy) có mấy nét?`,`${st} nét`,[st-1,st+1,st+2,st-2].filter(x=>x>=1).map(x=>x+' nét'),`Bảng 214 bộ Khang Hy xếp bộ số ${n} ở nhóm ${st} nét.`,n+1);if(q)qs.push(q)}
  /* 2. tên */
  if(nm){const near=[];for(let d=1;d<=12&&near.length<6;d++){for(const m of [n-d,n+d])if(m>=1&&m<=214&&names(m)&&names(m)!==nm)near.push('bộ '+names(m))}const q=mkQ(`r${n}-q2`,`Bộ ${K} có tên Hán Việt là gì?`,'bộ '+nm,near.slice(0,3),`Bộ ${K} là bộ ${nm} (Thiều Chửu, Hán Việt tự điển).`,n+2);if(q)qs.push(q)}
  /* 3. chữ này tra theo bộ nào */
  const ex=L.items;
  if(ex[0]){const c=ex[0].han;const near=[];for(let d=1;d<=14&&near.length<5;d++)for(const m of [n-d,n+d])if(m>=1&&m<=214)near.push(m);const wr=near.filter(m=>names(m)).slice(0,3).map(m=>`${KX(m)} – ${NM(m)}`);
    const q=mkQ(`r${n}-q3`,`Chữ ${c} (${ex[0].vi}) được xếp vào bộ thủ nào khi tra từ điển Khang Hy (chữ giản thể xếp theo chữ phồn thể)?`,`${K} – ${NM(n)}`,wr,`Chữ ${c} thuộc bộ số ${n} (${K}) theo phân loại Khang Hy (Unihan kRSKangXi; chữ giản thể xếp theo chữ phồn thể).`,n+3);if(q)qs.push(q)}
  /* 4. chữ nào thuộc bộ */
  if(ex[1]||ex[0]){const c=(ex[1]||ex[0]).han;const dis=[];for(let d=1;d<=60&&dis.length<3;d++){for(const m of [n+d,n-d]){if(m<1||m>214||dis.length>=3)continue;const o=lessonsGen[m-1].items[0];if(o&&radOf(o.han)!==n)dis.push(o.han)}}
    const q=mkQ(`r${n}-q4`,`Chữ nào dưới đây thuộc bộ ${K}?`,c,dis,`Chữ ${c} (${(ex[1]||ex[0]).vi}) thuộc bộ số ${n}; các chữ còn lại thuộc bộ khác.`,n+4);if(q)qs.push(q)}
  /* 5. vai trò theo Thuyết văn */
  const ev1=ex.find(i=>i.ev==='sem'||i.ev==='hui'),ev2=ex.find(i=>i.ev==='pho'),ev3=ex.find(i=>i.ev==='both');
  const RV={sem:'Gợi nghĩa (hình bàng)',hui:'Thành phần hội ý (gợi ý nghĩa)',pho:'Gợi âm (thanh bàng)',both:'Vừa gợi nghĩa vừa gợi âm',unk:'Chưa đủ bằng chứng để kết luận'};
  for(const [it,k] of [[ev1,5],[ev2,6],[ev3,7]]){if(!it)continue;const r=roleOf(it.han,n);if(!r||r.role==='conf'||r.dis||r.src==='mm')continue;const right=RV[it.ev];const nm2={sw:'Thuyết văn',mm:'Make Me a Hanzi','sw+mm':'Thuyết văn và Make Me a Hanzi'}[r.src];const q=mkQ(`r${n}-q${k}`,`Theo ${nm2}, trong chữ ${it.han}, bộ ${K} đóng vai trò gì?`,right,Object.values(RV).filter(x=>x!==right),`${nm2}: ${r.quote}. ${ROLEVI[it.ev].replace(/^Thuyết văn: /,'')}`,n+k);if(q)qs.push(q)}
  /* 8-9. bộ cũng là chữ độc lập */
  {const al=aloneBy[n];if(al){const others=[];for(let d=1;d<=40&&others.length<6;d++)for(const m of [n+d,n-d]){const o=aloneBy[m];if(o&&o.e.vi!==al.e.vi&&m>=1&&m<=214)others.push(o)}
    const q8=mkQ(`r${n}-q8`,`Chữ ${al.x} (cũng chính là bộ ${K}) có nghĩa nào dưới đây?`,al.e.vi,others.map(o=>o.e.vi),`Chữ ${al.x}: ${al.e.vi}.`,n+8);if(q8)qs.push(q8);
    if(!al.e.poly&&L.meta.py&&!/còn đọc/.test(L.meta.py)&&L.meta.py===al.e.py){const q9=mkQ(`r${n}-q9`,`Chữ ${al.x} (cũng chính là bộ ${K}) đọc là gì (pinyin)?`,al.e.py,others.filter(o=>!o.e.poly).map(o=>o.e.py),`Pinyin của ${al.x} là ${al.e.py}.`,n+9);if(q9)qs.push(q9)}}}
  /* 6. không phải lúc nào cũng gợi nghĩa */
  L.quiz=qs;
}
/* ---------- xuất ---------- */
const out=lessonsGen.map(L=>{const o={id:L.id,radical:L.radical,no:L.n,title:L.title,sub:L.sub,goals:[`Nhận diện bộ ${L.radical} (bộ số ${L.n}, ${L.meta.st} nét) và các dạng của nó.`,'Biết bộ nằm ở đâu trong chữ và vì sao chữ được xếp vào bộ này.','Phân biệt: bộ dùng để tra từ điển, thành phần gợi nghĩa (hình bàng), thành phần gợi âm (thanh bàng).'],explain:L.explain,sections:L.sections.map(s=>({...s,items:s.items.map(i=>({han:i.han,trad:i.trad||undefined,py:i.py,vi:i.vi,role:i.role,words:i.words}))})),quiz:L.quiz,summary:[`Bộ ${L.radical}: bộ số ${L.n}, ${L.meta.st} nét${L.meta.name?', tên Hán Việt «'+L.meta.name+'»':''}.`,'Bộ thủ là công cụ phân loại; chỉ kết luận gợi nghĩa/gợi âm khi có bằng chứng.',L.withEv?`Có bằng chứng từ điển cho ${L.withEv}/${L.total} chữ khảo sát của bộ này.`:'Bộ này chưa có chữ nào có bằng chứng từ điển về vai trò của bộ.'],sources:['Unicode Unihan kRSKangXi (phân loại bộ)','Thiều Chửu, Hán Việt tự điển (CC0): tên và nghĩa bộ','Thuyết văn giải tự, bản điện tử cjkvi-dict (GPLv2): cấu tạo chữ','Make Me a Hanzi (LGPL, dẫn xuất từ Unihan và cjklib): hình thanh/hội ý, đối chiếu thứ hai','cjkvi-ids (GPLv2): vị trí của bộ','HSK 3.0, CC-CEDICT (CC BY-SA), Thiều Chửu: chữ ví dụ, pinyin, nghĩa'],gen:1};return L.hand?null:o}).filter(Boolean);
const header='/* hz-radical-214.js – SINH TỰ ĐỘNG bởi tools/build-radicals.js, không sửa tay. Chỉ mục 214 bộ Khang Hy (HZ_RADICAL_INDEX) + các bài sinh tự động (HZ_RADICAL_GEN). Hai bài viết tay 艹 và 辶 nằm ở hz-radical-data.js và được giữ nguyên. Nguồn: xem đầu tools/build-radicals.js; thuật toán chỉ trích bằng chứng, không bịa nghĩa/gốc chữ. */\n';
fs.writeFileSync(R+'hz-radical-214.js',header+'window.HZ_RADICAL_INDEX='+JSON.stringify(index)+';\nwindow.HZ_RADICAL_GEN='+JSON.stringify(out)+';\n');
const sz=fs.statSync(R+'hz-radical-214.js').size;
const cnt={all:214,gen:out.length,hand:214-out.length,ex0:index.filter(i=>!i.ex).length,ev0:index.filter(i=>!i.ev).length,noName:index.filter(i=>!i.nm).length,noPy:index.filter(i=>!i.py).length,quiz:out.reduce((a,l)=>a+l.quiz.length,0),minQ:Math.min(...out.map(l=>l.quiz.length))};
console.log(JSON.stringify(cnt),'bytes',sz);
fs.writeFileSync('/tmp/rad-report.json',JSON.stringify(index));
if(process.env.RAD_STAT){let u=0,t=0;for(const [c,e] of entCache)if(e&&e.how){t++;if(e.how==='unc')u++}console.log('entry how stats: unc',u,'of',t)}
