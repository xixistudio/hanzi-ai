/* Học thành ngữ (tab Bài học, mục "Thành ngữ"). Chỉ hiển thị và lưu tiến độ; KHÔNG tạo nội dung.
   Dữ liệu: HZ_IDIOM_CUR (khung 8 chương / 50 bài) và HZ_IDIOM_ITEMS (500 thành ngữ), cả hai nằm trong MỘT file hz-idiom-data.js.
   Tiến độ: localStorage "hanziai.idiom.v1" = {v:1,p:{<id thành ngữ>:{l:1,t:<ms>}},last:{ls:<id bài>,id:<id thành ngữ>|null,t:<ms>}}.
   Khoá theo ID thành ngữ nên thêm/sắp xếp lại nội dung không làm mất tiến độ. Tương thích ngược với bản v1 chỉ có p.
   Giao diện kế thừa phong cách Hành trình chữ Hán (giấy, mực, gỗ, đỏ son, ngọc bích, vàng) nhưng tự chứa CSS, không phụ thuộc hz-cur-engine.js.
   Chỉ hiển thị trường có dữ liệu; nguồn gốc ghi "Chưa xác minh" không được hiển thị như thông tin chắc chắn.
   Thanh chuyển 3 mục của tab Bài học nằm ở hz-lesson-hub.js. */
