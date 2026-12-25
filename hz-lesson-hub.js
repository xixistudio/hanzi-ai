/* Tab Bài học: thanh chuyển 3 tab con (Hành trình chữ Hán · Thành ngữ · Bộ thủ). File này chỉ lo khung và điều hướng, không chứa dữ liệu.
   - Hành trình chữ Hán: vẫn do hz-cur-engine.js vẽ vào #cu-j (không đổi).
   - Bài học thành ngữ: nạp hz-idiom-course.js khi người dùng mở mục này (dữ liệu: hz-idiom-data.js); có 2 mục con: Học thành ngữ và Tra cứu thành ngữ (hz-idiom-lookup.js).
   - Bài học bộ thủ: các bài 艹, 辶 do hz-radical-course.js vẽ (dữ liệu: hz-radical-data.js); ngoài ra mở lại các bài bộ thủ đã có sẵn (Giai đoạn 3 của Hành trình; bài thử bộ thủ ở tab Chữ Hán). */
(function(){
'use strict';
let SEC='journey',SUB='learn';
const CSS=`.cusw{--l-cream:#EAE1D1;--l-paper:#F5F0E6;--l-ink:#282720;--l-wood:#76543B;--l-red:#A83C32;--l-line:rgba(118,84,59,.3);--l-sub:#5b5446;--l-onred:#F5F0E6;display:flex;gap:6px;flex-wrap:wrap;margin:14px 0;padding:5px;background:var(--l-cream);border:1px solid var(--l-line);border-radius:12px}
:root[data-theme="dark"] .cusw{--l-cream:#2a2720;--l-paper:#1d1b17;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-onred:#1d1b17}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .cusw{--l-cream:#2a2720;--l-paper:#1d1b17;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-onred:#1d1b17}}
.cusw button{flex:1 1 105px;font-size:.92rem;background:transparent;border:0;border-radius:8px;padding:10px 12px;cursor:pointer;color:var(--l-sub);font-weight:700;min-height:42px}
.cusw button:hover{background:rgba(118,84,59,.1)}
.cusw button[aria-selected=true]{background:var(--l-red);color:var(--l-onred);box-shadow:0 1px 3px rgba(40,20,8,.25)}.cusw button:focus-visible{outline:2px solid var(--l-red);outline-offset:2px}
.cusw-sub{flex:1 1 100%;display:flex;gap:6px;padding-top:5px;border-top:1px solid var(--l-line)}.cusw-sub[hidden]{display:none}.cusw-sub button{font-size:.85rem;min-height:38px}
.cuh{padding:4px 2px 18px;text-align:left}.cuh *{min-width:0;overflow-wrap:anywhere}.cuh h2{margin:.2em 0;font-size:1.25rem;color:var(--brand)}.cuh>p{margin:.2em 0 .8em;color:var(--mute);font-size:.92rem}
.cuh ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cuh-card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;box-shadow:var(--sh);cursor:pointer;color:var(--ink)}
.cuh-card:hover{border-color:var(--lav)}.cuh-card:focus-visible{outline:2px solid var(--lav);outline-offset:2px}
.cuh-no{flex:none;width:34px;height:34px;border-radius:50%;background:var(--lav-s);color:var(--lav);display:grid;place-items:center;font-weight:700}
.cuh-tx{flex:1;display:grid;gap:3px}.cuh-tx small{color:var(--mute)}.cuh-go{color:var(--lav);font-size:1.4rem}`;
function css(){if(!document.getElementById('cuh-css')){const s=document.createElement('style');s.id='cuh-css';s.textContent=CSS;document.head.appendChild(s)}}
function loadJs(src){return typeof window.hzLoadJs==='function'?window.hzLoadJs(src,1):Promise.resolve(false)}
function radicalHTML(){return `<div id="cu-rc"></div><div class="cuh"><h2>Bài học bộ thủ</h2><p>Các bài về bộ thủ đã có sẵn trong Học chữ Hán; mở trực tiếp tại đây.</p><ol>
 <li><button type="button" class="cuh-card" data-cu-rad="stage"><span class="cuh-no">3</span><span class="cuh-tx"><b>Giai đoạn 3. Bộ thủ</b><small>Các bài bộ thủ trong Hành trình chữ Hán, dùng chung tiến độ hiện có</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li>
 <li><button type="button" class="cuh-card" data-cu-rad="trial"><span class="cuh-no">試</span><span class="cuh-tx"><b>Bài thử: bộ thủ và thành phần cấu tạo chữ Hán</b><small>Bài thử có sẵn (10 chữ HSK5)</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li></ol></div>`}
/* Thanh 3 tab con nằm ngay dưới banner của mục đang mở (nếu mục đó có banner), nếu không thì ở đầu mục. */
const HERO={journey:'.cls-hd',idiom:'.idc-hd',radical:'.rdc-hd'};
function place(){const b=document.getElementById('curbody');if(!b||!NAV)return;const box=document.getElementById({journey:'cu-j',idiom:'cu-i',radical:'cu-r'}[SEC]);if(!box)return;
  const hs=SEC==='idiom'?(SUB==='find'?'#cu-i-f .idl-hd':'#cu-i-l .idc-hd'):HERO[SEC];const hero=hs&&box.querySelector(hs);
  if(hero){if(hero.nextElementSibling!==NAV)hero.after(NAV)}else if(box.firstElementChild!==NAV)box.prepend(NAV)}
let NAV=null,OBS=null;
function watch(){if(OBS)OBS.disconnect();OBS=new MutationObserver(()=>{if(NAV)place()});
  ['cu-j','cu-i','cu-r'].forEach(id=>{const e=document.getElementById(id);if(e)OBS.observe(e,{childList:true,subtree:true})})}
function showSec(s){SEC=s;const b=document.getElementById('curbody');if(!b)return;
  b.querySelectorAll('.cusw button').forEach(x=>x.setAttribute('aria-selected',x.dataset.cuSec===s));
  [['journey','cu-j'],['idiom','cu-i'],['radical','cu-r']].forEach(([k,id])=>{const e=document.getElementById(id);if(e)e.hidden=k!==s});
  const sw=b.querySelector('.cusw-sub');if(sw){sw.hidden=s!=='idiom';sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x.dataset.cuSub===SUB))}
  if(s==='idiom'){const box=document.getElementById('cu-i-l'),fb=document.getElementById('cu-i-f');if(box&&fb){box.hidden=SUB!=='learn';fb.hidden=SUB!=='find'}
    const go=()=>{if(SEC!=='idiom')return;
      if(!window.HZ_IDIOM_OPEN){box.innerHTML='<div class="cuh"><p>Chưa tải được Bài học thành ngữ (hz-idiom-course.js).</p></div>';return}
      if(SUB==='learn'){window.HZ_IDIOM_OPEN(box)}
      else{if(!box.firstChild)window.HZ_IDIOM_OPEN(box);
        const f=()=>{if(SEC==='idiom'&&SUB==='find'){if(window.HZ_IDIOM_LOOKUP_OPEN)window.HZ_IDIOM_LOOKUP_OPEN(fb);else fb.innerHTML='<div class="cuh"><p>Chưa tải được Tra cứu thành ngữ (hz-idiom-lookup.js).</p></div>'}};
        if(window.HZ_IDIOM_LOOKUP_OPEN)f();else loadJs('hz-idiom-lookup.js').then(f)}};
    if(window.HZ_IDIOM_OPEN)go();else{box.innerHTML='<div class="cuh"><p>Đang tải giáo trình…</p></div>';loadJs('hz-idiom-course.js').then(go)}}
  if(s==='radical'){const r=document.getElementById('cu-r');if(r&&!r.querySelector('.cuh'))r.insertAdjacentHTML('beforeend',radicalHTML());
    const rc=document.getElementById('cu-rc');if(rc){const go=()=>{if(SEC==='radical'&&window.HZ_RADICAL_OPEN&&!rc.firstChild)window.HZ_RADICAL_OPEN(rc)};if(window.HZ_RADICAL_OPEN)go();else loadJs('hz-radical-course.js').then(go)}}
  place()}
