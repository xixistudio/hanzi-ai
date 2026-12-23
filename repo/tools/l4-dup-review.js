#!/usr/bin/env node
/* L4 B13: quét toàn kho tìm nghĩa CC-CEDICT TRÙNG HOÀN TOÀN ở HAI MỤC KHÁC NHAU của cùng một từ (cùng cách đọc, từ loại, tiếng Anh, tiếng Việt) chưa gắn dup.
   Nghĩa lặp hệt trong CÙNG một mục cũng gắn (nội dung hiển thị giống hệt, chỉ khác số thứ tự trong mục). Gắn dup:{of} (không xóa, không đổi id). node tools/l4-dup-review.js [--dry] */
'use strict';
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const ALLOWED=new Set(['id','src','p','rd','en','gv','vi','ps','psBasis','pe','pes','l4','tr','pm','ex','dup']);const C=[];const rows=[];let skipExtra=0,skipSameEntry=0;
const entry=id=>{const m=id.match(/@ced:[^:]*:(\d+):#/);return m?m[1]:null};
for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8'),hd=t.slice(0,t.indexOf('\n')+1);const j=JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]);let dirty=false;
 for(const h in j){const m=new Map();for(const s of j[h].s){if(s.src!=='ced'||s.dup)continue;const v=JSON.stringify(s.gv||s.vi||null);if(v==='null')continue;const key=[s.rd,s.p,s.en,v].join('|');
   if(!m.has(key)){m.set(key,s);continue}const keep=m.get(key);const same=entry(keep.id)===entry(s.id);
   if(Object.keys(s).some(x=>!ALLOWED.has(x))){skipExtra++;continue}
   const id='l4c-b13-dup-'+s.id;s.dup={of:keep.id,basis:same?'cùng cách đọc, từ loại, tiếng Anh, tiếng Việt; cùng mục CC-CEDICT ghi lặp hệt':'cùng cách đọc, từ loại, tiếng Anh, tiếng Việt; hai mục CC-CEDICT khác nhau'};s.l4=[...new Set([...(s.l4||[]),id])];dirty=true;
   C.push({cand_id:id,kind:'dedupe_display',headword:h,keep_sense_id:keep.id,duplicate_sense_ids:[s.id],shared:{rd:s.rd,p:s.p,en:s.en}})}}
 if(dirty&&!DRY)fs.writeFileSync(f,hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n')}
console.log(JSON.stringify({new_dup:C.length,skipSameEntry,skipExtra}),C.map(c=>c.headword+':'+c.shared.en).join(' | '));
if(!DRY){const LF=R+'data-sources/l4/applied-log.json',L=JSON.parse(fs.readFileSync(LF,'utf8'));L.b13=L.b13||{};const CF=R+'data-sources/l4/l4-candidates-b13-dup.json',old=fs.existsSync(CF)?JSON.parse(fs.readFileSync(CF,'utf8')):[],all=[...old,...C.filter(c=>!old.some(o=>o.cand_id===c.cand_id))];L.b13.dup_review={newCandidates:all.map(c=>c.cand_id)};fs.writeFileSync(LF,JSON.stringify(L,null,1));fs.writeFileSync(CF,JSON.stringify(all,null,1))}
