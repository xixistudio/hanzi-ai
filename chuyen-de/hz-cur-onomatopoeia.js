/* Học chữ Hán – chuyên đề bổ trợ 8: Từ tượng thanh, tượng hình và từ láy (象声词、象形词与重叠词).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và bảy chuyên đề trước. Đọc dữ liệu: hz-onomatopoeia.js (HZ_ONOMATOPOEIA).
   Nguồn: CC-CEDICT (nghĩa Anh), hsk-data (cấp từ), hsk-grammar-official (cấp dạng lặp), hz-hv (Hán–Việt từng chữ), Tatoeba và FLORES-200 (câu có mã). Chưa xác minh: phân loại, nghĩa tiếng Việt, sắc thái, công thức, điều kiện, ví dụ và câu hỏi tự biên soạn. Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của cả từ.
   Tiến độ riêng: localStorage "hanziai.hz.onomatopoeia1". Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.onomatopoeia1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_ONOMATOPOEIA||[];
let ST={g:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.g)?o:{g:{}}}catch(e){ST={g:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.g[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzon .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzon .f-sh{font-size:15px;white-space:nowrap}.hzon .f-card b{font-size:14px}
@media(max-width:640px){.hzon .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzon .f-st .a-hv{grid-row:3}}

.hzon{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzon .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzon .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzon .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzon .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzon .f-card:hover{border-color:var(--f-pho)}
.hzon .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzon .f-card small{color:var(--f-sub)}
.hzon .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzon .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzon .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzon .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzon .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzon .f-root dt{color:var(--f-sub)}.hzon .f-root dd{margin:0;font-weight:700}
.hzon .f-pho{color:var(--f-pho);font-weight:700}.hzon .f-sem{color:var(--f-sem);font-weight:700}
.hzon .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzon .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzon .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzon .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzon .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzon .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzon .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzon .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzon .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzon td.zh,.hzon .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzon .f-cmp{font-size:12px;color:var(--f-sub)}
.hzon .f-cmp.same,.hzon .f-cmp.tone,.hzon .f-cmp.near,.hzon .f-cmp.rhyme{color:var(--f-sem)}
.hzon .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzon .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzon .a-py,.hzon .f-rt th:nth-child(2){white-space:nowrap}.hzon .f-st td:last-child{min-width:96px}.hzon .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzon .hzcur-t{min-width:560px}
@media(max-width:640px){.hzon .hzcur-t{min-width:0;width:100%}.hzon .f-warn{font-size:14px;line-height:1.6}.hzon .f-rt thead,.hzon .f-wt thead{display:none}
.hzon .f-rt,.hzon .f-rt tbody,.hzon .f-wt,.hzon .f-wt tbody{display:block}
.hzon .f-rt tr,.hzon .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzon .f-rt td,.hzon .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzon .f-rt td[data-l]::before,.hzon .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzon .f-rt .a-ch{grid-column:1;grid-row:1}.hzon .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzon .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzon .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzon .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzon .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzon .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzon .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzon .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzon .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzon .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzon .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzon .hzcur-t td,.hzon .hzcur-t th{vertical-align:top}
.hzon .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzon .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzon .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzon .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzon .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzon .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzon .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzon .cf-big{font-size:26px;letter-spacing:.04em}
.hzon .cf-ttl{letter-spacing:.12em}
.hzon .f-card .cf-big{line-height:1.25}
.hzon .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzon .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzon .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzon .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzon .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzon .cf-mn{font-size:14px;margin:4px 0}
.hzon .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzon .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzon .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzon .cf-cp{white-space:nowrap}
.hzon .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzon .f-warn p{margin:3px 0}
@media(max-width:640px){.hzon .cf-row{grid-template-columns:1fr 1fr}.hzon .cf-glyph{font-size:46px!important}.hzon .cf-qrow{font-size:30px}}

.hzon .pl-hero{text-align:center;margin:6px 0 10px}
.hzon .pl-glyph{font-size:96px!important;min-width:140px;padding:8px 18px!important;line-height:1.1}
.hzon .pl-rl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px}
.hzon .pl-pill{border:1px solid var(--f-line);border-radius:999px;padding:2px 12px;font-weight:700;background:var(--f-paper)}
.hzon .pl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:6px 0}
.hzon .pl-rd{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px}
.hzon .pl-rd.none{opacity:.75;border-style:dashed}
.hzon .pl-py{font-size:26px;font-weight:800;letter-spacing:.02em}
.hzon .pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hzon .pl-chip{border:1px solid var(--f-line);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer;text-align:left;font:inherit;line-height:1.25}
.hzon .pl-chip .zh{font-size:20px;display:block}.hzon .pl-chip small{font-size:11px;color:var(--f-sub)}
.hzon .pl-chip.on{border-color:var(--f-pho);background:var(--k-wash,#f3e2df)}
.hzon .pl-wd{margin-top:8px;padding:8px 10px;border-left:3px solid var(--f-pho);font-size:14px;display:grid;gap:3px}
.hzon .pl-wz{font-size:22px}.hzon .pl-wp{font-weight:700}

.hzon .wd-big{font-size:20px;line-height:1.35;word-break:keep-all}
.hzon .wd-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:6px 0}
.hzon .wd-card{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px;display:grid;gap:5px;align-content:start}
.hzon .wd-w{font-size:40px;line-height:1.15;font-weight:700}
.hzon .wd-pos{display:flex;flex-wrap:wrap;gap:5px}
.hzon .wd-pos .pl-pill{font-size:12px;padding:1px 9px;font-weight:600}
.hzon .wd-ex{list-style:none;margin:6px 0;padding:0;display:grid;gap:8px}
.hzon .wd-ex li{border-left:3px solid var(--f-line);padding:4px 10px;display:grid;gap:2px}
.hzon .wd-zh{font-size:20px}
.hzon .wd-q{font-size:24px;letter-spacing:.03em;line-height:1.5}
.hzon .wd-bl{display:inline-block;min-width:3em;border-bottom:2px solid currentColor;text-align:center}
.hzon .wd-bad{text-decoration:underline wavy;text-underline-offset:4px;color:var(--f-pho)}
.hzon .wd-flt{margin:6px 0 10px}.hzon .wd-flt .k-chip{cursor:pointer;font:inherit}
@media(max-width:640px){.hzon .wd-row{grid-template-columns:1fr}.hzon .wd-w{font-size:34px}}

.hzon .id-tools{display:grid;gap:8px;margin:8px 0 12px}
.hzon .id-q{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;font:inherit}
.hzon .id-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.hzon .id-grp{margin-bottom:14px}
.hzon .id-res{display:grid;gap:6px}
.hzon .id-row{display:grid;grid-template-columns:auto auto auto 1fr;gap:10px;align-items:baseline;text-align:left;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;padding:8px 12px;cursor:pointer;font:inherit}
.hzon .id-w{font-size:20px;font-weight:700}.hzon .id-py{font-weight:600}.hzon .id-vi{color:var(--f-sub);font-size:13px}
.hzon .id-list{display:grid;gap:10px}
.hzon .id-card.on{border-color:var(--f-pho)}
.hzon .id-head{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;width:100%;text-align:left;background:transparent;border:0;color:inherit;padding:0;cursor:pointer;font:inherit}
.hzon .id-head .wd-w{font-size:34px}
.hzon .id-meta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}
.hzon .id-meta,.hzon .id-meta *{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.hzon .id-card{overflow:hidden}
.hzon .id-det{display:grid;gap:6px;margin-top:6px;padding-top:8px;border-top:1px dashed var(--f-line)}
@media(max-width:640px){.hzon .id-row{grid-template-columns:1fr 1fr}.hzon .id-vi{grid-column:1/-1}.hzon .id-head .wd-w{font-size:30px}}

.hzon .sy-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}
.hzon .sy-tong{color:var(--f-sem)}.hzon .sy-jin{color:var(--f-gold)}.hzon .sy-fan{color:var(--f-pho)}
.hzon .sy-dot.sy-tong{background:var(--f-sem)}.hzon .sy-dot.sy-jin{background:var(--f-gold)}.hzon .sy-dot.sy-fan{background:var(--f-pho)}
.hzon .sy-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px;padding:14px 8px;margin:8px 0;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzon .sy-w{font-size:34px;font-weight:700;color:var(--f-pho)}.hzon .sy-ar{font-size:24px;color:var(--f-sub)}
.hzon .sy-sum{display:grid;gap:8px;margin:10px 0}
.hzon .sy-box{border-left:4px solid var(--f-line);border-radius:3px;padding:8px 12px;background:color-mix(in srgb,var(--f-line) 14%,transparent)}
.hzon .sy-box p{margin:2px 0 0;line-height:1.55}
.hzon .sy-box.s0{border-left-color:var(--f-gold)}
.hzon .sy-box.s2{border-left-color:var(--f-sem);background:color-mix(in srgb,var(--f-sem) 13%,transparent)}
.hzon .sy-box.s3{border-left-color:var(--f-pho);background:color-mix(in srgb,var(--f-pho) 11%,transparent)}
.hzon .sy-t td,.hzon .sy-t th{padding:6px 8px;text-align:left;border-bottom:1px solid var(--f-line);vertical-align:top}
.hzon .sy-t td.zh{font-size:20px;font-weight:700}.hzon .sy-t td.zh,.hzon .sy-t th{white-space:nowrap}.hzon .sy-t td:nth-child(2){white-space:nowrap}
.hzon .sy-ex{margin-top:6px;padding:8px 10px;border-left:3px solid var(--f-line);display:grid;gap:2px}
@media(max-width:640px){.hzon .sy-t{min-width:0;font-size:13px}.hzon .sy-t th:nth-child(3),.hzon .sy-t td:nth-child(3){display:none}.hzon .sy-w{font-size:28px}.hzon .f-card .cf-big{font-size:22px}}

.hzon .sy-dot.sy-A{background:var(--f-gold)}.hzon .sy-dot.sy-B{background:var(--f-sem)}.hzon .sy-dot.sy-C{background:var(--f-pho)}
.hzon .sy-A{color:var(--f-gold)}.hzon .sy-B{color:var(--f-sem)}.hzon .sy-C{color:var(--f-pho)}
.hzon .sy-form{font:700 15px 'Nunito',sans-serif;color:var(--f-pho);border:1px solid var(--f-pho);border-radius:6px;padding:0 8px}
.hzon .sy-wrong{border-left:4px solid var(--f-pho);background:color-mix(in srgb,var(--f-pho) 10%,transparent);border-radius:3px;padding:8px 12px;margin-top:6px}
.hzon .sy-wrong p{margin:6px 0 0;line-height:1.5}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const TIP_AI='Tự biên soạn – chưa xác minh độc lập.';
const unvB=`<i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>`;
const ZN={A:'象声词 · Từ tượng thanh',B:'象形词 / 状态词 · Tượng hình, trạng thái',C:'重叠词 · Cấu trúc lặp'};
const ZS={A:'象声词',B:'状态词',C:'重叠词'};
const ZD={A:'Mô phỏng âm thanh của người, thú, vật và hiện tượng tự nhiên. Có thể đứng độc lập như thán từ hoặc làm trạng ngữ, định ngữ trong câu.',B:'Từ miêu tả hình dáng, màu sắc, trạng thái, cảm giác, thường có dạng ABB. Chúng là trạng thái từ (状态形容词), không phải mọi từ có chữ lặp đều thuộc nhóm này.',C:'Quy tắc ngữ pháp lặp danh từ, động từ, tính từ, lượng từ: AA, A一A, A了A, ABAB, AABB, A里AB… Mỗi dạng có nghĩa và điều kiện riêng.'};
const SRC={tat:'Tatoeba · CC BY 2.0 FR',flo:'FLORES-200 · CC BY-SA 4.0'};
const LVF=[['all','Mọi cấp'],['has','Có cấp HSK'],['none','Ngoài danh sách HSK']];
const inLv=(it,f)=>f==='all'||(f==='has'&&it.lvn>0)||(f==='none'&&it.lvn===0);
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
let R=null,S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''};
const grpOf=id=>F().find(g=>g.id===id);
function iMatch(it){if(S.ty!=='all'&&it.k!==S.ty)return false;if(!inLv(it,S.lv))return false;const q=fold(S.q.trim());if(!q)return true;return [it.w,it.py,it.vi,it.en||'',it.formula].some(x=>fold(x).includes(q))}
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.id)).length,q=S.q.trim();
  const tabs=[['all','Tất cả'],['A','象声词'],['B','象形词 / 状态词'],['C','重叠词']].map(([k,t])=>`<button type="button" class="k-chip${S.ty===k?' ok':''}" data-o-ty="${k}">${t}</button>`).join('');
  const lvs=LVF.map(([k,t])=>`<button type="button" class="k-chip${S.lv===k?' ok':''}" data-o-lv="${k}">${t}</button>`).join('');
  let body='';
  if(q){const rows=[];for(const g of gs)for(const it of g.items)if(iMatch(it))rows.push(`<button type="button" class="id-row" data-o-open="${esc(g.id)}|${esc(it.w)}"><span class="zh id-w">${esc(it.w)}</span><span class="id-py">${esc(it.py||it.formula)}</span><span class="f-tag sy-${it.k}">${ZS[it.k]}</span><span class="id-vi">${esc(it.vi)}</span></button>`);
    body=rows.length?`<div class="id-res">${rows.join('')}</div>`:'<p class="f-cmp">Không có mục nào khớp.</p>'}
  else body=['A','B','C'].map(k=>{const its=gs.filter(g=>g.k===k&&g.items.some(iMatch));if(!its.length)return'';
    return `<div class="id-grp"><h4 class="f-h"><span class="sy-dot sy-${k}"></span>${ZN[k]} <small class="f-cmp">${its.length} nhóm</small></h4><p class="f-key">${ZD[k]}</p><div class="f-grid">${its.map(g=>`<button type="button" class="f-card${gDone(g.id)?' is-done':''}" data-o-open="${g.id}|"><span class="f-big zh cf-big">${esc(g.title)}</span><small class="zh">${g.items.filter(iMatch).map(i=>esc(i.w)).join(' · ')}</small><small>${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':gSt(g.id).seen?'đã xem':'mới'}</small></button>`).join('')}</div></div>`}).join('')||'<p class="f-cmp">Không có nhóm nào ở bộ lọc này.</p>';
  const n=gs.reduce((s,g)=>s+g.items.length,0);
  const tbl=`<div class="hzcur-tw"><table class="hzcur-t sy-t"><thead><tr><th>Nhóm</th><th>Bản chất</th><th>Ví dụ</th></tr></thead><tbody><tr><td class="zh">象声词</td><td>Mô phỏng âm thanh</td><td class="zh">汪汪 · 哗哗</td></tr><tr><td class="zh">状态词</td><td>Trạng thái từ dạng ABB, miêu tả</td><td class="zh">红彤彤 · 静悄悄</td></tr><tr><td class="zh">重叠词</td><td>Quy tắc ngữ pháp lặp từ</td><td class="zh">看看 · 好好 · 个个</td></tr></tbody></table></div>`;
  return `<div class="hzfam hzid hzon"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Từ tượng thanh, từ trạng thái và từ lặp <span class="zh">象声词、状态词与重叠词</span></span>',`${dn}/${gs.length} nhóm đã đạt`)+
  `<p class="f-intro">Chuyên đề có ${gs.length} nhóm, ${n} mục, chia ba khu vực khác bản chất: <b>象声词</b> (từ tượng thanh), <b>状态词</b> (trạng thái từ, thường dạng ABB) và <b>重叠词</b> (cấu trúc lặp ngữ pháp). Đừng gộp ba loại thành một: lặp chữ chưa chắc là tượng hình, và tượng thanh không phải quy tắc lặp. Cấp HSK chỉ hiển thị khi có trong dữ liệu; phân loại, nghĩa tiếng Việt, sắc thái và ví dụ tự biên soạn đều ghi rõ là chưa xác minh. Tiến độ lưu riêng, không ảnh hưởng 32 bài.</p>${tbl}`+
  `<div class="id-tools"><div class="k-chips">${tabs}</div><div class="k-chips">${lvs}</div><input type="search" class="id-q" id="hzon-q" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt" value="${esc(S.q)}" aria-label="Tìm kiếm"></div>`+body+`</div>`}
const hlTxt=(zh,hl)=>{const e=esc(zh);return hl?e.split(esc(hl)).join('<mark class="cf-mk">'+esc(hl)+'</mark>'):e};
function ownEx(e,w){return `<div class="sy-ex"><div class="zh wd-zh">${hlTxt(e[0],w)}</div><div class="f-cmp">${esc(e[1])}</div><div>${esc(e[2])}</div><div class="f-cmp"><i class="f-b unv">tự biên soạn · chưa xác minh độc lập</i></div></div>`}
function srcEx(s){return `<div class="sy-ex"><div class="zh wd-zh">${hlTxt(s.zh,s.hl)}</div><div class="f-cmp">${esc(s.py)} (pinyin do máy tạo)</div><div>${esc(s.vi)}</div><div class="f-cmp">${SRC[s.from]} · mã ${esc(s.id)} · theo nguồn</div></div>`}
const row=(l,x,u)=>x?`<div class="cf-nt"><span class="f-cmp">${l}:</span> ${esc(x)}${u===false?'':' '+unvB}</div>`:'';
function itemCard(it,open){
  let det='';
  if(open){
    const hv=`<div class="cf-hv">Hán–Việt từng chữ (Thiều Chửu, tham khảo, không ghép thành âm của cả từ): ${it.hv.map(x=>`<span class="zh">${esc(x.c)}</span> ${esc(x.h.join('/')||'?')}`).join(' · ')}</div>`;
    if(it.k==='A')det=`<div class="id-det"><div class="f-en">${esc(it.en||'')} <span class="f-cmp">(CC-CEDICT)</span></div>${hv}${row('Âm thanh mô phỏng',it.snd)}${row('Chức năng trong câu',it.fn)}${row('Cấu trúc thường gặp',it.pat)}${row('Dễ nhầm với',it.near)}${row('Lưu ý',it.warn)}${(it.src||[]).map(srcEx).join('')}${ownEx(it.ex,it.w)}</div>`;
    else if(it.k==='B')det=`<div class="id-det"><div class="f-en">${esc(it.en||'')} <span class="f-cmp">(CC-CEDICT)</span></div>${hv}${row('Trạng thái miêu tả',it.desc)}${row('Sắc thái biểu cảm',it.tone)}${row('Văn phong',it.reg)}${row('Cấu trúc thường gặp',it.pat)}${row('Dạng gần nghĩa',it.near)}${row('Lưu ý',it.warn)}${ownEx(it.ex,it.w)}</div>`;
    else det=`<div class="id-det">${it.en?`<div class="f-en">${esc(it.en)} <span class="f-cmp">(CC-CEDICT)</span></div>`:''}${row('Điều kiện dùng',it.cond)}${row('Ý nghĩa, sắc thái',it.meaning)}${row('Không áp dụng khi',it.no)}${it.ex.map(e=>ownEx(e,'')).join('')}${it.wrong&&it.wrong.length?`<div class="sy-wrong"><b>Dùng sai</b> ${unvB}${it.wrong.map(x=>`<p><span class="zh">✗ ${esc(x[0])}</span><br><span class="f-cmp">${esc(x[1])}</span></p>`).join('')}</div>`:''}${(it.src||[]).map(srcEx).join('')}</div>`}
  const head=it.k==='C'?`<span class="wd-w zh">${esc(it.w)}</span><span class="id-meta"><span class="sy-form">${esc(it.formula)}</span><span class="f-lv">${esc(it.lvn?it.lvl.split(' (')[0]:'không có cấp trong dữ liệu')}</span></span>`:`<span class="wd-w zh">${esc(it.w)}</span><span class="id-meta"><span class="cf-py">${esc(it.py)}</span><span class="f-lv">${it.lvn?esc(it.lvl.split(' (')[0]):'ngoài danh sách HSK'}</span></span>`;
  return `<div class="wd-card id-card${open?' on':''}"><button type="button" class="id-head" data-o-tog="${esc(it.w)}" aria-expanded="${open?'true':'false'}">${head}</button><div class="cf-mn">${esc(it.vi)} ${unvB}</div>${det}</div>`}
function groupHTML(g){
  const quiz=S.items.length;
  const cmp=g.cmp.length?`<h4 class="f-h">2. So sánh dạng dễ nhầm</h4><div class="sy-sum">${g.cmp.map(c=>{const ws=c.slice(0,-1);return `<div class="sy-box s1"><b class="zh">${ws.map(esc).join(' ⟷ ')}</b><p>${esc(c[c.length-1])}</p></div>`}).join('')}<p>${unvB}</p></div>`:'';
  const n=g.cmp.length?3:2;
  return `<div class="hzfam hzid hzon"><div class="f-top"><button type="button" class="cls-back" data-o-list="1">← Danh sách</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`<span>${esc(g.title)}</span>`,`${ZS[g.k]} · ${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':'bài tập 5 câu'}`)+
  `<p class="f-key">${esc(g.intro)} ${ZD[g.k]} Nhấn tên mục để mở chi tiết.</p>`+
  `<h4 class="f-h">1. Các mục</h4><div class="id-list">${g.items.map(i=>itemCard(i,S.open===i.w)).join('')}</div>`+cmp+
  `<h4 class="f-h">${n}. Bài tập</h4><p class="f-key">Câu “theo nguồn” dựa trên dữ liệu nguồn. Câu “tự biên soạn” do Hanzi AI viết và chưa xác minh.</p><div id="hzon-quiz">${quiz?qHTML():''}</div><div id="hzon-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-o-retry="1">Làm lại với bộ câu hỏi mới</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Nghĩa tiếng Anh: CC-CEDICT (CC BY-SA 4.0). Cấp HSK: hsk-data.js; cấp của dạng lặp: đại cương HSK 2025 (hsk-grammar-official.js). Hán–Việt từng chữ: hz-hv.js. Câu có mã nguồn: Tatoeba hoặc FLORES-200, nguyên văn. Phân loại, nghĩa tiếng Việt, mô tả âm thanh và trạng thái, sắc thái, công thức, điều kiện, ví dụ đúng/sai tự biên soạn và câu hỏi tự biên soạn: chưa xác minh độc lập.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b> <i class="f-b ${q.tag==='own'?'unv':'ref'}">${q.tag==='own'?'tự biên soạn · chưa xác minh':'theo nguồn'}</i></p>${q.zh?`<div class="cf-qrow zh wd-q">${q.zh}</div>`:''}<div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-o-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- bài tập ---------- */