window.HZ_CUR_SHELL=function(){css();const b=document.getElementById('curbody');if(!b)return;
  if(!b.querySelector('#cu-j')){b.innerHTML='<nav class="cusw" role="tablist" aria-label="Các mục của Bài học"><button type="button" role="tab" data-cu-sec="journey">Hành trình chữ Hán</button><button type="button" role="tab" data-cu-sec="idiom">Thành ngữ</button><button type="button" role="tab" data-cu-sec="radical">Bộ thủ</button><div class="cusw-sub" hidden role="group" aria-label="Mục của Thành ngữ"><button type="button" data-cu-sub="learn" aria-selected="true">Học thành ngữ</button><button type="button" data-cu-sub="find" aria-selected="false">Tra cứu thành ngữ</button></div></nav><div id="cu-j"></div><div id="cu-i" hidden><div id="cu-i-l"></div><div id="cu-i-f" hidden></div></div><div id="cu-r" hidden></div>';
    NAV=b.querySelector('.cusw');watch();
    NAV.addEventListener('click',e=>{const y=e.target.closest('[data-cu-sub]');if(y){SUB=y.dataset.cuSub;showSec('idiom');return}const x=e.target.closest('[data-cu-sec]');if(x)showSec(x.dataset.cuSec)});
    b.querySelector('#cu-r').addEventListener('click',e=>{const x=e.target.closest('[data-cu-rad]');if(!x)return;
      if(x.dataset.cuRad==='stage'){showSec('journey');const g=document.querySelector('#cu-j [data-c-stage="3"]');if(g)g.click()}
      else{const h=document.querySelector('#tabs [data-t="hz"]');if(h)h.click();if(typeof window.hzCourseOpen==='function')window.hzCourseOpen()}})}
  showSec(SEC)};
})();
