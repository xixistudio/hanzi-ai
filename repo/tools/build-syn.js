#!/usr/bin/env node
/* Dựng hệ thống tra cứu từ vựng (L1 sổ nguồn, L2 bản ghi từ, L3 liên kết, kho ứng viên).
   Chạy:  node tools/build-syn.js   (ở thư mục gốc repo)
   Đọc (chỉ đọc, không sửa): hsk-detail.js, kaikki-dict.js, cow-dict.js, cau/cau-pos-ud.js,
        data-sources/cvdict/CVDICT.u8, data-sources/cow/m0-restore-decisions.json,
        data-sources/hanzidrill/hsk3_words.json (nếu có, nếu không dùng HD_POS trong hsk-detail không có → bỏ qua)
   Ghi: syn/syn-src.js, syn/syn-w0..15.js, syn/syn-c0..15.js, syn/syn-stats.json
   Quy tắc: ghép theo từ + cách đọc + nghĩa bằng BẰNG CHỨNG (mỏ neo / cầu nối); không bao giờ ghép theo thứ tự hay số lượng.
   Mọi thứ không đủ căn cứ nằm ở kho ứng viên (syn-c*.js), giao diện chính không đọc kho này. */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=path.resolve(__dirname,'..')+'/';
const {kkStableKey}=require(path.join(__dirname,'kk-stable-key.js'));
/* Quan hệ gắn vào ĐÚNG một nghĩa (cr). COW: rel của chính entry (id entry = id nghĩa). Kaikki: rt của chính nghĩa.
   Không gắn theo từ, không gắn theo POS hay Hanzi. Trường rỗng không được ghi. */
