#!/usr/bin/env node
/* Giai đoạn 2 (đợt 2A-1 + kiểm tra âm đọc): chỉ áp quy tắc có bằng chứng, KHÔNG xóa gì, ghi trước/sau vào data-sources/p2/applied-log.json. Chạy lại an toàn.
   P2-V  nghĩa Việt theo LOẠI TRỪ: nghĩa CC-CEDICT là nghĩa DUY NHẤT (không dup, không tham chiếu "variant of/see/abbr…") của (từ, cách đọc, so sánh cả thanh điệu);
         nghĩa chưa có vi và gv (nếu có) là ck:0; các dòng CVDICT chưa ghép (kho ứng viên syn-c*.js, st:'u') cùng từ, cùng cách đọc → vi:[{v,s:'cvdict',cid,lk:'x'}].
         gv giữ nguyên (hai nguồn cùng hiện). Không đụng nghĩa có nhiều khả năng ghép.
   (Âm đọc lệch: đã đối chiếu kaikki-dict.js, đó là khác biệt quy ước ghi thanh nhẹ giữa Wiktionary và CC-CEDICT, hoặc cách đọc riêng của nghĩa; KHÔNG sửa tự động vì không chứng minh được cùng một cách đọc.)
   node tools/apply-p2.js [--dry] */
