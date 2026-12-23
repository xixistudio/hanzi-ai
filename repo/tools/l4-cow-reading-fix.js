#!/usr/bin/env node
/* L4 B14: sửa cách đọc 2 nghĩa COW có bằng chứng độc lập (CC-CEDICT theo từng cách đọc):
   还 cow-80001595-v-w6941 "trả lại": hái→huán (CC-CEDICT huán "to pay back/return"; hái chỉ có still/also/even…)
   落 cow-01972298-v-w20794 "rơi tự do do trọng lực": là→luò (CC-CEDICT luò "to fall or drop"; là chỉ có leave out/behind/lag)
   Giữ cách đọc cũ ở rdo, rv='fix', bỏ ru. Pinyin AI của ví dụ KHÔNG dùng làm căn cứ. Idempotent. */
const fs=require('fs'),R=__dirname+'/../';
const FIX=[{h:'还',id:'cow-80001595-v-w6941',from:'hái',to:'Huán',need:/return|pay back/i,ced:'huán'},{h:'落',id:'cow-01972298-v-w20794',from:'là',to:'luò',need:/fall/i,ced:'luò'}];
const out=[];for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8');const hd=t.slice(0,t.indexOf('\n')+1),j=JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]);let d=false;
 for(const x of FIX){const r=j[x.h];if(!r)continue;const s=r.s.find(z=>z.id===x.id);if(!s)continue;
  const ev=r.s.filter(z=>z.src==='ced'&&String(z.rd).toLowerCase()===x.ced.toLowerCase()&&x.need.test(z.en||'')).map(z=>z.id);
  if(!ev.length){out.push([x.h,'khong-co-can-cu']);continue}
  if(s.rv==='fix'){out.push([x.h,'da-ap-dung']);continue}
  s.rdo=s.rd;s.rd=x.to.toLowerCase();s.rv='fix';delete s.ru;s.rvEv=ev;s.l4=[...new Set([...(s.l4||[]),'l4c-b14-rd-'+x.h])];
  if(!(r.r||[]).includes(s.rd)){out.push([x.h,'canh-bao-rd-khong-trong-r',s.rd])}d=true;out.push([x.h,'fix',x.from+'→'+s.rd,ev.length+' bang chung'])}
 if(d)fs.writeFileSync(f,hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n')}
console.log(JSON.stringify(out));
const LF=R+'data-sources/l4/applied-log.json',L=JSON.parse(fs.readFileSync(LF));L.b14.cow_reading_fix=out;L.b14.hv_review2.tags=[...new Set([...(L.b14.hv_review2.tags||[]),'l4c-b14-rd-还','l4c-b14-rd-落'])];fs.writeFileSync(LF,JSON.stringify(L,null,1));