(function(){
'use strict';
const KEY='hanziai.idiom.v1',AS='assets-course/';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NUMH=['','壹','貳','參','肆','伍','陸','柒','捌','玖','拾'];
let EL=null,NAV={v:'chapters',ch:null,ls:null,id:null},ST={v:1,p:{},last:null},M=null;
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.p&&typeof v.p==='object')ST={v:1,p:v.p,last:(v.last&&typeof v.last==='object')?v.last:null}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const has=v=>Array.isArray(v)?v.some(has):(v&&typeof v==='object')?Object.keys(v).some(k=>has(v[k])):String(v==null?'':v).trim()!=='';
const learned=id=>!!(ST.p[id]&&ST.p[id].l);
/* Dựng mô hình từ dữ liệu: số lượng luôn được TÍNH, không ghi cứng. */
function build(){
  const cur=window.HZ_IDIOM_CUR||{chapters:[]},raw=Array.isArray(window.HZ_IDIOM_ITEMS)?window.HZ_IDIOM_ITEMS:[];
  const W={dupId:[],dupHan:[],noHan:[],noId:[],badLesson:[]},seenId=new Set(),seenHan=new Set(),items=[];
  raw.forEach(it=>{if(!it||typeof it!=='object')return;
    if(!has(it.id)){W.noId.push(it.han||'?');return}
    if(!has(it.han)){W.noHan.push(it.id);return}
    if(seenId.has(it.id)){W.dupId.push(it.id);return}
    const hk=String(it.han).replace(/\s+/g,'');if(seenHan.has(hk)){W.dupHan.push(it.id+':'+it.han);return}
    seenId.add(it.id);seenHan.add(hk);items.push(it)});
  let n=0;
  const chapters=(cur.chapters||[]).map((c,ci)=>({id:c.id,title:c.title,idx:ci+1,lessons:(c.lessons||[]).map(l=>({id:l.id,title:l.title,no:++n,ch:c.id,items:[]}))}));
  const L={},I={};chapters.forEach(c=>c.lessons.forEach(l=>L[l.id]=l));
  const inLesson=new Set();
  items.forEach(it=>{I[it.id]=it;const ids=Array.isArray(it.lessons)?it.lessons:(it.lesson?[it.lesson]:[]);let ok=false;
    new Set(ids).forEach(id=>{if(L[id]){L[id].items.push(it);ok=true}else W.badLesson.push(it.id+'→'+id)});if(ok)inLesson.add(it.id)});
  chapters.forEach(c=>{const seen=new Set();c.lessons.forEach(l=>{l.total=l.items.length;l.done=l.items.filter(i=>learned(i.id)).length;l.items.forEach(i=>seen.add(i.id))});
    c.total=seen.size;c.done=[...seen].filter(learned).length;c.desc=c.lessons.map(l=>l.title).join(' · ')});
  const all=new Set();chapters.forEach(c=>c.lessons.forEach(l=>l.items.forEach(i=>all.add(i.id))));
  return{chapters,L,I,items,warnings:W,lessonCount:n,total:all.size,done:[...all].filter(learned).length,unassigned:items.filter(i=>!inLesson.has(i.id)).length};
}
const pct=(d,t)=>t?Math.round(100*d/t):0;
const lstate=l=>l.total===0?'Chưa có nội dung':l.done===0?'Chưa học':l.done<l.total?`Đang học ${l.done}/${l.total}`:'Đã học xong';
const bar=(d,t,c)=>`<span class="idc-bar${c?' '+c:''}" role="img" aria-label="${d} trên ${t} thành ngữ đã học"><i style="width:${pct(d,t)}%"></i></span>`;
const pic=(f,c)=>`<img class="${c||''}" src="${AS}${f}" alt="" loading="lazy">`;
const short=v=>{const s=String(v||'').replace(/〔[^〕]*〕/g,'').trim();if(s.length<=70)return s;const c=s.slice(0,70);return c.replace(/[\s,;:：，；]+[^\s,;:：，；]*$/,'')+'…'};
const allLessons=()=>M.chapters.reduce((a,c)=>a.concat(c.lessons),[]);
/* Vị trí học tiếp: ưu tiên vị trí gần nhất; nếu không có thì thành ngữ đầu tiên chưa học. */
function resumePoint(){
  const L=ST.last;
  if(L&&M.L[L.ls]){const l=M.L[L.ls];const it=L.id&&M.I[L.id]&&l.items.some(i=>i.id===L.id)?L.id:((l.items.find(i=>!learned(i.id))||l.items[0]||{}).id||null);return{ls:l.id,id:it,again:true}}
  for(const l of allLessons()){const it=l.items.find(i=>!learned(i.id));if(it)return{ls:l.id,id:it.id,again:false}}
  return null}
function heroHTML(){const d=M.done,t=M.total,p=pct(d,t);
  const stamps=M.chapters.map(c=>{const ok=c.total&&c.done===c.total,now=!ok&&c.done>0;return`<span class="idc-st${ok?' is-ok':now?' is-now':''}" title="${esc(c.title)}">${c.idx}</span>`}).join('');
  return`<header class="idc-hd">${pic('mascot/panda-teacher-reading.webp','idc-hd-mas')}<div class="idc-scroll"><i class="idc-roll idc-roll-l"></i><i class="idc-roll idc-roll-r"></i><div class="idc-kick">LỚP HỌC THÀNH NGỮ</div><h2 class="idc-h2">Hành trình thành ngữ</h2>
  <div class="idc-pg"><div class="idc-pg-row"><span>Tiến độ tổng thể · ${d} / ${t} thành ngữ</span><b>${p}%</b></div><div class="idc-trk"><i class="idc-trk-fill" style="width:max(10px,${p}%)"></i></div><div class="idc-sts">${stamps}</div></div><span class="idc-seal" aria-hidden="true">成<br>語</span></div></header>`}
function chaptersView(){const r=resumePoint();
  let go='';
  if(r){const l=M.L[r.ls],it=r.id?M.I[r.id]:null;go=`<div class="idc-go"><div><b>${r.again?'Học tiếp':'Bắt đầu học'}</b><small>Bài ${l.no}. ${esc(l.title)}${it?` · <span class="zh">${esc(it.han)}</span>`:''}</small></div><button type="button" class="idc-btn" data-idc-resume="1">${r.again?'Học tiếp ›':'Bắt đầu ›'}</button></div>`}
  return heroHTML()+`<section class="idc-body">${go}<div class="idc-sec"><span class="idc-ghost" aria-hidden="true">語</span><span class="idc-sealn" aria-hidden="true">成</span><h3 class="idc-h3">Giáo trình thành ngữ</h3><span class="idc-meta">${M.chapters.length} chương · ${M.lessonCount} bài · ${M.total} thành ngữ</span></div>
  ${M.total===0?'<p class="idc-note">Chưa có nội dung thành ngữ trong dữ liệu.</p>':''}
  <ol class="idc-rows">${M.chapters.map(c=>`<li><button type="button" class="idc-row" data-idc-ch="${esc(c.id)}"><span class="idc-n" aria-hidden="true">${NUMH[c.idx]||c.idx}</span><span class="idc-rt"><b>Chương ${c.idx}. ${esc(c.title)}</b><span class="idc-d">${esc(c.desc)}</span>${bar(c.done,c.total)}</span><span class="idc-rc"><em>${pct(c.done,c.total)}%</em><small>${c.lessons.length} bài · ${c.done}/${c.total}</small></span></button></li>`).join('')}</ol></section>`}
function crumbs(c,l){return`<nav class="idc-bc" aria-label="Điều hướng"><button type="button" class="idc-back" data-idc-home>‹ Mục lục</button>${c?`<button type="button" class="idc-back" data-idc-ch="${esc(c.id)}">Chương ${c.idx}</button>`:''}${l?`<button type="button" class="idc-back" data-idc-ls="${esc(l.id)}">Bài ${l.no}</button>`:''}</nav>`}
function chapterView(c){const i=M.chapters.indexOf(c),pv=M.chapters[i-1],nx=M.chapters[i+1];
  return`<section class="idc-body">${crumbs()}<div class="idc-sec"><span class="idc-sealn" aria-hidden="true">${NUMH[c.idx]||c.idx}</span><h3 class="idc-h3">Chương ${c.idx}. ${esc(c.title)}</h3><span class="idc-meta">${c.lessons.length} bài · ${c.done}/${c.total} thành ngữ · ${pct(c.done,c.total)}%</span></div>${bar(c.done,c.total,'idc-bar-w')}
  <ol class="idc-les-l">${c.lessons.map(l=>`<li><button type="button" class="idc-les${l.total&&l.done===l.total?' is-done':''}" data-idc-ls="${esc(l.id)}"><span class="idc-lb">${l.no}</span><span class="idc-lt">${esc(l.title)}</span><i class="idc-dots" aria-hidden="true"></i><span class="idc-ls">${lstate(l)}</span></button></li>`).join('')}</ol>
  <div class="idc-pn">${pv?`<button type="button" class="idc-back" data-idc-ch="${esc(pv.id)}">‹ Chương ${pv.idx}</button>`:'<span></span>'}${nx?`<button type="button" class="idc-back" data-idc-ch="${esc(nx.id)}">Chương ${nx.idx} ›</button>`:''}</div></section>`}
function lessonView(l){const c=M.chapters.find(x=>x.id===l.ch),all=allLessons(),i=all.indexOf(l),pv=all[i-1],nx=all[i+1];
  const first=l.items.find(x=>!learned(x.id))||l.items[0];
  return`<section class="idc-body">${crumbs(c)}<div class="idc-sec"><span class="idc-sealn" aria-hidden="true">${l.no}</span><h3 class="idc-h3">Bài ${l.no}. ${esc(l.title)}</h3><span class="idc-meta">${l.total} thành ngữ · ${lstate(l)}</span></div>${l.total?bar(l.done,l.total,'idc-bar-w'):''}
  ${l.total?`<div class="idc-go"><div><b>${l.done===0?'Bắt đầu bài này':l.done<l.total?'Học tiếp bài này':'Ôn lại bài này'}</b><small>${l.done}/${l.total} thành ngữ đã học · ${pct(l.done,l.total)}%</small></div><button type="button" class="idc-btn" data-idc-it="${esc(first.id)}">${l.done===l.total?'Xem lại ›':'Học ›'}</button></div>
  <ol class="idc-its">${l.items.map((it,k)=>`<li><button type="button" class="idc-itrow${learned(it.id)?' is-done':''}" data-idc-it="${esc(it.id)}"><span class="idc-in">${k+1}</span><span class="idc-ih"><span class="zh">${esc(it.han)}</span><small>${esc(it.py||'')}</small></span><span class="idc-iv">${esc(short(it.vi))}</span><span class="idc-ck" aria-label="${learned(it.id)?'Đã học':'Chưa học'}">${learned(it.id)?'✓':''}</span></button></li>`).join('')}</ol>`
  :'<div class="idc-empty"><p><b>Bài này chưa có nội dung.</b></p><p>Khi có nội dung, số lượng và tiến độ ở đây sẽ tự cập nhật.</p></div>'}
  <div class="idc-pn">${pv?`<button type="button" class="idc-back" data-idc-ls="${esc(pv.id)}">‹ Bài ${pv.no}</button>`:'<span></span>'}${nx?`<button type="button" class="idc-back" data-idc-ls="${esc(nx.id)}">Bài ${nx.no} ›</button>`:''}</div></section>`}
function fld(label,v,cls){if(!has(v))return'';const t=Array.isArray(v)?v.filter(has).map(x=>typeof x==='object'?Object.values(x).filter(has).join(' – '):x).join(' · '):v;return`<div class="idc-f${cls?' '+cls:''}"><dt>${label}</dt><dd>${esc(t)}</dd></div>`}
/* nguồn gốc ghi "Chưa xác minh…" không hiển thị như thông tin chắc chắn */
const originOK=o=>has(o)&&!/^\s*chưa xác minh/i.test(String(o));
function itemView(it,l){const c=M.chapters.find(x=>x.id===l.ch),k=l.items.indexOf(it),pv=l.items[k-1],nx=l.items[k+1],dn=learned(it.id);
  const raw=String(it.vi||''),m=raw.match(/^([\s\S]*?)〔([^〕]*)〕\s*$/),vi=m?m[1].trim():raw,gl=m?m[2]:'';
  const chars=Array.isArray(it.chars)&&it.chars.some(has)?`<div class="idc-f"><dt>Nghĩa từng chữ</dt><dd class="idc-chs">${it.chars.filter(has).map(x=>typeof x==='object'?`<span><b class="zh">${esc(x.h)}</b> ${esc(x.vi||'')}</span>`:`<span>${esc(x)}</span>`).join('')}</dd></div>`:'';
  const ex=Array.isArray(it.ex)&&it.ex.some(has)?`<div class="idc-f"><dt>Ví dụ</dt><dd>${it.ex.filter(has).map(e=>`<div class="idc-ex"><span class="zh">${esc(e.zh||'')}</span>${has(e.py)?`<small>${esc(e.py)}</small>`:''}${has(e.vi)?`<em>${esc(e.vi)}</em>`:''}</div>`).join('')}</dd></div>`:'';
  const refs=(Array.isArray(it.refs)?it.refs:[]).filter(u=>/^https?:\/\//.test(u));
  const rel=has(it.syn)||has(it.ant)||has(it.conf)?`<div class="idc-rel"><h4>Liên hệ thành ngữ <small>(tự biên soạn, chỉ tham khảo)</small></h4><dl>${fld('Gần nghĩa',it.syn)}${fld('Trái nghĩa',it.ant)}${fld('Dễ nhầm',it.conf)}</dl></div>`:'';
  return`<section class="idc-body">${crumbs(c,l)}
  <article class="idc-card${dn?' is-done':''}"><div class="idc-pos">Thành ngữ ${k+1}/${l.total} · Bài ${l.no}</div>
  <div class="idc-big"><span class="zh">${esc(it.han)}</span>${has(it.trad)&&it.trad!==it.han?`<small class="zh" title="Phồn thể">${esc(it.trad)}</small>`:''}</div>
  ${has(it.py)?`<div class="idc-py">${esc(it.py)}</div>`:''}${has(it.hv)?`<div class="idc-hv">Hán Việt: <b>${esc(it.hv)}</b></div>`:''}
  ${has(vi)?`<p class="idc-vi">${esc(vi)}</p>`:''}${has(gl)?`<p class="idc-gl"><span class="zh">${esc(gl)}</span></p>`:''}
  <dl class="idc-dl">${chars}${fld('Nghĩa đen',it.lit)}${fld('Nghĩa bóng',it.fig)}${originOK(it.origin)?fld('Nguồn gốc',it.origin):''}${fld('Cách dùng',it.usage)}${fld('Sắc thái',it.tone)}${ex}</dl>${rel}
  ${refs.length?`<p class="idc-src">Đối chiếu từ điển: <a href="${esc(refs[0])}" target="_blank" rel="noopener noreferrer">MOE《重編國語辭典修訂本》</a></p>`:''}
  <div class="idc-act"><button type="button" class="idc-back" data-idc-it="${pv?esc(pv.id):''}" ${pv?'':'disabled'}>‹ Trước</button>
  <button type="button" class="idc-tg" data-idc-tg="${esc(it.id)}" aria-pressed="${dn}">${dn?'Đã học ✓':'Đánh dấu đã học'}</button>
  ${nx?`<button type="button" class="idc-btn" data-idc-next="${esc(it.id)}">${dn?'Tiếp ›':'Đã học, tiếp ›'}</button>`:`<button type="button" class="idc-btn" data-idc-done="${esc(it.id)}">${dn?'Về danh sách bài':'Đã học, xong bài'}</button>`}</div></article></section>`}
function render(keepScroll){if(!EL)return;M=build();let h;
  const l=NAV.ls&&M.L[NAV.ls];
  if(NAV.v==='idiom'&&l&&M.I[NAV.id]&&l.items.some(i=>i.id===NAV.id))h=itemView(M.I[NAV.id],l);
  else if(NAV.v==='lesson'&&l)h=lessonView(l);
  else if(NAV.v==='chapter'&&M.chapters.some(c=>c.id===NAV.ch))h=chapterView(M.chapters.find(c=>c.id===NAV.ch));
  else{NAV={v:'chapters',ch:null,ls:null,id:null};h=chaptersView()}
  const y=window.scrollY;EL.innerHTML=`<div class="idc">${h}</div>`;if(keepScroll)window.scrollTo(0,y)}
function go(nav){NAV=Object.assign({ch:null,ls:null,id:null},nav);if(NAV.ls){const l=(M||build()).L[NAV.ls];if(l){NAV.ch=l.ch;ST.last={ls:l.id,id:NAV.id||(ST.last&&ST.last.ls===l.id?ST.last.id:null),t:Date.now()};save()}}render();window.scrollTo(0,0)}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-idc-tg]'))){const id=b.dataset.idcTg;if(learned(id))delete ST.p[id];else ST.p[id]={l:1,t:Date.now()};save();render(true);return}
  if((b=t.closest('[data-idc-next]'))){const id=b.dataset.idcNext;if(!learned(id)){ST.p[id]={l:1,t:Date.now()};save()}const l=M.L[NAV.ls],k=l.items.findIndex(i=>i.id===id);go({v:'idiom',ls:l.id,id:l.items[k+1].id});return}
  if((b=t.closest('[data-idc-done]'))){const id=b.dataset.idcDone;if(!learned(id)){ST.p[id]={l:1,t:Date.now()};save()}go({v:'lesson',ls:NAV.ls});return}
  if(t.closest('[data-idc-resume]')){const r=resumePoint();if(r){go(r.id?{v:'idiom',ls:r.ls,id:r.id}:{v:'lesson',ls:r.ls})}return}
  if((b=t.closest('[data-idc-it]'))){const id=b.dataset.idcIt;if(!id||b.disabled)return;const l=M.chapters.reduce((a,c)=>a.concat(c.lessons),[]).find(x=>x.items.some(i=>i.id===id));if(l)go({v:'idiom',ls:l.id,id});return}
  if((b=t.closest('[data-idc-ls]'))){go({v:'lesson',ls:b.dataset.idcLs});return}
  if((b=t.closest('[data-idc-ch]'))){go({v:'chapter',ch:b.dataset.idcCh});return}
  if(t.closest('[data-idc-home]')){go({v:'chapters'})}}
