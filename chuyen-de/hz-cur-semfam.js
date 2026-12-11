/* Học chữ Hán – chuyên đề bổ trợ 2: Họ chữ cùng hình phù (形旁家族).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và khỏi chuyên đề thanh phù. Đọc dữ liệu: hz-semantic.js (HZ_SEMF), hz-hv.js (âm Hán–Việt từng chữ, tra lúc chạy).
   Trạng thái dữ liệu: Tham khảo (cấu tạo theo hz-mmah.js; nghĩa Thiều Chửu nhãn TC) hoặc Chưa xác minh (AI hỗ trợ). Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của từ ghép.
   Tiến độ riêng: localStorage "hanziai.hz.sem1" (không đụng "hanziai.hz.cur1" hay "hanziai.hz.fam1"). Bài tập chỉ dùng cấu tạo và nhãn trường nghĩa Thiều Chửu, không dùng nghĩa chưa xác minh làm đáp án hay đáp án nhiễu. Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.sem1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_SEMF||[];
/* ---------- tiến độ riêng ---------- */
let ST={fam:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.fam)?o:{fam:{}}}catch(e){ST={fam:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const famSt=k=>ST.fam[k]||{};
const famDone=k=>(famSt(k).best||0)>=PASS;
const CSS=`
.hzsf .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzsf .f-sh{font-size:15px;white-space:nowrap}.hzsf .f-card b{font-size:14px}
@media(max-width:640px){.hzsf .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzsf .f-st .a-hv{grid-row:3}}

.hzsf{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzsf .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzsf .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzsf .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzsf .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzsf .f-card:hover{border-color:var(--f-pho)}
.hzsf .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzsf .f-card small{color:var(--f-sub)}
.hzsf .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzsf .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzsf .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzsf .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzsf .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzsf .f-root dt{color:var(--f-sub)}.hzsf .f-root dd{margin:0;font-weight:700}
.hzsf .f-pho{color:var(--f-pho);font-weight:700}.hzsf .f-sem{color:var(--f-sem);font-weight:700}
.hzsf .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzsf .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzsf .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzsf .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzsf .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzsf .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzsf .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzsf .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzsf .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzsf td.zh,.hzsf .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzsf .f-cmp{font-size:12px;color:var(--f-sub)}
.hzsf .f-cmp.same,.hzsf .f-cmp.tone,.hzsf .f-cmp.near,.hzsf .f-cmp.rhyme{color:var(--f-sem)}
.hzsf .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzsf .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzsf .a-py,.hzsf .f-rt th:nth-child(2){white-space:nowrap}.hzsf .f-st td:last-child{min-width:96px}.hzsf .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzsf .hzcur-t{min-width:560px}
@media(max-width:640px){.hzsf .hzcur-t{min-width:0;width:100%}.hzsf .f-warn{font-size:14px;line-height:1.6}.hzsf .f-rt thead,.hzsf .f-wt thead{display:none}
.hzsf .f-rt,.hzsf .f-rt tbody,.hzsf .f-wt,.hzsf .f-wt tbody{display:block}
.hzsf .f-rt tr,.hzsf .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzsf .f-rt td,.hzsf .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzsf .f-rt td[data-l]::before,.hzsf .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzsf .f-rt .a-ch{grid-column:1;grid-row:1}.hzsf .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzsf .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzsf .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzsf .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzsf .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzsf .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzsf .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzsf .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzsf .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzsf .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzsf .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzsf .hzcur-t td,.hzsf .hzcur-t th{vertical-align:top}
.hzsf .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzsf .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzsf .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzsf .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzsf .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzsf .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzsf .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const chBtn=c=>`<button type="button" class="hzcur-ch zh" data-copen="${esc(c)}" aria-label="Mở hồ sơ chữ ${esc(c)}">${esc(c)}</button>`;
const hvOf=c=>((window.HZ_HV||{})[c]||[]).join(' / ');
const hvCell=c=>{const a=((window.HZ_HV||{})[c]||[]);return a.length>1?`${esc(a.join(' / '))} <i class="f-b unv" title="Chữ có nhiều âm Hán–Việt. Dữ liệu không cho biết âm nào ứng với pinyin nào, nên đây chỉ là danh sách âm tham khảo.">nhiều âm · tham khảo</i>`:esc(a[0]||'')};
const TIP_TC='Nghĩa có trong Thiều Chửu (hz-vi.js, CC0). Mức Tham khảo, chưa đối chiếu độc lập.',TIP_AI='Nghĩa hiện đại do AI hỗ trợ, chưa có nguồn đối chiếu.',TIP_ST='Cấu tạo theo hz-mmah.js (Make Me a Hanzi, LGPL v3). Mức Tham khảo, chưa đối chiếu độc lập.';
const meanCell=x=>(x.vi?`<span>${esc(x.vi)}</span> <i class="f-b ref" title="${TIP_TC}">TC</i>`:'')+(x.vm?`<div class="f-vm">${x.vi?'hiện đại: ':''}${esc(x.vm)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i></div>`:'');
const POS={trái:'bên trái',phải:'bên phải',trên:'phía trên',dưới:'phía dưới'};
const stBadge='<i class="f-b ref" title="'+TIP_ST+'">Tham khảo</i>';
let R=null,S={view:'list',k:null,items:[],ans:{}};
const famOf=k=>F().find(f=>f.k===k);
/* ---------- danh sách ---------- */
const SHIFT=[['水','氵'],['手','扌'],['人','亻'],['心','忄'],['言','讠'],['艸','艹'],['火','灬'],['金','钅'],['肉','⺼']];
function listHTML(){const fs=F(),dn=fs.filter(f=>famDone(f.k)).length;
  const sh=SHIFT.filter(p=>fs.some(f=>f.base===p[0]&&f.k===p[1])).map(p=>`<span class="f-sh"><b class="zh">${esc(p[0])}</b> → <b class="zh f-sem">${esc(p[1])}</b></span>`).join('');
  return `<div class="hzfam hzsf"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Họ chữ cùng hình phù <span class="zh">形旁家族</span></span>',`${dn}/${fs.length} họ đã đạt`)+
  `<p class="f-intro"><span class="f-sem">Hình phù</span> thường gợi ý một nhóm nghĩa, nên nhận ra hình phù giúp nhớ chữ theo nhóm. Đây không phải bộ thủ tra từ điển, và hình phù không luôn quyết định nghĩa hiện đại của chữ. Chuyên đề này bổ trợ chuyên đề thanh phù và giáo trình 32 bài, có tiến độ riêng.</p>`+
  `<p class="f-key">Nhiều hình phù đổi dạng khi đứng trong chữ (dạng gốc → dạng hình phù, tên theo hz-mmah.js và hz-vi.js, mức Tham khảo):</p><div class="f-shift">${sh}</div>`+
  `<div class="f-grid">${fs.map(f=>`<button type="button" class="f-card${famDone(f.k)?' is-done':''}" data-s-open="${esc(f.k)}"><span class="f-big">${esc(f.k)}</span><b>${esc(f.fld)}</b><small>${f.m.length} chữ</small><span class="f-tag">${famDone(f.k)?'Đã đạt '+famSt(f.k).best+'%':famSt(f.k).seen?'Đã xem':'Mới'}</span></button>`).join('')}</div></div>`}
function mapHTML(f){const n=f.m.length,pts=f.m.map((m,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return{m,x:50+37*Math.cos(a),y:50+37*Math.sin(a)}});
  return `<div class="f-map" role="img" aria-label="Sơ đồ họ hình phù ${esc(f.k)}: ${f.m.map(m=>m.c).join(', ')}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.map(p=>`<line x1="50" y1="50" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"/>`).join('')}</svg>`+
  `<div class="f-node is-root" style="left:50%;top:50%"><b>${esc(f.k)}</b><small>${esc(f.fld)}</small></div>`+
  pts.map(p=>`<div class="f-node" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%"><b>${esc(p.m.c)}</b><small>${esc(p.m.py)}</small></div>`).join('')+`</div>`}
function compTxt(m){return `<span class="f-sem zh">${esc(m.sem)}</span>${m.pos?' ('+POS[m.pos]+')':''}`}
function famHTML(f){
  const rows=f.m.map(m=>`<tr><td class="a-ch">${chBtn(m.c)}</td><td class="a-py">${esc(m.py)}</td><td class="a-hv" data-l="Hán–Việt (danh sách âm tham khảo)">${hvCell(m.c)}</td><td class="a-mn">${meanCell(m)}</td><td class="a-cp" data-l="Vị trí hình phù">${compTxt(m)}<div class="f-cmp zh">${idsTxt(m.ids)}</div></td></tr>`).join('');
  const wrows=f.m.map(m=>{const w=m.w;return `<tr><td class="a-c zh" data-l="Chữ trong họ">${esc(m.c)}</td><td class="a-w zh"><b>${esc(w.w)}</b></td><td class="a-py">${esc(w.py)}</td><td class="a-hv f-cmp" data-l="Hán–Việt từng chữ (tham khảo)">${[...w.w].map(ch=>esc(hvOf(ch)||'?')).join(' · ')}</td><td class="a-mn">${esc(w.vi)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>${w.en?`<span class="f-en">${esc(w.en)}</span>`:''}</td><td class="a-lv f-lv">HSK ${w.lv}</td></tr>`}).join('');
  const quiz=S.items.length,shape=f.k!==f.base?`<dt>Dạng gốc</dt><dd><span class="zh">${esc(f.base)}</span> (${esc(f.bpy)}, ${esc(hvOf(f.base)||'?')}) → <span class="zh f-sem">${esc(f.k)}</span> khi làm hình phù ${stBadge}</dd>`:`<dt>Chữ gốc</dt><dd><span class="zh">${esc(f.base)}</span> (${esc(f.bpy)}, ${esc(hvOf(f.base))})</dd>`;
  const fk=f.fsrc===f.base?'':` (theo chữ ${esc(f.fsrc)})`;
  const exText=f.ex?`<p class="f-warn"><b>Ghi chú ngoại lệ.</b> ${esc(f.ex)}</p>`:'';
  return `<div class="hzfam hzsf"><div class="f-top"><button type="button" class="cls-back" data-s-list="1">← Danh sách họ hình phù</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`Họ hình phù ${esc(f.k)}`,`${f.m.length} chữ · ${famDone(f.k)?'đã đạt '+famSt(f.k).best+'%':'bài tập 5 câu'}`)+
  `<h4 class="f-h">1. Nhận biết hình phù</h4><div class="f-root"><span class="f-big">${esc(f.k)}</span><dl>${shape}${f.rad?`<dt>Tên gọi</dt><dd>${esc(f.rad)} <i class="f-b unv" title="Tên do dự án biên soạn (hz-vi.js), chưa đối chiếu.">chưa xác minh</i></dd>`:''}<dt>Trường nghĩa gợi ý</dt><dd>${esc(f.fld)}${fk} <i class="f-b ref" title="${TIP_TC}">TC</i></dd><dt>Vai trò</dt><dd><span class="f-sem">hình phù</span> của ${f.m.length} chữ dưới đây ${stBadge}</dd></dl></div>`+
  `<h4 class="f-h">2. Ý nghĩa khái quát</h4><p class="f-warn"><b>Hình phù thường gợi ý nhóm nghĩa “${esc(f.fld)}”</b>, nhưng đây chỉ là gợi ý. Nghĩa hiện đại của từng chữ có thể đã đổi hoặc không còn liên quan trực tiếp; hãy xem nghĩa riêng của từng chữ ở bảng dưới. Hình phù cũng không phải bộ thủ tra từ điển. <i class="f-b unv" title="Câu giải thích do AI hỗ trợ.">chưa xác minh</i></p>`+
  `<h4 class="f-h">3. Sơ đồ các chữ thành viên</h4><div class="f-legend"><span><i style="background:var(--f-sem)"></i>chữ có hình phù ${esc(f.k)}</span></div>${mapHTML(f)}`+
  `<h4 class="f-h">4. Bảng phân tích vị trí và cấu tạo</h4><p class="f-key"><i class="f-b ref">TC</i> có trong Thiều Chửu (Tham khảo) · <i class="f-b unv">chưa xác minh</i> AI hỗ trợ, chưa có nguồn đối chiếu. Hình phù, vị trí và cấu tạo (dòng nhỏ) theo hz-mmah.js (Tham khảo). Âm Hán–Việt theo hz-hv.js; chữ có nhiều âm thì dữ liệu không cho biết âm nào ứng với pinyin nào.</p><div class="hzcur-tw"><table class="hzcur-t f-rt f-st"><thead><tr><th>Chữ</th><th>Pinyin</th><th>Hán–Việt (âm tham khảo)</th><th>Nghĩa (chữ đơn)</th><th>Vị trí hình phù</th></tr></thead><tbody>${rows}</tbody></table></div>`+
  `<h4 class="f-h">5. Từ vựng mở rộng</h4><p class="f-key">Từ lấy từ HSK 3.0 cấp 1–6 (hsk-data.js). Nghĩa của <b>cả từ</b>, không phải tổng nghĩa từng chữ. Chưa có nguồn âm Hán–Việt của từ ghép nên bảng chỉ ghi âm từng chữ theo hz-hv.js. Dòng nhỏ là nghĩa tiếng Anh trong hsk-data.js.</p><div class="hzcur-tw"><table class="hzcur-t f-wt"><thead><tr><th>Chữ</th><th>Từ</th><th>Pinyin</th><th>Âm Hán–Việt từng chữ</th><th>Nghĩa của từ</th><th>Cấp</th></tr></thead><tbody>${wrows}</tbody></table></div>`+
  `<h4 class="f-h">6. Ghi chú về trường hợp ngoại lệ</h4>${exText}<p class="f-warn">Cùng một hình dạng có thể có vai trò khác nhau trong từng chữ (hình phù hoặc thanh phù), và chữ có nhiều cách đọc hoặc nhiều nghĩa thì nghĩa trong từ có thể khác nghĩa gốc. Danh sách chỉ gồm chữ mà hz-mmah.js xác định ${esc(f.k)} là hình phù.</p>`+
  `<h4 class="f-h">7. Bài tập</h4><div id="hzsf-quiz">${quiz?qHTML():''}</div><div id="hzsf-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-s-retry="1">${quiz?'Làm lại với bộ câu hỏi mới':'Bắt đầu bài tập'}</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Cấu tạo theo hz-mmah.js, mức “Tham khảo”. Nghĩa chữ theo Thiều Chửu khi có nhãn TC; nghĩa còn lại và nghĩa của từ do AI hỗ trợ, chưa xác minh. Câu hỏi chỉ dùng cấu tạo và nhãn trường nghĩa từ Thiều Chửu.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b></p><div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost'+(q.zh?' zh':'');if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-s-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- sinh bài tập: chỉ dùng cấu tạo (hz-mmah.js) và nhãn trường nghĩa từ Thiều Chửu ---------- */
const idsTxt=ids=>esc(leaves(ids).join(' + '));
function leaves(ids){return[...String(ids||'')].filter(c=>!/[⿰-⿻]/.test(c))}
// các dạng/nhìn giống nhau cần tránh khi chọn chữ gây nhiễu
const LOOK={'日':['日','目','曰'],'目':['日','目','曰'],'⺼':['⺼','月','肉'],'火':['火','灬','大'],'木':['木','本','未','末']};
function forms(f){return uniq([...f.keys,f.k,f.base,...(LOOK[f.k]||[])])}
function hasForm(m,f){const lv=leaves(m.ids),fm=forms(f);return lv.some(x=>fm.includes(x))}
function buildQuiz(f){const fs=F(),all=fs.flatMap(g=>g.m.map(m=>({...m,fk:g.k})));
  const outsiders=all.filter(m=>m.fk!==f.k&&!hasForm(m,f));
  const used=new Set(),take=a=>{const b=a.filter(m=>!used.has(m.c));const m=pick(b.length?b:a);used.add(m.c);return m};
  const labels=uniq(fs.map(g=>g.fld)),out=[];
  { // 1. Nhận diện hình phù: chữ nào chứa hình phù đã học
    const m=take(f.m),d=shuf(outsiders).slice(0,3);
    out.push({zh:1,p:`Chữ nào dưới đây có chứa <b>hình phù ${esc(f.k)}</b>?`,o:shuf([m.c,...d.map(x=>x.c)]),a:m.c,
      b:`${esc(m.c)} = ${idsTxt(m.ids)}: hz-mmah.js ghi ${esc(f.k)} là hình phù của ${esc(m.c)}. Ba chữ còn lại không có hình phù ${esc(f.k)}.`}) }
  { // 2. Phân loại trường nghĩa: hình phù -> nhóm nghĩa
    const d=shuf(labels.filter(l=>l!==f.fld)).slice(0,3);
    out.push({p:`Hình phù <b class="zh">${esc(f.k)}</b>${f.k!==f.base?` (dạng viết của ${esc(f.base)})`:''} thường gợi ý nhóm nghĩa nào?`,o:shuf([f.fld,...d]),a:f.fld,
      b:`${esc(f.base)} trong Thiều Chửu có nghĩa “${esc(f.fld)}”${f.fsrc!==f.base?` (theo chữ ${esc(f.fsrc)})`:''}, nên ${esc(f.k)} gợi ý nhóm nghĩa này. Đây chỉ là gợi ý, không phải quy tắc tuyệt đối.`}) }
  { // 3. Tìm chữ không cùng họ
    const d=shuf(f.m).slice(0,3),x=take(outsiders);
    out.push({zh:1,p:`Chữ nào dưới đây <b>không</b> có hình phù ${esc(f.k)}?`,o:shuf([x.c,...d.map(y=>y.c)]),a:x.c,
      b:`${esc(x.c)} = ${idsTxt(x.ids)}, hình phù là ${esc(x.sem)}, không phải ${esc(f.k)}. Ba chữ còn lại đều có hình phù ${esc(f.k)}.`}) }
  { // 4. Vị trí hình phù (chỉ chữ có vị trí xác định trong IDS)
    const own=f.m.filter(x=>x.pos),oth=all.filter(x=>x.pos&&x.fk!==f.k),t=Math.random()<.5&&oth.length?take(oth):take(own);
    out.push({p:`Trong chữ <b class="zh">${esc(t.c)}</b>, hình phù <b class="zh">${esc(t.sem)}</b> nằm ở đâu?`,o:['bên trái','bên phải','phía trên','phía dưới'],a:POS[t.pos],
      b:`${esc(t.c)} = ${idsTxt(t.ids)}: theo hz-mmah.js, ${esc(t.sem)} nằm ${POS[t.pos]}.`}) }
  { // 5. Ghép chữ với trường nghĩa của hình phù
    const m=take(f.m),d=shuf(labels.filter(l=>l!==f.fld)).slice(0,3);
    out.push({p:`Hình phù của chữ <b class="zh">${esc(m.c)}</b> gợi ý nhóm nghĩa nào?`,o:shuf([f.fld,...d]),a:f.fld,
      b:`Hình phù của ${esc(m.c)} là ${esc(m.sem)} (${idsTxt(m.ids)}), thuộc nhóm nghĩa “${esc(f.fld)}”. Nghĩa hiện đại của ${esc(m.c)} có thể đã đổi, nên chỉ xem đây là gợi ý.`}) }
  return out}
function startQuiz(){S.items=buildQuiz(famOf(S.k));S.ans={}}
/* ---------- dựng ---------- */
function paint(){if(!R)return;R.innerHTML=S.view==='fam'?famHTML(famOf(S.k)):listHTML();
  if(!document.getElementById('hzsf-style')){const s=document.createElement('style');s.id='hzsf-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-s-open]'))){const k=b.dataset.sOpen;if(!famOf(k))return;S={view:'fam',k,items:[],ans:{}};startQuiz();ST.fam[k]={...famSt(k),seen:1};save();paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-s-list]'))){S={view:'list',k:null,items:[],ans:{}};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-s-retry]'))){startQuiz();paint();return}
  if((b=t.closest('[data-s-opt]'))){const [i,j]=b.dataset.sOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-s-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzsf-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=famSt(S.k);
      ST.fam[S.k]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
window.HZ_SEMFAM={
  reset(){load();S={view:'list',k:null,items:[],ans:{}}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;paint()},
  count(){load();return F().filter(f=>famDone(f.k)).length},
  _test:{buildQuiz,leaves,forms,hasForm,state:()=>S}
};
})();
