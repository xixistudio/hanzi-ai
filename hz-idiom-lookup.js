/* Tra cứu thành ngữ (tab Bài học > Thành ngữ > "Tra cứu thành ngữ"). Mã giao diện + logic; KHÔNG chứa dữ liệu thành ngữ. Không dùng API, không máy chủ, không khóa API.
   Luồng: nhập (chữ Hán / phồn thể / pinyin / Hán Việt / nghĩa Việt) → tìm trong kho (HZ_IDIOM_ITEMS, gồm cả mục tự thêm) → nếu không thấy: nút "Tra thông tin bằng ChatGPT"
   tạo prompt riêng → người dùng sao chép sang ChatGPT → ChatGPT trả VĂN BẢN theo mẫu nhãn cố định (không JSON) → dán vào ô nhận kết quả → Hanzi AI phân tích theo nhãn
   → BẢN XEM TRƯỚC sửa được từng trường → Hủy / Tra lại / Xác nhận. Chỉ khi "Xác nhận thêm vào kho" mới ghi. Kiểm tra trùng (giản/phồn) lần cuối trước khi ghi; không ghi đè mục cũ.
   Kho tự thêm: localStorage "hanziai.idiom.user.v1" = {v:1,items:[<cùng cấu trúc HZ_IDIOM_ITEMS>]}; hz-idiom-course.js ghép vào kho khi nạp dữ liệu (chương "Thành ngữ tự thêm", bài u01)
   nên tìm và học như thành ngữ gốc, tiến độ học cũ không đổi. Có nút xuất để dán vào cuối HZ_IDIOM_ITEMS trong hz-idiom-data.js (ghi vĩnh viễn). */
