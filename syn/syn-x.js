/* Lớp mở rộng của kho syn: dựng bản ghi từ (cùng schema SYN_W) cho từ CHƯA có trong kho nền, ngay trong trình duyệt.
   Chỉ dùng nguồn có thật trong trình duyệt: CC-CEDICT (cedict-zh.js) và, nếu khớp đúng chuỗi nghĩa tiếng Anh, kho nội bộ HSK_GL (chưa rõ nguồn, nhãn riêng).
   Wiktionary/COW không có từ nào ngoài kho nền (đã kiểm tra), nên không dùng ở đây.
   Quy tắc giống tools/build-syn.js: từ loại chỉ gán theo quy ước CC-CEDICT (ps:'g'); không ghép theo thứ tự/số lượng; thiếu căn cứ thì để trống.
   Chạy được cả trong trình duyệt (window.SYNX) và Node (require). */
(function(G){
'use strict';
const VER=1;
/* ---- tách âm tiết pinyin (CC-CEDICT bản nhẹ ghi liền: "huǒchēzhàn") ---- */
const base=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ü/g,'v').replace(/u:/g,'v');
let SYL=null;
function initSyl(list){SYL=new Set(list);SYL.add('r')}
function sylFromPairs(pairs){/* pairs: các cách đọc một âm tiết (đã có dấu) → tập âm tiết không dấu */const s=new Set();for(const p of pairs){const b=base(p);if(/^[a-z]+$/.test(b)&&b.length<=6)s.add(b)}return [...s]}
/* trả về mảng âm tiết có dấu nếu CHỈ CÓ MỘT cách tách ra đúng n âm tiết; ngược lại null */
function segPy(py,n){if(!SYL)return null;py=String(py).trim();if(!py)return null;if(/\s/.test(py))return py.split(/\s+/);
 const nf=py.normalize('NFC').replace(/ü/g,'ü').replace(/([uúǔù]):/g,(m,c)=>({u:'ü',ú:'ǘ',ǔ:'ǚ',ù:'ǜ'}[c])),chars=[...nf],b=chars.map(c=>base(c)).join('');if(!/^[a-z]+$/.test(b)||[...b].length!==chars.length)return null;
 const L=chars.length;let count=0,hit=null;const memo=new Map();
 (function go(i,k,acc){if(count>1)return;if(i===L){if(k===n){count++;hit=acc.slice()}return}if(k>=n)return;
  for(let l=Math.min(6,L-i);l>=1;l--){const t=b.slice(i,i+l);if(SYL.has(t)){acc.push([i,i+l]);go(i+l,k+1,acc);acc.pop()}}})(0,0,[]);
 if(count!==1)return null;return hit.map(([a,e])=>chars.slice(a,e).join(''))}
/* pinyin ví dụ (viết liền theo từ, như autoPy của ứng dụng): có cách tách ra ĐÚNG n âm tiết không? */
function canSeg(py,n){if(!SYL)return false;const b=String(py).normalize('NFC').replace(/([uúǔù]):/g,(m,c)=>({u:'ü',ú:'ǘ',ǔ:'ǚ',ù:'ǜ'}[c])).split('').map(c=>base(c)).join('').replace(/[^a-z]/g,'');if(!b)return false;
 const L=b.length,ok=Array.from({length:L+1},()=>new Set());ok[0].add(0);
 for(let i=0;i<L;i++)for(const k of ok[i])for(let l=1;l<=Math.min(6,L-i);l++)if(SYL.has(b.slice(i,i+l)))ok[i+l].add(k+1);
 return ok[L].has(n)}
function spacedPy(py,h){const n=[...h].length;const s=segPy(py,n);return s?{py:s.join(' '),ok:true}:{py:String(py).trim(),ok:false}}
/* ---- từ loại theo quy ước CC-CEDICT (giống build-syn.js, chỉ nhánh 'g') ---- */
function posByConv(en){const en0=en.replace(/^(\([^)]*\)\s*)+/,'');
 if(/^to [a-z(]/i.test(en0))return 'verb';
 if(/^(classifier|measure word) for\b/i.test(en))return 'classifier';
 if(/^(surname|family name|(a )?given name)\b/i.test(en))return 'name';
 return null}
/* ---- nghĩa Việt từ kho nội bộ HSK_GL: khớp đúng chuỗi nghĩa Anh, giữ số và chữ Hán, khác nguyên văn (giống mục D của build-syn.js) ---- */
function glFor(en,GL){if(!GL)return null;const v=GL[en];if(v===undefined||v===en||!String(v).trim())return null;
 for(const a of (en.match(/[0-9]+|[\u4e00-\u9fff]+/g)||[]))if(!v.includes(a))return null;return v}
/* ---- dựng bản ghi từ. ced = [{p,d}] từ CC-CEDICT; trả {rec,rep} hoặc null nếu không có nguồn ---- */
function build(h,ced,GL){if(!ced||!ced.length)return null;
 /* cedict-zh.js (bản nhẹ) đã gộp mọi nghĩa của một cách đọc thành một danh sách ngăn bằng " | ", không còn ranh giới giữa các nghĩa gốc.
    Vì vậy mỗi cách đọc chỉ thành MỘT mục nghĩa (S.fl = số định nghĩa gộp); không tự chia nhỏ thành nhiều nghĩa. */
 const rec={t:[],r:[],pos:[],s:[]},rep={noSpace:0,gl:0,pos:0,senses:0};const seen=new Set();let ei=0;
 for(const e of ced){const defs=String(e.d||'').split(' | ').map(x=>x.trim()).filter(Boolean);if(!defs.length)continue;ei++;
  const sp=spacedPy(e.p,h);if(!sp.ok)rep.noSpace++;
  const k=sp.py.replace(/\s+/g,'').toLowerCase();if(!seen.has(k)){seen.add(k);rec.r.push(sp.py)}
  const en=defs.join('; ');const S={id:h+'@ced:'+sp.py+':'+ei+':#1',src:'ced',p:'unk',rd:sp.py,en};if(defs.length>1)S.fl=defs.length;rep.senses++;
  const cv=defs.map(posByConv);if(cv[0]&&cv.every(x=>x===cv[0])){S.p=cv[0];S.ps='g';rep.pos++}
  const v=glFor(en,GL);if(v){S.gv={v,s:'gl',ck:0};rep.gl++}
  rec.s.push(S)}
 if(!rec.s.length)return null;
 rec.xb={v:VER,at:new Date().toISOString(),src:['ced'].concat(rep.gl?['gl']:[]),grp:'flat'};
 return {rec,rep}}
/* ---- kiểm tra nội dung AI trả về (giống tools/syn-ai-io.js, nhánh nhập nghĩa Việt) ---- */
function checkVi(vi,en){vi=String(vi==null?'':vi).replace(/\s+/g,' ').trim();
 if(!vi)return {ok:false,why:'trống'};if(vi.length>300)return {ok:false,why:'dài quá 300 ký tự'};
 if(/[\u3400-\u9fff\uf900-\ufaff]/.test(vi)&&!/[\u3400-\u9fff]/.test(en||''))return {ok:false,why:'có chữ Hán không có trong nghĩa gốc'};
 if(en&&vi.toLowerCase()===String(en).trim().toLowerCase())return {ok:false,why:'giống nguyên văn tiếng Anh'};
 return {ok:true,vi}}
const api={VER,base,initSyl,sylFromPairs,segPy,canSeg,spacedPy,posByConv,glFor,build,checkVi};
G.SYNX=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