const COW_REL_GRP={eq_synonym:'syn',antonym:'ant'};
function crOf(rel,h){const out=[];for(const k of Object.keys(rel||{}))for(const t of (rel[k]||[])){const w=(t.w||[]).filter(x=>x!==h);if(w.length)out.push({t:COW_REL_GRP[k]||'rel',ty:k,w,src:'cow'})}return out.length?out:null}
const load=f=>{const w={};const c={window:w,self:w,globalThis:w};vm.createContext(c);vm.runInContext(fs.readFileSync(R+f,'utf8'),c);return w};
const HSK_D=load('hsk-detail.js').HSK_D,KK=load('kaikki-dict.js').KAIKKI_D.w,COW=load('cow-dict.js').COW_D.w,UD=load('cau/cau-pos-ud.js').CAU_POS_UD||{};
const H=Object.keys(HSK_D);
const HSKD=load('hsk-data.js').HSK;const APP={};for(const lv in HSKD)for(const r of HSKD[lv])if(r[0]&&r[1]&&!APP[r[0]])APP[r[0]]=String(r[1]).split(/\s*[\/;,、]\s*/)[0];
const H13=new Set();for(const lv of ['1','2','3'])for(const r of (HSKD[lv]||[]))if(r[0])H13.add(r[0]);
const INL=new Set();for(const lv in HSKD)for(const r of HSKD[lv])if(r[0])INL.add(r[0]);
const HDP=R+'data-sources/hanzidrill/hsk3_words.json';let HDm={};
if(fs.existsSync(HDP)){JSON.parse(fs.readFileSync(HDP,'utf8')).forEach(e=>(HDm[e.hanzi]=HDm[e.hanzi]||[]).push(e))}
else if(fs.existsSync('/tmp/src-research/gh/hd-hsk3_words.json')){JSON.parse(fs.readFileSync('/tmp/src-research/gh/hd-hsk3_words.json','utf8')).forEach(e=>(HDm[e.hanzi]=HDm[e.hanzi]||[]).push(e))}
const GL=load('hsk-gloss-vi.js').HSK_GL||{};                      /* kho nội bộ chưa rõ nguồn: chuỗi nghĩa Anh CC-CEDICT -> tiếng Việt */
const HX=load('hsk-vi.js').HSK_EX||{};                           /* kho nội bộ chưa rõ nguồn: ví dụ cấp từ [zh, pinyin, tiếng Việt] */
const STOPVI=new Set('và của là có một những các này đó khi để cho với trong không được rất cũng đã sẽ đang như từ ra vào lên xuống ở tại bị theo về hay hoặc nhưng nếu thì mà nên còn đều chỉ mới lại ai gì nào sao đây kia thế vậy ta tôi bạn anh chị em ông bà họ nó chúng mình'.split(' '));
const toks=t=>String(t||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').filter(x=>x.length>=2&&!STOPVI.has(x));
const SSET_F=R+'data-sources/wordnet/cow-synsets.json';
if(!fs.existsSync(SSET_F)){console.error('THIẾU '+SSET_F+'\n  File này do tools/audit-cow-readings.js sinh từ WordNet 3.0 (lần đầu: WN_DIR=/đường/dẫn/wordnet-3.0 node tools/audit-cow-readings.js).\n  Nếu đã có bản sao, chép vào đúng đường dẫn trên. Không tạo dữ liệu giả để bỏ qua bước này.');process.exit(2)}
const SSET=JSON.parse(fs.readFileSync(SSET_F,'utf8'));
const wbm=(a,b)=>new RegExp('(^| )'+b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'( |$)').test(a);
const OVR3=(()=>{const f=R+'data-sources/overrides/ex-hidden-dot3.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR4=(()=>{const f=R+'data-sources/overrides/ex-restore-dot3.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR5=(()=>{const f=R+'data-sources/overrides/ex-py-963.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR6=(()=>{const f=R+'data-sources/overrides/ex-py-giao-claude.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR7=(()=>{const f=R+'data-sources/overrides/ex-link-3.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR8=(()=>{const f=R+'data-sources/overrides/ex-py-242.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR9=(()=>{const f=R+'data-sources/overrides/ex-py-69.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR2=(()=>{const f=R+'data-sources/overrides/ex-py-dot2.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const OVR=(()=>{const f=R+'data-sources/overrides/rd-57.json';return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}})();
const AID=R+'data-sources/ai/';const AIJ=f=>fs.existsSync(AID+f)?JSON.parse(fs.readFileSync(AID+f,'utf8')):{};
const AI_VI=AIJ('vi-claude.json'),AI_POS=AIJ('pos-claude.json'),AI_EX=AIJ('ex-claude.json'),AI_RD=AIJ('rd-claude.json');
const synHash=s=>{let x=5381;for(const c of s)x=((x<<5)+x+c.codePointAt(0))>>>0;return x.toString(36)};
const DEC=JSON.parse(fs.readFileSync(R+'data-sources/cow/m0-restore-decisions.json','utf8')).d;
const RAUD=JSON.parse(fs.readFileSync(R+'data-sources/cow/reading-audit.json','utf8')).d;   /* rà soát cách đọc COW m=1 của từ đa âm (tools/audit-cow-readings.js) */

/* ---------- pinyin ---------- */
function parse(py){const n=String(py).normalize('NFD').toLowerCase().replace(/u:/g,'v').replace(/u\u0308/g,'v').replace(/ü/g,'v');let L='',T=[],B=[];
 for(const ch of n){if(ch==='\u0304')T[L.length-1]=1;else if(ch==='\u0301')T[L.length-1]=2;else if(ch==='\u030c')T[L.length-1]=3;else if(ch==='\u0300')T[L.length-1]=4;else if(/[\s'’·\-]/.test(ch)){if(L.length&&B[B.length-1]!==L.length)B.push(L.length)}else if(/[a-zv]/.test(ch))L+=ch;else if(/[1-5]/.test(ch))T[L.length-1]=+ch}
 return {L,T,B}}
function sig(py,bounds){const p=parse(py);const b=bounds&&bounds.length?bounds:p.B;const cuts=[...b.filter(x=>x>0&&x<p.L.length),p.L.length];let st=0;const out=[];for(const c of cuts){let t=5;for(let k=st;k<c;k++)if(p.T[k])t=p.T[k];out.push(p.L.slice(st,c)+t);st=c}return out.join(' ')}
const sigNum=py=>py.toLowerCase().replace(/u:/g,'v').split(/\s+/).map(s=>{const m=s.match(/^([a-z]+?)([1-5])?$/);return m?m[1]+(m[2]||5):s}).join(' ');
function rsig(py,cvNum){const sy=cvNum.toLowerCase().replace(/u:/g,'v').split(/\s+/);const bounds=[];let a=0;for(const s of sy){a+=s.replace(/[1-5]$/,'').length;bounds.push(a)}return sig(py,bounds)}
function segTones(p,bounds){const out=[];let st=0;const cuts=[...bounds.filter(b=>b>0&&b<p.L.length),p.L.length];for(const c of cuts){let t=5;for(let k=st;k<c;k++)if(p.T[k])t=p.T[k];out.push([p.L.slice(st,c),t]);st=c}return out}
function cls(a,b){const A=parse(a),B=parse(b);if(A.L!==B.L){if(A.L.replace(/r$/,'')===B.L||B.L.replace(/r$/,'')===A.L)return 'erhua';return null}
 const bounds=A.B.length?A.B:B.B;const SA=segTones(A,bounds),SB=segTones(B,bounds);let neutral=false,sandhi=false,ok=true,same=true;
 for(let i=0;i<SA.length;i++){const x=SA[i][1],y=SB[i][1];if(x===y)continue;same=false;if(x===5||y===5){neutral=true;continue}const s=SA[i][0];
  if((s==='yi'&&[x,y].includes(1)&&([x,y].includes(2)||[x,y].includes(4)))||(s==='bu'&&[x,y].includes(4)&&[x,y].includes(2))){sandhi=true;continue}
  if([x,y].every(t=>t===2||t===3)&&i<SA.length-1){sandhi=true;continue}ok=false}
 if(same)return 'exact';if(!ok)return 'tone-diff';return sandhi?'sandhi':'neutral'}

/* ---------- CVDICT (L0 tập con, giữ số dòng gốc) ---------- */
const CV={};let _ln=0;
for(const l of fs.readFileSync(R+'data-sources/cvdict/CVDICT.u8','utf8').split('\n')){_ln++;if(!l||l[0]==='#')continue;const m=l.match(/^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/);if(m)(CV[m[2]]=CV[m[2]]||[]).push({ln:_ln,num:m[3],sig:sigNum(m[3]),s:m[4].split('/').filter(Boolean)})}
const cleanV=v=>v.replace(/LT:[^\s]*\|?[^\s]*/g,'').trim();
/* ---------- cầu nối từ vựng: cặp 1:1 CC-CEDICT↔CVDICT (đọc từ chính cedict-zh.js đầy đủ) ---------- */
const RAW=load('cedict-zh.js').CEDICT_RAW;const CE={};
for(const row of RAW.split('\n')){const f=row.split('\t');if(f.length<2)continue;for(let i=1;i<f.length;i++){const [py,g]=f[i].split('\u001f');if(!g)continue;(CE[f[0]]=CE[f[0]]||[]).push({py,g:g.split(' | ')})}}
const normE=g=>g.toLowerCase().replace(/\([^)]*\)/g,' ').replace(/^(to|a|an|the)\s+/,'').replace(/[;,.!?"']+/g,' ').replace(/\s+/g,' ').trim();
const normV=v=>v.toLowerCase().replace(/\([^)]*\)/g,' ').replace(/lt:[^\s/]*/g,' ').replace(/\s+/g,' ').trim();
const LEX=new Map();let lexPairs=0;
for(const w in CE){const cvs=CV[w];if(!cvs)continue;for(const e of CE[w]){if(e.g.length!==1)continue;const cm=cvs.filter(c=>rsig(e.py,c.num)===c.sig);if(cm.length!==1||cm[0].s.length!==1)continue;const ke=normE(e.g[0]),kv=normV(cm[0].s[0]);if(!ke||!kv)continue;lexPairs++;let m=LEX.get(ke);if(!m){m=new Map();LEX.set(ke,m)}let s=m.get(kv);if(!s){s=new Set();m.set(kv,s)}s.add(w)}}
function bridge(g,v,h){const m=LEX.get(normE(g));if(!m)return 0;const s=m.get(normV(v));if(!s)return 0;const src=[...s].filter(x=>x!==h);return !src.length?0:src.length>=2?2:1}
const anch=s=>{const a=new Set();(s.match(/\d+/g)||[]).forEach(x=>a.add(x));(s.match(/\b[A-Z]{2,}\b/g)||[]).forEach(x=>a.add(x.toLowerCase()));(s.match(/[\u4e00-\u9fff]+/g)||[]).forEach(x=>a.add(x));return a};
function anchor(g,v){const A=anch(g);if(!A.size)return false;const B=anch(v),vl=v.toLowerCase();for(const a of A)if(!(B.has(a)||vl.includes(a)))return false;return true}
const cvFor=(h,py)=>(CV[h]||[]).filter(c=>rsig(py,c.num)===c.sig);
/* quyết định theo từng nghĩa: chỉ "ghép được" khi có mỏ neo hoặc cầu nối mạnh (≥2 từ gốc khác nhau) và ứng viên không bị nghĩa khác tranh */
function decide(G,V,h){const ev=G.map(()=>V.map(()=>null)),claim=V.map(()=>[]);
 G.forEach((g,i)=>V.forEach((v,j)=>{const a=anchor(g.g,v.v),b=bridge(g.g,v.v,h);ev[i][j]={a,b};if(a||b===2)claim[j].push(i)}));
 return G.map((g,i)=>{const E=V.map((v,j)=>j).filter(j=>ev[i][j].a||ev[i][j].b===2);
  if(E.length===1){const j=E[0];if(claim[j].length>1)return {r:'conflict',j};const e=ev[i][j];return {r:'linked',j,lk:e.a&&e.b===2?'ab':e.a?'a':'b'}}
  if(E.length>1)return {r:'conflict'};return {r:'ne'}})}

/* ---------- từ loại ---------- */
const HD2={verb:'verb',noun:'noun',adjective:'adj',adverb:'adv',classifier:'classifier',conjunction:'conj',pronoun:'pron',preposition:'prep',particle:'particle',numeral:'num','numeral-classifier':'num',suffix:'affix',prefix:'affix',interjection:'intj',onomatopoeia:'onom'};
const UD2={n:'noun',v:'verb',a:'adj',d:'adv',nz:'name'};
const KK2={noun:'noun',verb:'verb',adj:'adj',adv:'adv',intj:'intj',pron:'pron',particle:'particle',conj:'conj',num:'num',classifier:'classifier',prep:'prep',postp:'postp',det:'det',phrase:'phrase',name:'name',proverb:'proverb',unknown:'unk'};
const CW2={'名词':'noun','动词':'verb','形容词':'adj','副词':'adv'};
const CITE_RE=/^[^。！？]{0,40}《[^》]+》[^：:]{0,16}[：:]/;
const synChunk=h=>{let x=0;for(const c of h)x=(x*131+c.codePointAt(0))%1000003;return x%16};

/* ---------- dựng ---------- */
const W={},C={};
const ST={words:0,withRec:0,ced:{senses:0,entries:0},cv:{lines:0,linked:0,conflict:0,cand:0,rdMissing:0,byLk:{a:0,b:0,ab:0}},
 kk:{rawSenses:0,main:0,cand:0,m0in:0,m2in:0},cow:{rawSenses:0,m1:0,restored:{A1:0,A2:0,SANDHI:0},cand:0,candByG:{},noContent:0},
 field:{trad:0,py:0,pos:0,posX:0,hv:0,cl:0,sense:0,senseZh:0,senseEn:0,senseVi:0,senseEx:0,senseExPy:0,senseExTrn:0},wd:{withSense:0,withVi:0,withZh:0,withEx:0,withPOSGroup:0,onlyUnk:0},viol:[]};
for(const h of H){
 ST.words++;const ced=HSK_D[h];const appPy=APP[h]||'';let usedHsk=false;
 const ents=(ced[2]||[]).filter(e=>e&&e[2]&&e[2].length&&(e[1]||appPy)).map(e=>{if(e[1])return e;usedHsk=true;return [e[0],appPy,e[2],e[3]]});
 const rec={};const cand={cv:[],kk:[],cow:[]};
 rec.t=[...new Set(ents.map(e=>e[0]).filter(Boolean))];
 const rds=[],rdSeen=new Set();for(const e of ents){const k=sig(e[1]);if(!rdSeen.has(k)){rdSeen.add(k);rds.push(e[1])}}rec.r=rds;if(usedHsk)rec.rh=1;
 /* từ loại cấp từ */
 const pm=new Map();const add=(p,s)=>{if(!p)return;if(!pm.has(p))pm.set(p,new Set());pm.get(p).add(s)};
 for(const e of HDm[h]||[])for(const p of e.pos_en||[])add(HD2[p],'hd');
 const u=UD[h];if(u)String(u).split(/\s+/).forEach(x=>add(UD2[x],'ud'));
  /* HSK_D (complete-hsk-vocabulary, HSK 2.0): chỉ bổ sung khi hanzidrill/UD không có từ loại nào cho từ; chỉ mã rõ nghĩa */
 if(!pm.size){const M={v:'verb',n:'noun',a:'adj',d:'adv',m:'num',q:'classifier',p:'prep',c:'conj',r:'pron',u:'particle',e:'intj',o:'onom',y:'particle',f:'postp',l:'phrase',ad:'adv',nr:'name',ns:'name',nz:'name',t:'noun',s:'noun',qv:'classifier',qt:'classifier'};
  for(const c of (ced[0]||[]))if(M[c])add(M[c],'hs2');if(pm.size)ST.posHs2=(ST.posHs2||0)+1}
 rec.pos=[...pm].map(([p,s])=>({p,s:[...s].sort(),...(s.has('hd')&&s.has('ud')?{vf:'x'}:{})}));
 /* lượng từ (CC-CEDICT) */
 const cls0=[];for(const e of ced[2]||[])if(e&&e[3]&&e[3].length)cls0.push({rd:e[1]||'',v:e[3]});if(cls0.length)rec.cl=cls0;
 const senses=[];
 /* A. CC-CEDICT + CVDICT */
 const byLine={};for(const c of CV[h]||[])c.s.forEach((v,j)=>{const r={cid:'cvdict:L'+c.ln+':'+j,rd:c.num,t:cleanV(v),st:'u'};cand.cv.push(r);byLine[c.ln+'#'+j]=r});
 ST.cv.lines+=cand.cv.length;
 const claims={},pend=[];let ei=0;
 for(const e of ents){ei++;ST.ced.entries++;const cvs=cvFor(h,e[1]);const G=e[2].map(g=>({g}));const Vs=[];cvs.forEach(c=>c.s.forEach((v,j)=>Vs.push({v:cleanV(v),ln:c.ln,j})));
  const out=Vs.length?decide(G,Vs,h):G.map(()=>({r:'ne'}));
  e[2].forEach((g,i)=>{const S={id:h+'@ced:'+e[1]+':'+(ei)+':#'+(i+1),src:'ced',p:'unk',rd:e[1],en:g,...(usedHsk&&!(ced[2].find(x=>x===e)||{})[1]?{rh:1}:{})};if(e[0]&&e[0]!==h)S.tr=e[0];senses.push(S);ST.ced.senses++;
   const o=out[i];if(o.r==='linked'){const vv=Vs[o.j],key=vv.ln+'#'+vv.j;(claims[key]=claims[key]||new Set()).add(S.id);pend.push({S,key,lk:o.lk})}})}
 for(const p of pend){const r=byLine[p.key];if(claims[p.key].size>1){r.st='c';r.sids=[...claims[p.key]];ST.cv.conflict++;continue}
  r.st='l';r.sid=p.S.id;ST.cv.linked++;ST.cv.byLk[p.lk]++;(p.S.vi=p.S.vi||[]).push({v:r.t,s:'cvdict',cid:r.cid,lk:p.lk})}
 const matchedLn=new Set();for(const e of ents)cvFor(h,e[1]).forEach(c=>matchedLn.add(c.ln));
 for(const r of cand.cv)if(r.st==='u'){r.why=matchedLn.has(+r.cid.split(':')[1].slice(1))?'ne':'rd';if(r.why==='rd')ST.cv.rdMissing++}
 /* B. Wiktionary (Kaikki): chỉ giữ mục có cách đọc khớp cách đọc đã biết của từ */
 const knownRd=rds;const monoRd=rds.length<=1;
 for(const e of KK[h]||[]){let keep=false,why='';
  if(e.m===1)keep=true;
  else if(e.m===0){const cs=(e.py||[]).map(p=>rds.map(r=>cls(p,r)).find(c=>c==='exact'||c==='erhua'||c==='sandhi')).filter(Boolean);if(cs.length){keep=true;ST.kk.m0in++}else why='rd-lệch'}
  else{if(monoRd){keep=true;ST.kk.m2in++}else why='rd-chưa-rõ-từ-đa-âm'}
  const P=KK2[e.pos]||'unk';
  for(const s of e.s){ST.kk.rawSenses++;const zh=(s.g||[]).join(' › ');
   if(!keep){cand.kk.push({id:s.id,why,py:(e.py||[]).join(' / ')});ST.kk.cand++;continue}
   const ex=(s.ex||[]).filter(x=>x&&x.zh&&!x.ref&&!CITE_RE.test(x.zh)).map(x=>({zh:x.zh,...(x.py&&!/[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(x.py)?{py:x.py}:{}),...(x.tr?{trn:x.tr}:{})}));
   const S={id:s.id,src:'kk',kid:kkStableKey(h,e,s),p:P,ref:e.url,...(e.py&&e.py.length?{rd:e.py.join(' / ')}:{}),...(zh?{zh}:{}),...((s.en||[]).length?{en:s.en.join('; ')}:{}),...(ex.length?{ex}:{}),...((s.cl||[]).length?{cl:s.cl}:{})};
   const tg=[...(s.tg||[]),...(s.rt||[]),...(s.tp||[])];if(tg.length)S.tg=tg;
   if((s.rt||[]).length){const w=s.rt.map(String).filter(x=>x!==h);if(w.length)S.cr=[{t:'rel',ty:'rt',w,src:'kk'}]}
   if(!zh&&!S.en&&!ex.length){cand.kk.push({id:s.id,why:'rỗng',py:''});ST.kk.cand++;continue}
   senses.push(S);ST.kk.main++}}
 {const cnt={};senses.forEach(S=>{if(S.kid)cnt[S.kid]=(cnt[S.kid]||0)+1});senses.forEach(S=>{if(S.kid&&cnt[S.kid]>1)S.kamb=1})}
 /* C. COW */
 for(const x of COW[h]||[]){ST.cow.rawSenses++;const has=(x.def&&x.def.length)||(x.mem&&x.mem.length)||(x.ex&&x.ex.length);
  if(!has){ST.cow.noContent++;cand.cow.push({id:x.id,why:'rỗng'});ST.cow.cand++;continue}
  let keep=false,why='';
  if(x.m===1){keep=true;ST.cow.m1++}
  else if(x.m===0){const d=DEC[x.sy+'|'+h+'|'+x.py];const g=d&&d.g;if(g==='A1'||g==='A2'||g==='SANDHI'){keep=true;ST.cow.restored[g]++}else{why=g||'chưa-phân-loại';ST.cow.candByG[why]=(ST.cow.candByG[why]||0)+1}}
  else{why='m2'}
  if(!keep){cand.cow.push({id:x.id,sy:x.sy,py:x.py,why});ST.cow.cand++;continue}
  if(!(x.def&&x.def.length)){cand.cow.push({id:x.id,sy:x.sy,py:x.py,why:'thiếu-định-nghĩa'+(x.m===0?':'+DEC[x.sy+'|'+h+'|'+x.py].g:''),mem:(x.mem||[]).length});ST.cow.cand++;ST.cow.noDef=(ST.cow.noDef||0)+1;if(x.m===1)ST.cow.m1--;else ST.cow.restored[DEC[x.sy+'|'+h+'|'+x.py].g]--;continue}
  /* L4: x.pos của COW là POS TIẾNG ANH của synset WordNet (chữ n/v/a/r trong id), không phải từ loại tiếng Trung ⇒ KHÔNG dùng làm p. Chỉ lưu vết ở pe (nguồn: WordNet); p để 'unk' rồi đi qua các quy tắc có căn cứ độc lập (w: HSK một từ loại). */
  const S={id:x.id,src:'cow',p:'unk',...(CW2[x.pos]?{pe:CW2[x.pos],pes:'wordnet-en'}:{}),zh:x.def.join('；'),...(x.py?{rd:x.py}:{}),...(x.m===0?{rs:DEC[x.sy+'|'+h+'|'+x.py].g}:{})};
  {const crc=crOf(x.rel,h);if(crc)S.cr=crc}
  const au=RAUD[x.id];ST.cow.rdAud=ST.cow.rdAud||{};
  if(au){ST.cow.rdAud[au.c]=(ST.cow.rdAud[au.c]||0)+1;
   if(au.c==='corroborated')S.rv='wn';
   else if(au.c==='contradicted-1'){S.rdCow=S.rd;S.rd=au.rd2;S.rv='fix';S.rvSrc='audit';S.rdPrevSrc='cow'}
   else S.ru=1}
  else if(x.m===0&&S.rs==='A2')S.rv='wn';
  if(x.ex&&x.ex.length)S.ex=x.ex.map(z=>({zh:z,pa:1}));
  senses.push(S)}
 /* D. Nghĩa tiếng Việt từ kho nội bộ HSK_GL: chỉ cho nghĩa CC-CEDICT/Wiktionary chưa có CVDICT, khớp đúng chuỗi nghĩa Anh.
    Kiểm tra: khác nguyên văn tiếng Anh, giữ số và chữ Hán của nghĩa gốc, có đối chiếu (ck) với dòng CVDICT cùng từ. Không đạt thì vào ứng viên. */
 {ST.gl=ST.gl||{cand:0,ok:0,ckYes:0,ckNo:0,rej:{}};const cvT=new Set(cand.cv.flatMap(c=>toks(c.t)));
  const seenV={};
  for(const S of senses){if((S.vi&&S.vi.length)||!S.en||!(S.src==='ced'||S.src==='kk'))continue;
   const v=GL[S.en];if(v===undefined){ST.gl.rej['không-có-khóa']=(ST.gl.rej['không-có-khóa']||0)+1;continue}
   let why='';if(v===S.en||!String(v).trim())why='giống-nguyên-văn';
   else for(const a of (S.en.match(/[0-9]+|[\u4e00-\u9fff]+/g)||[]))if(!v.includes(a)){why='mất-neo';break}
   if(why){cand.gl=cand.gl||[];cand.gl.push({id:S.id,why});ST.gl.rej[why]=(ST.gl.rej[why]||0)+1;continue}
   const ck=toks(v).some(t=>cvT.has(t))?1:0;S.gv={v,s:'gl',ck};ST.gl.ok++;ck?ST.gl.ckYes++:ST.gl.ckNo++;
   (seenV[v]=seenV[v]||new Set()).add(S.en)}
  for(const S of senses)if(S.gv&&seenV[S.gv.v].size>1){S.gv.du=1;ST.gl.dup=(ST.gl.dup||0)+1}}
 /* E. Cách đọc nhiều âm của Wiktionary: chỉ chọn khi ví dụ có pinyin cho thấy đúng MỘT cách đọc */
 {ST.kkRd=ST.kkRd||{multi:0,fixed:0};const same=(a,b)=>['exact','erhua','sandhi','neutral'].includes(cls(a,b));
  for(const S of senses){if(S.src!=='kk'||!/ \/ /.test(S.rd||''))continue;ST.kkRd.multi++;
   const opts=S.rd.split(/\s*\/\s*/);
   /* biến thể thanh nhẹ/biến điệu: các cách đọc chỉ khác thanh (cùng âm tiết) thì không phải đa âm thật; chọn cách đọc khớp ĐÚNG MỘT cách đọc cấp từ của CC-CEDICT/HSK */
   {const bs=o=>o.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase().replace(/r$/,'');
    if(opts.every(o=>bs(o)===bs(opts[0]))){const m=opts.filter(o=>rec.r.some(r=>r.replace(/\s+/g,'').toLowerCase()===o.replace(/\s+/g,'').toLowerCase()));
     if(m.length===1){S.rdKk=S.rd;S.rd=m[0];S.rv='rr';ST.kkRd.varRes=(ST.kkRd.varRes||0)+1;continue}}}
   const exs=(S.ex||[]).filter(x=>x.py);if(!exs.length)continue;
   const hit=new Set();for(const o of opts){const on=o.replace(/\s+/g,'').toLowerCase();if(exs.some(x=>x.py.replace(/[\s,.!?;:，。！？；：、'"“”‘’]+/g,'').toLowerCase().includes(on)))hit.add(o)}
   if(hit.size===1){S.rdKk=S.rd;S.rd=[...hit][0];S.rv='ex';ST.kkRd.fixed++}}}
 /* Từ loại của từng nghĩa còn 'unk': chỉ gán khi có căn cứ, ghi rõ căn cứ ở S.ps
    g = quy ước định nghĩa CC-CEDICT ('to …' = động từ, 'classifier for' = lượng từ, 'surname' = tên riêng)
    w = từ chỉ có ĐÚNG MỘT từ loại trong danh sách HSK (hd/ud); không áp dụng cho nghĩa tham chiếu (variant of/see …); từ đa âm chỉ áp dụng cho nghĩa mang cách đọc đầu tiên */
 {const reals=rec.pos.map(x=>x.p).filter(x=>x&&x!=='affix'&&x!=='onom');const one=reals.length===1?reals[0]:null;
  const XR=/^((old|erhua|archaic|Taiwan pr\.|also written|also pr\.)\s*)?(variant|form|abbr\.|short for|see|see also|same as|equivalent to|CL:)\b|^(variant|old variant|erhua variant|archaic variant) of\b/i;
  for(const S of senses){if(S.p!=='unk')continue;ST.pos=ST.pos||{g:0,w:0,n:0,left:0,leftMulti:0,leftNone:0};
   const en=S.en||'';let np=null,ps=null,pb=null;
   if(S.src==='ced'){
    const en0=en.replace(/^(\([^)]*\)\s*)+/,'');
    if(/^to [a-z(]/i.test(en0)){np='verb';ps='g';pb='g:gloss-to'}
    else if(/^(classifier|measure word) for\b/i.test(en)){np='classifier';ps='g';pb='g:gloss-classifier'}
    else if(/^(surname|family name|(a )?given name)\b/i.test(en)){np='name';ps='g';pb='g:gloss-name'}}
   if(!np&&S.src==='kk'&&H13.has(h)){const zh=S.zh||'';/* HSK1-3: gloss Wiktionary tự ghi rõ từ loại ở đầu câu (quy ước, không suy đoán) */
    if(/^姓/.test(zh)){np='name';ps='g';pb='g:wd-hsk-gloss'}
    else if(/^量[詞词]|[的之]分[類类][詞词](?:[。\s⇒]|$)/.test(zh)){np='classifier';ps='g';pb='g:wd-hsk-gloss'}
    else if(/^[副][詞词]/.test(zh)){np='adv';ps='g';pb='g:wd-hsk-gloss'}
    else if(/^連詞|^连词/.test(zh)){np='conj';ps='g';pb='g:wd-hsk-gloss'}
    else if(/^助[詞词]/.test(zh)){np='particle';ps='g';pb='g:wd-hsk-gloss'}
    else if(/^[嘆叹][詞词]/.test(zh)){np='intj';ps='g';pb='g:wd-hsk-gloss'}}
   if(!np&&S.src==='ced'&&reals.length>1&&reals.includes('verb')&&!XR.test(en)&&!/^to\b/i.test(en.replace(/^(\([^)]*\)\s*)+/,''))){const rest=reals.filter(x=>x!=='verb'&&x!=='phrase'&&x!=='name'&&x!=='classifier');if(rest.length===1){np=rest[0];ps='n';pb='n:only-non-verb:'+reals.join('+')}}
   /* L4: nghĩa COW chỉ nhận POS HSK khi nhãn WordNet của chính synset cũng tương thích (hai nguồn độc lập cùng đồng ý); nhãn WordNet không phải POS tiếng Trung và không dùng một mình. */
   const WNOK={noun:['noun','pron','name'],verb:['verb'],adj:['adj','num'],adv:['adv']};
   if(!np&&one&&!(S.src==='ced'&&XR.test(en))&&(S.src!=='cow'||(WNOK[S.pe]||[]).includes(one))&&(rec.r.length<2||cls(S.rd||'',rec.r[0])==='exact')){np=one;ps='w';pb='w:single-hsk-pos:'+one+':'+(rec.pos.find(x=>x.p===one)||{s:[]}).s.join('+')+(S.src==='cow'?':wn-compatible':'')}
   if(np){S.p=np;S.ps=ps;S.psBasis=pb;ST.pos[ps]++}else{ST.pos.left++;if(reals.length>1)ST.pos.leftMulti++;else ST.pos.leftNone++}}
  if(reals.length>1)rec.pc=reals}
 /* D2. Nghĩa Việt cho nghĩa COW qua WordNet: lemma WordNet của synset COW khớp (chuỗi nghĩa Anh) đúng MỘT nghĩa CC-CEDICT cùng cách đọc,
    từ loại không mâu thuẫn, nghĩa CC-CEDICT đã có tiếng Việt. Bằng chứng nội dung độc lập (WordNet không dẫn xuất từ CC-CEDICT). */
 {ST.wn=ST.wn||{try:0,ok:0,noSyn:0,none:0,multi:0,posConflict:0,noVi:0};const same=(a,b)=>['exact','erhua','sandhi','neutral'].includes(cls(a,b));const PM={n:'noun',v:'verb',a:'adj',s:'adj',r:'adv'};
  const cedS=senses.filter(S=>S.src==='ced');
  for(const S of senses){if(S.src!=='cow'||(S.gv)||(S.vi&&S.vi.length))continue;ST.wn.try++;const mm=S.id.match(/cow-(\d+)-([a-z])/);const ss=mm&&SSET['cow-'+mm[1]+'-'+mm[2]];if(!ss){ST.wn.noSyn++;continue}
   const L=new Set(ss.l.map(normE));
   const m=cedS.filter(e=>{if(S.rd&&e.rd&&!same(e.rd,S.rd))return false;const n=normE(e.en||'');return L.has(n)||[...L].some(l=>l.length>=5&&n.length>=5&&(wbm(n,l)||wbm(l,n)))});
   if(!m.length){ST.wn.none++;continue}if(m.length>1){ST.wn.multi++;continue}
   const e=m[0];if(e.p!=='unk'&&PM[mm[2]]&&e.p!==PM[mm[2]]&&e.p!=='phrase'){ST.wn.posConflict++;continue}
   const v=(e.vi&&e.vi[0]&&e.vi[0].v)||(e.gv&&e.gv.v);if(!v){ST.wn.noVi++;continue}
   S.gv={v,s:(e.vi&&e.vi.length)?'cvdict':'gl',lm:'wn',via:e.id,ck:(e.vi&&e.vi.length)?1:(e.gv?e.gv.ck:0)};ST.wn.ok++}}
 /* F. Ví dụ HSK_EX: gắn vào nghĩa CHỈ khi xác định được (từ có đúng một nghĩa; hoặc pinyin ví dụ chỉ khớp một cách đọc mà cách đọc đó có đúng một nghĩa;
    hoặc bản dịch Việt của ví dụ chỉ trùng nội dung với đúng một nghĩa). Còn lại vào ứng viên, không coi là ví dụ của nghĩa nào. */
 {ST.hx=ST.hx||{ex:0,single:0,rd:0,vi:0,cand:0,noHead:0};const same=(a,b)=>['exact','erhua','sandhi','neutral'].includes(cls(a,b));
  const XR2=/^((old|erhua|archaic|Taiwan pr\.|also written|also pr\.)\s*)?(variant|form|abbr\.|short for|see|see also|same as|equivalent to|CL:)\b|^(variant|old variant|erhua variant|archaic variant) of\b/i;
  const elig=senses.filter(S=>!(S.src==='ced'&&XR2.test(S.en||'')));const forms=[h,...rec.t];
  for(const x of (HX[h]||[])){ST.hx.ex++;const zh=x[0],py=x[1],vi=x[2];
   if(!forms.some(f=>zh.includes(f))){cand.ex=cand.ex||[];cand.ex.push({zh,why:'không-chứa-từ'});ST.hx.noHead++;continue}
   let tg=null,lk='',lc='';
   if(elig.length===1){tg=elig[0];lk='single'}
   else if(elig.length>1){const pn=String(py||'').replace(/[\s,.!?;:，。！？；：、'"“”‘’]+/g,'').toLowerCase();
    const hit=rec.r.filter(r=>pn.includes(r.replace(/\s+/g,'').toLowerCase()));
    if(hit.length===1){const pool=elig.filter(S=>(S.rd||'').split(/\s*\/\s*/).some(o=>same(o,hit[0])));if(pool.length===1){tg=pool[0];lk='rd'}}
    if(!tg){const et=new Set(toks(vi));const sc=elig.map(S=>{const vv=((S.vi&&S.vi[0]&&S.vi[0].v)||(S.gv&&S.gv.v)||'').replace(/\([^)]*\)/g,' ');const st=toks(vv);return [S,st.filter(t=>et.has(t)).length,st.length]}).sort((a,b)=>b[1]-a[1]);
     if((sc[0][1]>=2||(sc[0][1]===1&&sc[0][2]<=3))&&(sc.length<2||sc[1][1]===0)){tg=sc[0][0];lk='vi';
      /* chấm lại mối ghép theo nội dung: lc='c' chắc (nghĩa Việt có nguồn độc lập CVDICT, ≥2 từ nội dung trùng); 'r' cần xem xét; hạ về ứng viên nếu cách đọc lệch hoặc căn cứ yếu */
      const top=sc[0],cv=!!(tg.vi&&tg.vi.length);
      if(hit.length===1&&tg.rd&&!(tg.rd.split(/\s*\/\s*/).some(o=>same(o,hit[0])))){tg=null;lk='';ST.hx.rejRd=(ST.hx.rejRd||0)+1}
      else if(cv&&top[1]>=2){lc='c'}
      else if(!cv&&top[1]>=3){lc='r'}
      else if(top[1]>=2){lc='r'}
      else{tg=null;lk='';ST.hx.rejWeak=(ST.hx.rejWeak||0)+1}}}}
   if(!tg){cand.ex=cand.ex||[];cand.ex.push({zh,py,vi,why:'chưa-xác-định-nghĩa'});ST.hx.cand++;continue}
   if((tg.ex||[]).some(e=>e.zh===zh)){continue}
   const eo={zh,py,vi,s:'hsx',lk};if(lk==='vi'){eo.lc=lc;ST.hx['vi_'+lc]=(ST.hx['vi_'+lc]||0)+1}
   (tg.ex=tg.ex||[]).push(eo);ST.hx[lk==='single'?'single':lk==='rd'?'rd':'vi']++}}
 /* G. Nội dung do AI tạo (data-sources/ai/*.json, lưu riêng theo lô): chỉ bổ sung chỗ nguồn còn trống; băm đầu vào đổi thì coi là cũ và bỏ */
 {ST.ai=ST.ai||{vi:0,viStale:0,viSkipped:0,pos:0,ex:0,exSkipped:0};
  for(const S of senses){const a=AI_VI[S.id];if(a){if(a.inp!==synHash([S.id,S.zh||'',S.en||''].join('|')))ST.ai.viStale++;else if((S.vi&&S.vi.length)||S.gv)ST.ai.viSkipped++;else{S.av={v:a.v,m:a.m,ss:a.ss};ST.ai.vi++}}
   const r=AI_RD[S.id];if(r&&S.src==='kk'&&/ \/ /.test(S.rd||'')&&S.rd.split(/\s*\/\s*/).includes(r.rd)&&r.inp===synHash([S.id,S.zh||'',S.en||'',S.rd].join('|'))){S.rdKk=S.rd;S.rd=r.rd;S.rv='ai';S.rdm=r.m;ST.ai.rd=(ST.ai.rd||0)+1}
   const b=AI_POS[S.id];if(b&&S.p==='unk'&&((rec.pc&&rec.pc.length)?rec.pc:(rec.pos||[]).map(x=>x.p)).includes(b.p)){S.p=b.p;S.ps='ai';S.pm=b.m;ST.ai.pos++}
   const c=AI_EX[S.id];if(c){for(const x of c.ex||[]){if((S.ex||[]).some(e=>e.zh===x.zh)){ST.ai.exSkipped++;continue}(S.ex=S.ex||[]).push({zh:x.zh,py:x.py,vi:x.vi,s:'ai',m:c.m});ST.ai.ex++}}}}
 rec.s=senses;
 /* thống kê trường */
 if(rec.t.length)ST.field.trad++;if(rds.length)ST.field.py++;if(rec.pos.length)ST.field.pos++;if(rec.pos.some(p=>p.vf))ST.field.posX++;if(rec.cl)ST.field.cl++;
 /* H. Hiệu chỉnh cách đọc 57 từ đa âm (data-sources/overrides/rd-57.json): chỉ đổi S.rd của nghĩa có sẵn, giữ cách đọc cũ ở rdKk/rdCow; chạy SAU các bước suy từ loại */
 {const rk=x=>String(x||'').toLowerCase().replace(/[\s'·-]/g,'');const mg=(OVR.merge||{})[h];
  {const rm=(OVR.readings||{})[h];if(rm&&rec.r.some(x=>rm[x]))rec.r=[...new Set(rec.r.map(x=>rm[x]||x))]}/* đổi tên cách đọc cấp từ (viết liền âm tiết) trước khi gán lại nghĩa */
  for(const S of senses){let to=null,rv='rr';const o=(OVR.sense||{})[S.id];
   if(o&&rk(S.rd)===rk(o.from)){to=o.to;rv=o.rv||'rr'}
   else if(mg){for(const k in mg)if(rk(S.rd)===rk(k)){to=mg[k];break}}
   if(to&&to!==S.rd&&rec.r.includes(to)){const old=S.rd;if(rv==='fix'){S.rdCow=S.rdCow||old;S.rvSrc='rd57'}else{S.rdKk=S.rdKk||old}S.rdPrevSrc=S.rdPrevSrc||(rv==='fix'?'cow':S.src);S.rd=to;S.rv=rv;ST.rdOvr=(ST.rdOvr||0)+1}}}
 /* I. Đợt 2: sửa ex[j].py theo data-sources/overrides/ex-py-dot2.json; chỉ áp khi py hiện tại khớp 'from' */
 {const EO=(OVR2.senses)||{};for(const S of senses){const m=EO[S.id];if(!m||!S.ex)continue;for(const j in m){const e=S.ex[+j];if(e&&e.py===m[j].from&&m[j].to!==e.py){e.py=m[j].to;ST.exPyOvr=(ST.exPyOvr||0)+1}}}}
 /* I2. Đợt 4: khôi phục ví dụ đã ẩn (data-sources/overrides/ex-restore-dot3.json): đổi chữ Hán đã làm sạch và pinyin AI, gắn nhãn chưa xác minh */
 {const RS=(OVR4.items)||[];for(const it of RS){const S=senses.find(x=>x.id===it.sense_id);if(!S||!S.ex)continue;const e=S.ex[it.j];if(e&&e.zh===it.zh_cu){e.zh=it.zh_moi;e.py=it.py_moi;e.ai=it.ai;e.py_cu=it.py_cu;ST.exRestored=(ST.exRestored||0)+1}}}
 /* I3. Đợt 3 (kiểm toán 963): sửa ex[j].py theo data-sources/overrides/ex-py-963.json; chỉ áp khi chữ Hán và pinyin hiện tại khớp; lưu py_cu và nhãn nguồn */
 {const O5=(OVR5.senses)||{};for(const S of senses){const m=O5[S.id];if(!m||!S.ex)continue;for(const j in m){const e=S.ex[+j],it=m[j];if(e&&e.zh===it.zh&&e.py===it.from&&it.to!==e.py){e.py_cu=e.py;e.py=it.to;e.py_src=it.py_src;e.py_status=it.py_status;ST.exPy963=(ST.exPy963||0)+1}}}}
/* I4. Triển khai quyết định cuối (sheet Giao Claude): sửa hoặc bổ sung ex[j].py theo data-sources/overrides/ex-py-giao-claude.json; chỉ áp khi chữ Hán khớp và py đang là giá trị cũ (hoặc trống với bổ sung) */
 {const O6=(OVR6.senses)||{};for(const S of senses){const m=O6[S.id];if(!m||!S.ex)continue;for(const j in m){const e=S.ex[+j],it=m[j];if(!e||e.zh!==it.zh)continue;const cur=e.py;const empty=cur==null||cur==='';if(it.act==='Sửa py'){if(cur!==it.from||it.to===cur)continue;e.py_cu=cur}else{if(!empty||it.to===cur)continue}e.py=it.to;e.py_src=it.py_src;e.py_status=it.py_status;ST.exGiao=(ST.exGiao||0)+1}}}
/* I5. Duyệt 3 liên kết nghĩa (194, 195, 296): chuyển ví dụ từ sense nguồn sang sense đích theo data-sources/overrides/ex-link-3.json; chỉ khi chữ Hán khớp; giữ pinyin/bản dịch/nguồn */
 {const LK=(OVR7.moves)||[];for(const m of LK){const from=senses.find(x=>x.id===m.from_sid),to=senses.find(x=>x.id===m.to_sid);if(!from||!to||!from.ex)continue;const e=from.ex[m.from_j];if(!e||e.zh!==m.zh)continue;from.ex.splice(m.from_j,1);(to.ex=to.ex||[]).push(Object.assign({},e,{link_from:m.from_sid,link_status:m.py_status,link_stt:m.stt}));ST.exLinked=(ST.exLinked||0)+1}}
/* I6. Hậu kiểm 242 pinyin AI: điền pinyin còn trống cho ví dụ theo data-sources/overrides/ex-py-242.json; chỉ khi chữ Hán khớp và py còn trống; lưu nguồn và trạng thái */
 {const O8=(OVR8.senses)||{};for(const S of senses){const m=O8[S.id];if(!m||!S.ex)continue;for(const j in m){const e=S.ex[+j],it=m[j];if(!e||e.zh!==it.zh)continue;const cur=e.py;if(!(cur==null||cur===''))continue;e.py=it.to;e.py_src=it.py_src;e.py_status=it.py_status;ST.ex242=(ST.ex242||0)+1}}}
/* I7. Triển khai 69 Pinyin theo quyết định duyệt (data-sources/overrides/ex-py-69.json): sửa chữ Hán đã duyệt (zh_cu→zh) và điền py còn trống; chỉ khi zh khớp; lưu nguồn và trạng thái */
 {const O9=(OVR9.senses)||{};for(const S of senses){const m=O9[S.id];if(!m||!S.ex)continue;for(const j in m){const e=S.ex[+j],it=m[j];if(!e)continue;if(it.zh_cu&&e.zh===it.zh_cu){e.zh_cu=it.zh_cu;e.zh=it.zh;ST.exHan69=(ST.exHan69||0)+1}if(it.py==null||e.zh!==it.zh)continue;if(!(e.py==null||e.py===''))continue;e.py=it.py;e.py_src=it.py_src;e.py_status=it.py_status;ST.ex69py=(ST.ex69py||0)+1}}}
/* J. Đợt 3: bỏ khỏi SYN các ví dụ ngoài kho Phổ thông (data-sources/overrides/ex-hidden-dot3.json); bản gốc vẫn ở nguồn raw */
 {const HX=OVR3.senses||{};for(const S of senses){const L=HX[S.id];if(!L||!S.ex)continue;const bad=new Set(L.filter(x=>S.ex[x.j]&&S.ex[x.j].zh===x.zh).map(x=>x.j));if(bad.size){S.ex=S.ex.filter((e,j)=>!bad.has(j));ST.exHidden=(ST.exHidden||0)+bad.size}}}
 ST.field.sense+=senses.length;let hv=0,hz=0,hx=0,ps=false;
 for(const s of senses){if(s.zh){ST.field.senseZh++;hz=1}if(s.en){ST.field.senseEn++}if(s.vi){ST.field.senseVi++;hv=1}if(s.ex){ST.field.senseEx++;hx=1;s.ex.forEach(x=>{if(x.py)ST.field.senseExPy++;if(x.trn)ST.field.senseExTrn++})}if(s.p!=='unk')ps=true}
 if(senses.length)ST.wd.withSense++;if(hv)ST.wd.withVi++;if(hz)ST.wd.withZh++;if(hx)ST.wd.withEx++;if(ps)ST.wd.withPOSGroup++;else ST.wd.onlyUnk++;
 /* bất biến */
 const ids=senses.map(s=>s.id);if(new Set(ids).size!==ids.length)ST.viol.push(['dup-sense-id',h]);
 const linkedCids=senses.flatMap(s=>(s.vi||[]).map(v=>v.cid));if(new Set(linkedCids).size!==linkedCids.length)ST.viol.push(['cid-dùng-hai-lần',h]);
 for(const c of cand.cv){if(c.st==='l'&&linkedCids.filter(x=>x===c.cid).length!==1)ST.viol.push(['linked-không-tham-chiếu-1-lần',h,c.cid]);if(c.st!=='l'&&linkedCids.includes(c.cid))ST.viol.push(['ứng-viên-chưa-ghép-lọt-vào-nghĩa',h,c.cid])}
 if(!senses.length)ST.viol.push(['không-có-nghĩa-nào',h]);
 ST.withRec++;
 cand.cv=cand.cv.map(c=>c.st==='l'?{cid:c.cid,st:'l',sid:c.sid}:c);
 const k=synChunk(h);(W[k]=W[k]||{})[h]=rec;(C[k]=C[k]||{})[h]=cand;
}
ST.cv.cand=ST.cv.lines-ST.cv.linked;
/* ---------- kiểm tra kế toán: không mất nghĩa nguồn ---------- */
ST.acct={kkRaw:ST.kk.rawSenses,kkAccounted:ST.kk.main+ST.kk.cand,cowRaw:ST.cow.rawSenses,cowAccounted:ST.cow.m1+ST.cow.restored.A1+ST.cow.restored.A2+ST.cow.restored.SANDHI+ST.cow.cand,cvRaw:ST.cv.lines,cvAccounted:ST.cv.linked+ST.cv.conflict+Object.values(C).reduce((a,o)=>a+Object.values(o).reduce((b,c)=>b+c.cv.filter(x=>x.st==='u').length,0),0)};
/* ---------- L1 sổ nguồn ---------- */
const SRC={
 ced:{n:'CC-CEDICT',tier:'R',kind:'từ điển cộng đồng',lineage:'cc-cedict',lic:'CC BY-SA 4.0',url:'https://cc-cedict.org',note:'Nghĩa tiếng Anh, cách đọc, lượng từ, chữ phồn thể'},
 hsk:{n:'Danh sách HSK 3.0',tier:'G',kind:'danh sách từ HSK 3.0 (hsk-tutor.com)',lineage:'hsk-list',note:'Chỉ dùng cho cách đọc khi CC-CEDICT trống'},
 hv:{n:'Thiều Chửu',tier:'R',kind:'từ điển Hán Việt (theo từng chữ)',lineage:'thieu-chuu',lic:'CC0 (hz-hv.js)',note:'Hán Việt chỉ theo từng chữ, không ghép thành âm của từ'},
 cvdict:{n:'CVDICT',tier:'G',kind:'bản dịch máy/cộng đồng từ CC-CEDICT',lineage:'cc-cedict',lic:'CC BY-SA 4.0',url:'https://github.com/ph0ngp/CVDICT',note:'Nghĩa tiếng Việt; cùng dòng dõi CC-CEDICT nên không tính là xác minh độc lập'},
 cow:{n:'COW 1.1',tier:'G',kind:'Chinese Open Wordnet (có AI rà soát)',lineage:'cow',lic:'xem data-sources/cow/LICENSE',note:'Định nghĩa tiếng Trung'},
 kk:{n:'Wiktionary',tier:'G',kind:'Wiktionary tiếng Trung (Kaikki/wiktextract)',lineage:'wiktionary',lic:'CC BY-SA',url:'https://zh.wiktionary.org',note:'Từ loại theo mục, định nghĩa và ví dụ tiếng Trung'},
 ud:{n:'UD GSD',tier:'G',kind:'treebank',lineage:'ud-gsd',lic:'CC BY-SA 4.0',note:'Từ loại cấp từ'},
 hd:{n:'HanziDrill',tier:'G',kind:'dataset HSK 3.0',lineage:'hanzidrill',root:{pos:'hsk-official'},lic:'xem data-sources',note:'Từ loại cấp từ'},
 gl:{n:'Kho nội bộ · chưa rõ nguồn',tier:'G',kind:'kho dịch nội bộ của app (hsk-gloss-vi.js), không rõ tác giả/phương pháp',lineage:null,note:'Bản dịch theo chuỗi nghĩa Anh của CC-CEDICT; đã đối chiếu hình thức, chưa xác minh nội dung'},
 l4hv2:{n:'Hán Việt khớp 2 nguồn (Thiều Chửu, Unihan) · L4',tier:'G',kind:'nghĩa họ ghép từ cụm "surname" của CC-CEDICT với âm Hán Việt khớp ở 2 nguồn',lineage:null,note:'Âm Hán Việt khớp 2 nguồn; cách viết họ theo thông lệ chưa xác minh. Bản cũ ở trường o'},
 l4hv:{n:'Hán Việt (Thiều Chửu) · L4, chưa xác minh',tier:'G',kind:'nghĩa họ ghép từ cụm "surname" của CC-CEDICT với âm Hán Việt duy nhất của HZ_HV',lineage:null,note:'Giữ bản cũ ở trường o; chưa xác minh cách viết họ theo thông lệ'},
 hsx:{n:'Kho nội bộ · ví dụ',tier:'G',kind:'ví dụ cấp từ của app (hsk-vi.js), không rõ nguồn',lineage:null,note:'Ví dụ có pinyin và tiếng Việt; chỉ gắn vào nghĩa khi có căn cứ'},
 ai:{n:'AI tạo · Chưa xác minh',tier:'AI',kind:'AI (Ollama cục bộ)',lineage:null,note:'Luôn gắn nhãn riêng; không bao giờ là nguồn độc lập'}};
fs.mkdirSync(R+'syn',{recursive:true});
fs.writeFileSync(R+'syn/syn-src.js','/* L1 sổ nguồn — sinh bởi tools/build-syn.js */\nwindow.SYN_SRC='+JSON.stringify(SRC)+';\nwindow.SYN_VER='+JSON.stringify(new Date().toISOString().slice(0,10))+';\n');
let szW=0,szC=0;
for(let k=0;k<16;k++){const a='/* L2 bản ghi từ, chunk '+k+' — sinh bởi tools/build-syn.js */\nObject.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(W[k]||{})+');\n';fs.writeFileSync(R+'syn/syn-w'+k+'.js',a);szW+=a.length;
 const b='/* Kho ứng viên chunk '+k+' — giao diện chính KHÔNG đọc */\nObject.assign(window.SYN_C||(window.SYN_C={}),'+JSON.stringify(C[k]||{})+');\n';fs.writeFileSync(R+'syn/syn-c'+k+'.js',b);szC+=b.length}
/* Từ có trong HSK_D nhưng không có trong danh sách hsk-data.js: cho phép tìm và tra */
const X={};for(const h of H){if(INL.has(h))continue;const rec=W[synChunk(h)][h];const lv=(HDm[h]||[]).map(e=>e.level).find(Boolean)||'';X[h]=[rec.r[0]||'',lv?String(lv):''];}
const PYD_DISP={};for(const w in (OVR.readings||{}))PYD_DISP[w]={...OVR.readings[w]};for(const w in (OVR.merge||{}))PYD_DISP[w]={...(PYD_DISP[w]||{}),...OVR.merge[w]};
fs.writeFileSync(R+'syn/syn-py-display.js','/* Bảng cách đọc đã duyệt cho tiêu đề "Tất cả các nghĩa": từ data-sources/overrides/rd-57.json (readings) — sinh bởi tools/build-syn.js */\nwindow.PY_DISP='+JSON.stringify(PYD_DISP)+';\n');
ST.extra=Object.keys(X).length;ST.extraWithLevel=Object.values(X).filter(x=>x[1]).length;
fs.writeFileSync(R+'syn/syn-extra.js','/* Từ trong HSK_D chưa có trong danh sách hsk-data.js: [pinyin CC-CEDICT, cấp (trống: không có nguồn cấp)] */\nwindow.SYN_X='+JSON.stringify(X)+';\n');
ST.lexPairs=lexPairs;ST.bytes={L2:szW,cand:szC};
fs.writeFileSync(R+'syn/syn-stats.json',JSON.stringify(ST,null,1));
console.log(JSON.stringify(ST,null,1));
