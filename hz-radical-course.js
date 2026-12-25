/* Bài học bộ thủ (tab Bài học, mục "Bộ thủ"). Chỉ hiển thị, chấm bài và lưu tiến độ; KHÔNG chứa nội dung.
   Dữ liệu: window.HZ_RADICAL_COURSE trong hz-radical-data.js. Thêm bộ thủ mới = thêm một đối tượng vào mảng lessons (xem chú thích đầu file dữ liệu).
   Tiến độ: localStorage "hanziai.radical.v1" = {v:1,p:{<id bài>:{q:{<id câu>:{a:<đáp án chọn>,ok:0|1,t:<ms>}},r:<ms mở bài>}}}.
   Khoá theo id bài/câu nên thêm bài hoặc đổi thứ tự không làm mất tiến độ. Giao diện dùng cùng bảng màu giấy/mực/đỏ son/ngọc bích của Bài học thành ngữ. */
(function(){
'use strict';
const KEY='hanziai.radical.v1',DATA='hz-radical-data.js',DATA2='hz-radical-214.js';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let EL=null,ST={v:1,p:{}},VIEW=null;
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.p&&typeof v.p==='object')ST={v:1,p:v.p}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
let MERGED=null,MSRC=null;
const IDX=()=>window.HZ_RADICAL_INDEX||[];
/* Gộp bài viết tay (hz-radical-data.js) + bài sinh từ kho 214 bộ (hz-radical-214.js), xếp theo số thứ tự bộ Khang Hy. Thêm bộ mới = thêm vào kho dữ liệu, không sửa mã. */
const lessons=()=>{const hand=((window.HZ_RADICAL_COURSE||{}).lessons||[]).filter(l=>l&&l.id),gen=window.HZ_RADICAL_GEN||[];if(MERGED&&MSRC===hand.length+':'+gen.length)return MERGED;
  const no=new Map(IDX().map(i=>[i.id,i.n]));const all=hand.map(l=>(l.no||no.get(l.id))?Object.assign({},l,{no:l.no||no.get(l.id)}):l).concat(gen.filter(g=>!hand.some(h=>h.id===g.id)));
  all.sort((a,b)=>(a.no||999)-(b.no||999));MERGED=all;MSRC=hand.length+':'+gen.length;return all};
const getL=id=>lessons().find(l=>l.id===id);
const pl=id=>ST.p[id]||(ST.p[id]={q:{}});
function stat(l){const q=(ST.p[l.id]||{}).q||{},tot=(l.quiz||[]).length;let done=0,ok=0;(l.quiz||[]).forEach(x=>{const a=q[x.id];if(a&&typeof a.a==='number'){done++;if(a.ok)ok++}});return{tot,done,ok}}
const KIND={main:'Ví dụ chính',cond:'Mở rộng có điều kiện',warn:'Cảnh báo',read:'Đọc thêm'};
const CSS=`.rdc{--l-paper:#F5F0E6;--l-cream:#EAE1D1;--l-ink:#282720;--l-wood:#76543B;--l-red:#A83C32;--l-jade:#647B70;--l-gold:#B69A65;--l-line:rgba(118,84,59,.3);--l-sub:#5b5446;--l-ghost:rgba(40,39,32,.05);--l-onred:#F5F0E6;text-align:left;color:var(--l-ink)}
:root[data-theme="dark"] .rdc{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .rdc{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}}
.rdc *{min-width:0;overflow-wrap:anywhere;box-sizing:border-box}.rdc button{font:inherit;color:inherit}
.rdc .zh{font-family:'Noto Serif SC','Songti SC','STSong',serif}
.rdc-hd{position:relative;z-index:1;margin:0 0 10px;min-height:250px;padding:28px 250px 28px 60px;border-radius:22px;overflow:hidden;background:linear-gradient(#8a5a33,#734624);box-shadow:inset 0 0 60px rgba(25,12,4,.55);font-family:'Nunito',system-ui,sans-serif}
.rdc-hd::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(178deg,rgba(40,20,8,0) 0 5px,rgba(40,20,8,.22) 5px 6px,rgba(40,20,8,0) 6px 11px,rgba(255,225,180,.10) 11px 12px),repeating-linear-gradient(179deg,rgba(40,20,8,0) 0 17px,rgba(40,20,8,.18) 17px 19px,rgba(40,20,8,0) 19px 31px)}
.rdc-scroll{position:relative;z-index:1;min-height:194px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px 24px;border-radius:3px;color:#1f1a17;background-color:#fbf5e9;background-image:radial-gradient(circle at 18% 25%,rgba(210,180,130,.25),transparent 45%),radial-gradient(circle at 88% 80%,rgba(210,180,130,.22),transparent 40%);box-shadow:0 12px 24px rgba(30,20,10,.4)}
.rdc-roll{position:absolute;top:-6px;bottom:-6px;width:20px;border-radius:10px;background:linear-gradient(90deg,#e0cfa6,#fbf5e9,#d9c597);box-shadow:0 4px 8px rgba(30,20,10,.3)}.rdc-roll-l{left:-18px}.rdc-roll-r{right:-18px}
.rdc-kick{font:700 13px 'Nunito',sans-serif;letter-spacing:.3em;color:#8a6a3c}
.rdc-h2{margin:4px 0 0;font-family:'Dancing Script','Charm','Noto Serif SC',cursive,serif;font-weight:700;font-size:clamp(34px,4.4vw,58px);line-height:1.05;color:#1f1a17}
.rdc-pg{width:min(430px,86%);margin-top:14px}.rdc-pg-row{display:flex;align-items:baseline;justify-content:space-between;font:800 13px 'Nunito',sans-serif;color:#7a5a30;margin-bottom:4px;gap:8px}.rdc-pg-row b{flex:none;white-space:nowrap;font:800 20px 'Nunito',sans-serif;color:#b3261e}
.rdc-trk{position:relative;height:14px;border-radius:99px;background:#e8dcc2;box-shadow:inset 0 1px 2px rgba(120,90,40,.25);overflow:hidden}.rdc-trk-fill{position:absolute;left:0;top:0;bottom:0;max-width:100%;border-radius:99px;background:linear-gradient(90deg,#b3261e,#d9473c)}
.rdc-sts{display:flex;justify-content:space-between;margin-top:6px}.rdc-st{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:2px dashed #cdbb98;font:800 11px 'Nunito',sans-serif;color:#b8a782}
.rdc-st.is-now{border:2px solid #b3261e;color:#b3261e}.rdc-st.is-ok{background:#b3261e;border:2px solid #b3261e;color:#fff}
.rdc-seal{position:absolute;right:22px;top:18px;width:42px;height:42px;display:grid;place-items:center;text-align:center;border:3px solid #b3261e;border-radius:6px;color:#b3261e;font:400 16px/1.05 'Ma Shan Zheng','Noto Serif SC',serif;transform:rotate(6deg);background:rgba(179,38,30,.07)}
.rdc-hd-mas{position:absolute;right:26px;bottom:0;width:190px;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}
.rdc-body{background:var(--l-paper);border:1px solid var(--l-line);border-radius:12px;padding:18px 22px;position:relative;overflow:hidden;margin-top:14px}
.rdc-go{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--l-cream);border:1px solid var(--l-line);border-radius:10px;padding:12px 16px;margin:0 0 16px}.rdc-go b{display:block}.rdc-go small{color:var(--l-sub)}
.rdc-btn{background:var(--l-red);color:var(--l-onred);border:0;border-radius:4px;padding:8px 16px;cursor:pointer;min-height:40px;font-size:14px}
.rdc-btn:hover{filter:brightness(1.08)}
.rdc-sec{position:relative;display:flex;align-items:center;gap:12px;margin:0 0 8px;flex-wrap:wrap}
.rdc-ghost{position:absolute;left:-4px;top:-26px;font-size:92px;color:var(--l-ghost);pointer-events:none;line-height:1}
.rdc-sealn{position:relative;flex:none;width:38px;height:38px;border-radius:6px;background:var(--l-red);color:var(--l-onred);display:grid;place-items:center;font:700 20px 'Noto Serif SC',serif}
.rdc-h3{position:relative;z-index:1;font:700 18px/1.3 'Noto Serif SC','Songti SC',Georgia,serif;margin:0;color:var(--l-ink)}
.rdc-meta{margin-left:auto;font-size:12px;color:var(--l-sub)}
.rdc-note{font-size:13px;color:var(--l-sub)}
.rdc-rows,.rdc-les-l,.rdc-its{list-style:none;margin:0;padding:0}
.rdc-row{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--l-line);padding:12px 0;cursor:pointer;min-height:56px}
.rdc-row:hover,.rdc-les:hover,.rdc-itrow:hover{background:var(--l-cream)}
.rdc-n{font:26px 'Noto Serif SC',serif;color:var(--l-gold);text-align:center;line-height:1}
.rdc-rt b{display:block;font-size:14.5px;font-weight:600}.rdc-d{display:block;font-size:12px;color:var(--l-sub);margin:2px 0 4px;line-height:1.4}
.rdc-rc{text-align:right;white-space:nowrap}.rdc-rc em{display:block;font-style:normal;font-size:13px;color:var(--l-jade);font-weight:700}.rdc-rc small{display:block;font-size:11px;color:var(--l-sub)}
.rdc-bar{display:block;height:6px;border-radius:99px;background:var(--l-cream);overflow:hidden;max-width:260px}.rdc-bar i{display:block;height:100%;background:var(--l-jade)}.rdc-bar-w{max-width:none;margin:0 0 6px}
.rdc-les{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid transparent;border-radius:4px;padding:10px 4px;cursor:pointer;min-height:44px}
.rdc-lb{flex:none;min-width:34px;color:var(--l-red);font:700 15px 'Noto Serif SC',serif}.rdc-lt{font-size:14px;font-weight:600}
.rdc-dots{flex:1 1 20px;min-width:14px;align-self:flex-end;height:1px;margin-bottom:6px;border-bottom:2px dotted var(--l-gold)}
.rdc-ls{flex:none;font-size:12px;color:var(--l-sub);white-space:nowrap}.rdc-les.is-done .rdc-ls{color:var(--l-jade);font-weight:700}
.rdc-bc,.rdc-pn{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.rdc-pn{justify-content:space-between;margin:16px 0 0}
.rdc-back{background:transparent;color:var(--l-sub);border:1px solid var(--l-line);border-radius:4px;padding:6px 12px;cursor:pointer;font-size:13px;min-height:36px}.rdc-back:hover:not(:disabled){background:var(--l-cream)}.rdc-back:disabled{opacity:.4;cursor:default}
.rdc-src{margin:12px 0 0;font-size:12px;color:var(--l-sub)}.rdc-src a{color:var(--l-wood)}
.rdc-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:16px;border-top:1px solid var(--l-line);padding-top:12px}
.rdc button:focus-visible{outline:2px solid var(--l-red);outline-offset:2px}
@media (max-width:760px){.rdc-hd{min-height:0;padding:24px 12px 140px 30px}.rdc-scroll{min-height:150px;padding:12px 10px}.rdc-kick{font-size:10px}.rdc-h2{font-size:32px}.rdc-sts{display:none}.rdc-seal{width:30px;height:30px;right:6px;top:6px;font-size:11px;border-width:2px}.rdc-hd-mas{width:130px;right:10px}
 .rdc-body{padding:14px}.rdc-meta{margin-left:0;flex-basis:100%}.rdc-row{grid-template-columns:30px minmax(0,1fr) auto;gap:8px}.rdc-rc small{white-space:normal;max-width:80px}.rdc-les{flex-wrap:wrap}.rdc-dots{display:none}.rdc-ls{margin-left:auto}.rdc-act{justify-content:center}}
.rdc-sc{border-left:4px solid var(--l-jade);padding-left:10px;margin:18px 0 6px}.rdc-sc.k-cond{border-color:var(--l-gold)}.rdc-sc.k-warn{border-color:var(--l-red)}.rdc-sc.k-read{border-color:var(--l-line)}
.rdc h4{margin:16px 0 6px;font:700 15px 'Noto Serif SC','Songti SC',Georgia,serif;color:var(--l-wood)}.rdc p{margin:.3em 0;line-height:1.55}
.rdc-sub{color:var(--l-sub);font-size:.9rem}
.rdc-box{background:var(--l-cream);border:1px solid var(--l-line);border-radius:10px;padding:10px 14px;margin:8px 0}.rdc-box ul{margin:.3em 0;padding-left:1.2em}.rdc-box li{margin:.25em 0;line-height:1.5}
.rdc-tag{display:inline-block;font-size:12px;border:1px solid var(--l-line);border-radius:10px;padding:1px 8px;color:var(--l-sub);margin-left:6px}
.rdc-it{background:var(--l-paper);border:1px solid var(--l-line);border-radius:10px;padding:12px 14px;margin:10px 0}
.rdc-ih{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.rdc-zh{font-family:'Noto Serif SC','Songti SC',serif;font-size:2.6rem;line-height:1;color:var(--l-red)}
.rdc-m b{display:block;font-size:1.05rem}.rdc-m span{color:var(--l-sub);font-size:.9rem}
.rdc-role{margin:8px 0 0;font-size:.93rem}
.rdc-old{margin:8px 0 0;padding:8px 10px;border-radius:8px;background:var(--l-cream);border-left:3px solid var(--l-gold);font-size:.9rem}
.rdc-w{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:4px}.rdc-w li{display:flex;gap:8px;flex-wrap:wrap;align-items:baseline;font-size:.93rem}.rdc-w .zh{font-family:'Noto Serif SC','Songti SC',serif;font-size:1.1rem}.rdc-w em{color:var(--l-sub);font-style:normal}
.rdc-q{background:var(--l-paper);border:1px solid var(--l-line);border-radius:10px;padding:12px 14px;margin:10px 0}.rdc-q p{font-weight:600}
.rdc-opt{display:block;width:100%;text-align:left;background:transparent;color:var(--l-ink);border:1px solid var(--l-line);border-radius:8px;padding:10px 12px;margin:6px 0;cursor:pointer;min-height:44px;font-size:.95rem}
.rdc-opt:hover:not(:disabled){border-color:var(--l-red)}.rdc-opt:disabled{cursor:default}
.rdc-opt.is-ok{border-color:var(--l-ok);background:rgba(100,123,112,.2)}.rdc-opt.is-bad{border-color:var(--l-bad);background:rgba(168,60,50,.12)}
.rdc-fb{margin:6px 0 0;padding:8px 10px;border-radius:8px;background:var(--l-cream);font-size:.9rem}.rdc-fb b.ok{color:var(--l-ok)}.rdc-fb b.bad{color:var(--l-bad)}
.rdc-btn.alt{background:transparent;color:var(--l-wood);border:1px solid var(--l-line)}
.rdc{--l-ok:#3f6a52;--l-bad:#A83C32}:root[data-theme="dark"] .rdc{--l-ok:#8fb0a0;--l-bad:#d8665b}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .rdc{--l-ok:#8fb0a0;--l-bad:#d8665b}}
@media (max-width:760px){.rdc-zh{font-size:2.2rem}}
.rdc-q-in{width:100%;margin:10px 0 6px;padding:10px 12px;border:1px solid var(--l-line);border-radius:8px;background:var(--l-paper);color:var(--l-ink);font:inherit;min-height:44px}
.rdc-ch{border-top:1px solid var(--l-line);margin-top:6px}.rdc-ch summary{display:flex;justify-content:space-between;gap:8px;cursor:pointer;padding:12px 4px;font-size:15px;list-style:none}.rdc-ch summary::-webkit-details-marker{display:none}.rdc-ch summary b{font-family:'Noto Serif SC','Songti SC',serif;color:var(--l-red)}.rdc-ch summary span{color:var(--l-sub);font-size:12px}
.rdc-gen{margin:8px 0;padding:8px 12px;border-left:3px solid var(--l-gold);background:var(--l-cream);border-radius:6px;font-size:.88rem;color:var(--l-sub)}
.rdc-pn2{display:flex;gap:8px;justify-content:space-between;margin:16px 0 0;flex-wrap:wrap}`;
function css(){if(!document.getElementById('rdc-css')){const s=document.createElement('style');s.id='rdc-css';s.textContent=CSS;document.head.appendChild(s)}}
const AS='assets-course/';
const tot=()=>lessons().reduce((o,l)=>{const s=stat(l);o.d+=s.done;o.t+=s.tot;return o},{d:0,t:0});
const pct=(d,t)=>t?Math.round(100*d/t):0;
function heroHTML(){const o=tot(),p=pct(o.d,o.t);
  const stamps='';
  return`<header class="rdc-hd"><img class="rdc-hd-mas" src="${AS}mascot/panda-teacher-reading.webp" alt="" loading="lazy"><div class="rdc-scroll"><i class="rdc-roll rdc-roll-l"></i><i class="rdc-roll rdc-roll-r"></i><div class="rdc-kick">LỚP HỌC BỘ THỦ</div><h2 class="rdc-h2">Hành trình bộ thủ</h2>
  <div class="rdc-pg"><div class="rdc-pg-row"><span>Bài tập đã làm · ${o.d} / ${o.t} câu</span><b>${p}%</b></div><div class="rdc-trk"><i class="rdc-trk-fill" style="width:max(10px,${p}%)"></i></div><div class="rdc-sts">${stamps}</div></div><span class="rdc-seal" aria-hidden="true">部<br>首</span></div></header>`}
function rowHTML(l){const s=stat(l);return`<li class="rdc-li" data-no="${l.no||''}" data-k="${esc(l.radical+' '+((IDX().find(i=>i.n===l.no)||{}).v||[]).join(' ')+' '+(l.title||'')+' '+(l.sub||'')+' '+(l.no||''))}"><button type="button" class="rdc-row" data-rdc-open="${esc(l.id)}"><span class="rdc-n" aria-hidden="true">${esc(l.radical)}</span><span class="rdc-rt"><b>${esc(l.title)}</b><span class="rdc-d">${esc(l.sub)}</span><span class="rdc-bar" role="img" aria-label="${s.done} trên ${s.tot} câu đã làm"><i style="width:${pct(s.done,s.tot)}%"></i></span></span><span class="rdc-rc"><em>${pct(s.done,s.tot)}%</em><small>${s.done===0?'Chưa làm':s.done<s.tot?`${s.done}/${s.tot} câu`:`Đúng ${s.ok}/${s.tot}`}</small></span></button></li>`}
function listView(){const L=lessons(),o=tot();const hasNo=L.some(l=>l.no);
  const groups=[];if(hasNo){const m=new Map();for(const l of L){const st=(IDX().find(i=>i.n===l.no)||{}).st||0;if(!m.has(st))m.set(st,[]);m.get(st).push(l)}[...m.keys()].sort((a,b)=>a-b).forEach(k=>groups.push([k,m.get(k)]))}
  const body=hasNo?groups.map(([st,ls],gi)=>{let d=0,tt=0;ls.forEach(l=>{const s=stat(l);d+=s.done;tt+=s.tot});return`<details class="rdc-ch"${gi===0?' open':''}><summary><b>${st?st+' nét':'Chưa rõ số nét'}</b><span>${ls.length} bộ · ${pct(d,tt)}%</span></summary><ol class="rdc-rows">${ls.map(rowHTML).join('')}</ol></details>`}).join(''):`<ol class="rdc-rows">${L.map(rowHTML).join('')}</ol>`;
  return heroHTML()+`<section class="rdc-body"><div class="rdc-sec"><span class="rdc-ghost" aria-hidden="true">部</span><span class="rdc-sealn" aria-hidden="true">部</span><h3 class="rdc-h3">Giáo trình ${L.length>=100?'214 bộ thủ Khang Hy':'bộ thủ'}</h3><span class="rdc-meta">${L.length} bài · ${o.t} câu bài tập</span></div>
  <p class="rdc-sub">Xếp theo số nét như từ điển Khang Hy. Mỗi bài có thứ tự bộ, tên, pinyin, số nét, dạng biến thể, vị trí trong chữ, chữ ví dụ kèm từ ghép, bài tập có chấm điểm và nguồn. Bộ thủ chỉ là công cụ phân loại; chỉ khi có bằng chứng mới kết luận bộ gợi nghĩa hay gợi âm.</p>
  ${L.length>20?'<input type="search" class="rdc-q-in" id="rdc-find" placeholder="Tìm bộ: chữ Hán, tên Hán Việt, pinyin hoặc số (ví dụ 水, thủy, shui, 85)" aria-label="Tìm bộ thủ">':''}
  ${L.length?body:'<p class="rdc-note">Chưa có bài.</p>'}</section>`}
function itemHTML(it){
  return `<article class="rdc-it"><div class="rdc-ih"><span class="rdc-zh" lang="zh-Hans">${esc(it.han)}</span><div class="rdc-m"><b>${esc(it.py)} · ${esc(it.vi)}</b>${it.trad&&it.trad!==it.han?`<span>Dạng trong Thuyết văn / phồn thể: <span lang="zh-Hant">${esc(it.trad)}</span></span>`:''}</div></div>
  ${it.role?`<p class="rdc-role"><b>Thành phần và chức năng:</b> ${esc(it.role)}</p>`:''}
  ${it.box?`<div class="rdc-old"><b>Nghĩa gốc ↔ nghĩa hiện đại:</b> ${esc(it.box)}</div>`:''}
  ${(it.words||[]).length?`<ul class="rdc-w">${it.words.map(w=>`<li><span class="zh" lang="zh-Hans">${esc(w.han)}</span><em>${esc(w.py)}</em><span>${esc(w.vi)}${w.vi_src==='tv'?' <small class="rdc-sub">(nghĩa tham khảo từ từ điển Trung–Việt)</small>':''}</span></li>`).join('')}</ul>`:''}</article>`}
function quizHTML(l){const q=(ST.p[l.id]||{}).q||{};
  return (l.quiz||[]).map((x,n)=>{const a=q[x.id],did=a&&typeof a.a==='number';
    return `<div class="rdc-q" data-q="${esc(x.id)}"><p>Câu ${n+1}. ${esc(x.q)}</p>${x.opts.map((o,i)=>`<button type="button" class="rdc-opt${did&&i===x.ans?' is-ok':did&&i===a.a?' is-bad':''}" data-rdc-ans="${esc(x.id)}" data-i="${i}"${did?' disabled':''}>${esc(o)}</button>`).join('')}
    ${did?`<div class="rdc-fb" role="status"><b class="${a.ok?'ok':'bad'}">${a.ok?'Đúng.':'Chưa đúng.'}</b> ${a.ok?'':`Đáp án: ${esc(x.opts[x.ans])}. `}${esc(x.why)}</div>`:''}</div>`}).join('')}
function lessonView(l){const s=stat(l);
  return `<section class="rdc-body"><nav class="rdc-bc" aria-label="Điều hướng"><button type="button" class="rdc-back" data-rdc-home>‹ Mục lục</button></nav><div class="rdc-sec"><span class="rdc-sealn" aria-hidden="true">${esc(l.radical)}</span><h3 class="rdc-h3">${esc(l.title)}</h3><span class="rdc-meta">${s.done}/${s.tot} câu · ${pct(s.done,s.tot)}%</span></div><p class="rdc-sub">${esc(l.sub)}</p>${l.gen?'<p class="rdc-gen">Bài này được sinh tự động từ dữ liệu có nguồn (Unihan, Thiều Chửu, Thuyết văn, HSK) và chưa biên tập tay. Chỗ nào chưa đủ bằng chứng đều ghi rõ là chưa xác minh.</p>':''}
  <h4>1. Mục tiêu bài học</h4><div class="rdc-box"><ul>${(l.goals||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>
  <h4>2. Giải thích bộ và chức năng gợi nghĩa</h4>${(l.explain||[]).map(e=>`<div class="rdc-box"><b>${esc(e.h)}</b>${(e.p||[]).map(p=>`<p>${esc(p)}</p>`).join('')}</div>`).join('')}
  <h4>3. Chữ, phiên âm, nghĩa, từ ghép và nghĩa gốc ↔ hiện đại</h4>
  ${(l.sections||[]).map(sc=>`<div class="rdc-sc k-${esc(sc.kind)}"><b>${esc(sc.title)}</b><span class="rdc-tag">${esc(KIND[sc.kind]||'')}</span>${sc.intro?`<p class="rdc-sub">${esc(sc.intro)}</p>`:''}</div>${(sc.items||[]).map(itemHTML).join('')}`).join('')}
  ${(l.sections||[]).length?'':'<div class="rdc-box">Chưa đủ chữ ví dụ có dữ liệu đáng tin cậy cho bộ này nên bài chưa có mục ví dụ.</div>'}
  <h4>4. Bài tập</h4><div id="rdc-quiz">${quizHTML(l)}</div>
  <div class="rdc-act" id="rdc-score">${scoreHTML(l)}</div>
  <h4>5. Cần nhớ</h4><div class="rdc-box"><ul>${(l.summary||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>
  ${(l.sources||[]).length?`<p class="rdc-src"><b>Nguồn:</b> ${(l.sources||[]).map(esc).join(' · ')}</p>`:''}${navHTML(l)}</section>`}
function navHTML(l){const L=lessons(),i=L.findIndex(x=>x.id===l.id);if(i<0||L.length<3)return '';const a=L[i-1],b=L[i+1];return`<div class="rdc-pn2">${a?`<button type="button" class="rdc-back" data-rdc-open="${esc(a.id)}">‹ ${esc(a.radical)} (bộ ${a.no||''})</button>`:'<span></span>'}${b?`<button type="button" class="rdc-back" data-rdc-open="${esc(b.id)}">${esc(b.radical)} (bộ ${b.no||''}) ›</button>`:''}</div>`}
function scoreHTML(l){const s=stat(l);return `<b>Kết quả: ${s.ok}/${s.tot} đúng${s.done<s.tot?` (đã làm ${s.done}/${s.tot})`:''}</b>${s.done?`<button type="button" class="rdc-btn alt" data-rdc-reset="${esc(l.id)}">Làm lại bài tập</button>`:''}`}
function render(){if(!EL)return;const l=VIEW&&getL(VIEW);EL.innerHTML=`<div class="rdc">${l?lessonView(l):listView()}</div>`}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-rdc-open]'))){VIEW=b.dataset.rdcOpen;pl(VIEW).r=Date.now();save();render();if(EL.scrollIntoView)EL.scrollIntoView({block:"start"});return}
  if(t.closest('[data-rdc-home]')){VIEW=null;render();return}
  if((b=t.closest('[data-rdc-ans]'))){const l=getL(VIEW);if(!l)return;const x=(l.quiz||[]).find(z=>z.id===b.dataset.rdcAns);if(!x)return;const p=pl(l.id);if(p.q[x.id]&&typeof p.q[x.id].a==='number')return;
    const i=+b.dataset.i;p.q[x.id]={a:i,ok:i===x.ans?1:0,t:Date.now()};save();
    const box=b.closest('.rdc-q'),tmp=document.createElement('div');tmp.innerHTML=quizHTML(l);const nq=[...tmp.children].find(c=>c.dataset.q===x.id);box.replaceWith(nq);
    document.getElementById('rdc-score').innerHTML=scoreHTML(l);return}
  if((b=t.closest('[data-rdc-reset]'))){const l=getL(b.dataset.rdcReset);if(!l)return;pl(l.id).q={};save();document.getElementById('rdc-quiz').innerHTML=quizHTML(l);document.getElementById('rdc-score').innerHTML=scoreHTML(l);return}}
