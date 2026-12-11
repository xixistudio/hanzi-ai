/* Học chữ Hán – chuyên đề bổ trợ 4: Chữ Hán đa âm (多音字).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và ba chuyên đề trước. Đọc dữ liệu: hz-poly.js (HZ_POLY).
   Trạng thái dữ liệu: Tham khảo (nghĩa Thiều Chửu nhãn TC; pinyin/cấp/nghĩa Anh của từ từ hsk-data.js) hoặc Chưa xác minh (nghĩa tiếng Việt, giải thích do AI hỗ trợ). Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của từ ghép.
   Tiến độ riêng: localStorage "hanziai.hz.poly1". Bài tập chỉ dùng âm đọc hz-data, pinyin và nghĩa tiếng Anh hsk-data; không dùng nội dung chưa xác minh làm đáp án. Không có audio; không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.poly1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_POLY||[];
let ST={ch:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.ch)?o:{ch:{}}}catch(e){ST={ch:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.ch[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzpl .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzpl .f-sh{font-size:15px;white-space:nowrap}.hzpl .f-card b{font-size:14px}
@media(max-width:640px){.hzpl .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzpl .f-st .a-hv{grid-row:3}}

.hzpl{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzpl .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzpl .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzpl .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzpl .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzpl .f-card:hover{border-color:var(--f-pho)}
.hzpl .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzpl .f-card small{color:var(--f-sub)}
.hzpl .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzpl .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzpl .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzpl .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzpl .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzpl .f-root dt{color:var(--f-sub)}.hzpl .f-root dd{margin:0;font-weight:700}
.hzpl .f-pho{color:var(--f-pho);font-weight:700}.hzpl .f-sem{color:var(--f-sem);font-weight:700}
.hzpl .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzpl .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzpl .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzpl .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzpl .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzpl .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzpl .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzpl .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzpl .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzpl td.zh,.hzpl .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzpl .f-cmp{font-size:12px;color:var(--f-sub)}
.hzpl .f-cmp.same,.hzpl .f-cmp.tone,.hzpl .f-cmp.near,.hzpl .f-cmp.rhyme{color:var(--f-sem)}
.hzpl .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzpl .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzpl .a-py,.hzpl .f-rt th:nth-child(2){white-space:nowrap}.hzpl .f-st td:last-child{min-width:96px}.hzpl .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzpl .hzcur-t{min-width:560px}
@media(max-width:640px){.hzpl .hzcur-t{min-width:0;width:100%}.hzpl .f-warn{font-size:14px;line-height:1.6}.hzpl .f-rt thead,.hzpl .f-wt thead{display:none}
.hzpl .f-rt,.hzpl .f-rt tbody,.hzpl .f-wt,.hzpl .f-wt tbody{display:block}
.hzpl .f-rt tr,.hzpl .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzpl .f-rt td,.hzpl .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzpl .f-rt td[data-l]::before,.hzpl .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzpl .f-rt .a-ch{grid-column:1;grid-row:1}.hzpl .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzpl .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzpl .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzpl .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzpl .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzpl .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzpl .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzpl .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzpl .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzpl .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzpl .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzpl .hzcur-t td,.hzpl .hzcur-t th{vertical-align:top}
.hzpl .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzpl .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzpl .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzpl .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzpl .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzpl .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzpl .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzpl .cf-big{font-size:26px;letter-spacing:.04em}
.hzpl .cf-ttl{letter-spacing:.12em}
.hzpl .f-card .cf-big{line-height:1.25}
.hzpl .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzpl .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzpl .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzpl .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzpl .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzpl .cf-mn{font-size:14px;margin:4px 0}
.hzpl .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzpl .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzpl .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzpl .cf-cp{white-space:nowrap}
.hzpl .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzpl .f-warn p{margin:3px 0}
@media(max-width:640px){.hzpl .cf-row{grid-template-columns:1fr 1fr}.hzpl .cf-glyph{font-size:46px!important}.hzpl .cf-qrow{font-size:30px}}

.hzpl .pl-hero{text-align:center;margin:6px 0 10px}
.hzpl .pl-glyph{font-size:96px!important;min-width:140px;padding:8px 18px!important;line-height:1.1}
.hzpl .pl-rl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px}
.hzpl .pl-pill{border:1px solid var(--f-line);border-radius:999px;padding:2px 12px;font-weight:700;background:var(--f-paper)}
.hzpl .pl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:6px 0}
.hzpl .pl-rd{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px}
.hzpl .pl-rd.none{opacity:.75;border-style:dashed}
.hzpl .pl-py{font-size:26px;font-weight:800;letter-spacing:.02em}
.hzpl .pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hzpl .pl-chip{border:1px solid var(--f-line);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer;text-align:left;font:inherit;line-height:1.25}
.hzpl .pl-chip .zh{font-size:20px;display:block}.hzpl .pl-chip small{font-size:11px;color:var(--f-sub)}
.hzpl .pl-chip.on{border-color:var(--f-pho);background:var(--k-wash,#f3e2df)}
.hzpl .pl-wd{margin-top:8px;padding:8px 10px;border-left:3px solid var(--f-pho);font-size:14px;display:grid;gap:3px}
.hzpl .pl-wz{font-size:22px}.hzpl .pl-wp{font-weight:700}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const TIP_TC='Nghĩa có trong Thiều Chửu (hz-vi.js, CC0). Mức Tham khảo, là nghĩa của cả chữ, không chia theo âm đọc.',TIP_AI='Nội dung do AI hỗ trợ / tự biên soạn, chưa có nguồn đối chiếu.';
const unvB=`<i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>`;
const hvTxt=c=>((window.HZ_HV||{})[c]||[]).join(' / ');
const hl=(w,c)=>[...w].map(x=>x===c?`<mark class="cf-mk">${esc(x)}</mark>`:esc(x)).join('');
let R=null,S={view:'list',id:null,items:[],ans:{},open:null};
const chOf=id=>F().find(g=>g.c===id);
const ev=g=>g.r.filter(r=>r.w.length);
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.c)).length;
  const sec=[['Hai âm đọc',g=>g.r.length===2],['Ba âm đọc trở lên',g=>g.r.length>=3]].map(([t,f])=>{const a=gs.filter(f);if(!a.length)return'';
    return `<h4 class="f-h">${t} <small class="f-cmp">${a.length} chữ</small></h4><div class="f-grid cf-grid">${a.map(g=>`<button type="button" class="f-card${gDone(g.c)?' is-done':''}" data-p-open="${esc(g.c)}"><span class="f-big cf-big zh">${esc(g.c)}</span><small>${esc(ev(g).map(r=>r.py).join(' · '))}</small><span class="f-tag">${gDone(g.c)?'Đã đạt '+gSt(g.c).best+'%':gSt(g.c).seen?'Đã xem':'Mới'}</span></button>`).join('')}</div>`}).join('');
  return `<div class="hzfam hzpl"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Chữ Hán đa âm <span class="zh">多音字</span></span>',`${dn}/${gs.length} chữ đã đạt`)+
  `<p class="f-intro">Một số chữ Hán có nhiều cách đọc, mỗi cách gắn với nghĩa và từ khác nhau. Mỗi chữ có thẻ riêng cho từng âm đọc, từ ví dụ lấy từ HSK 1–6 và bài tập 5 câu. Âm đọc lấy từ dữ liệu của dự án; nghĩa tiếng Việt của âm đọc và của từ do Hanzi AI tự biên soạn, ghi rõ là chưa xác minh. Chuyên đề có tiến độ riêng, không ảnh hưởng 32 bài.</p>`+sec+`</div>`}
function wordDetail(g,r,w){return `<div class="pl-wd"><div><b class="zh pl-wz">${hl(w.w,g.c)}</b> <span class="pl-wp">${esc(w.py)}</span> <span class="f-lv">HSK ${w.lv}</span></div><div>${esc(w.vi)} ${unvB}</div>${w.en?`<div class="f-en">${esc(w.en)} <span class="f-cmp">(hsk-data.js)</span></div>`:''}<div class="f-cmp">Hán–Việt từng chữ (tham khảo, không ghép thành âm của từ): ${[...w.w].map(ch=>`<span class="zh">${esc(ch)}</span> ${esc(hvTxt(ch)||'?')}`).join(' · ')}</div></div>`}
function chHTML(g){
  const cards=g.r.map((r,ri)=>{const wl=r.w.map((w,wi)=>{const k=ri+'|'+wi;return `<button type="button" class="pl-chip${S.open===k?' on':''}" data-p-w="${k}"><span class="zh">${hl(w.w,g.c)}</span><small>${esc(w.vi)}</small></button>`}).join('');
    const od=S.open&&S.open.split('|')[0]==String(ri)?wordDetail(g,r,r.w[+S.open.split('|')[1]]):'';
    return `<div class="pl-rd${r.w.length?'':' none'}"><div class="pl-py">${esc(r.py)}</div>${r.m?`<div class="cf-mn">${esc(r.m)} ${unvB}</div>`:''}${r.w.length?`<div class="pl-chips">${wl}</div>${od}`:`<div class="f-cmp">Có trong hz-data.js, chưa có từ HSK 1–6 làm ví dụ trong dữ liệu. Mức Tham khảo.</div>`}</div>`}).join('');
  const quiz=S.items.length;
  const tcc=g.tc?`<p class="f-key"><i class="f-b ref" title="${TIP_TC}">TC</i> Thiều Chửu (nghĩa cổ của cả chữ, không chia theo âm đọc): ${esc(g.tc)}${g.tc.length>=140?'…':''}</p>`:'';
  return `<div class="hzfam hzpl"><div class="f-top"><button type="button" class="cls-back" data-p-list="1">← Danh sách chữ</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr('<span>Chữ đa âm</span>',`${ev(g).length} âm có từ ví dụ · ${gDone(g.c)?'đã đạt '+gSt(g.c).best+'%':'bài tập 5 câu'}`)+
  `<div class="pl-hero"><button type="button" class="hzcur-ch cf-glyph pl-glyph zh" data-copen="${esc(g.c)}" aria-label="Mở hồ sơ chữ ${esc(g.c)}">${esc(g.c)}</button><div class="cf-hv">Hán–Việt (danh sách tham khảo theo chữ): ${esc(g.hv.length?g.hv.join(' / '):'chưa có trong hz-hv.js')}</div><div class="pl-rl">${ev(g).map(r=>`<span class="pl-pill">${esc(r.py)}</span>`).join('')}</div></div>`+
  tcc+
  `<h4 class="f-h">1. Cách phân biệt các âm đọc</h4><div class="f-warn"><p>${esc(g.d)} ${unvB}</p></div>`+
  `<h4 class="f-h">2. Từng âm đọc và từ ví dụ</h4><p class="f-key">Nhấn vào một từ để xem pinyin, cấp HSK, nghĩa và Hán–Việt từng chữ. Chữ đang học được tô sáng. Từ ví dụ lấy từ hsk-data.js, chỉ khi pinyin của từ khớp âm đọc. Chưa có câu ví dụ vì dự án chưa có nguồn câu.</p><div class="pl-grid">${cards}</div>`+
  `<h4 class="f-h">3. Bài tập</h4><p class="f-key">Dự án chưa có audio nên không có bài nghe; thay vào đó là bài đọc pinyin và nhận diện từ.</p><div id="hzpl-quiz">${quiz?qHTML():''}</div><div id="hzpl-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-p-retry="1">Làm lại với bộ câu hỏi mới</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Âm đọc từ hz-data.js; từ, pinyin, cấp HSK và nghĩa tiếng Anh từ hsk-data.js; Hán–Việt từ hz-hv.js; nghĩa Thiều Chửu từ hz-vi.js. Nghĩa tiếng Việt của âm đọc và của từ, cùng lời giải thích, do AI hỗ trợ và chưa xác minh; câu hỏi không dùng chúng làm đáp án.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b></p><div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-p-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- bài tập: chỉ dùng âm đọc hz-data, pinyin/nghĩa tiếng Anh hsk-data; không dùng nghĩa/giải thích chưa xác minh ---------- */