(function(){
'use strict';
const UKEY='hanziai.idiom.user.v1',AS='assets-course/';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nsp=s=>String(s==null?'':s).replace(/\s+/g,'');
const HAN=/[\u3400-\u9fff]/;
const plain=s=>String(s==null?'':s).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const words=s=>String(s==null?'':s).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
let EL=null,S={q:'',res:null,stage:'search',draft:null,warn:[],err:'',note:'',dup:null,last:'',paste:'',copied:''};
const items=()=>Array.isArray(window.HZ_IDIOM_ITEMS)?window.HZ_IDIOM_ITEMS.filter(i=>i&&i.han):[];
function readUser(){try{const u=JSON.parse(localStorage.getItem(UKEY)||'null');return u&&Array.isArray(u.items)?u:{v:1,items:[]}}catch(e){return{v:1,items:[]}}}
function writeUser(u){try{localStorage.setItem(UKEY,JSON.stringify(u));return true}catch(e){return false}}
/* ---- Tìm trong kho ---- */
function search(q){const raw=q.trim();if(!raw)return[];const out=[];
  const isHan=HAN.test(raw),qh=nsp(raw),qp=plain(raw),qw=words(raw);
  items().forEach(it=>{let sc=0;const h=nsp(it.han),tr=nsp(it.trad||'');
    if(isHan){const hs=qh.replace(/[^\u3400-\u9fff]/g,'');if(!hs)return;
      if(h===hs||tr===hs)sc=100;else if(h.startsWith(hs)||tr.startsWith(hs))sc=80;else if(h.includes(hs)||tr.includes(hs))sc=60;
      else if(hs.length>=3){const f=hs.length>=2?[...hs].filter(c=>h.includes(c)||tr.includes(c)).length:0;if(f>=Math.max(2,hs.length-1))sc=30}}
    else{const py=plain(it.py),hv=plain(it.hv);
      if(qp&&qp.length>=2){if(py===qp)sc=95;else if(py.includes(qp))sc=70;if(hv===qp)sc=Math.max(sc,90);else if(hv&&hv.includes(qp))sc=Math.max(sc,65)}
      if(!sc&&qw.length){const txt=plain([it.vi,it.lit,it.fig,(it.syn||[]).join(' '),it.usage].join(' ')),tw=plain([it.vi,it.lit,it.fig].join(' '));
        if(qw.every(w=>txt.includes(w)))sc=qw.every(w=>tw.includes(w))?45:35}}
    if(sc)out.push({it,sc})});
  return out.sort((a,b)=>b.sc-a.sc).slice(0,30)}
function findDup(han,trad){const hs=new Set([nsp(han),nsp(trad||'')].filter(Boolean));return items().find(i=>hs.has(nsp(i.han))||(i.trad&&hs.has(nsp(i.trad))))||null}
/* ---- Prompt gửi ChatGPT (mẫu văn bản có nhãn cố định, KHÔNG JSON) ---- */
const LABELS=['THÀNH NGỮ','PHỒN THỂ','PINYIN','HÁN VIỆT','NGHĨA ĐEN','NGHĨA BÓNG','GIẢI THÍCH','NGUỒN GỐC / ĐIỂN TÍCH','CÁCH DÙNG','VÍ DỤ TIẾNG TRUNG','PINYIN VÍ DỤ','DỊCH TIẾNG VIỆT','TỪ ĐỒNG NGHĨA','TỪ TRÁI NGHĨA','NGUỒN THAM KHẢO'];
function buildPrompt(q){return`Hãy tra cứu thành ngữ tiếng Trung sau cho người học Việt Nam: "${q}"
(Đầu vào có thể là chữ Hán, pinyin, âm Hán Việt hoặc nghĩa tiếng Việt; hãy xác định thành ngữ tiếng Trung phù hợp nhất.)

Trả lời ĐÚNG theo mẫu văn bản dưới đây, giữ nguyên các nhãn, mỗi nhãn một dòng bắt đầu, không dùng JSON, không thêm lời mở đầu, lời kết hay nội dung ngoài mẫu:

${LABELS.map(l=>l+':').join('\n')}

Yêu cầu:
- Điền thông tin chính xác, ưu tiên từ điển và nguồn ngôn ngữ học đáng tin cậy.
- Không tự bịa nguồn gốc hoặc điển tích. Không xác minh được thì ghi rõ "Chưa xác minh". Không có thông tin thì ghi "Không có dữ liệu".
- THÀNH NGỮ: chữ giản thể. PHỒN THỂ: chỉ ghi nếu khác giản thể.
- Ví dụ phải tự nhiên, đúng ngữ pháp. Nếu có nhiều ví dụ (tối đa 3), mỗi ví dụ một dòng, đánh số 1., 2., 3.; ba mục VÍ DỤ TIẾNG TRUNG, PINYIN VÍ DỤ, DỊCH TIẾNG VIỆT phải cùng số dòng và cùng thứ tự.
- TỪ ĐỒNG NGHĨA, TỪ TRÁI NGHĨA: ngăn cách bằng dấu 、 hoặc dấu phẩy.
- NGUỒN THAM KHẢO: ghi tên từ điển/tài liệu thật đã dùng, phân biệt rõ thông tin đã xác minh và thông tin chỉ để tham khảo; không có thì ghi "Không có dữ liệu".
- Nếu "${q}" không phải một thành ngữ tiếng Trung, ghi ở THÀNH NGỮ: Không nhận ra, các nhãn còn lại để trống.`}
/* ---- Phân tích văn bản ChatGPT trả về theo nhãn cố định ---- */
const LKEY={};LABELS.forEach(l=>LKEY[plain(l)]=l);
const NODATA=/^(khongcodulieu|chuaxacminh|khongro|na|khong)$/;
const noData=v=>NODATA.test(plain(v));
const cleanLine=l=>l.replace(/[*_`]+/g,'').replace(/^\s*(?:#{1,6}\s*|>\s*|[-•·]\s+|\d{1,2}[.)]\s+(?=[A-ZÀ-Ỹ\s\/]+[:：]))/,'').trim();
function parseResult(txt){const sec={};let cur=null,found=0;
  String(txt||'').replace(/\r/g,'').split('\n').forEach(raw=>{const l=cleanLine(raw);const m=l.match(/^([^:：]{2,40})[:：]\s*(.*)$/);
    if(m&&LKEY[plain(m[1])]){cur=LKEY[plain(m[1])];found++;sec[cur]=sec[cur]!==undefined?sec[cur]+'\n'+m[2]:m[2];return}
    if(cur&&raw.trim())sec[cur]+='\n'+raw.replace(/[*`]+/g,'').trim()});
  return{sec,found}}
