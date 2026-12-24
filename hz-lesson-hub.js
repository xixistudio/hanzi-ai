/* Tab Bài học: thanh chuyển 3 tab con (Hành trình chữ Hán · Thành ngữ · Bộ thủ). File này chỉ lo khung và điều hướng, không chứa dữ liệu.
   - Hành trình chữ Hán: vẫn do hz-cur-engine.js vẽ vào #cu-j (không đổi).
   - Bài học thành ngữ: nạp hz-idiom-course.js khi người dùng mở mục này (dữ liệu: hz-idiom-data.js).
   - Bài học bộ thủ: mở lại các bài bộ thủ đã có sẵn (Giai đoạn 3 của Hành trình; bài thử bộ thủ ở tab Chữ Hán). */
(function(){
'use strict';
let SEC='journey';
const CSS=`.cusw{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px;padding:4px;background:var(--lav-s);border:1px solid var(--lav-m);border-radius:14px}
.cusw button{flex:1 1 105px;font-size:.88rem;background:transparent;border:0;border-radius:10px;padding:9px 12px;cursor:pointer;color:var(--mute);font-weight:600}
.cusw button[aria-selected=true]{background:var(--card);color:var(--brand);box-shadow:var(--sh)}.cusw button:focus-visible{outline:2px solid var(--lav);outline-offset:1px}
.cuh{padding:4px 2px 18px;text-align:left}.cuh *{min-width:0;overflow-wrap:anywhere}.cuh h2{margin:.2em 0;font-size:1.25rem;color:var(--brand)}.cuh>p{margin:.2em 0 .8em;color:var(--mute);font-size:.92rem}
.cuh ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cuh-card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;box-shadow:var(--sh);cursor:pointer;color:var(--ink)}
.cuh-card:hover{border-color:var(--lav)}.cuh-card:focus-visible{outline:2px solid var(--lav);outline-offset:2px}
.cuh-no{flex:none;width:34px;height:34px;border-radius:50%;background:var(--lav-s);color:var(--lav);display:grid;place-items:center;font-weight:700}
.cuh-tx{flex:1;display:grid;gap:3px}.cuh-tx small{color:var(--mute)}.cuh-go{color:var(--lav);font-size:1.4rem}`;
function css(){if(!document.getElementById('cuh-css')){const s=document.createElement('style');s.id='cuh-css';s.textContent=CSS;document.head.appendChild(s)}}
function loadJs(src){return typeof window.hzLoadJs==='function'?window.hzLoadJs(src,1):Promise.resolve(false)}
function radicalHTML(){return `<div class="cuh"><h2>Bài học bộ thủ</h2><p>Các bài về bộ thủ đã có sẵn trong Học chữ Hán; mở trực tiếp tại đây.</p><ol>
 <li><button type="button" class="cuh-card" data-cu-rad="stage"><span class="cuh-no">3</span><span class="cuh-tx"><b>Giai đoạn 3. Bộ thủ</b><small>Các bài bộ thủ trong Hành trình chữ Hán, dùng chung tiến độ hiện có</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li>
 <li><button type="button" class="cuh-card" data-cu-rad="trial"><span class="cuh-no">試</span><span class="cuh-tx"><b>Bài thử: bộ thủ và thành phần cấu tạo chữ Hán</b><small>Bài thử có sẵn (10 chữ HSK5)</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li></ol></div>`}
function showSec(s){SEC=s;const b=document.getElementById('curbody');if(!b)return;
  b.querySelectorAll('.cusw button').forEach(x=>x.setAttribute('aria-selected',x.dataset.cuSec===s));
  [['journey','cu-j'],['idiom','cu-i'],['radical','cu-r']].forEach(([k,id])=>{const e=document.getElementById(id);if(e)e.hidden=k!==s});
  if(s==='idiom'){const box=document.getElementById('cu-i');
    const go=()=>{if(SEC==='idiom'&&window.HZ_IDIOM_OPEN)window.HZ_IDIOM_OPEN(box);else if(SEC==='idiom'&&!window.HZ_IDIOM_OPEN)box.innerHTML='<div class="cuh"><p>Chưa tải được Bài học thành ngữ (hz-idiom-course.js).</p></div>'};
    if(window.HZ_IDIOM_OPEN)go();else{box.innerHTML='<div class="cuh"><p>Đang tải giáo trình…</p></div>';loadJs('hz-idiom-course.js').then(go)}}
  if(s==='radical'){const r=document.getElementById('cu-r');if(r&&!r.firstChild)r.innerHTML=radicalHTML()}}
window.HZ_CUR_SHELL=function(){css();const b=document.getElementById('curbody');if(!b)return;
  if(!b.querySelector('#cu-j')){b.innerHTML='<nav class="cusw" role="tablist" aria-label="Các mục của Bài học"><button type="button" role="tab" data-cu-sec="journey">Hành trình chữ Hán</button><button type="button" role="tab" data-cu-sec="idiom">Thành ngữ</button><button type="button" role="tab" data-cu-sec="radical">Bộ thủ</button></nav><div id="cu-j"></div><div id="cu-i" hidden></div><div id="cu-r" hidden></div>';
    b.querySelector('.cusw').addEventListener('click',e=>{const x=e.target.closest('[data-cu-sec]');if(x)showSec(x.dataset.cuSec)});
    b.querySelector('#cu-r').addEventListener('click',e=>{const x=e.target.closest('[data-cu-rad]');if(!x)return;
      if(x.dataset.cuRad==='stage'){showSec('journey');const g=document.querySelector('#cu-j [data-c-stage="3"]');if(g)g.click()}
      else{const h=document.querySelector('#tabs [data-t="hz"]');if(h)h.click();if(typeof window.hzCourseOpen==='function')window.hzCourseOpen()}})}
  showSec(SEC)};
})();