function onInput(e){const t=e.target;if(!t||t.id!=='rdc-find')return;const q=t.value.trim().toLowerCase();const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase();const nq=norm(q);
  EL.querySelectorAll('.rdc-li').forEach(li=>{const k=li.dataset.k||'';li.hidden=!!q&&!(/^\d+$/.test(q)?li.dataset.no===q:(k.toLowerCase().includes(q)||norm(k).includes(nq)))});
  EL.querySelectorAll('.rdc-ch').forEach(d=>{const any=[...d.querySelectorAll('.rdc-li')].some(li=>!li.hidden);d.hidden=!any;if(q&&any)d.open=true})}
function loadData(){const ld=(g,f)=>window[g]?Promise.resolve(true):(typeof window.hzLoadJs==='function'?window.hzLoadJs(f,1):Promise.resolve(false)).then(()=>!!window[g]);return ld('HZ_RADICAL_COURSE',DATA).then(ok=>ok?ld('HZ_RADICAL_GEN',DATA2).then(()=>true):false)}
window.HZ_RADICAL_OPEN=function(box){css();EL=box;load();EL.onclick=onClick;EL.oninput=onInput;EL.innerHTML='<div class="rdc"><p class="rdc-sub">Đang tải bài học…</p></div>';
  loadData().then(ok=>{if(EL!==box)return;if(!ok){box.innerHTML='<div class="rdc"><p class="rdc-sub">Chưa tải được dữ liệu bài học bộ thủ (hz-radical-data.js).</p></div>';return}render()})};
window.HZ_RADICAL_API={progress:()=>{try{load();const o=tot();return o.t?o:null}catch(e){return null}},key:KEY,state:()=>ST,lessons};
})();