'use strict';
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const LOGF=R+'data-sources/p2/applied-log.json';const LOG=fs.existsSync(LOGF)?JSON.parse(fs.readFileSync(LOGF,'utf8')):{applied:{},skipped:{},stats:{}};
const chunks=[];for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8'),hd=t.slice(0,t.indexOf('\n')+1);const j=JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]);if(hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n'!==t)throw new Error('khong tai tao dung '+f);chunks.push({f,hd,j,dirty:false})}
const CAND={};for(let k=0;k<16;k++){const t=fs.readFileSync(R+'syn/syn-c'+k+'.js','utf8');Object.assign(CAND,JSON.parse(t.match(/Object\.assign\(window\.SYN_C\|\|\(window\.SYN_C=\{\}\),(\{[\s\S]*\})\);\s*$/)[1]))}
const TONE={ā:['a',1],á:['a',2],ǎ:['a',3],à:['a',4],ē:['e',1],é:['e',2],ě:['e',3],è:['e',4],ī:['i',1],í:['i',2],ǐ:['i',3],ì:['i',4],ō:['o',1],ó:['o',2],ǒ:['o',3],ò:['o',4],ū:['u',1],ú:['u',2],ǔ:['u',3],ù:['u',4],ǖ:['u',1],ǘ:['u',2],ǚ:['u',3],ǜ:['u',4],ü:['u',0],ń:['n',2],ň:['n',3],ǹ:['n',4],ḿ:['m',2]};
const sb=s=>[...s].map(c=>TONE[c]?TONE[c][0]:c).join('');const tn=s=>{for(const c of s)if(TONE[c]&&TONE[c][1])return TONE[c][1];return 5};
const prep=x=>String(x||'').normalize('NFC').toLowerCase().replace(/[’'·\-\s]+/g,' ').trim();
const INV=new Set(['a','o','e','er','n','ng','m','r']);for(const c of chunks)for(const h in c.j)for(const r of c.j[h].r||[]){if(!/ /.test(r.trim()))continue;prep(r).split(' ').forEach(t=>{if(t.length<=6&&/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹḿ]+$/.test(t))INV.add(sb(t))})}
const seg=w=>{const n=w.length,memo={};const go=i=>{if(i===n)return[];if(i in memo)return memo[i];let res=null;for(let j=Math.min(n,i+6);j>i;j--){if(INV.has(sb(w.slice(i,j)))){const r=go(j);if(r){res=[w.slice(i,j),...r];break}}}return memo[i]=res};return go(0)};
const sylls=x=>{const o=[];for(const t of prep(x).split(' ')){if(!t)continue;const s=seg(t);if(!s)return null;o.push(...s)}return o.length?o:null};
const key=x=>{const s=sylls(x);return s&&s.map(y=>sb(y)+tn(y)).join(' ')};
const cvKey=x=>{const t=String(x||'').toLowerCase().replace(/u:/g,'u').split(/\s+/).filter(Boolean);const o=[];for(const y of t){const m=y.match(/^([a-z]+)([1-5])?$/);if(!m)return null;o.push(m[1]+(m[2]||5))}return o.length?o.join(' '):null};
const XREF=/^(variant of|old variant of|erhua variant|also (pr\.|written)|see |abbr\.|Taiwan pr\.|used in|surname|CL:)/i;
const hasSomeVi=s=>(s.vi&&s.vi.length)||s.av;
const tag=(s,id)=>{s.l4=[...new Set([...(s.l4||[]),id])]};
const N={};const bump=k=>N[k]=(N[k]||0)+1;let seq=Object.keys(LOG.applied).length;
/* P2-R: biến thể thanh nhẹ + biến điệu */
const sandhiOK=(h,A,B)=>{ /* A: dạng nghĩa, B: dạng cấp từ — mỗi âm tiết cùng chữ cái; khác thanh chỉ khi một bên thanh nhẹ, hoặc biến điệu 一/不, hoặc 3+3 */
 if(A.length!==B.length)return false;const hasYi=/一/.test(h),hasBu=/不/.test(h);
 for(let i=0;i<A.length;i++){if(sb(A[i])!==sb(B[i]))return false;const a=tn(A[i]),b=tn(B[i]);if(a===b)continue;
  if(a===5||b===5)continue;
  if(sb(A[i])==='yi'&&hasYi&&[1,2,4].includes(a)&&[1,2,4].includes(b))continue;
  if(sb(A[i])==='bu'&&hasBu&&[2,4].includes(a)&&[2,4].includes(b))continue;
  if(((a===2&&b===3)||(a===3&&b===2))&&i+1<A.length&&tn(A[i+1])===3&&tn(B[i+1])===3)continue;
  return false}return true};
const nk=x=>String(x||'').normalize('NFC').toLowerCase().replace(/[\s'’·\-]/g,'');
for(const c of chunks)for(const h in c.j){const rec=c.j[h];
 /* ---- P2-V ---- */
 const ced=rec.s.filter(s=>s.src==='ced'&&!s.dup&&!XREF.test(s.en||''));
 const cd=CAND[h];
 if(cd)for(const s of ced){
  const sk=key(s.rd);if(!sk){bump('V:skip:rd-khong-tach-duoc');continue}
  if(hasSomeVi(s)){continue}
  if(s.gv&&s.gv.ck!==0){continue}
  const same=ced.filter(x=>key(x.rd)===sk);if(same.length!==1){bump('V:skip:nhieu-nghia-cung-cach-doc');continue}
  const lines=(cd.cv||[]).filter(x=>x.st==='u'&&x.t&&cvKey(x.rd)===sk);
  if(!lines.length){bump('V:skip:khong-co-dong-CVDICT-chua-ghep');continue}
  const cid='p2v-'+String(++seq).padStart(4,'0');
  if(LOG.applied[s.id+'|vi']){seq--;bump('V:already');continue}
  const vi=lines.map(x=>({v:x.t,s:'cvdict',cid:x.cid,lk:'x'}));
  LOG.applied[s.id+'|vi']={id:cid,type:'vi-loai-tru',headword:h,sense:s.id,reading:s.rd,en:s.en,gv_before:s.gv?{v:s.gv.v,ck:s.gv.ck}:null,after:vi.map(x=>x.v),cids:lines.map(x=>x.cid)};
  s.vi=vi;tag(s,cid);c.dirty=true;bump('V:ok'+(s.gv?':co-gv-ck0':':khong-gv'))}
 }
console.log(JSON.stringify(N));LOG.stats=N;
if(!DRY){for(const c of chunks)if(c.dirty)fs.writeFileSync(c.f,c.hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(c.j)+');\n');fs.mkdirSync(R+'data-sources/p2',{recursive:true});fs.writeFileSync(LOGF,JSON.stringify(LOG,null,1))}
