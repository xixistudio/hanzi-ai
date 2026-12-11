/* Học chữ Hán – chuyên đề bổ trợ: Họ chữ cùng thanh phù (声旁家族).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài. Đọc dữ liệu: hz-phonetic.js (HZ_PHON, HZ_PHON_SEM), hz-hv.js (âm Hán–Việt từng chữ, tra lúc chạy).
   Trạng thái dữ liệu: Tham khảo (có đối chiếu một nguồn trong dự án) hoặc Chưa xác minh (AI hỗ trợ). Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của từ ghép (chưa có nguồn).
   Tiến độ riêng: localStorage "hanziai.hz.fam1" (không đụng "hanziai.hz.cur1"). Không dùng hsk-vi.js, hz-ids.js, dữ liệu Arphic. Không gọi mạng.
   Mọi nội dung ở mức "Tham khảo"; không có mục nào "Đã xác minh". */
(function(){
'use strict';
const KEY='hanziai.hz.fam1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_PHON||[],SEM=()=>window.HZ_PHON_SEM||{};
const OKCH=c=>/^[㐀-䶿一-鿿]$/.test(c);
/* ---------- tiến độ ---------- */
let ST={fam:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.fam)?o:{fam:{}}}catch(e){ST={fam:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const famSt=p=>ST.fam[p]||{};
const famDone=p=>(famSt(p).best||0)>=PASS;
/* ---------- phân tích pinyin (chỉ để so sánh âm đọc với chữ gốc) ---------- */
function pparts(py){let s=String(py).toLowerCase().replace(/\s+/g,'').normalize('NFD'),tone=0;
  s=s.replace(/[̄́̌̀]/g,m=>{tone={'̄':1,'́':2,'̌':3,'̀':4}[m];return''});
  s=s.replace(/ü/g,'v').replace(/ü/g,'v');
  const m=s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/),ini=m[1]||'';let fin=m[2];
  if('jqx'.includes(ini)&&ini&&fin[0]==='u')fin='v'+fin.slice(1);
  if(ini==='y'){if(fin[0]==='u'||fin[0]==='v')fin='v'+fin.slice(1);else if(fin[0]!=='i')fin='i'+fin}
  if(ini==='w'){if(fin[0]!=='u')fin='u'+fin}
  if(ini&&ini!=='y'&&ini!=='w'){if(fin==='ui')fin='uei';else if(fin==='iu')fin='iou';else if(fin==='un')fin='uen'}
  const core=/^[iuv][aeo]/.test(fin)?fin.slice(1):fin;
  return{ini,fin,core,tone,base:ini+fin}}
function rel(py,root){const a=pparts(py),b=pparts(root);
  if(a.base===b.base)return a.tone===b.tone?{k:'same',t:'Giống hệt gốc'}:{k:'tone',t:'Chỉ khác thanh điệu'};
  if(a.core===b.core)return a.ini===b.ini?{k:'near',t:'Cùng âm đầu, gần vần'}:{k:'rhyme',t:'Cùng vần, khác âm đầu'};
  if(a.ini===b.ini)return{k:'init',t:'Cùng âm đầu, khác vần'};
  return{k:'far',t:'Khác vần: âm đọc hiện đại đã đổi'}}
/* ---------- giao diện ---------- */
const CSS=`
.hzfam{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzfam .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzfam .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzfam .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzfam .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzfam .f-card:hover{border-color:var(--f-pho)}
.hzfam .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzfam .f-card small{color:var(--f-sub)}
.hzfam .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzfam .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzfam .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzfam .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzfam .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzfam .f-root dt{color:var(--f-sub)}.hzfam .f-root dd{margin:0;font-weight:700}
.hzfam .f-pho{color:var(--f-pho);font-weight:700}.hzfam .f-sem{color:var(--f-sem);font-weight:700}
.hzfam .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzfam .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzfam .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzfam .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzfam .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzfam .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzfam .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzfam .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzfam .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzfam td.zh,.hzfam .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzfam .f-cmp{font-size:12px;color:var(--f-sub)}
.hzfam .f-cmp.same,.hzfam .f-cmp.tone,.hzfam .f-cmp.near,.hzfam .f-cmp.rhyme{color:var(--f-sem)}
.hzfam .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzfam .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzfam .a-py{white-space:nowrap}.hzfam .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzfam .hzcur-t{min-width:560px}
@media(max-width:640px){.hzfam .hzcur-t{min-width:0;width:100%}.hzfam .f-warn{font-size:14px;line-height:1.6}.hzfam .f-rt thead,.hzfam .f-wt thead{display:none}
.hzfam .f-rt,.hzfam .f-rt tbody,.hzfam .f-wt,.hzfam .f-wt tbody{display:block}
.hzfam .f-rt tr,.hzfam .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzfam .f-rt td,.hzfam .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzfam .f-rt td[data-l]::before,.hzfam .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzfam .f-rt .a-ch{grid-column:1;grid-row:1}.hzfam .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzfam .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzfam .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzfam .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzfam .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzfam .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzfam .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzfam .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzfam .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzfam .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzfam .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzfam .hzcur-t td,.hzfam .hzcur-t th{vertical-align:top}
.hzfam .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzfam .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzfam .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzfam .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzfam .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzfam .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzfam .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const comp=(m,P)=>`<span class="f-sem zh">${esc(m.sem)}</span> + <span class="f-pho zh">${esc(P)}</span>`;
const chBtn=c=>`<button type="button" class="hzcur-ch zh" data-copen="${esc(c)}" aria-label="Mở hồ sơ chữ ${esc(c)}">${esc(c)}</button>`;
const hvOf=c=>((window.HZ_HV||{})[c]||[]).join(' / ');
const hvCell=c=>{const a=((window.HZ_HV||{})[c]||[]);return a.length>1?`${esc(a.join(' / '))} <i class="f-b unv" title="Chữ có nhiều âm Hán–Việt. Dữ liệu không cho biết âm nào ứng với pinyin nào, nên đây chỉ là danh sách âm tham khảo.">nhiều âm · tham khảo</i>`:esc(a[0]||'')};
const TIP_TC='Nghĩa có trong Thiều Chửu (hz-vi.js, CC0). Mức Tham khảo, chưa đối chiếu độc lập.',TIP_AI='Nghĩa hiện đại do AI hỗ trợ, chưa có nguồn đối chiếu.';
const meanCell=x=>(x.vi?`<span>${esc(x.vi)}</span> <i class="f-b ref" title="${TIP_TC}">TC</i>`:'')+(x.vm?`<div class="f-vm">${x.vi?'hiện đại: ':''}${esc(x.vm)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i></div>`:'');
const semTxt=s=>{const g=(SEM()||{})[s];return g?`${esc(s)}: ${esc(g[0])}`:esc(s)};
let R=null,S={view:'list',p:null,items:[],ans:{}};
function famOf(p){return F().find(f=>f.p===p)}
function listHTML(){const fs=F(),dn=fs.filter(f=>famDone(f.p)).length;
  return `<div class="hzfam"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Họ chữ cùng thanh phù <span class="zh">声旁家族</span></span>',`${dn}/${fs.length} họ đã đạt`)+
  `<p class="f-intro">Nhiều chữ Hán gồm hai phần: <span class="f-sem">hình phù</span> gợi ý về nghĩa và <span class="f-pho">thanh phù</span> gợi ý về cách đọc. Biết một chữ gốc, bạn nhận ra cả một họ chữ có âm đọc gần nhau. Thanh phù <b>chỉ gợi ý</b>: thanh điệu hoặc âm đầu có thể đổi, nên đây không phải quy tắc tuyệt đối. Chuyên đề này bổ trợ cho giáo trình 32 bài và có tiến độ riêng.</p>`+
  `<div class="f-grid">${fs.map(f=>`<button type="button" class="f-card${famDone(f.p)?' is-done':''}" data-f-open="${esc(f.p)}"><span class="f-big">${esc(f.p)}</span><b>${esc(f.py)}</b><small>${esc(f.hv)} · ${f.m.length+1} chữ</small><span class="f-tag">${famDone(f.p)?'Đã đạt '+famSt(f.p).best+'%':(famSt(f.p).seen?'Đã xem':'Chưa học')}</span></button>`).join('')}</div>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Cấu tạo (thanh phù, hình phù): hz-mmah.js (Make Me a Hanzi, LGPL v3), mức “Tham khảo”. Nghĩa chữ: Thiều Chửu (CC0) khi có, nhãn <i class=\"f-b ref\">TC</i>; nghĩa hiện đại và nghĩa của từ do AI hỗ trợ, nhãn <i class=\"f-b unv\">chưa xác minh</i>. Âm Hán–Việt từng chữ: hz-hv.js. Pinyin: hz-data.js. Từ và cấp HSK: hsk-data.js (giấy phép chưa xác minh). Chưa có mục nào ở mức “Đã xác minh”.</div></div>`}
function mapHTML(f){const n=f.m.length,pts=f.m.map((m,i)=>{const a=-Math.PI/2+2*Math.PI*i/n;return{m,x:50+37*Math.cos(a),y:50+37*Math.sin(a)}});
  return `<div class="f-map" role="img" aria-label="Sơ đồ họ chữ ${esc(f.p)}: ${f.m.map(m=>m.c).join(', ')}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.map(p=>`<line x1="50" y1="50" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"/>`).join('')}</svg>`+
  `<div class="f-node is-root" style="left:50%;top:50%"><b>${esc(f.p)}</b><small>${esc(f.py)}</small></div>`+
  pts.map(p=>`<div class="f-node" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%"><b>${esc(p.m.c)}</b><small>${esc(p.m.py)}</small></div>`).join('')+`</div>`}
function famHTML(f){
  const rows=f.m.map(m=>{const r=rel(m.py,f.py),sg=(SEM()||{})[m.sem];
    return `<tr><td class="a-ch">${chBtn(m.c)}</td><td class="a-py">${esc(m.py)}</td><td class="a-hv" data-l="Hán–Việt (danh sách âm tham khảo)">${hvCell(m.c)}</td><td class="a-mn">${meanCell(m)}</td><td class="a-cp" data-l="Cấu tạo">${comp(m,f.p)}${sg?`<div class="f-cmp">${esc(m.sem)}: ${esc(sg[0])}</div>`:''}${m.fs==='unv'?` <i class="f-b unv" title="Hình phù chưa đối chiếu được: ${esc(m.fn||'')}">hình phù chưa xác minh</i>`:''}</td><td class="a-rl f-cmp ${r.k}" data-l="So với ${esc(f.p)}">${esc(r.t)}</td></tr>`}).join('');
  const wl=[...f.w.map(w=>({w,c:f.p})),...f.m.flatMap(m=>m.w.map(w=>({w,c:m.c})))];
  const hvw=w=>[...w.w].map(ch=>hvOf(ch)||'?').join(' · ');
  const wrows=wl.map(x=>`<tr><td class="a-c zh" data-l="Chữ trong họ">${esc(x.c)}</td><td class="a-w zh"><b>${esc(x.w.w)}</b></td><td class="a-py">${esc(x.w.py)}</td><td class="a-hv f-cmp" data-l="Hán–Việt từng chữ (tham khảo)">${esc(hvw(x.w))}</td><td class="a-mn">${esc(x.w.vi)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>${x.w.en?`<span class="f-en">${esc(x.w.en)}</span>`:''}</td><td class="a-lv f-lv">HSK ${x.w.lv}</td></tr>`).join('');
  const diff=f.m.filter(m=>{const k=rel(m.py,f.py).k;return k==='far'||k==='init'}).length,tot=f.m.length;
  const note=`<b>Mức độ khác biệt âm đọc hiện đại trong họ chữ:</b> ${diff}/${tot} chữ thành viên (không tính chữ gốc ${esc(f.p)}) có vần khác chữ gốc theo pinyin hiện nay${diff?'':', tức cả họ đều cùng vần hoặc cùng âm tiết với chữ gốc'}. Đây chỉ là số đếm mô tả, không đo độ đúng của thanh phù. Âm đọc đổi dần theo lịch sử nên các chữ cùng thanh phù không nhất thiết có pinyin giống nhau; thanh phù chỉ là một gợi ý, và tra từng chữ mới chắc chắn.`;
  const quiz=S.items.length,semOk=uniq(f.m.filter(m=>m.fs==='ref').map(m=>m.sem)).filter(OKCH);
  return `<div class="hzfam"><div class="f-top"><button type="button" class="cls-back" data-f-list="1">← Danh sách họ chữ</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`Họ chữ ${esc(f.p)}`,`${f.m.length+1} chữ · ${famDone(f.p)?'đã đạt '+famSt(f.p).best+'%':'bài tập 5 câu'}`)+
  `<h4 class="f-h">A. Chữ gốc (thanh phù)</h4><div class="f-root"><span class="f-big">${esc(f.p)}</span><dl><dt>Pinyin</dt><dd>${esc(f.py)}</dd><dt>Hán–Việt</dt><dd>${hvCell(f.p)}</dd><dt>Nghĩa</dt><dd>${meanCell(f)}</dd><dt>Vai trò</dt><dd><span class="f-pho">thanh phù</span> của ${f.m.length} chữ dưới đây <i class="f-b ref" title="Theo hz-mmah.js (LGPL v3). Mức Tham khảo.">Tham khảo</i></dd></dl>${chBtn(f.p)}</div>`+
  `<h4 class="f-h">B. Sơ đồ họ chữ</h4><div class="f-legend"><span><i style="background:var(--f-pho)"></i>thanh phù (gợi âm)</span><span><i style="background:var(--f-sem)"></i>hình phù (gợi nghĩa)</span></div>${mapHTML(f)}`+
  `<h4 class="f-h">C. Chữ cùng họ: nghĩa của chữ đơn và cấu tạo</h4><p class="f-key"><i class="f-b ref">TC</i> có trong Thiều Chửu (Tham khảo) · <i class="f-b unv">chưa xác minh</i> AI hỗ trợ, chưa có nguồn đối chiếu. Cấu tạo theo hz-mmah.js (Tham khảo). Âm Hán–Việt theo hz-hv.js; chữ có nhiều âm thì dữ liệu không cho biết âm nào ứng với pinyin nào.</p><div class="hzcur-tw"><table class="hzcur-t f-rt"><thead><tr><th>Chữ</th><th>Pinyin</th><th>Hán–Việt (âm tham khảo)</th><th>Nghĩa (chữ đơn)</th><th>Cấu tạo</th><th>So với ${esc(f.p)}</th></tr></thead><tbody>${rows}</tbody></table></div>`+
  `<p class="f-warn"><b>Thanh phù thường gợi âm, hình phù thường gợi nghĩa.</b> ${esc(f.p)} là phần gợi âm, còn bộ phận đi kèm${semOk.length?` (${semOk.join(' ')})`:''} là hình phù, nên các chữ cùng họ thường có phần đọc gần nhau còn nghĩa thì khác. ${note}</p>`+
  `<h4 class="f-h">D. Từ vựng mở rộng</h4><p class="f-key">Từ lấy từ HSK 3.0 cấp 1–6 (hsk-data.js). Nghĩa của <b>cả từ</b>, không phải tổng nghĩa từng chữ. Chưa có nguồn âm Hán–Việt của từ ghép nên bảng chỉ ghi âm từng chữ theo hz-hv.js (chữ nhiều âm hiện đủ các âm, chưa biết âm nào dùng trong từ). Dòng nhỏ là nghĩa tiếng Anh trong hsk-data.js.</p>`+
  (wrows?`<div class="hzcur-tw"><table class="hzcur-t f-wt"><thead><tr><th>Chữ</th><th>Từ</th><th>Pinyin</th><th>Âm Hán–Việt từng chữ</th><th>Nghĩa của từ</th><th>Cấp</th></tr></thead><tbody>${wrows}</tbody></table></div>`:'<p class="fine">Chưa có từ HSK 1–6 phù hợp trong dữ liệu.</p>')+
  `<h4 class="f-h">E. Bài tập</h4><div id="hzfam-quiz">${quiz?qHTML():''}</div><div id="hzfam-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-f-retry="1">${quiz?'Làm lại với bộ câu hỏi mới':'Bắt đầu bài tập'}</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Cấu tạo theo hz-mmah.js, mức “Tham khảo”. Nghĩa chữ theo Thiều Chửu khi có nhãn TC; nghĩa còn lại do AI hỗ trợ, chưa xác minh.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b></p><div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost'+(OKCH(o)||/^[⺀-⿟]$/.test(o)?' zh':'');if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-f-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine" aria-live="polite">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- sinh bài tập (chỉ từ dữ liệu họ chữ; đáp án luôn xác định) ---------- */
function leaves(ids){return[...String(ids||'')].filter(c=>!/[⿰-⿻]/.test(c))}
function buildQuiz(f){const fs=F(),sv=SEM(),P=f.p;
  const all=fs.flatMap(g=>g.m.map(m=>({...m,fam:g.p,famPy:g.py})));
  const others=all.filter(m=>m.fam!==P&&!leaves(m.ids).includes(P));
  const used=new Set(),take=a=>{const b=a.filter(m=>!used.has(m.c));const m=pick(b.length?b:a);used.add(m.c);return m};
  const semOK=f.m.filter(m=>OKCH(m.sem)&&m.fs==='ref');
  const semUniq=semOK.filter(m=>f.m.filter(x=>x.sem===m.sem).length===1);
  const pool=uniq([...fs.map(g=>g.p),...all.map(m=>m.sem)]).filter(OKCH);
  const out=[];
  { // 1. Tìm người cùng họ
    const m=take(f.m),d=shuf(others).filter((x,i,a)=>a.findIndex(y=>y.c===x.c)===i).slice(0,3);
    out.push({p:`Chữ nào dưới đây <b>cùng họ</b> với ${esc(P)} (có thanh phù là ${esc(P)})?`,o:shuf([m.c,...d.map(x=>x.c)]),a:m.c,
      b:`${esc(m.c)} = ${esc(m.sem)} + ${esc(P)}: ${esc(P)} là thanh phù, ${esc(m.c)} đọc ${esc(m.py)}. Các chữ còn lại có thanh phù khác.`}) }
  { // 2. Nhận diện thanh phù
    const m=take(semOK),lv=leaves(m.ids),d=shuf(pool.filter(c=>!lv.includes(c)&&c!==P&&c!==m.sem)).slice(0,2);
    out.push({p:`Trong chữ ${esc(m.c)}, thành phần nào là <b>thanh phù</b> (gợi âm)?`,o:shuf([P,m.sem,...d]),a:P,
      b:`${esc(m.c)} = ${esc(m.sem)} (hình phù) + ${esc(P)} (thanh phù, gợi âm) theo hz-mmah.js. ${esc(m.c)} đọc ${esc(m.py)}.`}) }
  { // 3. Đoán âm đọc (chỉ chữ cùng vần/cùng âm tiết với chữ gốc)
    const c3=f.m.filter(m=>['same','tone','near','rhyme'].includes(rel(m.py,f.py).k));
    if(c3.length){const m=take(c3),ap=pparts(m.py);
      const dp=uniq(others.map(x=>x.py).filter(p=>{const q=pparts(p);return q.core!==ap.core&&q.base!==ap.base})).slice(0,40);
      const d=shuf(dp).slice(0,3);
      if(d.length===3)out.push({p:`${esc(P)} đọc là ${esc(f.py)}. Chữ ${esc(m.c)} cùng họ với ${esc(P)}: pinyin nào hợp lý nhất?`,o:shuf([m.py,...d]),a:m.py,
        b:`${esc(m.c)} đọc ${esc(m.py)} (${esc(rel(m.py,f.py).t.toLowerCase())} so với ${esc(f.py)}). Thanh phù chỉ gợi ý, không phải quy tắc tuyệt đối.`}) } }
  { // 4. Phân biệt hình phù
    const m=take(semOK),lv=leaves(m.ids),d=shuf(pool.filter(c=>!lv.includes(c)&&c!==P&&c!==m.sem)).slice(0,2);
    out.push({p:`Trong chữ ${esc(m.c)} (thanh phù ${esc(P)}), bộ phận nào là <b>hình phù</b> (gợi ý về nghĩa)?`,o:shuf([m.sem,P,...d]),a:m.sem,
      b:`${esc(m.sem)} là hình phù của ${esc(m.c)} theo hz-mmah.js (mức Tham khảo): ${esc(m.c)} = ${esc(m.sem)} + ${esc(P)}.`}) }
  { // 5. Ghép chữ
    const m=take(semUniq.length?semUniq:semOK);
    const same=all.filter(x=>x.c!==m.c&&x.sem===m.sem),fam=f.m.filter(x=>x.c!==m.c),rest=all.filter(x=>x.c!==m.c);
    let d=[];const add=a=>{for(const x of shuf(a)){if(d.length<3&&!d.includes(x.c)&&!(x.sem===m.sem&&x.fam===P))d.push(x.c)}};
    add(same.slice(0,1));add(fam.slice(0,1));add(rest);
    out.push({p:`Ghép hình phù ${esc(m.sem)} với thanh phù ${esc(P)} thì được chữ nào?`,o:shuf([m.c,...d.slice(0,3)]),a:m.c,
      b:`${esc(m.sem)} + ${esc(P)} = ${esc(m.c)} (${esc(m.py)}).`}) }
  return out}
function startQuiz(){const f=famOf(S.p);S.items=buildQuiz(f);S.ans={}}
/* ---------- dựng ---------- */
function paint(){if(!R)return;R.innerHTML=S.view==='fam'?famHTML(famOf(S.p)):listHTML();
  if(!document.getElementById('hzfam-style')){const s=document.createElement('style');s.id='hzfam-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-f-open]'))){const p=b.dataset.fOpen;if(!famOf(p))return;S={view:'fam',p,items:[],ans:{}};startQuiz();const s=famSt(p);ST.fam[p]={...s,seen:1};save();paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-f-list]'))){S={view:'list',p:null,items:[],ans:{}};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-f-retry]'))){startQuiz();paint();return}
  if((b=t.closest('[data-f-opt]'))){const [i,j]=b.dataset.fOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-f-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzfam-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=famSt(S.p);
      ST.fam[S.p]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
window.HZ_FAM={
  reset(){load();S={view:'list',p:null,items:[],ans:{}}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;paint()},
  count(){load();return F().filter(f=>famDone(f.p)).length},
  _test:{rel,pparts,buildQuiz,leaves,state:()=>S}
};
})();