const CSS=`.idc{--l-paper:#F5F0E6;--l-cream:#EAE1D1;--l-ink:#282720;--l-wood:#76543B;--l-red:#A83C32;--l-jade:#647B70;--l-gold:#B69A65;--l-line:rgba(118,84,59,.3);--l-sub:#5b5446;--l-ghost:rgba(40,39,32,.05);--l-onred:#F5F0E6;text-align:left;color:var(--l-ink)}
:root[data-theme="dark"] .idc{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .idc{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}}
.idc *{min-width:0;overflow-wrap:anywhere;box-sizing:border-box}.idc button{font:inherit;color:inherit}
.idc .zh{font-family:'Noto Serif SC','Songti SC','STSong',serif}
.idc-hd{position:relative;z-index:1;margin:0 0 10px;min-height:250px;padding:28px 250px 28px 60px;border-radius:22px;overflow:hidden;background:linear-gradient(#8a5a33,#734624);box-shadow:inset 0 0 60px rgba(25,12,4,.55);font-family:'Nunito',system-ui,sans-serif}
.idc-hd::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(178deg,rgba(40,20,8,0) 0 5px,rgba(40,20,8,.22) 5px 6px,rgba(40,20,8,0) 6px 11px,rgba(255,225,180,.10) 11px 12px),repeating-linear-gradient(179deg,rgba(40,20,8,0) 0 17px,rgba(40,20,8,.18) 17px 19px,rgba(40,20,8,0) 19px 31px)}
.idc-scroll{position:relative;z-index:1;min-height:194px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px 24px;border-radius:3px;color:#1f1a17;background-color:#fbf5e9;background-image:radial-gradient(circle at 18% 25%,rgba(210,180,130,.25),transparent 45%),radial-gradient(circle at 88% 80%,rgba(210,180,130,.22),transparent 40%);box-shadow:0 12px 24px rgba(30,20,10,.4)}
.idc-roll{position:absolute;top:-6px;bottom:-6px;width:20px;border-radius:10px;background:linear-gradient(90deg,#e0cfa6,#fbf5e9,#d9c597);box-shadow:0 4px 8px rgba(30,20,10,.3)}.idc-roll-l{left:-18px}.idc-roll-r{right:-18px}
.idc-kick{font:700 13px 'Nunito',sans-serif;letter-spacing:.3em;color:#8a6a3c}
.idc-h2{margin:4px 0 0;font-family:'Dancing Script','Charm','Noto Serif SC',cursive,serif;font-weight:700;font-size:clamp(34px,4.4vw,58px);line-height:1.05;color:#1f1a17}
.idc-pg{width:min(430px,86%);margin-top:14px}.idc-pg-row{display:flex;align-items:baseline;justify-content:space-between;font:800 13px 'Nunito',sans-serif;color:#7a5a30;margin-bottom:4px;gap:8px}.idc-pg-row b{flex:none;white-space:nowrap;font:800 20px 'Nunito',sans-serif;color:#b3261e}
.idc-trk{position:relative;height:14px;border-radius:99px;background:#e8dcc2;box-shadow:inset 0 1px 2px rgba(120,90,40,.25);overflow:hidden}.idc-trk-fill{position:absolute;left:0;top:0;bottom:0;max-width:100%;border-radius:99px;background:linear-gradient(90deg,#b3261e,#d9473c)}
.idc-sts{display:flex;justify-content:space-between;margin-top:6px}.idc-st{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:2px dashed #cdbb98;font:800 11px 'Nunito',sans-serif;color:#b8a782}
.idc-st.is-now{border:2px solid #b3261e;color:#b3261e}.idc-st.is-ok{background:#b3261e;border:2px solid #b3261e;color:#fff}
.idc-seal{position:absolute;right:22px;top:18px;width:42px;height:42px;display:grid;place-items:center;text-align:center;border:3px solid #b3261e;border-radius:6px;color:#b3261e;font:400 16px/1.05 'Ma Shan Zheng','Noto Serif SC',serif;transform:rotate(6deg);background:rgba(179,38,30,.07)}
.idc-hd-mas{position:absolute;right:26px;bottom:0;width:190px;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}
.idc-body{background:var(--l-paper);border:1px solid var(--l-line);border-radius:12px;padding:18px 22px;position:relative;overflow:hidden;margin-top:14px}
.idc-go{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--l-cream);border:1px solid var(--l-line);border-radius:10px;padding:12px 16px;margin:0 0 16px}.idc-go b{display:block}.idc-go small{color:var(--l-sub)}
.idc-btn{background:var(--l-red);color:var(--l-onred);border:0;border-radius:4px;padding:8px 16px;cursor:pointer;min-height:40px;font-size:14px}
.idc-btn:hover{filter:brightness(1.08)}
.idc-sec{position:relative;display:flex;align-items:center;gap:12px;margin:0 0 8px;flex-wrap:wrap}
.idc-ghost{position:absolute;left:-4px;top:-26px;font-size:92px;color:var(--l-ghost);pointer-events:none;line-height:1}
.idc-sealn{position:relative;flex:none;width:38px;height:38px;border-radius:6px;background:var(--l-red);color:var(--l-onred);display:grid;place-items:center;font:700 20px 'Noto Serif SC',serif}
.idc-h3{position:relative;z-index:1;font:700 18px/1.3 'Noto Serif SC','Songti SC',Georgia,serif;margin:0;color:var(--l-ink)}
.idc-meta{margin-left:auto;font-size:12px;color:var(--l-sub)}
.idc-note{font-size:13px;color:var(--l-sub)}
.idc-rows,.idc-les-l,.idc-its{list-style:none;margin:0;padding:0}
.idc-row{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--l-line);padding:12px 0;cursor:pointer;min-height:56px}
.idc-row:hover,.idc-les:hover,.idc-itrow:hover{background:var(--l-cream)}
.idc-n{font:26px 'Noto Serif SC',serif;color:var(--l-gold);text-align:center;line-height:1}
.idc-rt b{display:block;font-size:14.5px;font-weight:600}.idc-d{display:block;font-size:12px;color:var(--l-sub);margin:2px 0 4px;line-height:1.4}
.idc-rc{text-align:right;white-space:nowrap}.idc-rc em{display:block;font-style:normal;font-size:13px;color:var(--l-jade);font-weight:700}.idc-rc small{display:block;font-size:11px;color:var(--l-sub)}
.idc-bar{display:block;height:6px;border-radius:99px;background:var(--l-cream);overflow:hidden;max-width:260px}.idc-bar i{display:block;height:100%;background:var(--l-jade)}.idc-bar-w{max-width:none;margin:0 0 6px}
.idc-les{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid transparent;border-radius:4px;padding:10px 4px;cursor:pointer;min-height:44px}
.idc-lb{flex:none;min-width:34px;color:var(--l-red);font:700 15px 'Noto Serif SC',serif}.idc-lt{font-size:14px;font-weight:600}
.idc-dots{flex:1 1 20px;min-width:14px;align-self:flex-end;height:1px;margin-bottom:6px;border-bottom:2px dotted var(--l-gold)}
.idc-ls{flex:none;font-size:12px;color:var(--l-sub);white-space:nowrap}.idc-les.is-done .idc-ls{color:var(--l-jade);font-weight:700}
.idc-bc,.idc-pn{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.idc-pn{justify-content:space-between;margin:16px 0 0}
.idc-back{background:transparent;color:var(--l-sub);border:1px solid var(--l-line);border-radius:4px;padding:6px 12px;cursor:pointer;font-size:13px;min-height:36px}.idc-back:hover:not(:disabled){background:var(--l-cream)}.idc-back:disabled{opacity:.4;cursor:default}
.idc-itrow{display:grid;grid-template-columns:28px minmax(110px,170px) minmax(0,1fr) 22px;gap:10px;align-items:center;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--l-line);padding:10px 2px;cursor:pointer;min-height:52px}
.idc-in{color:var(--l-gold);font:700 14px 'Noto Serif SC',serif}.idc-ih .zh{display:block;font-size:19px;font-weight:700;color:var(--l-ink);letter-spacing:.05em}.idc-ih small{display:block;font-size:12px;color:var(--l-jade)}
.idc-iv{font-size:13px;color:var(--l-sub)}.idc-ck{color:var(--l-jade);font-weight:800;text-align:center}.idc-itrow.is-done .idc-ih .zh{color:var(--l-jade)}
.idc-empty{background:var(--l-cream);border:1px dashed var(--l-line);border-radius:10px;padding:16px;color:var(--l-sub)}
.idc-card{background:var(--l-paper)}.idc-pos{font-size:12px;color:var(--l-sub);margin-bottom:6px}
.idc-big .zh{font-size:clamp(34px,6vw,52px);font-weight:700;color:var(--l-ink);letter-spacing:.08em;line-height:1.2}.idc-big small{display:block;font-size:18px;color:var(--l-wood)}
.idc-py{font-size:18px;color:var(--l-red);font-weight:600;margin-top:4px}.idc-hv{font-size:14px;color:var(--l-sub);margin-top:2px}.idc-hv b{color:var(--l-wood)}
.idc-vi{font-size:16px;margin:10px 0 2px;font-weight:600}.idc-gl{margin:0 0 6px;font-size:14px;color:var(--l-wood)}
.idc-dl{margin:12px 0 0;display:grid;gap:10px}.idc-f dt{font-size:12px;color:var(--l-sub);margin-bottom:2px;letter-spacing:.03em}.idc-f dd{margin:0;font-size:14.5px;line-height:1.55}
.idc-chs{display:flex;gap:6px 14px;flex-wrap:wrap}.idc-chs b{font-size:17px;color:var(--l-wood)}
.idc-ex{background:var(--l-cream);border:1px solid var(--l-line);border-radius:8px;padding:9px 12px;margin:0 0 8px;display:grid;gap:2px}.idc-ex .zh{font-size:17px}.idc-ex small{color:var(--l-red);font-size:12.5px}.idc-ex em{font-style:normal;color:var(--l-sub);font-size:13.5px}
.idc-rel{margin-top:14px;border-top:1px solid var(--l-line);padding-top:10px}.idc-rel h4{margin:0 0 6px;font-size:13px;color:var(--l-wood)}.idc-rel h4 small{font-weight:400;color:var(--l-sub)}.idc-rel dl{margin:0;display:grid;gap:6px}.idc-rel .idc-f dd{font-family:'Noto Serif SC','Songti SC',serif}
.idc-src{margin:12px 0 0;font-size:12px;color:var(--l-sub)}.idc-src a{color:var(--l-wood)}
.idc-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:16px;border-top:1px solid var(--l-line);padding-top:12px}
.idc-tg{background:transparent;border:1px solid var(--l-jade);color:var(--l-jade);border-radius:4px;padding:8px 14px;cursor:pointer;min-height:40px;font-size:14px}.idc-tg[aria-pressed=true]{background:var(--l-jade);color:var(--l-paper)}
.idc button:focus-visible{outline:2px solid var(--l-red);outline-offset:2px}
@media (max-width:760px){.idc-hd{min-height:0;padding:24px 12px 140px 30px}.idc-scroll{min-height:150px;padding:12px 10px}.idc-kick{font-size:10px}.idc-h2{font-size:32px}.idc-sts{display:none}.idc-seal{width:30px;height:30px;right:6px;top:6px;font-size:11px;border-width:2px}.idc-hd-mas{width:130px;right:10px}
 .idc-body{padding:14px}.idc-meta{margin-left:0;flex-basis:100%}.idc-row{grid-template-columns:30px minmax(0,1fr) auto;gap:8px}.idc-rc small{white-space:normal;max-width:80px}
 .idc-itrow{grid-template-columns:22px minmax(0,1fr) 22px}.idc-iv{display:none}.idc-les{flex-wrap:wrap}.idc-dots{display:none}.idc-ls{margin-left:auto}.idc-act{justify-content:center}}`;
