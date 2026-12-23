#!/usr/bin/env node
/* L4 B14: 颇@ced:Pō:1:#2 "Taiwan pr. [Pǒ]" là ghi chú cách đọc của MỤC HỌ (CVDICT: "họ [Po1]/tiếng Đài Loan đọc là [Po3]"), không phải nghĩa trạng từ.
   KHÔNG gộp với #7 (mục từ thường, cách đọc pō, khác mục/khác nghĩa). Chỉ đổi p→name, giữ gv/en/id. Idempotent. */
const fs=require('fs'),R=__dirname+'/../';let done=0;
for(let k=0;k<16;k++){const f=R+'syn/syn-w'+k+'.js',t=fs.readFileSync(f,'utf8');if(!t.includes('颇@ced:Pō:1:#2'))continue;
 const hd=t.slice(0,t.indexOf('\n')+1),j=JSON.parse(t.match(/Object\.assign\(window\.SYN_W\|\|\(window\.SYN_W=\{\}\),(\{[\s\S]*\})\);\n$/)[1]);
 const s=j['颇'].s.find(x=>x.id==='颇@ced:Pō:1:#2');if(s.p==='name'){console.log('da-ap-dung');break}
 s.po=s.p;s.p='name';s.ps='g';s.psBasis='g:same-entry-as-surname';s.l4=[...new Set([...(s.l4||[]),'l4c-b14-po-note'])];
 fs.writeFileSync(f,hd+'Object.assign(window.SYN_W||(window.SYN_W={}),'+JSON.stringify(j)+');\n');done=1}
const LF=R+'data-sources/l4/applied-log.json',L=JSON.parse(fs.readFileSync(LF));L.b14.po_note={id:'颇@ced:Pō:1:#2',p_before:'adv',p_after:'name',merged:false,evidence:'CVDICT dòng 頗 颇 [Po1]'};
L.b14.hv_review2.tags=[...new Set([...(L.b14.hv_review2.tags||[]),'l4c-b14-po-note'])];fs.writeFileSync(LF,JSON.stringify(L,null,1));console.log('ok',done);
