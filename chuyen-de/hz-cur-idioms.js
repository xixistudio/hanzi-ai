/* Học chữ Hán – chuyên đề bổ trợ 6: Thành ngữ và cụm từ cố định (成语与固定搭配).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và năm chuyên đề trước. Đọc dữ liệu: hz-idioms.js (HZ_IDIOMS).
   Nguồn: hsk-data (pinyin, cấp, nghĩa Anh), CC-CEDICT (nghĩa Anh bổ sung), hsk-grammar-official (cấp của cụm cố định), hz-hv (Hán–Việt từng chữ), Tatoeba và FLORES-200 (câu và bản dịch). Chưa xác minh: nghĩa tiếng Việt, sắc thái, cấu trúc, ví dụ và câu hỏi tự biên soạn. Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của cụm.
   Tiến độ riêng: localStorage "hanziai.hz.idiom1". Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.idiom1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_IDIOMS||[];
let ST={g:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.g)?o:{g:{}}}catch(e){ST={g:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.g[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzid .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzid .f-sh{font-size:15px;white-space:nowrap}.hzid .f-card b{font-size:14px}
@media(max-width:640px){.hzid .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzid .f-st .a-hv{grid-row:3}}

.hzid{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzid .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzid .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzid .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzid .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzid .f-card:hover{border-color:var(--f-pho)}
.hzid .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzid .f-card small{color:var(--f-sub)}
.hzid .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzid .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzid .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzid .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzid .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzid .f-root dt{color:var(--f-sub)}.hzid .f-root dd{margin:0;font-weight:700}
.hzid .f-pho{color:var(--f-pho);font-weight:700}.hzid .f-sem{color:var(--f-sem);font-weight:700}
.hzid .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzid .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzid .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzid .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzid .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzid .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzid .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzid .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzid .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzid td.zh,.hzid .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzid .f-cmp{font-size:12px;color:var(--f-sub)}
.hzid .f-cmp.same,.hzid .f-cmp.tone,.hzid .f-cmp.near,.hzid .f-cmp.rhyme{color:var(--f-sem)}
.hzid .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzid .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzid .a-py,.hzid .f-rt th:nth-child(2){white-space:nowrap}.hzid .f-st td:last-child{min-width:96px}.hzid .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzid .hzcur-t{min-width:560px}
@media(max-width:640px){.hzid .hzcur-t{min-width:0;width:100%}.hzid .f-warn{font-size:14px;line-height:1.6}.hzid .f-rt thead,.hzid .f-wt thead{display:none}
.hzid .f-rt,.hzid .f-rt tbody,.hzid .f-wt,.hzid .f-wt tbody{display:block}
.hzid .f-rt tr,.hzid .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzid .f-rt td,.hzid .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzid .f-rt td[data-l]::before,.hzid .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzid .f-rt .a-ch{grid-column:1;grid-row:1}.hzid .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzid .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzid .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzid .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzid .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzid .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzid .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzid .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzid .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzid .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzid .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzid .hzcur-t td,.hzid .hzcur-t th{vertical-align:top}
.hzid .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzid .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzid .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzid .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzid .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzid .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzid .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzid .cf-big{font-size:26px;letter-spacing:.04em}
.hzid .cf-ttl{letter-spacing:.12em}
.hzid .f-card .cf-big{line-height:1.25}
.hzid .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzid .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzid .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzid .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzid .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzid .cf-mn{font-size:14px;margin:4px 0}
.hzid .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzid .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzid .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzid .cf-cp{white-space:nowrap}
.hzid .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzid .f-warn p{margin:3px 0}
@media(max-width:640px){.hzid .cf-row{grid-template-columns:1fr 1fr}.hzid .cf-glyph{font-size:46px!important}.hzid .cf-qrow{font-size:30px}}

.hzid .pl-hero{text-align:center;margin:6px 0 10px}
.hzid .pl-glyph{font-size:96px!important;min-width:140px;padding:8px 18px!important;line-height:1.1}
.hzid .pl-rl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px}
.hzid .pl-pill{border:1px solid var(--f-line);border-radius:999px;padding:2px 12px;font-weight:700;background:var(--f-paper)}
.hzid .pl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:6px 0}
.hzid .pl-rd{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px}
.hzid .pl-rd.none{opacity:.75;border-style:dashed}
.hzid .pl-py{font-size:26px;font-weight:800;letter-spacing:.02em}
.hzid .pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hzid .pl-chip{border:1px solid var(--f-line);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer;text-align:left;font:inherit;line-height:1.25}
.hzid .pl-chip .zh{font-size:20px;display:block}.hzid .pl-chip small{font-size:11px;color:var(--f-sub)}
.hzid .pl-chip.on{border-color:var(--f-pho);background:var(--k-wash,#f3e2df)}
.hzid .pl-wd{margin-top:8px;padding:8px 10px;border-left:3px solid var(--f-pho);font-size:14px;display:grid;gap:3px}
.hzid .pl-wz{font-size:22px}.hzid .pl-wp{font-weight:700}

.hzid .wd-big{font-size:20px;line-height:1.35;word-break:keep-all}
.hzid .wd-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:6px 0}
.hzid .wd-card{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px;display:grid;gap:5px;align-content:start}
.hzid .wd-w{font-size:40px;line-height:1.15;font-weight:700}
.hzid .wd-pos{display:flex;flex-wrap:wrap;gap:5px}
.hzid .wd-pos .pl-pill{font-size:12px;padding:1px 9px;font-weight:600}
.hzid .wd-ex{list-style:none;margin:6px 0;padding:0;display:grid;gap:8px}
.hzid .wd-ex li{border-left:3px solid var(--f-line);padding:4px 10px;display:grid;gap:2px}
.hzid .wd-zh{font-size:20px}
.hzid .wd-q{font-size:24px;letter-spacing:.03em;line-height:1.5}
.hzid .wd-bl{display:inline-block;min-width:3em;border-bottom:2px solid currentColor;text-align:center}
.hzid .wd-bad{text-decoration:underline wavy;text-underline-offset:4px;color:var(--f-pho)}
.hzid .wd-flt{margin:6px 0 10px}.hzid .wd-flt .k-chip{cursor:pointer;font:inherit}
@media(max-width:640px){.hzid .wd-row{grid-template-columns:1fr}.hzid .wd-w{font-size:34px}}

.hzid .id-tools{display:grid;gap:8px;margin:8px 0 12px}
.hzid .id-q{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;font:inherit}
.hzid .id-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.hzid .id-grp{margin-bottom:14px}
.hzid .id-res{display:grid;gap:6px}
.hzid .id-row{display:grid;grid-template-columns:auto auto auto 1fr;gap:10px;align-items:baseline;text-align:left;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;padding:8px 12px;cursor:pointer;font:inherit}
.hzid .id-w{font-size:20px;font-weight:700}.hzid .id-py{font-weight:600}.hzid .id-vi{color:var(--f-sub);font-size:13px}
.hzid .id-list{display:grid;gap:10px}
.hzid .id-card.on{border-color:var(--f-pho)}
.hzid .id-head{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;width:100%;text-align:left;background:transparent;border:0;color:inherit;padding:0;cursor:pointer;font:inherit}
.hzid .id-head .wd-w{font-size:34px}
.hzid .id-meta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}
.hzid .id-meta,.hzid .id-meta *{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.hzid .id-card{overflow:hidden}
.hzid .id-det{display:grid;gap:6px;margin-top:6px;padding-top:8px;border-top:1px dashed var(--f-line)}
@media(max-width:640px){.hzid .id-row{grid-template-columns:1fr 1fr}.hzid .id-vi{grid-column:1/-1}.hzid .id-head .wd-w{font-size:30px}}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const TIP_AI='Tự biên soạn – chưa xác minh độc lập.';
const unvB=`<i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>`;
const TN={cy:'成语',cd:'固定搭配'};
const SRC={tat:'Tatoeba · CC BY 2.0 FR',flo:'FLORES-200 · CC BY-SA 4.0'};
const hl=(s,k)=>{const e=esc(s);if(!k)return e;const ke=esc(k);return e.split(ke).join('<mark class="cf-mk">'+ke+'</mark>')};
const LVF=[['all','Mọi cấp'],['14','HSK 1–4'],['56','HSK 5–6'],['79','HSK 7–9 / ngoài']];
const inLv=(it,f)=>f==='all'||(f==='14'&&it.lvn<=4)||(f==='56'&&it.lvn>=5&&it.lvn<=6)||(f==='79'&&it.lvn>=7);
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
let R=null,S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''};
const grpOf=id=>F().find(g=>g.id===id);
const allItems=()=>F().flatMap(g=>g.items.map(i=>({...i,gid:g.id})));
function matches(it){if(S.ty!=='all'&&it.t!==S.ty)return false;if(!inLv(it,S.lv))return false;const q=fold(S.q.trim());if(!q)return true;
  return [it.w,it.py,it.vi,it.en||'',it.lvl].some(x=>fold(x).includes(q))}
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.id)).length,q=S.q.trim();
  const tabs=[['all','Tất cả'],['cy','成语'],['cd','固定搭配']].map(([k,t])=>`<button type="button" class="k-chip${S.ty===k?' ok':''}" data-i-ty="${k}">${t}</button>`).join('');
  const lvs=LVF.map(([k,t])=>`<button type="button" class="k-chip${S.lv===k?' ok':''}" data-i-lv="${k}">${t}</button>`).join('');
  let body='';
  if(q){const r=allItems().filter(matches);body=r.length?`<div class="id-res">${r.map(i=>`<button type="button" class="id-row" data-i-open="${i.gid}|${esc(i.w)}"><span class="zh id-w">${esc(i.w)}</span><span class="id-py">${esc(i.py)}</span><span class="f-tag">${TN[i.t]}</span><span class="id-vi">${esc(i.vi)}</span></button>`).join('')}</div>`:'<p class="f-cmp">Không có mục nào khớp.</p>'}
  else body=gs.map(g=>{const its=g.items.filter(matches);if(!its.length)return'';
    return `<div class="id-grp"><h4 class="f-h">${esc(g.title)} <small class="f-cmp">${TN[g.t]} · ${its.length}/${g.items.length} mục</small></h4><p class="f-key">${esc(g.intro)}</p><div class="id-chips">${its.map(i=>`<button type="button" class="pl-chip" data-i-open="${g.id}|${esc(i.w)}"><span class="zh">${esc(i.w)}</span><small>${esc(i.vi)}</small></button>`).join('')}</div><p><button type="button" class="cls-nav" data-i-open="${g.id}|">Xem nhóm và làm bài tập (${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':gSt(g.id).seen?'đã xem':'mới'})</button></p></div>`}).join('')||'<p class="f-cmp">Không có mục nào ở bộ lọc này.</p>';
  return `<div class="hzfam hzid"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Thành ngữ và cụm từ cố định <span class="zh">成语与固定搭配</span></span>',`${dn}/${gs.length} nhóm đã đạt`)+
  `<p class="f-intro"><b>成语</b> là thành ngữ, thường bốn chữ, nghĩa ổn định hoặc nghĩa bóng. <b>固定搭配</b> là cụm hoặc kết cấu cố định thường gặp khi nói và viết. Chuyên đề có ${allItems().length} mục chia ${gs.length} nhóm. Cấp HSK chỉ ghi khi có trong dữ liệu; nghĩa tiếng Việt, sắc thái và một số ví dụ do Hanzi AI tự biên soạn, ghi rõ là chưa xác minh. Tiến độ lưu riêng, không ảnh hưởng 32 bài.</p>`+
  `<div class="id-tools"><div class="k-chips">${tabs}</div><div class="k-chips">${lvs}</div><input type="search" class="id-q" id="hzid-q" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt" value="${esc(S.q)}" aria-label="Tìm kiếm"></div>`+body+`</div>`}
function itemCard(it,open){
  const exs=it.ex.map(e=>`<li><div class="zh wd-zh">${hl(e.zh,it.key)}</div><div class="f-cmp">${esc(e.py)} (pinyin do máy tạo)</div><div>${esc(e.vi)}</div><div class="f-cmp">${SRC[e.src]} · mã ${esc(e.id)}</div></li>`).join('');
  const own=it.own.map(e=>`<li><div class="zh wd-zh">${hl(e.zh,it.w)}</div><div class="f-cmp">${esc(e.py)}</div><div>${esc(e.vi)}</div><div class="f-cmp"><i class="f-b unv">tự biên soạn · chưa xác minh độc lập</i></div></li>`).join('');
  const det=open?`<div class="id-det"><div class="f-en">${it.en?esc(it.en)+` <span class="f-cmp">(${esc(it.enSrc)})</span>`:'<span class="f-cmp">Chưa có nghĩa tiếng Anh trong dữ liệu.</span>'}</div>`+
   `<div class="cf-hv">Hán–Việt từng chữ (tham khảo, không ghép thành âm của cụm): ${it.hv.map(x=>`<span class="zh">${esc(x.c)}</span> ${esc(x.h.join('/')||'?')}`).join(' · ')}</div>`+
   `<div class="cf-nt"><span class="f-cmp">Sắc thái, cách dùng:</span> ${esc(it.df)} ${unvB}</div>`+
   (it.st?`<div class="cf-nt"><span class="f-cmp">Cấu trúc:</span> <span class="zh">${esc(it.st)}</span> ${unvB}</div>`:'')+
   (it.col?`<div class="cf-nt"><span class="f-cmp">Hay đi với:</span> <span class="zh">${esc(it.col)}</span> ${unvB}</div>`:'')+
   (it.near?`<div class="cf-nt"><span class="f-cmp">Gần nghĩa / dễ nhầm:</span> ${esc(it.near)} ${unvB}</div>`:'')+
   (it.warn?`<div class="cf-nt"><span class="f-cmp">Lưu ý:</span> ${esc(it.warn)} ${unvB}</div>`:'')+
   (exs||own?`<ul class="wd-ex">${exs}${own}</ul>`:'<p class="f-cmp">Chưa có ví dụ.</p>')+`</div>`:'';
  return `<div class="wd-card id-card${open?' on':''}"><button type="button" class="id-head" data-i-tog="${esc(it.w)}" aria-expanded="${open?'true':'false'}"><span class="wd-w zh">${esc(it.w)}</span><span class="id-meta"><span class="cf-py">${esc(it.py)}</span><span class="f-tag">${TN[it.t]}</span><span class="f-lv">${esc(it.lvl)}</span></span></button><div class="cf-mn">${esc(it.vi)} ${unvB}</div>${det}</div>`}
function groupHTML(g){
  const quiz=S.items.length;
  const cmp=g.cmp.length?`<h4 class="f-h">2. So sánh cụm gần nghĩa hoặc dễ nhầm</h4><div class="f-warn">${g.cmp.map(c=>`<p><b class="zh">${esc(c.a)}</b> và <b class="zh">${esc(c.b)}</b>: ${esc(c.n)}</p>`).join('')}<p>${unvB}</p></div>`:'';
  const n=g.cmp.length?3:2;
  return `<div class="hzfam hzid"><div class="f-top"><button type="button" class="cls-back" data-i-list="1">← Danh sách</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`<span>${esc(g.title)}</span>`,`${TN[g.t]} · ${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':'bài tập 5 câu'}`)+
  `<p class="f-key">${esc(g.intro)} Nhấn tên mục để mở chi tiết. Ví dụ có nhãn nguồn là câu nguyên văn; ví dụ “tự biên soạn” do Hanzi AI viết, chưa xác minh.</p>`+
  `<h4 class="f-h">1. Các mục</h4><div class="id-list">${g.items.map(i=>itemCard(i,S.open===i.w)).join('')}</div>`+cmp+
  `<h4 class="f-h">${n}. Bài tập</h4><p class="f-key">Câu có nhãn “theo nguồn” dựa trên dữ liệu nguồn. Câu “tự biên soạn” do Hanzi AI viết và chưa xác minh.</p><div id="hzid-quiz">${quiz?qHTML():''}</div><div id="hzid-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-i-retry="1">Làm lại với bộ câu hỏi mới</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Nghĩa tiếng Anh từ hsk-data.js hoặc CC-CEDICT; cấp HSK từ hsk-data.js và hsk-grammar-official.js; Hán–Việt từng chữ từ hz-hv.js; câu có mã nguồn lấy nguyên văn từ Tatoeba hoặc FLORES-200. Nghĩa tiếng Việt, sắc thái, cấu trúc, so sánh, ví dụ tự biên soạn và câu hỏi tự biên soạn là chưa xác minh độc lập.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b> <i class="f-b ${q.tag==='own'?'unv':'ref'}">${q.tag==='own'?'tự biên soạn · chưa xác minh':'theo nguồn'}</i></p>${q.sit?`<p class="f-cmp">${esc(q.sit)}</p>`:''}${q.zh?`<div class="cf-qrow zh wd-q">${q.zh}</div>`:''}<div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-i-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- bài tập ---------- */
