#!/usr/bin/env node
/* L4: áp các Candidate đủ căn cứ (data-sources/l4/l4-candidates-verified.json) lên kho nền, KHÔNG xóa gì:
   - dedupe_display  → nghĩa trùng nhận dup:{of,...}; hai nghĩa và id vẫn còn (chỉnh sửa người dùng gắn theo id không mất)
   - surname_vi      → gv thay bằng "họ <Hán Việt>", giữ bản cũ ở gv.o (chỉ khi cũ là gv nội bộ 'gl'; dòng CVDICT nguyên văn không đụng)
   - pos_name_from_def → nghĩa Wiktionary 姓氏 có p:'unk' nhận p:'name' (ps 'g', 2 nguồn độc lập)
   - vi_dedupe_segment → hsk-vi.js bỏ đoạn lặp y hệt (bản cũ ghi ở nhật ký)
   - reading_confirm → rv:'wn', bỏ ru
   - vi_from_cvdict_loan → vi:[{v,s:'cvdict',cid,lk:'a'}]
   Mọi thay đổi ghi vào data-sources/l4/applied-log.json (trước/sau). Chạy lại an toàn. node tools/apply-l4-candidates.js [--dry] */
'use strict';
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const C=JSON.parse(fs.readFileSync(R+'data-sources/l4/l4-candidates-verified.json','utf8'));
const LOGF=R+'data-sources/l4/applied-log.json';const LOG=fs.existsSync(LOGF)?JSON.parse(fs.readFileSync(LOGF,'utf8')):{applied:{},skipped:{}};
const chunks=[];for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8'),hd=t.slice(0,t.indexOf('\n')+1);const j=JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]);chunks.push({f,hd,j,dirty:false})}
const find=h=>{for(const c of chunks)if(c.j[h])return c;return null};
const sense=(h,id)=>{const c=find(h);return c?{c,s:c.j[h].s.find(x=>x.id===id),rec:c.j[h]}:{}};
let hvi=fs.readFileSync(R+'hsk-vi.js','utf8'),hviDirty=false;
const N={};const bump=k=>N[k]=(N[k]||0)+1;const skip=(c,why)=>{LOG.skipped[c.cand_id]=why;bump('skip:'+c.kind+':'+why)};
const done=(c,rec)=>{LOG.applied[c.cand_id]=rec;bump('ok:'+c.kind)};const tag=(s,id)=>{s.l4=[...new Set([...(s.l4||[]),id])]};
const posGroup={};
for(const c of C){if(LOG.applied[c.cand_id]){bump('already');continue}const d=c.data;
 if(c.kind==='dedupe_display'){const k=sense(d.headword,d.keep_sense_id);if(!k.s){skip(c,'keep-missing');continue}
  const ok=[];for(const id of d.duplicate_sense_ids){const x=sense(d.headword,id).s;if(!x){skip(c,'dup-missing');continue}
   const same=['rd','p','en'].every(f=>x[f]===k.s[f])&&JSON.stringify(x.gv||x.vi||null)===JSON.stringify(k.s.gv||k.s.vi||null);
   const extra=Object.keys(x).filter(f=>!['id','src','p','rd','en','gv','vi','ps','psBasis','pe','pes','l4','tr','pm'].includes(f));
   if(!same||extra.length){skip(c,'khong-giong-hoan-toan:'+extra.join(','));continue}ok.push(x)}
  if(ok.length!==d.duplicate_sense_ids.length)continue;
  const before=ok.map(x=>x.dup||null);ok.forEach(x=>{x.dup={of:d.keep_sense_id,basis:'cùng cách đọc, từ loại, tiếng Anh, tiếng Việt; hai mục CC-CEDICT khác nhau'};tag(x,c.cand_id)});find(d.headword).dirty=true;done(c,{type:'dup',ids:d.duplicate_sense_ids,before})}
 else if(c.kind==='surname_vi'){const r=d.replaces,k=sense(d.headword,r.sense_id);if(!k.s){skip(c,'sense-missing');continue}
  if(!(k.s.gv&&k.s.gv.v===r.current_vi&&k.s.gv.s==='gl')){skip(c,k.s.vi&&k.s.vi.length?'nguon-cvdict-nguyen-van':'khong-con-khop');continue}
  const o=k.s.gv;k.s.gv={v:d.gloss_vi,s:'l4hv',ck:0,o:{...o}};tag(k.s,c.cand_id);k.c.dirty=true;done(c,{type:'surname',id:r.sense_id,before:o,after:d.gloss_vi})}
 else if(c.kind==='pos_name_from_def'){let n=0;for(const id of d.for_sense_ids){const h=d.headword;const k=sense(h,id);
   if(!k||!k.s){continue}if(k.s.p!=='unk'||k.s.src!=='kk'){continue}k.s.p='name';k.s.ps='g';k.s.psBasis='g:wd-surname+ced-surname';tag(k.s,c.cand_id);k.c.dirty=true;n++}
  if(n===d.for_sense_ids.length)done(c,{type:'pos_name',ids:d.for_sense_ids});else skip(c,'sense-khong-hop-le:'+n+'/'+d.for_sense_ids.length)}
 else if(c.kind==='vi_dedupe_segment'){const a='"'+d.headword+'":"'+d.before+'"',b='"'+d.headword+'":"'+d.after+'"';const cnt=hvi.split(a).length-1;
  if(cnt!==1){skip(c,'hsk-vi-khong-khop:'+cnt);continue}hvi=hvi.replace(a,b);hviDirty=true;done(c,{type:'hsk-vi',before:d.before,after:d.after})}
 else if(c.kind==='reading_confirm'){const m=d.sense_id.match(/^cow-/);const h=d.headword;const k=sense(h,d.sense_id);if(!k.s||k.s.rd!==d.reading||!k.s.ru){skip(c,'khong-con-khop');continue}
  const l=sense(h,c.evidence.linked_ced_sense).s;if(!l||(l.rd||'').replace(/\s/g,'')!==d.reading.replace(/\s/g,'')){skip(c,'ced-khong-khop');continue}
  delete k.s.ru;k.s.rv='wn';tag(k.s,c.cand_id);k.c.dirty=true;done(c,{type:'rv',id:d.sense_id,before:{ru:1}})}
 else if(c.kind==='vi_from_cvdict_loan'){const k=sense(d.headword,d.sense_id);if(!k.s){skip(c,'sense-missing');continue}if(k.s.gv||(k.s.vi&&k.s.vi.length)){skip(c,'da-co-nghia-viet');continue}
  k.s.vi=[{v:d.gloss_vi,s:'cvdict',cid:c.evidence.cvdict_candidate,lk:'a'}];tag(k.s,c.cand_id);k.c.dirty=true;done(c,{type:'vi-loan',id:d.sense_id})}}
console.log(JSON.stringify(N));
if(!DRY){for(const c of chunks)if(c.dirty)fs.writeFileSync(c.f,c.hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(c.j)+');\n');if(hviDirty)fs.writeFileSync(R+'hsk-vi.js',hvi);fs.writeFileSync(LOGF,JSON.stringify(LOG,null,1))}
