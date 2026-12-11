/* Học chữ Hán – chuyên đề bổ trợ 5: Từ vựng dễ nhầm lẫn (易混淆词语).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và bốn chuyên đề trước. Đọc dữ liệu: hz-words.js (HZ_WORDS).
   Trạng thái dữ liệu: nguồn (hsk-data: pinyin, cấp, nghĩa Anh; hsk-detail: từ loại, Tham khảo; Tatoeba: câu và bản dịch, CC BY 2.0 FR) hoặc Chưa xác minh (nghĩa tiếng Việt, điểm khác, mẹo, câu hỏi tự biên soạn). Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của từ ghép.
   Tiến độ riêng: localStorage "hanziai.hz.words1". Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.words1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_WORDS||[];
let ST={g:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.g)?o:{g:{}}}catch(e){ST={g:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.g[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzwd .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzwd .f-sh{font-size:15px;white-space:nowrap}.hzwd .f-card b{font-size:14px}
@media(max-width:640px){.hzwd .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzwd .f-st .a-hv{grid-row:3}}

.hzwd{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzwd .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzwd .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzwd .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzwd .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzwd .f-card:hover{border-color:var(--f-pho)}
.hzwd .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzwd .f-card small{color:var(--f-sub)}
.hzwd .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzwd .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzwd .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzwd .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzwd .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzwd .f-root dt{color:var(--f-sub)}.hzwd .f-root dd{margin:0;font-weight:700}
.hzwd .f-pho{color:var(--f-pho);font-weight:700}.hzwd .f-sem{color:var(--f-sem);font-weight:700}
.hzwd .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzwd .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzwd .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzwd .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzwd .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzwd .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzwd .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzwd .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzwd .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzwd td.zh,.hzwd .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzwd .f-cmp{font-size:12px;color:var(--f-sub)}
.hzwd .f-cmp.same,.hzwd .f-cmp.tone,.hzwd .f-cmp.near,.hzwd .f-cmp.rhyme{color:var(--f-sem)}
.hzwd .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzwd .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzwd .a-py,.hzwd .f-rt th:nth-child(2){white-space:nowrap}.hzwd .f-st td:last-child{min-width:96px}.hzwd .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzwd .hzcur-t{min-width:560px}
@media(max-width:640px){.hzwd .hzcur-t{min-width:0;width:100%}.hzwd .f-warn{font-size:14px;line-height:1.6}.hzwd .f-rt thead,.hzwd .f-wt thead{display:none}
.hzwd .f-rt,.hzwd .f-rt tbody,.hzwd .f-wt,.hzwd .f-wt tbody{display:block}
.hzwd .f-rt tr,.hzwd .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzwd .f-rt td,.hzwd .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzwd .f-rt td[data-l]::before,.hzwd .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzwd .f-rt .a-ch{grid-column:1;grid-row:1}.hzwd .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzwd .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzwd .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzwd .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzwd .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzwd .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzwd .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzwd .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzwd .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzwd .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzwd .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzwd .hzcur-t td,.hzwd .hzcur-t th{vertical-align:top}
.hzwd .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzwd .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzwd .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzwd .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzwd .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzwd .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzwd .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzwd .cf-big{font-size:26px;letter-spacing:.04em}
.hzwd .cf-ttl{letter-spacing:.12em}
.hzwd .f-card .cf-big{line-height:1.25}
.hzwd .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzwd .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzwd .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzwd .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzwd .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzwd .cf-mn{font-size:14px;margin:4px 0}
.hzwd .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzwd .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzwd .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzwd .cf-cp{white-space:nowrap}
.hzwd .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzwd .f-warn p{margin:3px 0}
@media(max-width:640px){.hzwd .cf-row{grid-template-columns:1fr 1fr}.hzwd .cf-glyph{font-size:46px!important}.hzwd .cf-qrow{font-size:30px}}

.hzwd .pl-hero{text-align:center;margin:6px 0 10px}
.hzwd .pl-glyph{font-size:96px!important;min-width:140px;padding:8px 18px!important;line-height:1.1}
.hzwd .pl-rl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px}
.hzwd .pl-pill{border:1px solid var(--f-line);border-radius:999px;padding:2px 12px;font-weight:700;background:var(--f-paper)}
.hzwd .pl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:6px 0}
.hzwd .pl-rd{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px}
.hzwd .pl-rd.none{opacity:.75;border-style:dashed}
.hzwd .pl-py{font-size:26px;font-weight:800;letter-spacing:.02em}
.hzwd .pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hzwd .pl-chip{border:1px solid var(--f-line);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer;text-align:left;font:inherit;line-height:1.25}
.hzwd .pl-chip .zh{font-size:20px;display:block}.hzwd .pl-chip small{font-size:11px;color:var(--f-sub)}
.hzwd .pl-chip.on{border-color:var(--f-pho);background:var(--k-wash,#f3e2df)}
.hzwd .pl-wd{margin-top:8px;padding:8px 10px;border-left:3px solid var(--f-pho);font-size:14px;display:grid;gap:3px}
.hzwd .pl-wz{font-size:22px}.hzwd .pl-wp{font-weight:700}

.hzwd .wd-big{font-size:20px;line-height:1.35;word-break:keep-all}
.hzwd .wd-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:6px 0}
.hzwd .wd-card{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px;display:grid;gap:5px;align-content:start}
.hzwd .wd-w{font-size:40px;line-height:1.15;font-weight:700}
.hzwd .wd-pos{display:flex;flex-wrap:wrap;gap:5px}
.hzwd .wd-pos .pl-pill{font-size:12px;padding:1px 9px;font-weight:600}
.hzwd .wd-ex{list-style:none;margin:6px 0;padding:0;display:grid;gap:8px}
.hzwd .wd-ex li{border-left:3px solid var(--f-line);padding:4px 10px;display:grid;gap:2px}
.hzwd .wd-zh{font-size:20px}
.hzwd .wd-q{font-size:24px;letter-spacing:.03em;line-height:1.5}
.hzwd .wd-bl{display:inline-block;min-width:3em;border-bottom:2px solid currentColor;text-align:center}
.hzwd .wd-bad{text-decoration:underline wavy;text-underline-offset:4px;color:var(--f-pho)}
.hzwd .wd-flt{margin:6px 0 10px}.hzwd .wd-flt .k-chip{cursor:pointer;font:inherit}
@media(max-width:640px){.hzwd .wd-row{grid-template-columns:1fr}.hzwd .wd-w{font-size:34px}}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const TIP_AI='Nội dung do AI hỗ trợ / tự biên soạn, chưa có nguồn đối chiếu.';
const unvB=`<i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>`;
const POSN={v:'động từ',n:'danh từ',a:'tính từ',d:'phó từ',p:'giới từ',t:'từ chỉ thời gian',f:'từ phương vị',vn:'danh động từ',ad:'phó/tính từ',an:'danh/tính từ',b:'từ phân biệt',s:'từ chỉ nơi chốn',m:'số từ',g:'hình vị'};
const hl=(s,ws)=>{let h=esc(s);for(const w of ws)h=h.split(esc(w)).join('\u0001'+esc(w)+'\u0002');return h.replace(/\u0001/g,'<mark class="cf-mk">').replace(/\u0002/g,'</mark>')};
const LV=[['all','Tất cả'],['3','HSK 1–3'],['4','HSK 4'],['5','HSK 5–6']];
let R=null,S={view:'list',id:null,items:[],ans:{},flt:'all'};
const grpOf=id=>F().find(g=>g.id===id);
const inF=(g,f)=>f==='all'||(f==='3'&&g.lv<=3)||(f==='4'&&g.lv===4)||(f==='5'&&g.lv>=5);
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.id)).length,sh=gs.filter(g=>inF(g,S.flt));
  return `<div class="hzfam hzwd"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Từ vựng tiếng Trung dễ nhầm lẫn <span class="zh">易混淆词语</span></span>',`${dn}/${gs.length} nhóm đã đạt`)+
  `<p class="f-intro">Những từ có nghĩa gần nhau dễ dùng nhầm. Mỗi nhóm đặt các từ cạnh nhau, chỉ ra điểm giống, điểm khác, từ nào thay được hay không, có ví dụ có nguồn (Tatoeba) khi dữ liệu có và bài tập 5 câu. Nghĩa tiếng Việt, điểm khác và mẹo do Hanzi AI tự biên soạn, ghi rõ là chưa xác minh. Tiến độ lưu riêng, không ảnh hưởng 32 bài.</p>`+
  `<div class="k-chips wd-flt">${LV.map(([k,t])=>`<button type="button" class="k-chip${S.flt===k?' ok':''}" data-w-flt="${k}">${t}</button>`).join('')}</div>`+
  `<div class="f-grid cf-grid">${sh.map(g=>`<button type="button" class="f-card${gDone(g.id)?' is-done':''}" data-w-open="${esc(g.id)}"><span class="f-big wd-big zh">${esc(g.ws.map(w=>w.w).join(' · '))}</span><small>HSK ${Math.min(...g.ws.map(w=>w.lv))}–${g.lv}</small><span class="f-tag">${gDone(g.id)?'Đã đạt '+gSt(g.id).best+'%':gSt(g.id).seen?'Đã xem':'Mới'}</span></button>`).join('')}</div>`+(sh.length?'':'<p class="f-cmp">Không có nhóm ở cấp này.</p>')+`</div>`}
function wordCard(w){return `<div class="wd-card"><div class="wd-w zh">${esc(w.w)}</div><div class="cf-py">${esc(w.py)} <span class="f-lv">HSK ${w.lv}</span></div><div class="cf-hv">Hán–Việt từng chữ (tham khảo): ${w.hv.map(x=>`<span class="zh">${esc(x.c)}</span> ${esc(x.h.join('/')||'?')}`).join(' · ')}</div><div class="wd-pos">${w.pos.length?w.pos.map(p=>`<span class="pl-pill">${esc(POSN[p]||p)}</span>`).join(''):'<span class="f-cmp">chưa có từ loại</span>'}</div><div class="cf-mn">${esc(w.vi)} ${unvB}</div><div class="f-en">${esc(w.en)} <span class="f-cmp">(hsk-data.js)</span></div><div class="cf-nt"><span class="f-cmp">Điểm khác:</span> ${esc(w.df)} ${unvB}</div><div class="cf-nt"><span class="f-cmp">Kết hợp:</span> <span class="zh">${esc(w.col)}</span> ${unvB}</div></div>`}
function groupHTML(g){
  const ws=g.ws.map(w=>w.w),ex=g.ws.flatMap(w=>w.ex);
  const exH=ex.length?`<ul class="wd-ex">${ex.map(e=>`<li><div class="zh wd-zh">${hl(e.zh,ws)}</div><div class="f-cmp">${esc(e.py)} (pinyin do máy tạo)</div><div>${esc(e.vi)}</div><div class="f-cmp">Tatoeba · CC BY 2.0 FR · mã ${esc(e.id)}</div></li>`).join('')}</ul>`:`<p class="f-cmp">Chưa có câu ví dụ có nguồn cho nhóm này trong dữ liệu của dự án.</p>`;
  const quiz=S.items.length;
  return `<div class="hzfam hzwd"><div class="f-top"><button type="button" class="cls-back" data-w-list="1">← Danh sách nhóm</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`<span>Nhóm <span class="zh">${esc(ws.join(' · '))}</span></span>`,`${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':'bài tập 5 câu'}`)+
  `<p class="f-key"><i class="f-b unv">chưa xác minh</i> do AI hỗ trợ hoặc tự biên soạn. Pinyin, cấp HSK, nghĩa tiếng Anh từ hsk-data.js; từ loại từ hsk-detail.js (Tham khảo).</p>`+
  `<h4 class="f-h">1. Các từ đặt cạnh nhau</h4><div class="wd-row">${g.ws.map(wordCard).join('')}</div>`+
  `<h4 class="f-h">2. Giống và khác</h4><div class="f-warn"><p><b>Giống:</b> ${esc(g.same)}</p><p><b>Thay được:</b> ${esc(g.yes)}</p><p><b>Không thay được:</b> ${esc(g.no)}</p><p><b>Mẹo nhớ:</b> ${esc(g.tip)}</p><p>${unvB}</p></div>`+
  `<h4 class="f-h">3. Ví dụ có nguồn</h4>${exH}`+
  `<h4 class="f-h">4. Bài tập</h4><p class="f-key">Câu hỏi về nghĩa, từ loại và câu Tatoeba dựa trên dữ liệu nguồn. Câu có nhãn “tự biên soạn” do Hanzi AI viết và chưa xác minh.</p><div id="hzwd-quiz">${quiz?qHTML():''}</div><div id="hzwd-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-w-retry="1">Làm lại với bộ câu hỏi mới</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Câu ví dụ và bản dịch lấy nguyên văn từ Tatoeba (CC BY 2.0 FR). Nghĩa tiếng Việt, điểm khác, mẹo và các câu tự biên soạn do AI hỗ trợ, chưa xác minh. Âm Hán–Việt chỉ hiện theo từng chữ, không ghép thành âm của từ.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b> ${q.tag?`<i class="f-b ${q.tag==='own'?'unv':'ref'}">${q.tag==='own'?'tự biên soạn · chưa xác minh':'theo nguồn'}</i>`:''}</p>${q.sit?`<p class="f-cmp">${esc(q.sit)}</p>`:''}${q.zh?`<div class="cf-qrow zh wd-q">${q.zh}</div>`:''}<div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-w-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- bài tập ---------- */