const all=()=>F().flatMap(g=>g.items.map(i=>({...i,gid:g.id})));
function buildQuiz(g){const A=all(),own=g.items.map(i=>({...i,gid:g.id})),oth=A.filter(i=>i.gid!==g.id&&i.k===g.k);
  const T={};
  T.gloss=()=>{const c=own.filter(i=>i.gk);if(!c.length)return null;const t=pick(c),k=t.gk.toLowerCase();
    const ds=uniq(shuf(oth).filter(i=>i.en&&!i.en.toLowerCase().includes(k)).map(i=>i.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ nào có nghĩa tiếng Anh “<b>${esc(t.gk)}</b>” trong CC-CEDICT?`,tag:'src',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}): “${esc(t.en)}”.`}};
  T.fill=()=>{const c=own.filter(i=>i.o3&&i.ex&&i.ex[0].includes(i.w));if(!c.length)return null;const t=pick(c);
    return{p:t.k==='A'?'Chọn từ tượng thanh phù hợp với câu.':'Chọn từ miêu tả trạng thái phù hợp với câu.',tag:'own',zh:esc(t.ex[0]).replace(esc(t.w),'<span class="wd-bl">____</span>'),o:shuf([t.w,...t.o3]),a:t.w,b:`Câu đầy đủ: ${esc(t.ex[0])} ${esc(t.ex[1])} Nghĩa: ${esc(t.ex[2])}`}};
  T.snd=()=>{const c=own.filter(i=>i.k==='A'&&i.snd);if(!c.length)return null;const t=pick(c),ds=uniq(shuf(oth.filter(i=>i.k==='A')).map(i=>i.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ nào mô phỏng: “${esc(t.snd)}”?`,tag:'own',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}): ${esc(t.vi)}.`}};
  T.desc=()=>{const c=own.filter(i=>i.k==='B'&&i.desc);if(!c.length)return null;const t=pick(c),ds=uniq(shuf(oth).map(i=>i.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ nào miêu tả: “${esc(t.desc)}”?`,tag:'own',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}): ${esc(t.vi)}.`}};
  T.py=()=>{const c=own.filter(i=>i.py);if(!c.length)return null;const t=pick(c),ds=uniq(shuf(A.filter(i=>i.py&&i.py!==t.py&&i.w!==t.w)).map(i=>i.py)).slice(0,3);if(ds.length<3)return null;
    return{p:`Pinyin của <b class="zh">${esc(t.w)}</b> là gì?`,tag:'src',o:shuf([t.py,...ds]),a:t.py,b:`${esc(t.w)} đọc ${esc(t.py)} (khớp CC-CEDICT).`}};
  T.formula=()=>{const U=['A一A','A了A','ABAB','AABB','A里AB','数词+量词+数词+量词'];const c=own.filter(i=>i.k==='C'&&U.includes(i.formula));if(!c.length)return null;const t=pick(c),ds=shuf(U.filter(x=>x!==t.formula)).slice(0,3);
    return{p:`Dạng lặp <b class="zh">${esc(t.w)}</b> thuộc công thức nào?`,tag:'own',o:shuf([t.formula,...ds]),a:t.formula,b:`${esc(t.w)} có công thức ${esc(t.formula)}.`}};
  T.level=()=>{const c=own.filter(i=>i.k==='C'&&i.lvn>0&&i.lvl.includes('đại cương'));if(!c.length)return null;const t=pick(c),L='HSK 3.0 cấp '+t.lvn;
    return{p:`Theo đại cương HSK 2025, dạng lặp “<b class="zh">${esc(t.w)}</b>” (${esc(t.formula)}) được xếp ở cấp nào?`,tag:'src',o:['HSK 3.0 cấp 2','HSK 3.0 cấp 3','HSK 3.0 cấp 4','HSK 3.0 cấp 5'],a:L,b:`Đại cương HSK 2025 xếp mục này ở ${esc(L)} (${esc(t.lvl.split('(')[1]||'')}.`}};
  const qs=g.qs.map(q=>()=>({p:esc(q.p),tag:q.tag||'own',o:shuf(q.o),a:q.a,b:esc(q.b)}));
  const out=[],seen=new Set();const add=q=>{if(q){const k=q.p+q.a+(q.zh||'');if(!seen.has(k)&&new Set(q.o).size===q.o.length&&q.o.length===4&&q.o.includes(q.a)){seen.add(k);out.push(q)}}};
  const first=shuf(qs);first.slice(0,3).forEach(f=>add(f()));
  if(g.k==='C'){add(T.level());add(T.formula());add(T.formula())}else{add(T.gloss());add(T.fill());add(T.fill());add(g.k==='A'?T.snd():T.desc());}
  const rest=shuf(g.k==='C'?[T.formula,T.level,...first.slice(3)]:[T.gloss,T.fill,T.snd,T.desc,T.py,...first.slice(3)]);let guard=0;
  while(out.length<5&&guard++<80)add(pick(rest)());
  return shuf(out.slice(0,5))}
function startQuiz(){S.items=buildQuiz(grpOf(S.id));S.ans={}}
function paint(){if(!R)return;R.innerHTML=S.view==='grp'?groupHTML(grpOf(S.id)):listHTML();
  if(!document.getElementById('hzon-style')){const s=document.createElement('style');s.id='hzon-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-o-ty]'))){S.ty=b.dataset.oTy;paint();return}
  if((b=t.closest('[data-o-lv]'))){S.lv=b.dataset.oLv;paint();return}
  if((b=t.closest('[data-o-open]'))){const [id,w]=b.dataset.oOpen.split('|');if(!grpOf(id))return;S={...S,view:'grp',id,items:[],ans:{},open:w||null};startQuiz();ST.g[id]={...gSt(id),seen:1};save();paint();
    if(w){const c=R.querySelector('.id-card.on');if(c)c.scrollIntoView({block:'start'})}else window.scrollTo(0,0);return}
  if((b=t.closest('[data-o-list]'))){S={...S,view:'list',id:null,items:[],ans:{},open:null};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-o-tog]'))){const w=b.dataset.oTog;S.open=S.open===w?null:w;const y=window.scrollY;paint();window.scrollTo(0,y);return}
  if((b=t.closest('[data-o-retry]'))){startQuiz();paint();const q2=R.querySelector('#hzon-quiz');if(q2)q2.scrollIntoView({block:'start'});return}
  if((b=t.closest('[data-o-opt]'))){const [i,j]=b.dataset.oOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-o-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzon-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.g[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
function onInput(e){const t=e.target;if(t&&t.id==='hzon-q'){S.q=t.value;const pos=t.selectionStart;paint();const n=R.querySelector('#hzon-q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}}
window.HZ_ONOMATOPOEIA_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;R.oninput=onInput;paint()},
  count(){load();return F().filter(g=>gDone(g.id)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