function css(){if(!document.getElementById('idc-css')){const s=document.createElement('style');s.id='idc-css';s.textContent=CSS;document.head.appendChild(s)}}
/* Nạp file dữ liệu duy nhất hz-idiom-data.js. Luôn hỏi máy chủ xem có bản mới không (cache:'no-cache': nhận 304 nếu không đổi),
   nên sau khi cập nhật dữ liệu trình duyệt không dùng bản cũ. Nếu không dùng được fetch (ví dụ mở bằng file://) thì nạp bằng thẻ script thường. */
const DATA_SRC='hz-idiom-data.js';
function tagLoad(){return new Promise(ok=>{const s=document.createElement('script');s.src=DATA_SRC;s.onload=()=>ok(true);s.onerror=()=>ok(false);document.head.appendChild(s)})}
function loadData(){
  const run=t=>{const u=URL.createObjectURL(new Blob([t],{type:'text/javascript'}));return new Promise(ok=>{const s=document.createElement('script');s.src=u;s.onload=()=>{URL.revokeObjectURL(u);s.remove();ok(true)};s.onerror=()=>{URL.revokeObjectURL(u);s.remove();ok(false)};document.head.appendChild(s)})};
  const good=()=>!!(window.HZ_IDIOM_CUR&&Array.isArray(window.HZ_IDIOM_ITEMS));
  /* Thành ngữ người dùng thêm từ mục Tra cứu (localStorage "hanziai.idiom.user.v1") được ghép vào SAU khi nạp file dữ liệu; không ghi đè: trùng id hoặc trùng chữ Hán thì bỏ qua. */
  const norm=s=>String(s==null?'':s).replace(/\s+/g,'');
  const mergeUser=()=>{try{const u=JSON.parse(localStorage.getItem('hanziai.idiom.user.v1')||'null');if(!good()||!u||!Array.isArray(u.items))return;const its=window.HZ_IDIOM_ITEMS,cur=window.HZ_IDIOM_CUR,ids=new Set(),hs=new Set();its.forEach(i=>{if(i){ids.add(i.id);hs.add(norm(i.han));if(i.trad)hs.add(norm(i.trad))}});let n=0;
    u.items.forEach(it=>{if(!it||!it.id||!it.han||ids.has(it.id)||hs.has(norm(it.han))||(it.trad&&hs.has(norm(it.trad))))return;its.push(it);ids.add(it.id);hs.add(norm(it.han));n++});
    if(n&&!cur.chapters.some(c=>c.id==='cu'))cur.chapters.push({id:'cu',title:'Thành ngữ tự thêm',lessons:[{id:'u01',title:'Thành ngữ thêm từ mục Tra cứu'}]})}catch(e){}};
  return (typeof fetch==='function'?fetch(DATA_SRC,{cache:'no-cache'}).then(r=>r.ok?r.text():Promise.reject(0)).then(run):Promise.reject(0)).catch(()=>false).then(ok=>ok&&good()?true:tagLoad()).then(()=>{mergeUser();return good()})}
window.HZ_IDIOM_OPEN=function(box){css();EL=box;load();EL.onclick=onClick;
  EL.innerHTML='<div class="idc"><p class="idc-note">Đang tải giáo trình…</p></div>';
  loadData().then(ok=>{if(EL!==box)return;if(!ok){box.innerHTML='<div class="idc"><p class="idc-note">Chưa tải được dữ liệu giáo trình thành ngữ (hz-idiom-data.js).</p></div>';return}render()})};
window.HZ_IDIOM_API={progress:()=>{try{if(!(window.HZ_IDIOM_CUR&&Array.isArray(window.HZ_IDIOM_ITEMS)))return null;const m=build();return m.total?{d:m.done,t:m.total}:null}catch(e){return null}},model:()=>build(),state:()=>ST,key:KEY,nav:()=>NAV,reload:loadData,refresh:()=>{if(EL)render(true)}};
})();