const lines=v=>String(v||'').split('\n').map(x=>x.replace(/^\s*(?:\d{1,2}[.)、]|[-•·]|\(\d\)|[①②③])\s*/,'').trim()).filter(Boolean);
const list=v=>noData(v)?[]:String(v||'').split(/[、,;，；\n]+/).map(x=>x.replace(/^\s*[-•·]\s*/,'').trim()).filter(x=>x&&!noData(x));
const val=v=>{const s=String(v||'').trim();return noData(s)?'':s};
/* Trả về {draft, warn[]} hoặc {error}. Không tự điền trường còn thiếu. */
function toDraft(txt){const {sec,found}=parseResult(txt);
  if(found<3)return{error:'Không nhận diện được nội dung: cần văn bản theo đúng mẫu có các nhãn "THÀNH NGỮ:", "PINYIN:", "GIẢI THÍCH:"... Hãy dán lại toàn bộ câu trả lời của ChatGPT (có hoặc không có dấu Markdown đều được).'};
  const warn=[];const han=val(sec['THÀNH NGỮ']).replace(/\s+/g,'');
  if(!han||!HAN.test(han)){return{error:'ChatGPT không nhận ra thành ngữ (mục THÀNH NGỮ trống hoặc không có chữ Hán). Không có gì được lưu. Hãy thử nhập lại bằng chữ Hán hoặc pinyin chính xác hơn.'}}
  const ex=lines(noData(sec['VÍ DỤ TIẾNG TRUNG'])?'':sec['VÍ DỤ TIẾNG TRUNG']),ep=lines(noData(sec['PINYIN VÍ DỤ'])?'':sec['PINYIN VÍ DỤ']),ev=lines(noData(sec['DỊCH TIẾNG VIỆT'])?'':sec['DỊCH TIẾNG VIỆT']);
  if(ex.length!==ep.length||ex.length!==ev.length)warn.push(`Số dòng ví dụ không khớp (tiếng Trung ${ex.length}, pinyin ${ep.length}, dịch ${ev.length}); hãy kiểm tra và sửa từng ví dụ bên dưới.`);
  const n=Math.min(3,Math.max(ex.length,ep.length,ev.length));const exs=[];for(let i=0;i<n;i++)exs.push({zh:ex[i]||'',py:ep[i]||'',vi:ev[i]||''});
  const og=val(sec['NGUỒN GỐC / ĐIỂN TÍCH']);
  const d={han,trad:val(sec['PHỒN THỂ']).replace(/\s+/g,''),py:val(sec['PINYIN']),hv:val(sec['HÁN VIỆT']),lit:val(sec['NGHĨA ĐEN']),fig:val(sec['NGHĨA BÓNG']),vi:val(sec['GIẢI THÍCH'])||val(sec['NGHĨA BÓNG']),
    origin:og?'〔ChatGPT〕 '+og:'Chưa xác minh',usage:val(sec['CÁCH DÙNG']),tone:'',chars:[],ex:exs,syn:list(sec['TỪ ĐỒNG NGHĨA']),ant:list(sec['TỪ TRÁI NGHĨA']),conf:[],refs:noData(sec['NGUỒN THAM KHẢO'])?[]:lines(sec['NGUỒN THAM KHẢO']).filter(x=>!noData(x)),
    ver:'C – nội dung do ChatGPT soạn (sao chép–dán), chưa đối chiếu độc lập; người dùng đã xem trước và xác nhận thêm vào kho ngày '+new Date().toISOString().slice(0,10)+(og?'; nguồn gốc/điển tích: theo ChatGPT, chưa xác minh':'; nguồn gốc: chưa xác minh')};
  if(!d.py)warn.push('Thiếu PINYIN.');if(!d.vi)warn.push('Thiếu GIẢI THÍCH / NGHĨA BÓNG (nghĩa tiếng Việt).');
  LABELS.forEach(l=>{if(sec[l]===undefined)warn.push(`Không thấy nhãn "${l}:" trong văn bản dán.`)});
  return{draft:d,warn}}
