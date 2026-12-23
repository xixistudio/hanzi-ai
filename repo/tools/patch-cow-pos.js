#!/usr/bin/env node
/* L4: áp quy tắc POS COW mới lên syn/syn-w*.js ĐÃ SINH, khi chưa dựng lại được (thiếu cow-synsets.json, m0-restore-decisions.json, reading-audit.json).
   Quy tắc giống hệt tools/build-syn.js (L4): nghĩa COW p='unk', giữ nhãn WordNet ở pe/pes; sau đó chỉ áp quy tắc 'w' (từ có đúng MỘT từ loại HSK, cách đọc đầu/đúng).
   Không đụng nghĩa nguồn khác, không đụng trường nào khác của nghĩa COW. Chạy lại an toàn (idempotent). Chạy: node tools/patch-cow-pos.js [--dry] */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..')+'/',DRY=process.argv.includes('--dry');
const src=fs.readFileSync(R+'tools/build-syn.js','utf8');
/* lấy nguyên hàm parse/sig/cls từ build để không viết lại logic */
const a=src.indexOf('function parse(');const b=src.indexOf('function cls(');const e=src.indexOf('\n',src.indexOf('return sandhi',b));
const ctx=vm.createContext({});vm.runInContext(src.slice(a,e)+'\nthis.cls=cls;',ctx);const cls=ctx.cls;
const CW2={n:'noun',v:'verb',a:'adj',s:'adj',r:'adv'};
const S={chunks:0,cow:0,toUnk:0,w:0,same:0,diff:0,multi:0,none:0,rdMiss:0,already:0,byOld:{}};const SAMPLE=[];
for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8');const hd=t.slice(0,t.indexOf('\n')+1);
 const m=t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/);const j=JSON.parse(m[1]);
 if(hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n'!==t)throw new Error('khong tai tao dung '+f);
 for(const h in j){const rec=j[h];const reals=(rec.pos||[]).map(x=>x.p).filter(x=>x&&x!=='affix'&&x!=='onom');const one=reals.length===1?reals[0]:null;
  rec.s=rec.s.map(s=>{if(s.src!=='cow')return s;S.cow++;
   if(s.pes==='wordnet-en'){S.already++;return s}           /* đã áp */
   const mm=s.id.match(/^cow-\d+-([a-z])-/);const letter=mm&&mm[1];const wn=CW2[letter];
   if(!wn||s.p!==wn||s.ps)throw new Error('nghia COW la: '+s.id+' p='+s.p+' ps='+s.ps);
   const o={};for(const key of Object.keys(s)){if(key==='p'){o.p='unk';o.pe=wn;o.pes='wordnet-en'}else o[key]=s[key]}S.toUnk++;S.byOld[s.p]=(S.byOld[s.p]||0)+1;
   const WNOK={noun:['noun','pron','name'],verb:['verb'],adj:['adj','num'],adv:['adv']};
   if(one&&(WNOK[wn]||[]).includes(one)&&((rec.r||[]).length<2||cls(s.rd||'',rec.r[0])==='exact')){o.p=one;o.ps='w';o.psBasis='w:single-hsk-pos:'+one+':'+(rec.pos.find(x=>x.p===one)||{s:[]}).s.join('+')+':wn-compatible';S.w++;if(one===wn)S.same++;else{S.diff++;if(SAMPLE.length<12)SAMPLE.push([h,s.id,wn,one])}}
   else{if(reals.length>1)S.multi++;else if(!reals.length)S.none++;else if(one&&!(WNOK[wn]||[]).includes(one))S.wnConflict=(S.wnConflict||0)+1;else S.rdMiss++}
   return o})}
 S.chunks++;if(!DRY)fs.writeFileSync(f,hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n')}
const st=JSON.parse(fs.readFileSync(R+'syn/syn-stats.json','utf8'));st.cowPosRuleL4={rule:'COW p=unk; nhãn WordNet ở pe/pes; chỉ quy tắc w (một POS HSK) và nhãn WordNet tương thích',cowSenses:S.cow,toUnk:S.toUnk,assignedW:S.w,wSameAsOld:S.same,wDiffFromOld:S.diff,unkMultiPos:S.multi,unkNoHskPos:S.none,unkReadingNotExact:S.rdMiss,unkWnConflict:S.wnConflict||0,alreadyPatched:S.already,note:'áp bằng tools/patch-cow-pos.js, không dựng lại'};
if(!DRY&&S.toUnk)fs.writeFileSync(R+'syn/syn-stats.json',JSON.stringify(st,null,1));
console.log(JSON.stringify(S),DRY?'(dry)':'');console.log(JSON.stringify(SAMPLE));
