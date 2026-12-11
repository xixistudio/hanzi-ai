/* Học chữ Hán – chuyên đề bổ trợ 3: Nhóm chữ Hán dễ nhầm lẫn (易混淆汉字).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và hai chuyên đề trước. Đọc dữ liệu: hz-confuse.js (HZ_CONF).
   Trạng thái dữ liệu: Tham khảo (nghĩa Thiều Chửu nhãn TC; thành phần theo hz-mmah.js) hoặc Chưa xác minh (AI hỗ trợ / tự biên soạn). Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của từ ghép.
   Tiến độ riêng: localStorage "hanziai.hz.conf1" (không đụng cur1, fam1, sem1). Bài tập chỉ dùng pinyin, nghĩa Thiều Chửu, thành phần hz-mmah.js và nghĩa tiếng Anh hsk-data.js; không dùng nghĩa hay mẹo chưa xác minh làm đáp án hoặc đáp án nhiễu. Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.conf1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_CONF||[];
/* ---------- tiến độ riêng ---------- */
let ST={grp:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.grp)?o:{grp:{}}}catch(e){ST={grp:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.grp[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzcf .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzcf .f-sh{font-size:15px;white-space:nowrap}.hzcf .f-card b{font-size:14px}
@media(max-width:640px){.hzcf .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzcf .f-st .a-hv{grid-row:3}}

.hzcf{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzcf .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzcf .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzcf .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzcf .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzcf .f-card:hover{border-color:var(--f-pho)}
.hzcf .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzcf .f-card small{color:var(--f-sub)}
.hzcf .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzcf .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzcf .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzcf .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzcf .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzcf .f-root dt{color:var(--f-sub)}.hzcf .f-root dd{margin:0;font-weight:700}
.hzcf .f-pho{color:var(--f-pho);font-weight:700}.hzcf .f-sem{color:var(--f-sem);font-weight:700}
.hzcf .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzcf .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzcf .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzcf .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzcf .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzcf .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzcf .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzcf .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzcf .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzcf td.zh,.hzcf .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzcf .f-cmp{font-size:12px;color:var(--f-sub)}
.hzcf .f-cmp.same,.hzcf .f-cmp.tone,.hzcf .f-cmp.near,.hzcf .f-cmp.rhyme{color:var(--f-sem)}
.hzcf .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzcf .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzcf .a-py,.hzcf .f-rt th:nth-child(2){white-space:nowrap}.hzcf .f-st td:last-child{min-width:96px}.hzcf .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzcf .hzcur-t{min-width:560px}
@media(max-width:640px){.hzcf .hzcur-t{min-width:0;width:100%}.hzcf .f-warn{font-size:14px;line-height:1.6}.hzcf .f-rt thead,.hzcf .f-wt thead{display:none}
.hzcf .f-rt,.hzcf .f-rt tbody,.hzcf .f-wt,.hzcf .f-wt tbody{display:block}
.hzcf .f-rt tr,.hzcf .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzcf .f-rt td,.hzcf .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzcf .f-rt td[data-l]::before,.hzcf .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzcf .f-rt .a-ch{grid-column:1;grid-row:1}.hzcf .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzcf .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzcf .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzcf .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzcf .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzcf .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzcf .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzcf .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzcf .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzcf .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzcf .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzcf .hzcur-t td,.hzcf .hzcur-t th{vertical-align:top}
.hzcf .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzcf .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzcf .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzcf .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzcf .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzcf .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzcf .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzcf .cf-big{font-size:26px;letter-spacing:.04em}
.hzcf .cf-ttl{letter-spacing:.12em}
.hzcf .f-card .cf-big{line-height:1.25}
.hzcf .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzcf .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzcf .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzcf .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzcf .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzcf .cf-mn{font-size:14px;margin:4px 0}
.hzcf .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzcf .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzcf .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzcf .cf-cp{white-space:nowrap}
.hzcf .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzcf .f-warn p{margin:3px 0}
@media(max-width:640px){.hzcf .cf-row{grid-template-columns:1fr 1fr}.hzcf .cf-glyph{font-size:46px!important}.hzcf .cf-qrow{font-size:30px}}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const hvTxt=c=>((window.HZ_HV||{})[c]||[]).join(' / ');
const hvCell=m=>{const a=m.hv||[];return !a.length?'<span class="f-cmp">chưa có trong hz-hv.js</span>':a.length>1?`${esc(a.join(' / '))} <i class="f-b unv" title="Chữ có nhiều âm Hán–Việt. Dữ liệu không cho biết âm nào ứng với pinyin nào, nên đây chỉ là danh sách âm tham khảo.">nhiều âm · tham khảo</i>`:esc(a[0])};
const TIP_TC='Nghĩa có trong Thiều Chửu (hz-vi.js, CC0). Mức Tham khảo, chưa đối chiếu độc lập.',TIP_AI='Nội dung do AI hỗ trợ / tự biên soạn, chưa có nguồn đối chiếu.';
const meanCell=x=>(x.vi?`<span>${esc(x.vi)}</span> <i class="f-b ref" title="${TIP_TC}">TC</i>`:'')+(x.vm?`<div class="f-vm">${x.vi?'hiện đại: ':''}${esc(x.vm)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i></div>`:'');
const mark=s=>esc(s).replace(/«(.*?)»/g,'<mark class="cf-mk">$1</mark>');
const unvB=`<i class="f-b unv" title="${TIP_AI}">tham khảo · chưa xác minh</i>`;
const CATS={1:'Khác nét',2:'Khác vị trí nét',3:'Khác bộ phận',4:'Dễ nhầm khi đọc',5:'Dễ nhầm về nghĩa và cách dùng'};
let R=null,S={view:'list',id:null,items:[],ans:{}};
const grpOf=id=>F().find(g=>g.id===id);
/* ---------- danh sách ---------- */
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.id)).length;
  const sec=Object.keys(CATS).map(k=>{const a=gs.filter(g=>g.cat==+k);if(!a.length)return'';
    return `<h4 class="f-h">${CATS[k]} <small class="f-cmp">${a.length} nhóm</small></h4><div class="f-grid cf-grid">${a.map(g=>`<button type="button" class="f-card${gDone(g.id)?' is-done':''}" data-k-open="${esc(g.id)}"><span class="f-big cf-big">${esc([...g.id].join(' '))}</span><small>${g.m.length} chữ</small><span class="f-tag">${gDone(g.id)?'Đã đạt '+gSt(g.id).best+'%':gSt(g.id).seen?'Đã xem':'Mới'}</span></button>`).join('')}</div>`}).join('');
  return `<div class="hzfam hzcf"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Nhóm chữ Hán dễ nhầm lẫn <span class="zh">易混淆汉字</span></span>',`${dn}/${gs.length} nhóm đã đạt`)+
  `<p class="f-intro">Nhiều chữ giản thể trông gần giống nhau: chỉ khác một nét, vị trí một nét, một bộ phận, cách đọc hoặc cách dùng. Mỗi nhóm đặt các chữ cạnh nhau, chỉ ra điểm khác và có bài tập 5 câu. Phần giải thích điểm khác và mẹo nhớ do Hanzi AI tự biên soạn, ghi rõ là tham khảo. Chuyên đề này bổ trợ giáo trình 32 bài và có tiến độ riêng.</p>`+sec+`</div>`}
/* ---------- trang nhóm ---------- */
function groupHTML(g){
  const cards=g.m.map(m=>`<div class="cf-ch"><button type="button" class="hzcur-ch cf-glyph zh" data-copen="${esc(m.c)}" aria-label="Mở hồ sơ chữ ${esc(m.c)}">${esc(m.c)}</button><div class="cf-py">${esc(m.py)}</div><div class="cf-hv">${hvCell(m)}</div><div class="cf-mn">${meanCell(m)}</div><div class="cf-nt"><span class="f-cmp">Điểm khác:</span> ${mark(m.n)}</div></div>`).join('');
  const rows=g.m.filter(m=>m.w).map(m=>{const w=m.w;return `<tr><td class="a-c zh" data-l="Chữ trong nhóm">${esc(m.c)}</td><td class="a-w zh"><b>${esc(w.w)}</b></td><td class="a-py">${esc(w.py)}</td><td class="a-hv f-cmp" data-l="Hán–Việt từng chữ (tham khảo)">${[...w.w].map(ch=>esc(hvTxt(ch)||'?')).join(' · ')}</td><td class="a-mn">${esc(w.vi)} <i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>${w.en?`<span class="f-en">${esc(w.en)}</span>`:''}</td><td class="a-lv f-lv">HSK ${w.lv}</td></tr>`}).join('');
  const nw=g.m.filter(m=>!m.w).map(m=>m.c).join(' ');
  const comp=g.ids?g.m.filter(m=>m.lf).map(m=>`<span class="cf-cp"><b class="zh">${esc(m.c)}</b> = <span class="zh">${esc(m.lf.join(' + '))}</span></span>`).join(''):'';
  const quiz=S.items.length;
  return `<div class="hzfam hzcf"><div class="f-top"><button type="button" class="cls-back" data-k-list="1">← Danh sách nhóm</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`<span>Nhóm <span class="zh cf-ttl">${esc([...g.id].join(' '))}</span></span>`,`${g.m.length} chữ · ${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':'bài tập 5 câu'}`)+
  `<p class="f-key">${CATS[g.cat]} · <i class="f-b ref">TC</i> có trong Thiều Chửu (Tham khảo) · <i class="f-b unv">chưa xác minh</i> do AI hỗ trợ hoặc tự biên soạn. Phần được tô sáng là chỗ cần chú ý.</p>`+
  `<h4 class="f-h">1. Các chữ đặt cạnh nhau</h4><div class="cf-row">${cards}</div>`+
  `<h4 class="f-h">2. Điểm khác biệt và mẹo ghi nhớ</h4><div class="f-warn"><p><b>Điểm khác:</b> ${esc(g.diff)}</p><p><b>Mẹo nhớ:</b> ${mark(g.tip)} ${unvB}</p></div>`+
  (g.use?`<div class="f-intro"><b>Cách dùng.</b> ${esc(g.use)} ${unvB}</div>`:'')+
  (comp?`<h4 class="f-h">3. Thành phần theo nguồn</h4><p class="f-key">Cấu tạo theo hz-mmah.js (Make Me a Hanzi, LGPL v3), mức Tham khảo.</p><div class="cf-cps">${comp}</div>`:'')+
  `<h4 class="f-h">${comp?'4':'3'}. Từ ví dụ trong HSK</h4><p class="f-key">Từ lấy từ HSK 3.0 cấp 1–6 (hsk-data.js). Chưa có câu ví dụ vì dự án chưa có nguồn câu. Nghĩa của <b>cả từ</b>, không phải tổng nghĩa từng chữ. Dòng nhỏ là nghĩa tiếng Anh trong hsk-data.js.${nw?` Không có từ HSK 1–6 trong dữ liệu cho: ${esc(nw)}.`:''}</p>`+
  (rows?`<div class="hzcur-tw"><table class="hzcur-t f-wt"><thead><tr><th>Chữ</th><th>Từ</th><th>Pinyin</th><th>Âm Hán–Việt từng chữ</th><th>Nghĩa của từ</th><th>Cấp</th></tr></thead><tbody>${rows}</tbody></table></div>`:'')+
  `<h4 class="f-h">${comp?'5':'4'}. Bài tập</h4><div id="hzcf-quiz">${quiz?qHTML():''}</div><div id="hzcf-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-k-retry="1">${quiz?'Làm lại với bộ câu hỏi mới':'Bắt đầu bài tập'}</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Pinyin, Hán–Việt, nghĩa Thiều Chửu và từ HSK lấy từ dữ liệu của dự án. Điểm khác, mẹo nhớ, cách dùng và nghĩa hiện đại do AI hỗ trợ, chưa xác minh; câu hỏi không dùng những phần này làm đáp án.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b></p>${q.row?`<div class="cf-qrow zh">${q.row.map(esc).join(' ')}</div>`:''}<div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-k-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- sinh bài tập: chỉ dùng pinyin, nghĩa Thiều Chửu, thành phần hz-mmah.js và nghĩa tiếng Anh hsk-data.js ---------- */
const OKC=c=>/^[㐀-䶿一-鿿]$/.test(c);
function buildQuiz(g){const gs=F(),all=gs.flatMap(x=>x.m.map(m=>({...m,gid:x.id}))),own=g.m.map(m=>({...m,gid:g.id})),oth=all.filter(m=>m.gid!==g.id);
  const used=new Set(),take=a=>{const b=a.filter(m=>!used.has(m.c));const m=pick(b.length?b:a);used.add(m.c);return m};
  const T={};
  T.odd=()=>{if(own.length<2)return null;const o=take(own),mj=pick(own.filter(x=>x.c!==o.c));
    const more=shuf(uniq([...own.filter(x=>x.c!==o.c&&x.c!==mj.c).map(x=>x.c),...oth.map(x=>x.c)])).slice(0,2);
    return{p:`Trong hàng chữ sau, chữ nào chỉ xuất hiện <b>một lần</b>?`,row:shuf([mj.c,mj.c,mj.c,mj.c,o.c]),o:shuf([o.c,mj.c,...more]),a:o.c,
      b:`${esc(o.c)} chỉ xuất hiện một lần, còn ${esc(mj.c)} xuất hiện 4 lần. Điểm khác giữa hai chữ: ${esc(o.n.replace(/[«»]/g,''))} (so với ${esc(mj.n.replace(/[«»]/g,''))}).`}};
  T.tc=()=>{const c=own.filter(m=>m.ms==='tc'&&m.kw&&m.kc);if(!c.length)return null;const t=take(c),ban=new Set([t.c,...t.kc]);
    const d=shuf(all.filter(x=>!ban.has(x.c)&&x.ms==='tc'&&x.vi&&!(x.kc||[]).includes(t.c))).slice(0,3);if(d.length<3)return null;
    return{p:`Chữ nào có nghĩa “<b>${esc(t.kw)}</b>” theo Thiều Chửu?`,o:shuf([t.c,...d.map(x=>x.c)]),a:t.c,b:`Mục Thiều Chửu của ${esc(t.c)} ghi “${esc(t.vi)}”; ba chữ còn lại không có nghĩa này trong mục của chúng. Nghĩa Thiều Chửu là nghĩa cổ nên có thể khác nghĩa hiện đại.`}};
  T.cp=()=>{if(!g.ids)return null;const cand=[];for(const t of own){if(!t.lf)continue;const others=own.filter(o=>o.c!==t.c);
      for(const x of uniq(t.lf)){if(!OKC(x)||others.some(o=>o.lf&&o.lf.includes(x))||others.some(o=>o.c===x))continue;cand.push({t,x})}}
    if(!cand.length)return null;const {t,x}=pick(cand);
    const opt=[t,...shuf(own.filter(o=>o.c!==t.c&&o.lf&&!o.lf.includes(x)))];
    const fill=shuf(oth.filter(o=>o.lf&&!o.lf.includes(x)&&o.c!==x&&!opt.some(p=>p.c===o.c)));
    const o4=[...opt,...fill].slice(0,4);if(o4.length<4||!o4.some(p=>p.c===t.c))return null;
    return{p:`Chữ nào có thành phần <b class="zh">${esc(x)}</b> (theo hz-mmah.js)?`,o:shuf(o4.map(p=>p.c)),a:t.c,b:`${esc(t.c)} = ${esc(t.lf.join(' + '))}. Các chữ còn lại không có thành phần ${esc(x)}.`}};
  T.word=()=>{const c=own.filter(m=>m.w&&m.w.en);if(!c.length)return null;const t=take(c),k=t.w.en.split(';')[0].trim().toLowerCase();if(k.length<3)return null;
    const has=m=>m.w&&m.w.en&&m.w.en.toLowerCase().includes(k);
    const d=shuf(all.filter(m=>m.c!==t.c&&m.w&&m.w.en&&m.w.w!==t.w.w&&!has(m))).filter((m,i,a)=>a.findIndex(y=>y.w.w===m.w.w)===i);
    const near=d.filter(m=>m.gid===g.id),far=d.filter(m=>m.gid!==g.id),ds=[...near,...far].slice(0,3);if(ds.length<3||ds.some(m=>m.w.w===t.w.w))return null;
    return{p:`Từ nào có nghĩa tiếng Anh “<b>${esc(k)}</b>” (theo hsk-data.js)?`,o:shuf([t.w.w,...ds.map(m=>m.w.w)]),a:t.w.w,b:`${esc(t.w.w)} (${esc(t.w.py)}) nghĩa là “${esc(t.w.en)}” trong hsk-data.js. Từ này dùng chữ ${esc(t.c)}.`}};
  T.rd=()=>{const c=own.filter(m=>{const others=own.filter(o=>o.c!==m.c);return others.every(o=>!o.rd.includes(m.py))&&m.py});if(!c.length)return null;const t=take(c);
    const fill=shuf(oth.filter(o=>!o.rd.includes(t.py)&&o.c!==t.c)),opt=[...shuf(own.filter(o=>o.c!==t.c)).slice(0,3),...fill].slice(0,3);
    return{p:`Chữ nào đọc là <b>${esc(t.py)}</b>?`,o:shuf([t.c,...opt.map(o=>o.c)]),a:t.c,b:`${esc(t.c)} đọc ${esc(t.py)}${(t.hv||[]).length?' (Hán–Việt: '+esc(t.hv.join(' / '))+')':''}. Các chữ còn lại có cách đọc khác.`}};
  T.ctx=()=>{const c=own.filter(m=>m.w);if(!c.length)return null;const t=take(c),d=shuf(all.filter(m=>m.w&&m.gid!==g.id&&!m.w.w.includes(t.c)&&m.w.w!==t.w.w)).filter((m,i,a)=>a.findIndex(y=>y.w.w===m.w.w)===i).slice(0,3);if(d.length<3)return null;
    return{p:`Từ nào dưới đây có chứa chữ <b class="zh">${esc(t.c)}</b>?`,o:shuf([t.w.w,...d.map(m=>m.w.w)]),a:t.w.w,b:`${esc(t.w.w)} (${esc(t.w.py)}) có chứa chữ ${esc(t.c)}. Ba từ còn lại không có chữ này.`}};
  const order=['odd','tc','cp','word','rd'],out=[],types=[];
  for(const k of order){const q=T[k]();if(q){out.push(q);types.push(k)}}
  const fb=['ctx','odd','word','tc','rd','cp'];let guard=0;
  while(out.length<5&&guard++<40){const k=fb[guard%fb.length],q=T[k]();if(q&&!out.some(o=>o.p===q.p&&o.a===q.a)){out.push(q);types.push(k)}}
  return out.slice(0,5)}
function startQuiz(){S.items=buildQuiz(grpOf(S.id));S.ans={}}
/* ---------- dựng ---------- */
function paint(){if(!R)return;R.innerHTML=S.view==='grp'?groupHTML(grpOf(S.id)):listHTML();
  if(!document.getElementById('hzcf-style')){const s=document.createElement('style');s.id='hzcf-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-k-open]'))){const id=b.dataset.kOpen;if(!grpOf(id))return;S={view:'grp',id,items:[],ans:{}};startQuiz();ST.grp[id]={...gSt(id),seen:1};save();paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-k-list]'))){S={view:'list',id:null,items:[],ans:{}};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-k-retry]'))){startQuiz();paint();return}
  if((b=t.closest('[data-k-opt]'))){const [i,j]=b.dataset.kOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-k-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzcf-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.grp[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
window.HZ_CONF_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{}}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;paint()},
  count(){load();return F().filter(g=>gDone(g.id)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