/* ---- Giao diện ---- */
const CSS=`.idl-in{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 4px}.idl-in input{flex:1 1 220px;min-height:44px;padding:8px 12px;border:1px solid var(--l-line);border-radius:6px;background:var(--l-paper);color:var(--l-ink);font:inherit;font-size:16px}
.idl-hint{font-size:12px;color:var(--l-sub);margin:2px 0 10px}
.idl-r{border:1px solid var(--l-line);border-radius:10px;margin:8px 0;background:var(--l-paper)}.idl-r>summary{list-style:none;cursor:pointer;padding:10px 12px;display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:4px 12px;align-items:baseline}.idl-r>summary::-webkit-details-marker{display:none}
.idl-r .zh{font-size:20px;color:var(--l-red);font-weight:700}.idl-r small{color:var(--l-sub)}.idl-tag{font-size:11px;border:1px solid var(--l-line);border-radius:10px;padding:0 7px;color:var(--l-sub);margin-left:6px}
.idl-d{padding:0 14px 12px}.idl-d dl{margin:0;display:grid;gap:8px}.idl-d dt{font-size:12px;color:var(--l-wood);font-weight:700}.idl-d dd{margin:0;line-height:1.5;font-size:14px}
.idl-warn{background:var(--l-cream);border:1px solid var(--l-gold);border-left:4px solid var(--l-red);border-radius:8px;padding:10px 12px;margin:10px 0;font-size:13px;line-height:1.5}
.idl-err{background:var(--l-cream);border:1px solid var(--l-red);border-radius:8px;padding:10px 12px;margin:10px 0;font-size:14px}
.idl-f{display:grid;gap:10px;margin:10px 0}.idl-f label{display:grid;gap:3px;font-size:12px;font-weight:700;color:var(--l-wood)}
.idl-f input,.idl-f textarea{width:100%;padding:8px 10px;border:1px solid var(--l-line);border-radius:6px;background:var(--l-paper);color:var(--l-ink);font:inherit;font-size:15px;font-weight:400}
.idl-f textarea{min-height:64px;resize:vertical}.idl-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.idl-g3{display:grid;grid-template-columns:1.4fr 1fr 1.4fr;gap:6px}
.idl-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.idl-btn2{background:transparent;color:var(--l-wood);border:1px solid var(--l-line);border-radius:4px;padding:8px 16px;cursor:pointer;min-height:40px;font-size:14px}
.idl-btn2:hover{border-color:var(--l-red)}.idl-btn[disabled],.idl-btn2[disabled]{opacity:.5;cursor:default}
.idl-cfg{margin-top:12px;font-size:13px;color:var(--l-sub)}.idl-cfg summary{cursor:pointer}.idl-ta{width:100%;margin-top:6px;padding:8px 10px;border:1px solid var(--l-line);border-radius:6px;background:var(--l-paper);color:var(--l-ink);font:inherit;font-size:14px;line-height:1.45;resize:vertical}.idl-pl{display:grid;gap:4px;margin-top:12px;font-size:13px;font-weight:700;color:var(--l-wood)}.idl-steps{margin:6px 0;padding-left:1.3em;line-height:1.6;font-size:14px}.idl-err ul{margin:4px 0 0;padding-left:1.2em}
.idl-ok{color:var(--l-jade);font-weight:700}
@media (max-width:760px){.idl-g2,.idl-g3{grid-template-columns:1fr}}`;
function css(){if(!document.getElementById('idl-css')){const s=document.createElement('style');s.id='idl-css';s.textContent=CSS;document.head.appendChild(s)}}
const heroHTML=()=>{const n=items().length,u=readUser().items.length;
  return`<header class="idc-hd idl-hd"><img class="idc-hd-mas" src="${AS}mascot/panda-teacher-reading.webp" alt="" loading="lazy"><div class="idc-scroll"><i class="idc-roll idc-roll-l"></i><i class="idc-roll idc-roll-r"></i><div class="idc-kick">TRA CỨU</div><h2 class="idc-h2">Tra cứu thành ngữ</h2>
  <div class="idc-pg"><div class="idc-pg-row"><span>Kho hiện có · ${n} thành ngữ${u?` (gồm ${u} mục tự thêm)`:''}</span></div></div><span class="idc-seal" aria-hidden="true">查<br>詢</span></div></header>`};