const gloss=en=>String(en||'').split(/[;|]/).map(x=>x.replace(/\(.*?\)/g,'').trim().toLowerCase()).filter(x=>x.length>=4&&!/^(lit|fig|see|also|variant)/.test(x))[0]||null;
function buildQuiz(g){const all=allItems(),own=g.items.map(i=>({...i,gid:g.id})),oth=all.filter(i=>i.gid!==g.id),sameT=oth.filter(i=>i.t===g.t);
  const used=new Set(),take=a=>{const b=a.filter(i=>!used.has(i.w));const i=pick(b.length?b:a);used.add(i.w);return i};
  const T={};
  T.fill=()=>{const c=own.filter(i=>i.ex.length&&i.key);if(!c.length)return null;const t=take(c),e=pick(t.ex),k=t.key;if(!e.zh.includes(k))return null;
    const pool=shuf([...sameT,...oth].map(i=>i.key||i.w));const ds=uniq(pool).filter(x=>x!==k&&!e.zh.includes(x)&&!k.includes(x)&&!x.includes(k)).slice(0,3);if(ds.length<3)return null;
    return{p:'Chọn từ hoặc cụm điền vào chỗ trống. Câu nguyên văn từ kho dữ liệu.',tag:'src',zh:esc(e.zh).replace(esc(k),'<span class="wd-bl">____</span>'),o:shuf([k,...ds]),a:k,b:`Câu gốc dùng ${esc(k)} (${SRC[e.src]}, mã ${esc(e.id)}). ${esc(e.py)} (pinyin do máy tạo). Nghĩa: ${esc(e.vi)}`}};
  T.mean=()=>{const c=own.filter(i=>i.t==='cy'&&gloss(i.en));if(!c.length)return null;const t=take(c),k=gloss(t.en),has=i=>(i.en||'').toLowerCase().includes(k);
    const ds=uniq(shuf([...own.filter(i=>i.w!==t.w),...sameT]).filter(i=>i.en&&!has(i)).map(i=>i.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Thành ngữ nào có nghĩa tiếng Anh “<b>${esc(k)}</b>”?`,tag:'src',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}) nghĩa là “${esc(t.en)}” (${esc(t.enSrc)}).`}};
  T.level=()=>{const c=own.filter(i=>i.t==='cd'&&i.lvn<=7);if(!c.length)return null;const t=take(c),lab=x=>x.lvn>=7?'HSK 7–9':'HSK 3.0 cấp '+x.lvn;
    const ds=uniq(shuf([...own,...oth].filter(i=>i.t==='cd'&&i.lvn<=7&&i.lvn!==t.lvn)).map(i=>i.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Theo hsk-grammar-official.js (hoặc hsk-data.js), cụm nào thuộc <b>${lab(t)}</b>?`,tag:'src',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} thuộc ${esc(lab(t))} trong dữ liệu (${esc(t.lvl)}). Các cụm còn lại thuộc cấp khác.`}};
  T.py=()=>{const t=take(own),ds=uniq(shuf([...own.filter(i=>i.w!==t.w),...sameT]).filter(i=>i.py!==t.py).map(i=>i.py)).slice(0,3);if(ds.length<3)return null;
    return{p:`Pinyin của <b class="zh">${esc(t.w)}</b> là gì?`,tag:'src',o:shuf([t.py,...ds]),a:t.py,b:`${esc(t.w)} đọc ${esc(t.py)}.`}};
  T.rep=()=>{if(!g.rep.length)return null;const c=pick(g.rep);return{p:'Chọn từ hoặc cụm phù hợp với tình huống.',tag:'own',sit:c.sit,zh:esc(c.s).replace('____','<span class="wd-bl">____</span>'),o:shuf(c.o),a:c.a,b:esc(c.b)}};
  T.ok=()=>{if(!g.ok.length)return null;const c=pick(g.ok);return{p:'Chọn câu dùng đúng.',tag:'own',o:shuf([c.good,...c.bad]),a:c.good,b:'Chỉ câu này dùng đúng cấu trúc và nghĩa của cụm.'}};
  const out=[],seen=new Set();const add=q=>{if(q){const k=q.p+q.a+(q.zh||'');if(!seen.has(k)){seen.add(k);out.push(q)}}};
  for(const k of ['fill','fill','rep','ok'])add(T[k]());
  add(g.t==='cy'?T.mean():T.level());
  let guard=0;const fb=['mean','level','py','fill','py','rep'];while(out.length<5&&guard++<80)add(T[fb[guard%fb.length]]());
  return shuf(out.slice(0,5))}
function startQuiz(){S.items=buildQuiz(grpOf(S.id));S.ans={}}
function paint(){if(!R)return;R.innerHTML=S.view==='grp'?groupHTML(grpOf(S.id)):listHTML();
  if(!document.getElementById('hzid-style')){const s=document.createElement('style');s.id='hzid-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-i-ty]'))){S.ty=b.dataset.iTy;paint();return}
  if((b=t.closest('[data-i-lv]'))){S.lv=b.dataset.iLv;paint();return}
  if((b=t.closest('[data-i-open]'))){const [id,w]=b.dataset.iOpen.split('|');if(!grpOf(id))return;S={...S,view:'grp',id,items:[],ans:{},open:w||null};startQuiz();ST.g[id]={...gSt(id),seen:1};save();paint();
    if(w){const c=R.querySelector('.id-card.on');if(c)c.scrollIntoView({block:'start'})}else window.scrollTo(0,0);return}
  if((b=t.closest('[data-i-list]'))){S={...S,view:'list',id:null,items:[],ans:{},open:null};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-i-tog]'))){const w=b.dataset.iTog;S.open=S.open===w?null:w;const y=window.scrollY;paint();window.scrollTo(0,y);return}
  if((b=t.closest('[data-i-retry]'))){startQuiz();paint();const q2=R.querySelector('#hzid-quiz');if(q2)q2.scrollIntoView({block:'start'});return}
  if((b=t.closest('[data-i-opt]'))){const [i,j]=b.dataset.iOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-i-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzid-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.g[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
function onInput(e){const t=e.target;if(t&&t.id==='hzid-q'){S.q=t.value;const pos=t.selectionStart;paint();const n=R.querySelector('#hzid-q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}}
window.HZ_IDIOMS_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;R.oninput=onInput;paint()},
  count(){load();return F().filter(g=>gDone(g.id)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
