#!/usr/bin/env node
/* L4 B14: thêm nguồn thứ ba cho nghĩa "họ": data-sources/hanviet-pinyin/hanviet.csv (âm Hán Việt THEO pinyin, MIT).
   Với chữ đơn có nghĩa CC-CEDICT "surname X": P = âm Hán Việt ứng với ĐÚNG cách đọc họ (kể cả cách đọc riêng như 单 shàn).
   l4hv2 khi P ∩ (Thiều Chửu ∪ Unihan) có đúng 1 âm và P có đúng 1 âm. Sửa nghĩa họ chỉ khi gloss hiện tại (gv nội bộ 'gl' hoặc l4hv) khác âm đó.
   Vẫn KHÔNG xác minh cách viết họ theo thông lệ (không có nguồn). node tools/l4-hv-review2.js [--dry] */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const ctx=vm.createContext({});ctx.window=ctx;for(const f of ['hz-hv.js','hz-unihan.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),ctx);const HV=ctx.HZ_HV,UN=ctx.HZ_UNI;
const TONES=['\u0300','\u0301','\u0303','\u0309','\u0323'];
const nrm=x=>{const d=String(x).normalize('NFD').toLowerCase();const t=[...d].filter(c=>TONES.includes(c)).join('');const b=[...d].filter(c=>!TONES.includes(c)).join('').normalize('NFC').replace(/y/g,'i');return b+'|'+t};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const py2num=p=>{const d=String(p).normalize('NFD').toLowerCase();let tone=5;const o=[];for(const c of d){if(c==='\u0304')tone=1;else if(c==='\u0301')tone=2;else if(c==='\u030c')tone=3;else if(c==='\u0300')tone=4;else if(/[\u0300-\u036f]/.test(c)){}else o.push(c)}return o.join('').replace(/ü|u:/g,'v')+tone};
/* csv: char,"['hv', ...]",pinyin */
const CSV={};for(const l of fs.readFileSync(R+'data-sources/hanviet-pinyin/hanviet.csv','utf8').split('\n').slice(1)){const m=l.match(/^(.),\"?\[(.*?)\]\"?,(.*)$/);if(!m)continue;const hv=[...m[2].matchAll(/'([^']+)'/g)].map(x=>x[1]);const py=m[3].trim().replace(/u:/g,'v').replace(/ü/g,'v');((CSV[m[1]]=CSV[m[1]]||{})[py]=(CSV[m[1]][py]||[])).push(...hv)}
const chunks=[];for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8'),hd=t.slice(0,t.indexOf('\n')+1);chunks.push({f,hd,j:JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]),dirty:false})}
const N={checked:0,no_csv:0,upgraded:0,fixed:0,conflict_keep:0,already_ok:0,no_single_agree:0,other_src:0};const NEW=[];const LEFT=[];
for(const c of chunks)for(const h in c.j){if([...h].length!==1)continue;const rec=c.j[h];
 for(const s of rec.s){if(!(s.src==='ced'&&s.p==='name'&&/^surname\b/i.test(s.en||'')&&s.gv))continue;N.checked++;
  const forms=[h,...(rec.t||[])];const key=py2num(s.rd||'');const look=f=>((CSV[f]||{})[key])||((CSV[f]||{})['*'])||[];const P=[...new Set(forms.flatMap(look).map(nrm))];
  if(!P.length){N.no_csv++;LEFT.push([h,s.rd,s.gv.v,'khong-co-trong-csv-theo-pinyin']);continue}
  const h1=(HV[h]||[]).map(nrm),h2=((UN[h]||{}).vn||[]).map(nrm);const S=P.filter(x=>h1.includes(x));/* phải khớp Thiều Chửu (từ điển Hán Việt); Unihan chứa cả âm Nôm nên không dùng một mình */
  const orig=forms.flatMap(look).find(x=>nrm(x)===S[0]);
  const cur=s.gv.v.replace(/^họ\s+/i,'').trim();const lvl=s.gv.s;if(!cur||cur===s.gv.v.trim()){N.other_src++;continue}
  if(S.length!==1){N.no_single_agree++;LEFT.push([h,s.rd,s.gv.v,'P='+P.join(',')+';S='+S.length]);continue}
  const target='họ '+cap(orig);
  if(nrm(cur)===S[0]){if(lvl==='l4hv'){s.gv.s='l4hv2';s.l4=[...new Set([...(s.l4||[]),'l4c-b14-hv-up-'+h])];c.dirty=true;N.upgraded++}else N.already_ok++;continue}
  if(!(lvl==='gl'||lvl==='l4hv')){N.other_src++;continue}
  if([...h1,...h2,...P].includes(nrm(cur))){N.conflict_keep++;LEFT.push([h,s.rd,s.gv.v,'gloss-cu-la-am-HV-khac-cua-chinh-chu-nay;giu']);continue}
  const id='l4c-b14-hv-'+h+'-'+s.id.split(':').slice(1,3).join('').replace(/\W/g,'');const old=s.gv.o?s.gv:s.gv;
  NEW.push({cand_id:id,kind:'surname_vi',headword:h,sense_id:s.id,old:s.gv,new:target,evidence:{surname_basis:'CC-CEDICT "'+s.en+'" cách đọc '+s.rd,hv_by_pinyin:forms.map(look).filter(a=>a.length)[0],hv_thieu_chuu:HV[h],hv_unihan:(UN[h]||{}).vn,agreed:orig}});
  const o=s.gv.o?s.gv.o:{...s.gv};s.gv={v:target,s:'l4hv2',ck:0,o};s.l4=[...new Set([...(s.l4||[]),id])];c.dirty=true;N.fixed++}}
console.log(JSON.stringify(N));console.log('con lai:',JSON.stringify(LEFT).slice(0,1500));console.log('moi:',NEW.map(x=>x.headword+':'+x.old.v+'→'+x.new).join(' | '));
if(!DRY){for(const c of chunks)if(c.dirty)fs.writeFileSync(c.f,c.hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(c.j)+');\n');
 const LF=R+'data-sources/l4/applied-log.json',L=JSON.parse(fs.readFileSync(LF,'utf8'));L.b14=L.b14||{};L.b14.hv_review2={counts:N,newCandidates:NEW.map(x=>x.cand_id),upgraded:N.upgraded};fs.writeFileSync(LF,JSON.stringify(L,null,1));
 const CF=R+'data-sources/l4/l4-candidates-b14-hv.json';fs.writeFileSync(CF,JSON.stringify(NEW,null,1))}
