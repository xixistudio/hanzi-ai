#!/usr/bin/env node
/* L4 B13: rà soát nghĩa "họ" bằng HAI nguồn âm Hán Việt độc lập: HZ_HV (Thiều Chửu) và HZ_UNI.vn (Unihan kVietnamese).
   Mức: l4hv2 = âm Hán Việt khớp đúng 1 giá trị ở cả hai nguồn, cách đọc họ là cách đọc thường của chữ; l4hv = chỉ một nguồn / họ đọc riêng / hai nguồn không khớp.
   Cả hai mức đều CHƯA xác minh cách viết họ theo thông lệ (không có nguồn riêng về cách viết họ). Nghĩa "họ" sai (không phải âm Hán Việt nào của chữ) mà 2 nguồn khớp được sửa; bản cũ giữ ở gv.o. node tools/l4-hv-review.js [--dry] */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const ctx=vm.createContext({});ctx.window=ctx;for(const f of ['hz-hv.js','hz-unihan.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),ctx);
const HV=ctx.HZ_HV,UN=ctx.HZ_UNI;
const strip=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ü/g,'v').replace(/[0-9\s]/g,'').toLowerCase();
const TONES=['\u0300','\u0301','\u0303','\u0309','\u0323'];
const nrm=x=>{const d=String(x).normalize('NFD').toLowerCase();const t=[...d].filter(c=>TONES.includes(c)).join('');const b=[...d].filter(c=>!TONES.includes(c)).join('').normalize('NFC').replace(/y/g,'i');return b+'|'+t};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const chunks=[];for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8'),hd=t.slice(0,t.indexOf('\n')+1);chunks.push({f,hd,j:JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]),dirty:false})}
const LOGF=R+'data-sources/l4/applied-log.json',LOG=JSON.parse(fs.readFileSync(LOGF,'utf8'));LOG.b13=LOG.b13||{};
const NEWC=[];const N={upgraded_hv2:0,kept_hv1:0,special_kept:0,new_fixed:0,skipped_not_wrong:0,skipped_no_agree:0,skipped_special:0,skipped_other_src:0};const rows=[];
for(const c of chunks)for(const h in c.j){if([...h].length!==1)continue;const rec=c.j[h];
 for(const s of rec.s){if(!(s.src==='ced'&&s.p==='name'&&/^surname\b/i.test(s.en||'')))continue;
  const others=new Set(rec.s.filter(x=>x!==s&&x.src==='ced'&&x.p!=='name').map(x=>strip(x.rd||'')));const special=!others.has(strip(s.rd||''));
  const h1=(HV[h]||[]).map(nrm),h2=((UN[h]||{}).vn||[]).map(nrm);const inter=[...new Set(h1.filter(x=>h2.includes(x)))];
  const hvOrig=(HV[h]||[]).find(x=>nrm(x)===inter[0]);const agree=inter.length===1&&!special?hvOrig:null;
  if(s.gv&&s.gv.s==='l4hv'||s.gv&&s.gv.s==='l4hv2'){
   if(agree&&s.gv.s==='l4hv'){s.gv.s='l4hv2';c.dirty=true;N.upgraded_hv2++}else if(s.gv.s==='l4hv'){special?N.special_kept++:N.kept_hv1++}
   rows.push({h,level:s.gv.s,v:s.gv.v});continue}
  /* chưa do L4 sửa: chỉ sửa khi gloss hiện tại là gv nội bộ 'gl' và KHÔNG phải âm Hán Việt nào của chữ */
  if(!(s.gv&&s.gv.s==='gl')){N.skipped_other_src++;continue}
  const cur=s.gv.v.replace(/^họ\s+/i,'').trim();if(!cur||cur===s.gv.v.trim()){N.skipped_not_wrong++;continue}/* gloss chỉ là "họ" (chữ 姓 tự nghĩa là họ): không phải tên họ cụ thể */if([...h1,...h2].includes(nrm(cur))){N.skipped_not_wrong++;continue}
  if(special){N.skipped_special++;continue}if(!agree){N.skipped_no_agree++;continue}
  const id='l4c-b13-'+h+'-'+s.id.split(':').slice(1,3).join('').replace(/\W/g,'');const nv='họ '+cap(agree);
  NEWC.push({cand_id:id,kind:'surname_vi',headword:h,sense_id:s.id,old:s.gv,new:nv,evidence:{surname_basis:'CC-CEDICT "'+s.en+'" cùng cách đọc '+s.rd,hv_thieu_chuu:HV[h],hv_unihan:(UN[h]||{}).vn,agreed:agree,old_not_hv:true}});
  s.gv={v:nv,s:'l4hv2',ck:0,o:{...s.gv}};s.l4=[...new Set([...(s.l4||[]),id])];c.dirty=true;N.new_fixed++;rows.push({h,level:'l4hv2',v:nv,new:true})}}
console.log(JSON.stringify(N));
if(!DRY){for(const c of chunks)if(c.dirty)fs.writeFileSync(c.f,c.hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(c.j)+');\n');
 LOG.b13.hv_review={counts:N,newCandidates:NEWC.map(x=>x.cand_id)};fs.writeFileSync(LOGF,JSON.stringify(LOG,null,1));fs.writeFileSync(R+'data-sources/l4/l4-candidates-b13-hv.json',JSON.stringify(NEWC,null,1));
 const sp=R+'syn/syn-src.js';let t=fs.readFileSync(sp,'utf8');const m=t.match(/window\.SYN_SRC=(\{.*\});\n/);const j=JSON.parse(m[1]);
 j.l4hv2={n:'Hán Việt khớp 2 nguồn (Thiều Chửu, Unihan) · L4',tier:'G',kind:'nghĩa họ ghép từ cụm "surname" của CC-CEDICT với âm Hán Việt khớp ở 2 nguồn',lineage:null,note:'Âm Hán Việt khớp 2 nguồn; cách viết họ theo thông lệ chưa xác minh. Bản cũ ở trường o'};
 fs.writeFileSync(sp,t.slice(0,m.index+'window.SYN_SRC='.length)+JSON.stringify(j)+t.slice(m.index+'window.SYN_SRC='.length+m[1].length))}