const dd=(k,v)=>v&&String(v).trim()?`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`:'';
function detailHTML(it){const ex=(it.ex||[]).map(e=>`<div><span class="zh">${esc(e.zh)}</span><br><small>${esc(e.py)}</small><br>${esc(e.vi)}</div>`).join('');
  return`<div class="idl-d"><dl>${dd('Pinyin',it.py)}${dd('Hán Việt',it.hv)}${dd('Nghĩa tiếng Việt',it.vi)}${dd('Nghĩa đen',it.lit)}${dd('Nghĩa bóng',it.fig)}${dd('Nguồn gốc, điển tích',it.origin)}${dd('Cách dùng',it.usage)}${dd('Sắc thái',it.tone)}${ex?`<div><dt>Ví dụ</dt><dd>${ex}</dd></div>`:''}${dd('Gần nghĩa',(it.syn||[]).join('、'))}${dd('Trái nghĩa',(it.ant||[]).join('、'))}${dd('Dễ nhầm',(it.conf||[]).join('、'))}${dd('Nguồn tham khảo',(it.refs||[]).join('\n'))}${dd('Trạng thái xác minh',it.ver)}</dl></div>`}
function resultsHTML(){const r=S.res;if(!r)return'';
  if(!r.length)return`<p class="idc-note"><b>Chưa có trong kho:</b> không thấy "${esc(S.last)}" trong 500 thành ngữ gốc và các mục tự thêm.</p>`;
  return`<p class="idc-note">${r.length} kết quả trong kho${r.length>=30?' (hiển thị 30 đầu)':''}:</p>`+r.map(({it})=>`<details class="idl-r"><summary><span class="zh">${esc(it.han)}</span><span><small>${esc(it.py||'')}${it.hv?' · '+esc(it.hv):''}</small>${String(it.id||'').startsWith('cy-u')?'<span class="idl-tag">tự thêm</span>':''}<br>${esc(String(it.vi||'').replace(/〔[^〕]*〕/g,'').slice(0,110))}</span></summary>${detailHTML(it)}</details>`).join('')}
