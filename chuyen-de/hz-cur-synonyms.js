/* Học chữ Hán – chuyên đề bổ trợ 7: Từ đồng nghĩa và trái nghĩa (同义词与反义词).
   Hiển thị trong tab Bài học, tách khỏi giáo trình 32 bài và sáu chuyên đề trước. Đọc dữ liệu: hz-synonyms.js (HZ_SYNONYMS).
   Nguồn: hsk-data (pinyin, cấp, nghĩa Anh), hsk-detail (từ loại), hz-hv (Hán–Việt từng chữ), Tatoeba và FLORES-200 (câu và bản dịch). Chưa xác minh: quan hệ nghĩa, nghĩa tiếng Việt, sắc thái, khả năng thay thế, ví dụ và câu hỏi tự biên soạn. Không có mục nào “Đã xác minh”. Không hiển thị âm Hán–Việt của cả từ.
   Tiến độ riêng: localStorage "hanziai.hz.synonyms1". Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.synonyms1',PASS=70;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const F=()=>window.HZ_SYNONYMS||[];
let ST={g:{}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');ST=(o&&o.g)?o:{g:{}}}catch(e){ST={g:{}}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const gSt=id=>ST.g[id]||{};
const gDone=id=>(gSt(id).best||0)>=PASS;
const CSS=`
.hzsy .f-shift{display:flex;flex-wrap:wrap;gap:8px 14px;margin:4px 0 10px}.hzsy .f-sh{font-size:15px;white-space:nowrap}.hzsy .f-card b{font-size:14px}
@media(max-width:640px){.hzsy .f-st .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzsy .f-st .a-hv{grid-row:3}}

.hzsy{--f-pho:var(--k-red,#A83C32);--f-sem:var(--k-jade,#647B70);--f-line:var(--k-line,#d6c9b0);--f-sub:var(--k-sub,#6a6253);--f-paper:var(--k-paper,#F5F0E6);--f-gold:var(--k-gold,#B69A65)}
.hzsy .f-top{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.hzsy .f-intro{background:var(--k-cream,#EAE1D1);border-left:3px solid var(--f-gold);border-radius:3px;padding:10px 12px;margin:8px 0 14px;line-height:1.55}
.hzsy .f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0}
.hzsy .f-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;cursor:pointer;font:inherit;text-align:center}
.hzsy .f-card:hover{border-color:var(--f-pho)}
.hzsy .f-card .f-big{font:700 40px/1.1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho)}
.hzsy .f-card small{color:var(--f-sub)}
.hzsy .f-card.is-done{border-color:var(--f-sem);box-shadow:inset 0 0 0 1px var(--f-sem)}
.hzsy .f-tag{font:700 11px 'Nunito',sans-serif;color:var(--f-sem)}
.hzsy .f-root{display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzsy .f-root .f-big{font:700 76px/1 'Noto Serif SC','Songti SC',serif;color:var(--f-pho);min-width:92px;text-align:center}
.hzsy .f-root dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px}.hzsy .f-root dt{color:var(--f-sub)}.hzsy .f-root dd{margin:0;font-weight:700}
.hzsy .f-pho{color:var(--f-pho);font-weight:700}.hzsy .f-sem{color:var(--f-sem);font-weight:700}
.hzsy .f-map{position:relative;width:100%;max-width:440px;aspect-ratio:1/1;margin:8px auto}
.hzsy .f-map svg{position:absolute;inset:0;width:100%;height:100%}
.hzsy .f-map line{stroke:var(--f-gold);stroke-width:.45;stroke-dasharray:1.4 1.2}
.hzsy .f-node{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.15}
.hzsy .f-node b{display:grid;place-items:center;width:15%;min-width:44px;aspect-ratio:1/1;margin:0 auto;border:2px solid var(--f-sem);border-radius:50%;background:var(--f-paper);font:700 22px 'Noto Serif SC','Songti SC',serif}
.hzsy .f-node.is-root b{border-color:var(--f-pho);color:var(--f-pho);min-width:60px;font-size:32px;background:var(--k-wash,#f3e2df)}
.hzsy .f-node small{display:block;font-size:11px;color:var(--f-sub)}
.hzsy .f-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:4px 0 8px}
.hzsy .f-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}
.hzsy td.zh,.hzsy .zh{font-family:'Noto Serif SC','Songti SC',serif}
.hzsy .f-cmp{font-size:12px;color:var(--f-sub)}
.hzsy .f-cmp.same,.hzsy .f-cmp.tone,.hzsy .f-cmp.near,.hzsy .f-cmp.rhyme{color:var(--f-sem)}
.hzsy .f-warn{background:var(--k-wash,#f3e2df);border-left:3px solid var(--f-pho);padding:8px 12px;border-radius:3px;margin:8px 0;line-height:1.5}
.hzsy .f-h{font-family:'Noto Serif SC','Songti SC',serif;font-size:17px;margin:18px 0 6px}
.hzsy .a-py,.hzsy .f-rt th:nth-child(2){white-space:nowrap}.hzsy .f-st td:last-child{min-width:96px}.hzsy .hzcur-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}.hzsy .hzcur-t{min-width:560px}
@media(max-width:640px){.hzsy .hzcur-t{min-width:0;width:100%}.hzsy .f-warn{font-size:14px;line-height:1.6}.hzsy .f-rt thead,.hzsy .f-wt thead{display:none}
.hzsy .f-rt,.hzsy .f-rt tbody,.hzsy .f-wt,.hzsy .f-wt tbody{display:block}
.hzsy .f-rt tr,.hzsy .f-wt tr{display:grid;grid-template-columns:auto 1fr auto;column-gap:10px;row-gap:4px;align-items:baseline;padding:10px 4px;border-bottom:1px solid var(--f-line,rgba(120,100,80,.25))}
.hzsy .f-rt td,.hzsy .f-wt td{display:block;border:0;padding:0;min-width:0;overflow-wrap:anywhere}
.hzsy .f-rt td[data-l]::before,.hzsy .f-wt td[data-l]::before{content:attr(data-l) ': ';font-size:11px;color:var(--f-sub)}
.hzsy .f-rt .a-ch{grid-column:1;grid-row:1}.hzsy .f-rt .a-py{grid-column:2/4;grid-row:1;font-size:16px}
.hzsy .f-rt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzsy .f-rt .a-hv{grid-column:1/4;grid-row:3;font-size:13px}
.hzsy .f-rt .a-cp{grid-column:1/4;grid-row:4;font-size:13px}.hzsy .f-rt .a-rl{grid-column:1/4;grid-row:5;font-size:12px}
.hzsy .f-wt .a-w{grid-column:1;grid-row:1;font-size:22px}.hzsy .f-wt .a-py{grid-column:2;grid-row:1;font-size:16px}.hzsy .f-wt .a-lv{grid-column:3;grid-row:1;font-size:12px}
.hzsy .f-wt .a-mn{grid-column:1/4;grid-row:2;font-size:15px}.hzsy .f-wt .a-hv{grid-column:1/4;grid-row:3;font-size:12.5px}.hzsy .f-wt .a-c{grid-column:1/4;grid-row:4;font-size:12px;color:var(--f-sub)}}.hzsy .hzcur-t td,.hzsy .hzcur-t th{vertical-align:top}
.hzsy .f-b{display:inline-block;font:700 10px/1.5 'Nunito',sans-serif;font-style:normal;padding:0 5px;border-radius:8px;vertical-align:middle;white-space:nowrap}
.hzsy .f-b.ref{color:var(--f-sem);border:1px solid var(--f-sem)}.hzsy .f-b.unv{color:var(--f-sub);border:1px dashed var(--f-sub)}
.hzsy .f-vm{font-size:12.5px;color:var(--f-sub);margin-top:2px}
.hzsy .f-en{display:block;font-size:11px;color:var(--f-sub)}
.hzsy .f-key{font-size:12.5px;color:var(--f-sub);margin:2px 0 6px}
.hzsy .f-lv{font-size:11px;color:var(--f-sub);white-space:nowrap}

.hzsy .cf-big{font-size:26px;letter-spacing:.04em}
.hzsy .cf-ttl{letter-spacing:.12em}
.hzsy .f-card .cf-big{line-height:1.25}
.hzsy .cf-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:6px 0}
.hzsy .cf-ch{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:10px 10px 12px;text-align:center}
.hzsy .cf-glyph{font-size:54px!important;line-height:1.1;width:auto!important;height:auto!important;min-width:84px;padding:6px 10px!important;margin:0 auto}
.hzsy .cf-py{font-size:17px;font-weight:700;margin-top:4px}
.hzsy .cf-hv{font-size:13px;color:var(--f-sub);margin:2px 0}
.hzsy .cf-mn{font-size:14px;margin:4px 0}
.hzsy .cf-nt{font-size:13px;margin-top:6px;text-align:left;border-top:1px dashed var(--f-line);padding-top:6px}
.hzsy .cf-mk{background:var(--k-wash,#f3e2df);color:var(--f-pho);font-weight:700;padding:0 3px;border-radius:3px}
.hzsy .cf-cps{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}.hzsy .cf-cp{white-space:nowrap}
.hzsy .cf-qrow{font-size:34px;letter-spacing:.35em;margin:6px 0 10px}
.hzsy .f-warn p{margin:3px 0}
@media(max-width:640px){.hzsy .cf-row{grid-template-columns:1fr 1fr}.hzsy .cf-glyph{font-size:46px!important}.hzsy .cf-qrow{font-size:30px}}

.hzsy .pl-hero{text-align:center;margin:6px 0 10px}
.hzsy .pl-glyph{font-size:96px!important;min-width:140px;padding:8px 18px!important;line-height:1.1}
.hzsy .pl-rl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px}
.hzsy .pl-pill{border:1px solid var(--f-line);border-radius:999px;padding:2px 12px;font-weight:700;background:var(--f-paper)}
.hzsy .pl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:6px 0}
.hzsy .pl-rd{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px}
.hzsy .pl-rd.none{opacity:.75;border-style:dashed}
.hzsy .pl-py{font-size:26px;font-weight:800;letter-spacing:.02em}
.hzsy .pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hzsy .pl-chip{border:1px solid var(--f-line);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;cursor:pointer;text-align:left;font:inherit;line-height:1.25}
.hzsy .pl-chip .zh{font-size:20px;display:block}.hzsy .pl-chip small{font-size:11px;color:var(--f-sub)}
.hzsy .pl-chip.on{border-color:var(--f-pho);background:var(--k-wash,#f3e2df)}
.hzsy .pl-wd{margin-top:8px;padding:8px 10px;border-left:3px solid var(--f-pho);font-size:14px;display:grid;gap:3px}
.hzsy .pl-wz{font-size:22px}.hzsy .pl-wp{font-weight:700}

.hzsy .wd-big{font-size:20px;line-height:1.35;word-break:keep-all}
.hzsy .wd-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:6px 0}
.hzsy .wd-card{border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);padding:12px;display:grid;gap:5px;align-content:start}
.hzsy .wd-w{font-size:40px;line-height:1.15;font-weight:700}
.hzsy .wd-pos{display:flex;flex-wrap:wrap;gap:5px}
.hzsy .wd-pos .pl-pill{font-size:12px;padding:1px 9px;font-weight:600}
.hzsy .wd-ex{list-style:none;margin:6px 0;padding:0;display:grid;gap:8px}
.hzsy .wd-ex li{border-left:3px solid var(--f-line);padding:4px 10px;display:grid;gap:2px}
.hzsy .wd-zh{font-size:20px}
.hzsy .wd-q{font-size:24px;letter-spacing:.03em;line-height:1.5}
.hzsy .wd-bl{display:inline-block;min-width:3em;border-bottom:2px solid currentColor;text-align:center}
.hzsy .wd-bad{text-decoration:underline wavy;text-underline-offset:4px;color:var(--f-pho)}
.hzsy .wd-flt{margin:6px 0 10px}.hzsy .wd-flt .k-chip{cursor:pointer;font:inherit}
@media(max-width:640px){.hzsy .wd-row{grid-template-columns:1fr}.hzsy .wd-w{font-size:34px}}

.hzsy .id-tools{display:grid;gap:8px;margin:8px 0 12px}
.hzsy .id-q{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;font:inherit}
.hzsy .id-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.hzsy .id-grp{margin-bottom:14px}
.hzsy .id-res{display:grid;gap:6px}
.hzsy .id-row{display:grid;grid-template-columns:auto auto auto 1fr;gap:10px;align-items:baseline;text-align:left;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper);color:inherit;padding:8px 12px;cursor:pointer;font:inherit}
.hzsy .id-w{font-size:20px;font-weight:700}.hzsy .id-py{font-weight:600}.hzsy .id-vi{color:var(--f-sub);font-size:13px}
.hzsy .id-list{display:grid;gap:10px}
.hzsy .id-card.on{border-color:var(--f-pho)}
.hzsy .id-head{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;width:100%;text-align:left;background:transparent;border:0;color:inherit;padding:0;cursor:pointer;font:inherit}
.hzsy .id-head .wd-w{font-size:34px}
.hzsy .id-meta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}
.hzsy .id-meta,.hzsy .id-meta *{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.hzsy .id-card{overflow:hidden}
.hzsy .id-det{display:grid;gap:6px;margin-top:6px;padding-top:8px;border-top:1px dashed var(--f-line)}
@media(max-width:640px){.hzsy .id-row{grid-template-columns:1fr 1fr}.hzsy .id-vi{grid-column:1/-1}.hzsy .id-head .wd-w{font-size:30px}}

.hzsy .sy-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}
.hzsy .sy-tong{color:var(--f-sem)}.hzsy .sy-jin{color:var(--f-gold)}.hzsy .sy-fan{color:var(--f-pho)}
.hzsy .sy-dot.sy-tong{background:var(--f-sem)}.hzsy .sy-dot.sy-jin{background:var(--f-gold)}.hzsy .sy-dot.sy-fan{background:var(--f-pho)}
.hzsy .sy-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px;padding:14px 8px;margin:8px 0;border:1px solid var(--f-line);border-radius:6px;background:var(--f-paper)}
.hzsy .sy-w{font-size:34px;font-weight:700;color:var(--f-pho)}.hzsy .sy-ar{font-size:24px;color:var(--f-sub)}
.hzsy .sy-sum{display:grid;gap:8px;margin:10px 0}
.hzsy .sy-box{border-left:4px solid var(--f-line);border-radius:3px;padding:8px 12px;background:color-mix(in srgb,var(--f-line) 14%,transparent)}
.hzsy .sy-box p{margin:2px 0 0;line-height:1.55}
.hzsy .sy-box.s0{border-left-color:var(--f-gold)}
.hzsy .sy-box.s2{border-left-color:var(--f-sem);background:color-mix(in srgb,var(--f-sem) 13%,transparent)}
.hzsy .sy-box.s3{border-left-color:var(--f-pho);background:color-mix(in srgb,var(--f-pho) 11%,transparent)}
.hzsy .sy-t td,.hzsy .sy-t th{padding:6px 8px;text-align:left;border-bottom:1px solid var(--f-line);vertical-align:top}
.hzsy .sy-t td.zh{font-size:20px;font-weight:700}.hzsy .sy-t td.zh,.hzsy .sy-t th{white-space:nowrap}.hzsy .sy-t td:nth-child(2){white-space:nowrap}
.hzsy .sy-ex{margin-top:6px;padding:8px 10px;border-left:3px solid var(--f-line);display:grid;gap:2px}
@media(max-width:640px){.hzsy .sy-t{min-width:0;font-size:13px}.hzsy .sy-t th:nth-child(3),.hzsy .sy-t td:nth-child(3){display:none}.hzsy .sy-w{font-size:28px}.hzsy .f-card .cf-big{font-size:22px}}
`;
const hdr=(t,sub)=>`<h3 class="cls-h3 k-toc">${t}${sub?`<small>${sub}</small>`:''}</h3>`;
const TIP_AI='Tự biên soạn – chưa xác minh độc lập.';
const unvB=`<i class="f-b unv" title="${TIP_AI}">chưa xác minh</i>`;
const TN={tong:'同义词 · đồng nghĩa',jin:'近义词 · gần nghĩa',fan:'反义词 · trái nghĩa'};
const TS={tong:'同义词',jin:'近义词',fan:'反义词'};
const REL={wq:'đối lập hoàn toàn',cd:'đối lập theo mức độ',ng:'đối lập theo ngữ cảnh / hướng'};
const SRC={tat:'Tatoeba · CC BY 2.0 FR',flo:'FLORES-200 · CC BY-SA 4.0'};
const POS={n:'danh từ',v:'động từ',a:'tính từ',d:'phó từ',m:'số lượng từ',p:'giới từ',t:'từ chỉ thời gian',b:'từ khu biệt',r:'đại từ',vn:'động danh từ',an:'tính danh từ',ad:'phó hình',s:'từ chỉ nơi chốn',f:'từ chỉ phương vị',g:'ngữ tố',u:'trợ từ',k:'hậu tố',q:'lượng từ'};
const posTxt=a=>(a&&a.length?a.slice(0,3).map(x=>POS[x]||x).join(', '):'chưa có dữ liệu');
const LVF=[['all','Mọi cấp'],['13','HSK 1–3'],['4','HSK 4'],['56','HSK 5–6']];
const inLv=(g,f)=>f==='all'||(f==='13'&&g.lv<=3)||(f==='4'&&g.lv===4)||(f==='56'&&g.lv>=5);
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
let R=null,S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''};
const grpOf=id=>F().find(g=>g.id===id);
const allWords=()=>F().flatMap(g=>g.ws.map(w=>({...w,gid:g.id,gt:g.t})));
function gMatch(g){if(S.ty!=='all'&&g.t!==S.ty)return false;if(!inLv(g,S.lv))return false;const q=fold(S.q.trim());if(!q)return true;
  return g.ws.some(w=>[w.w,w.py,w.vi,w.en||''].some(x=>fold(x).includes(q)))}
function wMatch(w,g){const q=fold(S.q.trim());return [w.w,w.py,w.vi,w.en||''].some(x=>fold(x).includes(q))}
const exBlock=(w)=>{if(w.src){const e=w.src;return `<div class="sy-ex"><div class="zh wd-zh">${esc(e.zh).split(esc(w.w)).join('<mark class="cf-mk">'+esc(w.w)+'</mark>')}</div><div class="f-cmp">${esc(e.py)} (pinyin do máy tạo)</div><div>${esc(e.vi)}</div><div class="f-cmp">${SRC[e.from]} · mã ${esc(e.id)} · theo nguồn</div></div>`}
  if(w.own){const e=w.own;return `<div class="sy-ex"><div class="zh wd-zh">${esc(e.zh).split(esc(w.w)).join('<mark class="cf-mk">'+esc(w.w)+'</mark>')}</div><div class="f-cmp">${esc(e.py)}</div><div>${esc(e.vi)}</div><div class="f-cmp"><i class="f-b unv">tự biên soạn · chưa xác minh độc lập</i></div></div>`}return''};
function listHTML(){const gs=F(),dn=gs.filter(g=>gDone(g.id)).length,q=S.q.trim();
  const tabs=[['all','Tất cả'],['tong','同义词'],['jin','近义词'],['fan','反义词']].map(([k,t])=>`<button type="button" class="k-chip${S.ty===k?' ok':''}" data-s-ty="${k}">${t}</button>`).join('');
  const lvs=LVF.map(([k,t])=>`<button type="button" class="k-chip${S.lv===k?' ok':''}" data-s-lv="${k}">${t}</button>`).join('');
  let body='';
  if(q){const r=gs.filter(gMatch);body=r.length?`<div class="id-res">${r.map(g=>{const ws=g.ws.filter(w=>wMatch(w,g));return ws.map(w=>`<button type="button" class="id-row" data-s-open="${esc(g.id)}|${esc(w.w)}"><span class="zh id-w">${esc(w.w)}</span><span class="id-py">${esc(w.py)}</span><span class="f-tag sy-${g.t}">${TS[g.t]}</span><span class="id-vi">${esc(w.vi)}</span></button>`).join('')}).join('')}</div>`:'<p class="f-cmp">Không có từ nào khớp.</p>'}
  else body=[['tong','同义词 · Đồng nghĩa','Gần như cùng nghĩa, chỉ khác nhẹ về sắc thái hoặc văn cảnh.'],['jin','近义词 · Gần nghĩa','Nghĩa gần nhau nhưng phạm vi hoặc cách dùng khác, không phải lúc nào cũng thay được.'],['fan','反义词 · Trái nghĩa','Cặp đối lập; mỗi cặp ghi rõ kiểu đối lập.']].map(([t,tt,ds])=>{const its=gs.filter(g=>g.t===t&&gMatch(g));if(!its.length)return'';
    return `<div class="id-grp"><h4 class="f-h"><span class="sy-dot sy-${t}"></span>${tt} <small class="f-cmp">${its.length} nhóm</small></h4><p class="f-key">${ds}</p><div class="f-grid">${its.map(g=>`<button type="button" class="f-card${gDone(g.id)?' is-done':''}" data-s-open="${esc(g.id)}|"><span class="f-big zh cf-big">${g.ws.map(w=>esc(w.w)).join(t==='fan'?' ⟷ ':' · ')}</span><small>${g.t==='fan'?esc(REL[g.rel]):'HSK '+(g.lv>=6?'6':g.lv)}</small><small>${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':gSt(g.id).seen?'đã xem':'mới'}</small></button>`).join('')}</div></div>`}).join('')||'<p class="f-cmp">Không có nhóm nào ở bộ lọc này.</p>';
  const nw=gs.reduce((n,g)=>n+g.ws.length,0);
  return `<div class="hzfam hzid hzsy"><div class="f-top"><button type="button" class="cls-back" data-c-home="1">← Quay lại mục lục</button></div>`+
  hdr('<span>Từ đồng nghĩa và trái nghĩa <span class="zh">同义词与反义词</span></span>',`${dn}/${gs.length} nhóm đã đạt`)+
  `<p class="f-intro">Chuyên đề có ${gs.length} nhóm, ${nw} từ HSK 1–6, chia ba loại: <b>同义词</b> (gần như cùng nghĩa), <b>近义词</b> (gần nghĩa nhưng khác phạm vi hoặc sắc thái, không thay cho nhau tự do) và <b>反义词</b> (đối lập; mỗi cặp ghi đối lập hoàn toàn, theo mức độ hay theo ngữ cảnh). Mỗi nhóm giải thích khi nào thay được, khi nào không và vì sao. Cấp HSK, pinyin, nghĩa tiếng Anh lấy từ dữ liệu; quan hệ nghĩa, giải thích tiếng Việt và ví dụ tự biên soạn đều ghi rõ là chưa xác minh. Tiến độ lưu riêng, không ảnh hưởng 32 bài.</p>`+
  `<div class="id-tools"><div class="k-chips">${tabs}</div><div class="k-chips">${lvs}</div><input type="search" class="id-q" id="hzsy-q" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt" value="${esc(S.q)}" aria-label="Tìm kiếm"></div>`+body+`</div>`}
function wordCard(w,open,g){
  const det=open?`<div class="id-det"><div class="f-en">${w.en?esc(w.en)+' <span class="f-cmp">(hsk-data.js)</span>':''}</div>`+
   `<div class="cf-hv">Hán–Việt từng chữ (Thiều Chửu, tham khảo, không ghép thành âm của từ): ${w.hv.map(x=>`<span class="zh">${esc(x.c)}</span> ${esc(x.h.join('/')||'?')}`).join(' · ')}</div>`+
   `<div class="cf-nt"><span class="f-cmp">Từ loại:</span> ${esc(posTxt(w.pos))} <span class="f-cmp">(hsk-detail.js)</span></div>`+
   `<div class="cf-nt"><span class="f-cmp">Sắc thái, phạm vi:</span> ${esc(w.df)} ${unvB}</div>`+
   (w.col?`<div class="cf-nt"><span class="f-cmp">Hay đi với:</span> <span class="zh">${esc(w.col)}</span> ${unvB}</div>`:'')+exBlock(w)+`</div>`:'';
  return `<div class="wd-card id-card${open?' on':''}"><button type="button" class="id-head" data-s-tog="${esc(w.w)}" aria-expanded="${open?'true':'false'}"><span class="wd-w zh">${esc(w.w)}</span><span class="id-meta"><span class="cf-py">${esc(w.py)}</span><span class="f-lv">HSK ${w.lv}</span><span class="f-lv">${esc(posTxt(w.pos))}</span></span></button><div class="cf-mn">${esc(w.vi)} ${unvB}</div>${det}</div>`}
function groupHTML(g){
  const quiz=S.items.length;
  const head=g.t==='fan'?`<div class="sy-pair">${g.ws.map(w=>`<span class="zh sy-w">${esc(w.w)}</span>`).join('<span class="sy-ar">⟷</span>')}</div><p class="f-key">Kiểu đối lập: <b>${esc(REL[g.rel])}</b> ${unvB}</p>`:`<div class="sy-pair">${g.ws.map(w=>`<span class="zh sy-w">${esc(w.w)}</span>`).join('<span class="sy-ar">≈</span>')}</div>`;
  const box=(cls,t,x)=>x?`<div class="sy-box ${cls}"><b>${t}</b><p>${esc(x)}</p></div>`:'';
  const cmp=`<div class="sy-sum">${box('s0',g.t==='fan'?'Quan hệ đối lập':'Điểm giống',g.same)}${box('s1','Khác biệt cụ thể',g.diff)}${box('s2','Thay thế được khi',g.yes)}${box('s3','Không thay được khi, và vì sao',g.no)}${box('s4','Lỗi thường gặp',g.err)}<p>${unvB}</p></div>`;
  const rows=g.ws.map(w=>`<tr><td class="zh">${esc(w.w)}</td><td>${esc(w.py)}</td><td>${esc(posTxt(w.pos))}</td><td>HSK ${w.lv}</td><td>${esc(w.vi)}</td></tr>`).join('');
  const tbl=`<div class="hzcur-tw"><table class="hzcur-t sy-t"><thead><tr><th>Từ</th><th>Pinyin</th><th>Từ loại</th><th>Cấp</th><th>Nghĩa tiếng Việt (chưa xác minh)</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  return `<div class="hzfam hzid hzsy"><div class="f-top"><button type="button" class="cls-back" data-s-list="1">← Danh sách</button><button type="button" class="cls-back" data-c-home="1">Mục lục</button></div>`+
  hdr(`<span>${g.ws.map(w=>esc(w.w)).join(g.t==='fan'?' ⟷ ':' · ')}</span>`,`${TN[g.t]} · ${gDone(g.id)?'đã đạt '+gSt(g.id).best+'%':'bài tập 5 câu'}`)+head+
  `<h4 class="f-h">1. Bảng so sánh</h4>${tbl}${cmp}`+
  `<h4 class="f-h">2. Từng từ và ví dụ</h4><p class="f-key">Nhấn vào từ để xem chi tiết. Ví dụ ghi “theo nguồn” là câu nguyên văn từ kho dữ liệu; ví dụ “tự biên soạn” do Hanzi AI viết, chưa xác minh.</p><div class="id-list">${g.ws.map(w=>wordCard(w,S.open===w.w,g)).join('')}</div>`+
  `<h4 class="f-h">3. Bài tập</h4><p class="f-key">Câu “theo nguồn” dựa trên dữ liệu nguồn. Câu “tự biên soạn” do Hanzi AI viết và chưa xác minh.</p><div id="hzsy-quiz">${quiz?qHTML():''}</div><div id="hzsy-res">${quiz?resHTML():''}</div><p><button type="button" class="cls-nav" data-s-retry="1">Làm lại với bộ câu hỏi mới</button></p>`+
  `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Pinyin, cấp HSK, nghĩa tiếng Anh: hsk-data.js. Từ loại: hsk-detail.js. Hán–Việt từng chữ: hz-hv.js. Câu có mã nguồn: Tatoeba hoặc FLORES-200, nguyên văn. Quan hệ nghĩa, nghĩa tiếng Việt, sắc thái, khả năng thay thế, lỗi thường gặp, ví dụ và câu hỏi tự biên soạn: chưa xác minh độc lập.</div></div>`}
function qHTML(){return S.items.map((q,i)=>{const a=S.ans[i];return `<div class="hzcur-q" data-qi="${i}"><p><b>${i+1}. ${q.p}</b> <i class="f-b ${q.tag==='own'?'unv':'ref'}">${q.tag==='own'?'tự biên soạn · chưa xác minh':'theo nguồn'}</i></p>${q.zh?`<div class="cf-qrow zh wd-q">${q.zh}</div>`:''}<div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost zh';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-s-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b:''}</p></div>`}).join('')}
function resHTML(){const n=S.items.length,k=Object.keys(S.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;
  const ok=Object.values(S.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=PASS?'Đạt':'Chưa đạt'} (mức đạt ${PASS}%).</p><div class="k-chips">${S.items.map((q,i)=>`<span class="k-chip ${S.ans[i].ok?'ok':'bad'}">${i+1} ${S.ans[i].ok?'✓':'✗'}</span>`).join('')}</div>`}
/* ---------- bài tập ---------- */
const gloss=en=>String(en||'').split(/[;|,]/).map(x=>x.replace(/\(.*?\)/g,'').replace(/^to /,'').trim().toLowerCase()).filter(x=>x.length>=4)[0]||null;
const pos1=w=>(w.pos&&w.pos[0])||'?';
function buildQuiz(g){const all=allWords(),own=g.ws,oth=all.filter(w=>w.gid!==g.id);
  const T={};
  T.fill=()=>{const c=own.filter(w=>w.src&&w.src.zh.includes(w.w));if(!c.length)return null;const t=pick(c),e=t.src;
    const ds=uniq(shuf(oth).filter(w=>w.w!==t.w&&!e.zh.includes(w.w)&&!t.w.includes(w.w)&&!w.w.includes(t.w)&&pos1(w)!==pos1(t)&&!(w.pos||[]).includes(pos1(t))).map(w=>w.w)).slice(0,3);if(ds.length<3)return null;
    return{p:'Chọn từ có trong câu gốc.',tag:'src',zh:esc(e.zh).replace(esc(t.w),'<span class="wd-bl">____</span>'),o:shuf([t.w,...ds]),a:t.w,b:`Câu gốc dùng ${esc(t.w)} (${SRC[e.from]}, mã ${esc(e.id)}). ${esc(e.py)} (pinyin do máy tạo). Nghĩa: ${esc(e.vi)}`}};
  T.gloss=()=>{const c=own.filter(w=>gloss(w.en));if(!c.length)return null;const t=pick(c),k=gloss(t.en),has=w=>(w.en||'').toLowerCase().includes(k);
    const ds=uniq(shuf(oth).filter(w=>w.en&&!has(w)).map(w=>w.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ nào có nghĩa tiếng Anh “<b>${esc(k)}</b>”?`,tag:'src',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} (${esc(t.py)}): “${esc(t.en)}” (hsk-data.js).`}};
  T.level=()=>{const t=pick(own),ds=uniq(shuf(oth).filter(w=>w.lv!==t.lv).map(w=>w.w)).slice(0,3);if(ds.length<3)return null;
    return{p:`Theo hsk-data.js, từ nào thuộc <b>HSK ${t.lv}</b>?`,tag:'src',o:shuf([t.w,...ds]),a:t.w,b:`${esc(t.w)} thuộc HSK ${t.lv}; các từ còn lại thuộc cấp khác.`}};
  T.py=()=>{const t=pick(own),ds=uniq(shuf([...own.filter(w=>w.w!==t.w),...oth]).filter(w=>w.py!==t.py).map(w=>w.py)).slice(0,3);if(ds.length<3)return null;
    return{p:`Pinyin của <b class="zh">${esc(t.w)}</b> là gì?`,tag:'src',o:shuf([t.py,...ds]),a:t.py,b:`${esc(t.w)} đọc ${esc(t.py)}.`}};
  T.ant=()=>{if(g.t!=='fan'||!g.ant.length)return null;const [a,b]=pick(g.ant),d=rnd(2)?[a,b]:[b,a];
    const FAM=['复杂','简单','容易','困难'];const ds=uniq(shuf(oth.filter(w=>w.gt==='fan')).map(w=>w.w).filter(w=>w!==d[0]&&w!==d[1]&&!(FAM.includes(d[0])&&FAM.includes(w)))).slice(0,3);if(ds.length<3)return null;
    return{p:`Từ trái nghĩa của <b class="zh">${esc(d[0])}</b> là gì?`,tag:'own',o:shuf([d[1],...ds]),a:d[1],b:`${esc(d[0])} và ${esc(d[1])} đối lập (${esc(REL[g.rel])}).`}};
  const qs=g.qs.map(q=>()=>({p:esc(q.p),tag:'own',o:shuf(q.o),a:q.a,b:esc(q.b)}));
  const out=[],seen=new Set();const add=q=>{if(q){const k=q.p+q.a+(q.zh||'');if(!seen.has(k)&&new Set(q.o).size===q.o.length&&q.o.includes(q.a)){seen.add(k);out.push(q)}}};
  const first=shuf(qs);first.slice(0,2).forEach(f=>add(f()));
  add(T.ant());add(T.fill());add(T.gloss());
  const rest=shuf([T.fill,T.gloss,T.level,T.py,...first.slice(2)]);let guard=0;
  while(out.length<5&&guard++<60)add(pick(rest)());
  return shuf(out.slice(0,5))}
function startQuiz(){S.items=buildQuiz(grpOf(S.id));S.ans={}}
function paint(){if(!R)return;R.innerHTML=S.view==='grp'?groupHTML(grpOf(S.id)):listHTML();
  if(!document.getElementById('hzsy-style')){const s=document.createElement('style');s.id='hzsy-style';s.textContent=CSS;document.head.appendChild(s)}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-s-ty]'))){S.ty=b.dataset.sTy;paint();return}
  if((b=t.closest('[data-s-lv]'))){S.lv=b.dataset.sLv;paint();return}
  if((b=t.closest('[data-s-open]'))){const [id,w]=b.dataset.sOpen.split('|');if(!grpOf(id))return;S={...S,view:'grp',id,items:[],ans:{},open:w||null};startQuiz();ST.g[id]={...gSt(id),seen:1};save();paint();
    if(w){const c=R.querySelector('.id-card.on');if(c)c.scrollIntoView({block:'start'})}else window.scrollTo(0,0);return}
  if((b=t.closest('[data-s-list]'))){S={...S,view:'list',id:null,items:[],ans:{},open:null};paint();window.scrollTo(0,0);return}
  if((b=t.closest('[data-s-tog]'))){const w=b.dataset.sTog;S.open=S.open===w?null:w;const y=window.scrollY;paint();window.scrollTo(0,y);return}
  if((b=t.closest('[data-s-retry]'))){startQuiz();paint();const q2=R.querySelector('#hzsy-quiz');if(q2)q2.scrollIntoView({block:'start'});return}
  if((b=t.closest('[data-s-opt]'))){const [i,j]=b.dataset.sOpt.split('|').map(Number),q=S.items[i];if(!q||S.ans[i])return;
    const ok=q.o[j]===q.a;S.ans[i]={pick:j,ok};
    const box=R.querySelector(`.hzcur-q[data-qi="${i}"]`);
    if(box){box.querySelectorAll('[data-s-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').innerHTML=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+q.b}
    const res=R.querySelector('#hzsy-res');if(res)res.innerHTML=resHTML();
    if(Object.keys(S.ans).length===S.items.length){const pct=Math.round(100*Object.values(S.ans).filter(a=>a.ok).length/S.items.length),s=gSt(S.id);
      ST.g[S.id]={...s,seen:1,best:Math.max(s.best||0,pct),n:(s.n||0)+1,last:pct};save()}
    return}}
function onInput(e){const t=e.target;if(t&&t.id==='hzsy-q'){S.q=t.value;const pos=t.selectionStart;paint();const n=R.querySelector('#hzsy-q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}}
window.HZ_SYNONYMS_UI={
  reset(){load();S={view:'list',id:null,items:[],ans:{},open:null,ty:'all',lv:'all',q:''}},
  mount(root){if(!root)return;load();R=root;R.onclick=onClick;R.oninput=onInput;paint()},
  count(){load();return F().filter(g=>gDone(g.id)).length},
  _test:{buildQuiz,state:()=>S}
};
})();