function buildQuiz(g){const gs=F(),ents=gs.flatMap(x=>x.r.flatMap(r=>r.w.map(w=>({c:x.c,rd:r.py,...w})))),own=ents.filter(e=>e.c===g.c),oth=ents.filter(e=>e.c!==g.c);
  const pset=new Set(g.r.map(r=>r.py)),evr=uniq(own.map(e=>e.rd)),allSyl=uniq(gs.flatMap(x=>x.r.map(r=>r.py))).filter(s=>!pset.has(s));
  const used=new Set(),take=a=>{const b=a.filter(e=>!used.has(e.w));const e=pick(b.length?b:a);used.add(e.w);return e};
  const sylOpts=(ok,more)=>{const o=uniq([ok,...shuf(more.filter(x=>x!==ok)),...shuf(allSyl)]).slice(0,4);return o.length===4?shuf(o):null};
  const T={};
  T.a=()=>{const t=take(own),o=sylOpts(t.rd,evr.filter(x=>x!==t.rd));if(!o)return null;
    return{p:`Trong từ <b class="zh">${esc(t.w)}</b>, chữ <b class="zh">${esc(g.c)}</b> đọc là gì?`,o,a:t.rd,b:`${esc(t.w)} đọc ${esc(t.py)} (hsk-data.js), nên ${esc(g.c)} đọc ${esc(t.rd)}.`}};
  T.b=()=>{const t=take(own),near=shuf(own.filter(e=>e.rd!==t.rd&&e.w!==t.w)),far=shuf(oth.filter(e=>e.py!==t.py));
    const ds=uniq([...near.map(e=>e.w),...far.map(e=>e.w)]).filter(x=>x!==t.w).slice(0,3);if(ds.length<3)return null;
    const py=t.py;if([...near,...far].some(e=>ds.includes(e.w)&&e.py===py))return null;
    return{p:`Từ nào đọc là <b>${esc(py)}</b>?`,o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} đọc ${esc(py)}. Ba từ còn lại có pinyin khác.`}};
  T.c=()=>{const c=own.filter(e=>e.en&&!/^(erhua|variant|abbr|surname)/i.test(e.en)&&e.en.split(/[;,(]/)[0].trim().length>=3);if(!c.length)return null;const t=take(c),k=t.en.split(/[;,(]/)[0].trim().toLowerCase();
    const bad=e=>!e.en||e.en.toLowerCase().includes(k);
    const near=shuf(own.filter(e=>e.w!==t.w&&!bad(e))),far=shuf(oth.filter(e=>!bad(e))),ds=uniq([...near.map(e=>e.w),...far.map(e=>e.w)]).filter(x=>x!==t.w).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ nào có nghĩa tiếng Anh “<b>${esc(k)}</b>” (theo hsk-data.js)?`,o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}) nghĩa là “${esc(t.en)}” trong hsk-data.js; ở từ này ${esc(g.c)} đọc ${esc(t.rd)}.`}};
  T.d=()=>{const t=take(own),n=[...t.w].length,idx=[...t.w].indexOf(g.c),sy=t.py.split(/\s+/);if(sy.length!==n)return null;
    const alt=evr.filter(x=>x!==t.rd).map(x=>{const s=sy.slice();s[idx]=x;return s.join(' ')});
    const far=shuf(ents.filter(e=>e.w!==t.w&&e.py.split(/\s+/).length===n&&e.py!==t.py).map(e=>e.py));
    const o=uniq([t.py,...shuf(alt),...far]).slice(0,4);if(o.length<4)return null;
    if(ents.some(e=>e.w===t.w&&e.py!==t.py))return null;
    return{p:`Chọn pinyin đúng của từ <b class="zh">${esc(t.w)}</b>.`,o:shuf(o),a:t.py,b:`Theo hsk-data.js, ${esc(t.w)} đọc ${esc(t.py)}: chữ ${esc(g.c)} đọc ${esc(t.rd)}.`}};
  T.e=()=>{if(evr.length<2)return null;const r1=pick(evr),r2=pick(evr.filter(x=>x!==r1)),a=take(own.filter(e=>e.rd===r1)),b=take(own.filter(e=>e.rd===r2)),o=sylOpts(r2,evr);if(!o)return null;
    return{p:`Trong <b class="zh">${esc(a.w)}</b> (${esc(a.py)}), chữ <b class="zh">${esc(g.c)}</b> đọc <b>${esc(r1)}</b>. Còn trong <b class="zh">${esc(b.w)}</b>, chữ này đọc là gì?`,o,a:r2,b:`${esc(b.w)} đọc ${esc(b.py)} (hsk-data.js), nên ${esc(g.c)} đọc ${esc(r2)}, khác với ${esc(r1)} trong ${esc(a.w)}.`}};
  const out=[];for(const k of ['a','b','c','d','e']){const q=T[k]();if(q)out.push(q)}
  const fb=['b','d','a','c','e'];let guard=0;while(out.length<5&&guard++<50){const q=T[fb[guard%5]]();if(q&&!out.some(o=>o.p===q.p&&o.a===q.a))out.push(q)}
  return out.slice(0,5)}
function startQuiz(){S.items=buildQuiz(chOf(S.id));S.ans={}}
function paint(){if(!R)return;R.innerHTML=S.view==='ch'?chHTML(chOf(S.id)):listHTML();
  if(!document.getElementById('hzpl-style')){const s=document.createElement('style');s.id='hzpl-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-p-open]'))){const id=b.dataset.pOpen;if(!chOf(id))return;S={view:'ch',id,items:[],ans:{},open:null};startQuiz();ST.ch[id]={...gSt(id),seen:1};save();paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-p-list]'))){S={view:'list',id:null,items:[],ans:{},open:null};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-p-w]'))){S.open=S.open===b.dataset.pW?null:b.dataset.pW;const y=window.scrollY;paint();window.scrollTo(0,y);return}
  if((b=t.closest('[data-p-retry]'))){startQuiz();const q=R.querySelector('#hzpl-quiz');paint();const q2=R.querySelector('#hzpl-quiz');if(q2)q2.scrollIntoView({block:'start'});return}
  if((b=t.closest('[data-p-opt]'))){const [i,j]=b.dataset.pOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-p-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzpl-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.ch[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
window.HZ_POLY_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{},open:null}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;paint()},
  count(){load();return F().filter(g=>gDone(g.c)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