const F=(id,label,v,tag)=>`<label>${esc(label)}${tag==='ta'?`<textarea data-f="${id}">${esc(v)}</textarea>`:`<input data-f="${id}" value="${esc(v)}">`}</label>`;
function draftHTML(d){const exs=[0,1,2].map(i=>{const e=d.ex[i]||{zh:'',py:'',vi:''};return`<div class="idl-g3"><input data-ex="${i}.zh" placeholder="Câu tiếng Trung" value="${esc(e.zh)}"><input data-ex="${i}.py" placeholder="Pinyin" value="${esc(e.py)}"><input data-ex="${i}.vi" placeholder="Dịch tiếng Việt" value="${esc(e.vi)}"></div>`}).join('');
  return`<div class="idl-warn"><b>Bản xem trước, chưa ghi vào kho.</b> Nội dung do ChatGPT soạn, Hanzi AI chỉ tách theo nhãn và không tự điền chỗ thiếu. Hãy kiểm tra và sửa trước khi xác nhận.</div>
  ${S.warn.length?`<div class="idl-err" role="alert"><b>Cần lưu ý:</b><ul>${S.warn.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`:''}
  ${S.err?`<div class="idl-err" role="alert">${S.err}</div>`:''}
  ${S.dup?`<div class="idl-err"><b>Đã có trong kho:</b> <span class="zh">${esc(S.dup.han)}</span> (${esc(S.dup.py||'')}). Không thêm trùng và không ghi đè mục cũ. Bấm Hủy để xem mục có sẵn, hoặc sửa chữ Hán rồi xác nhận lại nếu đây là thành ngữ khác.</div>`:''}
  <div class="idl-f"><div class="idl-g2">${F('han','Thành ngữ (giản thể) *',d.han)}${F('trad','Phồn thể (nếu khác)',d.trad)}</div><div class="idl-g2">${F('py','Pinyin *',d.py)}${F('hv','Âm Hán Việt',d.hv)}</div>
  ${F('vi','Giải thích / nghĩa tiếng Việt *',d.vi,'ta')}<div class="idl-g2">${F('lit','Nghĩa đen',d.lit,'ta')}${F('fig','Nghĩa bóng',d.fig,'ta')}</div>${F('origin','Nguồn gốc, điển tích',d.origin,'ta')}${F('usage','Cách dùng',d.usage,'ta')}${F('tone','Sắc thái (tùy chọn)',d.tone)}
  <div><b style="font-size:12px;color:var(--l-wood)">Ví dụ (câu tiếng Trung · pinyin · dịch; xóa cả ba ô để bỏ ví dụ)</b><div class="idl-f" style="margin:4px 0">${exs}</div></div>
  <div class="idl-g2">${F('syn','Từ đồng nghĩa (cách nhau bằng dấu 、 hoặc phẩy)',d.syn.join('、'))}${F('ant','Từ trái nghĩa',d.ant.join('、'))}</div>
  ${F('refs','Nguồn tham khảo (mỗi dòng một nguồn; để trống nếu chưa có)',d.refs.join('\n'),'ta')}${F('ver','Trạng thái xác minh',d.ver,'ta')}</div>
  <div class="idl-act"><button type="button" class="idc-btn idl-btn" data-idl="confirm">Xác nhận thêm vào kho</button><button type="button" class="idl-btn2" data-idl="redo">Tra cứu lại</button><button type="button" class="idl-btn2" data-idl="cancel">Hủy</button></div>`}
function promptHTML(){return`<div class="idc-sec"><span class="idc-sealn" aria-hidden="true">問</span><h3 class="idc-h3">Tra "${esc(S.last)}" bằng ChatGPT</h3></div>
  <ol class="idl-steps"><li>Bấm <b>Sao chép prompt</b>.</li><li>Dán vào ChatGPT và gửi.</li><li>Sao chép toàn bộ câu trả lời của ChatGPT, dán vào ô bên dưới.</li><li>Bấm <b>Phân tích kết quả</b> để xem trước.</li></ol>
  <div class="idl-act"><button type="button" class="idc-btn idl-btn" data-idl="copy">Sao chép prompt</button><span class="idl-ok" id="idl-cp" role="status">${esc(S.copied)}</span></div>
  <details class="idl-cfg"><summary>Xem nội dung prompt</summary><textarea readonly rows="10" class="idl-ta" aria-label="Nội dung prompt">${esc(buildPrompt(S.last))}</textarea></details>
  <label class="idl-pl">Dán kết quả của ChatGPT vào đây<textarea id="idl-paste" class="idl-ta zh" rows="9" placeholder="THÀNH NGỮ: ...&#10;PHỒN THỂ: ...&#10;PINYIN: ...">${esc(S.paste)}</textarea></label>
  ${S.err?`<div class="idl-err" role="alert">${S.err}</div>`:''}
  <div class="idl-act"><button type="button" class="idc-btn idl-btn" data-idl="parse">Phân tích kết quả</button><button type="button" class="idl-btn2" data-idl="back">Quay lại</button></div>`}
function bodyHTML(){
  if(S.stage==='preview'&&S.draft)return`<div class="idc-sec"><span class="idc-sealn" aria-hidden="true">審</span><h3 class="idc-h3">Xem trước: ${esc(S.draft.han||S.last)}</h3></div>${draftHTML(S.draft)}`;
  if(S.stage==='prompt')return promptHTML();
  const none=S.res&&S.last&&!S.res.length;
  return`<div class="idc-sec"><span class="idc-ghost" aria-hidden="true">查</span><span class="idc-sealn" aria-hidden="true">查</span><h3 class="idc-h3">Tra trong kho thành ngữ</h3></div>
  <form class="idl-in" data-idl-form><input type="search" id="idl-q" placeholder="Chữ Hán, phồn thể, pinyin, Hán Việt hoặc nghĩa tiếng Việt" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search"><button type="submit" class="idc-btn idl-btn">Tìm trong kho</button></form>
  <p class="idl-hint">Ví dụ: 画蛇添足 · 畫蛇添足 · hua she tian zu · hoạ xà thiêm túc · thừa thãi.</p>
  ${S.err?`<div class="idl-err" role="alert">${S.err}</div>`:''}${S.note?`<p class="idc-note idl-ok">${esc(S.note)}</p>`:''}
  ${resultsHTML()}
  ${none?`<div class="idl-act"><button type="button" class="idc-btn idl-btn" data-idl="gpt">Tra thông tin bằng ChatGPT</button></div>`:S.res&&S.last?`<div class="idl-act"><button type="button" class="idl-btn2" data-idl="gpt">Không thấy đúng thành ngữ cần tìm? Tra bằng ChatGPT</button></div>`:''}
  <div class="idl-act"><button type="button" class="idl-btn2" data-idl="export">Xuất kho tự thêm (JSON)</button></div>`}
function render(){if(!EL)return;EL.innerHTML=`<div class="idc idl">${heroHTML()}<section class="idc-body">${bodyHTML()}</section></div>`}
function readDraft(){const g=k=>{const e=EL.querySelector(`[data-f="${k}"]`);return e?e.value.trim():''};
  const ex=[0,1,2].map(i=>({zh:(EL.querySelector(`[data-ex="${i}.zh"]`)||{}).value||'',py:(EL.querySelector(`[data-ex="${i}.py"]`)||{}).value||'',vi:(EL.querySelector(`[data-ex="${i}.vi"]`)||{}).value||''})).map(e=>({zh:e.zh.trim(),py:e.py.trim(),vi:e.vi.trim()})).filter(e=>e.zh||e.py||e.vi);
  return{han:g('han').replace(/\s+/g,''),trad:g('trad').replace(/\s+/g,''),py:g('py'),hv:g('hv'),vi:g('vi'),lit:g('lit'),fig:g('fig'),origin:g('origin')||'Chưa xác minh',usage:g('usage'),tone:g('tone'),chars:[],ex,syn:list(g('syn')),ant:list(g('ant')),conf:[],refs:g('refs').split('\n').map(x=>x.trim()).filter(Boolean),ver:g('ver')}}
function doSearch(){const q=(EL.querySelector('#idl-q')||{}).value||'';S.q=q;S.err='';S.note='';S.last=q.trim();S.res=q.trim()?search(q):null;render()}
function doParse(){S.paste=(EL.querySelector('#idl-paste')||{}).value||'';S.err='';
  if(!S.paste.trim()){S.err='Chưa có nội dung. Hãy dán câu trả lời của ChatGPT vào ô.';render();return}
  const r=toDraft(S.paste);if(r.error){S.err=esc(r.error);render();return}
  S.draft=r.draft;S.warn=r.warn.slice();S.dup=findDup(r.draft.han,r.draft.trad);
  if(HAN.test(S.last)&&nsp(S.last)!==r.draft.han&&nsp(S.last)!==r.draft.trad)S.warn.unshift(`Thành ngữ ChatGPT trả về (${r.draft.han}) khác với từ bạn nhập (${S.last}). Hãy chắc chắn đây là thành ngữ cần thêm.`);
  S.stage='preview';render()}
function confirmAdd(){const d=readDraft();S.draft=d;S.warn=[];
  const miss=[];if(!d.han||!HAN.test(d.han))miss.push('chữ Hán của thành ngữ');if(!d.py)miss.push('pinyin');if(!d.vi)miss.push('giải thích/nghĩa tiếng Việt');
  if(miss.length){S.err='Thiếu: '+miss.join(', ')+'. Chưa lưu.';render();return}
  const bad=d.ex.findIndex(e=>!e.zh||!e.py||!e.vi);if(bad>=0){S.err=`Ví dụ ${bad+1} thiếu câu tiếng Trung, pinyin hoặc bản dịch. Hãy điền đủ hoặc xóa cả ba ô. Chưa lưu.`;render();return}
  S.dup=null;const dup=findDup(d.han,d.trad);if(dup){S.dup=dup;S.err='';render();return}
  const u=readUser(),id='cy-u'+Date.now().toString(36);
  const it={id,han:d.han,py:d.py,hv:d.hv,vi:d.vi,origin:d.origin,ver:d.ver||'C – do ChatGPT soạn, chưa đối chiếu độc lập',lessons:['u01']};
  if(d.trad&&d.trad!==d.han)it.trad=d.trad;['lit','fig','usage','tone'].forEach(k=>{if(d[k])it[k]=d[k]});
  if(d.ex.length)it.ex=d.ex;['syn','ant','refs'].forEach(k=>{if(d[k].length)it[k]=d[k]});
  u.items.push(it);if(!writeUser(u)){S.err='Không ghi được vào bộ nhớ trình duyệt (đầy hoặc bị chặn). Chưa thêm.';render();return}
  /* ghép ngay vào kho đang chạy để tìm và học được không cần tải lại */
  const its=window.HZ_IDIOM_ITEMS,cur=window.HZ_IDIOM_CUR;if(Array.isArray(its))its.push(it);
  if(cur&&Array.isArray(cur.chapters)&&!cur.chapters.some(c=>c.id==='cu'))cur.chapters.push({id:'cu',title:'Thành ngữ tự thêm',lessons:[{id:'u01',title:'Thành ngữ thêm từ mục Tra cứu'}]});
  S.draft=null;S.dup=null;S.err='';S.paste='';S.stage='search';S.note=`Đã thêm "${d.han}" vào kho (chương "Thành ngữ tự thêm"). Có thể tìm và học ngay.`;S.q=d.han;S.last=d.han;S.res=search(d.han);
  if(window.HZ_IDIOM_API&&window.HZ_IDIOM_API.refresh)window.HZ_IDIOM_API.refresh();render()}
async function clip(txt){let ok=false;try{await navigator.clipboard.writeText(txt);ok=true}catch(e){}
  if(!ok){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(e){}t.remove()}return ok}
function exportUser(){const u=readUser();if(!u.items.length){S.err='Chưa có mục tự thêm để xuất.';render();return}
  const txt='/* Dán các phần tử dưới đây vào CUỐI mảng HZ_IDIOM_ITEMS trong hz-idiom-data.js (trước dấu ]), rồi đổi "lessons":["u01"] thành id bài thật. */\n'+u.items.map(i=>JSON.stringify(i)).join(',\n')+'\n';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));a.download='thanh-ngu-tu-them.json.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function onClick(e){const b=e.target.closest('[data-idl]');if(!b)return;const k=b.dataset.idl;
  if(k==='gpt'){if(!S.last)return;S.stage='prompt';S.err='';S.paste='';S.copied='';render()}
  else if(k==='copy'){clip(buildPrompt(S.last)).then(ok=>{S.copied=ok?'Đã sao chép prompt. Dán vào ChatGPT.':'Không sao chép tự động được: mở "Xem nội dung prompt" và sao chép thủ công.';const c=EL.querySelector('#idl-cp');if(c)c.textContent=S.copied})}
  else if(k==='parse')doParse();
  else if(k==='back'){S.stage='search';S.err='';render()}
  else if(k==='redo'){S.stage='prompt';S.err='';S.paste='';S.draft=null;S.dup=null;S.warn=[];S.copied='';render()}
  else if(k==='cancel'){S.stage='search';S.draft=null;S.dup=null;S.err='';S.warn=[];S.paste='';render()}
  else if(k==='confirm')confirmAdd();
  else if(k==='export')exportUser()}
function onSubmit(e){if(e.target.closest('[data-idl-form]')){e.preventDefault();doSearch()}}
window.HZ_IDIOM_LOOKUP_OPEN=function(box){css();EL=box;if(!box.__idl){box.__idl=1;box.addEventListener('click',onClick);box.addEventListener('submit',onSubmit)}render()};
window.HZ_IDIOM_LOOKUP_API={search,findDup,toDraft,parseResult,buildPrompt,state:()=>S,readUser,key:UKEY};
})();