const clauses=en=>String(en||'').split(/;/).map(x=>x.trim().toLowerCase()).filter(x=>x.length>=4&&x.length<=30&&!/^(variant|erhua|surname|abbr|also|see |old |taiwan|\(|used |classifier)/.test(x));
function buildQuiz(g){const gs=F(),all=gs.flatMap(x=>x.ws.map(w=>({...w,gid:x.id}))),own=all.filter(w=>w.gid===g.id),oth=all.filter(w=>w.gid!==g.id);
  const usedW=new Set(),take=a=>{const b=a.filter(w=>!usedW.has(w.w));const w=pick(b.length?b:a);usedW.add(w.w);return w};
  const T={};
  T.mean=()=>{const c=[];for(const w of own)for(const k of clauses(w.en)){if(!own.some(o=>o.w!==w.w&&(o.en||'').toLowerCase().includes(k)))c.push({w,k})}
    if(!c.length)return null;const {w,k}=pick(c);const bad=x=>(x.en||'').toLowerCase().includes(k);
    const sib=shuf(own.filter(o=>o.w!==w.w)),far=shuf(oth.filter(o=>!bad(o))),ds=uniq([...sib.map(o=>o.w),...far.map(o=>o.w)]).slice(0,3);if(ds.length<3)return null;usedW.add(w.w);
    return{p:`Từ nào có nghĩa tiếng Anh “<b>${esc(k)}</b>” (theo hsk-data.js)?`,tag:'src',o:shuf([w.w,...ds]),a:w.w,b:`${esc(w.w)} (${esc(w.py)}) nghĩa là “${esc(w.en)}” trong hsk-data.js. Các từ còn lại không có nghĩa này trong dữ liệu.`}};
  T.pos=()=>{const codes=['v','n','a','d','t','f','p'],c=[];for(const w of own)for(const k of w.pos)if(codes.includes(k)&&own.some(o=>o.w!==w.w))c.push({w,k});
    const ok=c.filter(({w,k})=>own.filter(o=>o.w!==w.w).every(o=>!o.pos.includes(k)));if(!ok.length)return null;const {w,k}=pick(ok);
    const sib=own.filter(o=>o.w!==w.w),far=shuf(oth.filter(o=>o.pos.length&&!o.pos.includes(k)&&!own.some(s=>s.w===o.w))),ds=uniq([...sib.map(o=>o.w),...far.map(o=>o.w)]).slice(0,3);if(ds.length<3)return null;usedW.add(w.w);
    return{p:`Theo hsk-detail.js, từ nào có thể là <b>${POSN[k]}</b>?`,tag:'src',o:shuf([w.w,...ds]),a:w.w,b:`${esc(w.w)} có từ loại ${esc(w.pos.map(x=>POSN[x]||x).join(', '))} trong hsk-detail.js. Các từ còn lại không có loại “${POSN[k]}”.`}};
  T.fill=()=>{const c=own.flatMap(w=>w.ex.map(e=>({w,e})));if(!c.length)return null;const vet=c.filter(x=>x.e.vet),{w,e}=pick(vet.length?vet:c);const zh=e.zh;
    const i=zh.indexOf(w.w);if(i<0)return null;const blank=esc(zh.slice(0,i))+'<span class="wd-bl">____</span>'+esc(zh.slice(i+w.w.length));
    let ds;if(e.vet){const sib=own.filter(o=>o.w!==w.w).map(o=>o.w);const far=shuf(oth.filter(o=>!(o.pos||[]).some(p=>w.pos.includes(p))&&!zh.includes(o.w))).map(o=>o.w);ds=uniq([...sib,...far]).slice(0,3)}
    else{ds=shuf(oth.filter(o=>!(o.pos||[]).some(p=>w.pos.includes(p))&&!zh.includes(o.w))).map(o=>o.w);ds=uniq(ds).slice(0,3)}
    if(ds.length<3)return null;usedW.add(w.w);
    return{p:`Chọn từ điền vào chỗ trống. Câu gốc từ Tatoeba.`,tag:'src',zh:blank,o:shuf([w.w,...ds]),a:w.w,b:`Câu gốc dùng ${esc(w.w)}. ${esc(e.py)} (pinyin do máy tạo). Nghĩa: ${esc(e.vi)}`}};
  const ownQ=(k)=>()=>{const c=g[k];if(!c)return null;
    if(k==='rep')return{p:'Chọn từ phù hợp với tình huống.',tag:'own',sit:c.sit,zh:esc(c.s).replace('____','<span class="wd-bl">____</span>'),o:shuf(c.o),a:c.a,b:esc(c.b)};
    return{p:'Câu sau dùng sai từ. Chọn từ thay thế đúng.',tag:'own',sit:c.sit,zh:esc(c.s).replace(esc(c.x),'<span class="wd-bad">'+esc(c.x)+'</span>'),o:shuf(c.o),a:c.a,b:esc(c.b)}};
  T.rep=ownQ('rep');T.err=ownQ('err');
  T.py=()=>{const t=take(own),n=t.py.split(/\s+/).length,far=shuf(all.filter(w=>w.py!==t.py&&w.py.split(/\s+/).length===n)),o=uniq([t.py,...far.map(w=>w.py)]).slice(0,4);if(o.length<4)return null;
    return{p:`Từ <b class="zh">${esc(t.w)}</b> đọc là gì (theo hsk-data.js)?`,tag:'src',o:shuf(o),a:t.py,b:`${esc(t.w)} đọc ${esc(t.py)}.`}};
  T.lv=()=>{const t=take(own),o=shuf([1,2,3,4,5,6]).filter(x=>x!==t.lv).slice(0,3);return{p:`Theo hsk-data.js, từ <b class="zh">${esc(t.w)}</b> thuộc HSK 3.0 cấp mấy?`,tag:'src',o:shuf(['HSK '+t.lv,...o.map(x=>'HSK '+x)]),a:'HSK '+t.lv,b:`${esc(t.w)} thuộc HSK 3.0 cấp ${t.lv} trong hsk-data.js.`}};
  const out=[],seen=new Set();const add=q=>{if(q&&!seen.has(q.p+q.a+(q.zh||''))){seen.add(q.p+q.a+(q.zh||''));out.push(q)}};
  for(const k of ['mean','pos','fill','rep','err'])add(T[k]());
  let guard=0;const fb=['py','lv','mean','pos','fill','py'];while(out.length<5&&guard++<60)add(T[fb[guard%fb.length]]());
  return out.slice(0,5)}
function startQuiz(){S.items=buildQuiz(grpOf(S.id));S.ans={}}
function paint(){if(!R)return;R.innerHTML=S.view==='grp'?groupHTML(grpOf(S.id)):listHTML();
  if(!document.getElementById('hzwd-style')){const s=document.createElement('style');s.id='hzwd-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-w-flt]'))){S.flt=b.dataset.wFlt;paint();return}
  if((b=t.closest('[data-w-open]'))){const id=b.dataset.wOpen;if(!grpOf(id))return;S={view:'grp',id,items:[],ans:{},flt:S.flt};startQuiz();ST.g[id]={...gSt(id),seen:1};save();paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-w-list]'))){S={view:'list',id:null,items:[],ans:{},flt:S.flt};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-w-retry]'))){startQuiz();paint();const q2=R.querySelector('#hzwd-quiz');if(q2)q2.scrollIntoView({block:'start'});return}
  if((b=t.closest('[data-w-opt]'))){const [i,j]=b.dataset.wOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-w-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzwd-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.g[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
window.HZ_WORDS_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{},flt:'all'}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;paint()},
  count(){load();return F().filter(g=>gDone(g.id)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
