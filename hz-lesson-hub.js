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
.cuh-tx{flex:1;display:grid;gap:3px}.cuh-tx small{color:var(--mute)}.cuh-go{color:var(--lav);font-size:1.4rem}
/* Banner cố định đầu trang Bài học (dùng chung cho cả 3 tab; các banner riêng của từng mục được ẩn). */
.lsb{--b-paper:#F8F1E1;--b-line:rgba(179,38,30,.09);--b-ink:#1f1a17;--b-red:#b3261e;--b-wood:#6b4d28;--b-cell:#fffdf7;position:relative;overflow:hidden;isolation:isolate;margin:0 0 10px;min-height:290px;padding:34px 210px 26px 46px;border-radius:20px;background:var(--b-paper);color:var(--b-ink);box-shadow:0 4px 14px rgba(60,40,15,.16);display:flex;flex-direction:column;justify-content:center;gap:10px}
:root[data-theme="dark"] .lsb{--b-paper:#2a2720;--b-line:rgba(224,118,107,.12);--b-ink:#ece4d3;--b-red:#e0766b;--b-wood:#c9a27a;--b-cell:#1d1b17}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .lsb{--b-paper:#2a2720;--b-line:rgba(224,118,107,.12);--b-ink:#ece4d3;--b-red:#e0766b;--b-wood:#c9a27a;--b-cell:#1d1b17}}
.lsb::before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(0deg,transparent 0 59px,var(--b-line) 59px 60px),repeating-linear-gradient(90deg,transparent 0 119px,var(--b-line) 119px 120px)}
.lsb-ink{position:absolute;left:46%;bottom:14px;width:50%;height:44px;z-index:-1;opacity:.55;color:var(--b-ink)}
.lsb-sun{position:absolute;right:300px;top:40px;width:92px;height:92px;border-radius:50%;background:var(--b-red);opacity:.12;filter:blur(6px);z-index:-1}
.lsb-cells{display:flex;margin:0}
.lsb-cells i{width:112px;height:112px;margin-left:-2px;border:2px solid var(--b-red);display:grid;place-items:center;font:400 90px/1 'Liu Jian Mao Cao','Ma Shan Zheng','Kaiti SC',KaiTi,cursive;font-style:normal;color:var(--b-ink);background:linear-gradient(45deg,transparent 49.3%,rgba(179,38,30,.35) 49.5% 50.5%,transparent 50.7%),linear-gradient(-45deg,transparent 49.3%,rgba(179,38,30,.35) 49.5% 50.5%,transparent 50.7%),linear-gradient(90deg,transparent 49.3%,rgba(179,38,30,.35) 49.5% 50.5%,transparent 50.7%),linear-gradient(0deg,transparent 49.3%,rgba(179,38,30,.35) 49.5% 50.5%,transparent 50.7%),var(--b-cell)}
.lsb-cells i:first-child{margin-left:0}
.lsb-k{font:700 12px system-ui,sans-serif;letter-spacing:.34em;color:var(--b-wood)}
.lsb-h{margin:0;font:700 56px/1.05 'Dancing Script','Brush Script MT',cursive;color:var(--b-ink)}
.lsb-st{display:flex;gap:6px 14px;flex-wrap:wrap}
.lsb-st span{display:flex;align-items:center;gap:6px;font:800 12px system-ui,sans-serif;color:var(--b-wood)}
.lsb-st i{display:grid;place-items:center;width:30px;height:30px;border:2px solid var(--b-red);border-radius:5px;color:var(--b-red);font:400 17px 'Ma Shan Zheng','Kaiti SC',KaiTi,serif;font-style:normal;background:rgba(179,38,30,.06);transform:rotate(-4deg)}
.lsb-st b{color:var(--b-red)}
.lsb-mas{position:absolute;right:30px;bottom:8px;width:150px;z-index:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.22))}
#curbody .cls-hd,#curbody .idc-hd,#curbody .rdc-hd{display:none}
@media (max-width:760px){.lsb{min-height:0;padding:18px 14px 20px;gap:8px}.lsb-cells i{width:70px;height:70px;font-size:56px}.lsb-h{font-size:42px}.lsb-k{font-size:10px}.lsb-st{max-width:calc(100% - 92px)}.lsb-st span{font-size:10px}.lsb-st i{width:24px;height:24px;font-size:13px}.lsb-mas{width:90px;right:10px;bottom:6px}.lsb-ink,.lsb-sun{display:none}}`;
function css(){if(!document.getElementById('cuh-css')){const s=document.createElement('style');s.id='cuh-css';s.textContent=CSS;document.head.appendChild(s)}}
function loadJs(src){return typeof window.hzLoadJs==='function'?window.hzLoadJs(src,1):Promise.resolve(false)}
function radicalHTML(){return `<div id="cu-rc"></div><div class="cuh"><h2>Bài học bộ thủ</h2><p>Các bài về bộ thủ đã có sẵn trong Học chữ Hán; mở trực tiếp tại đây.</p><ol>
 <li><button type="button" class="cuh-card" data-cu-rad="stage"><span class="cuh-no">3</span><span class="cuh-tx"><b>Giai đoạn 3. Bộ thủ</b><small>Các bài bộ thủ trong Hành trình chữ Hán, dùng chung tiến độ hiện có</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li>
 <li><button type="button" class="cuh-card" data-cu-rad="trial"><span class="cuh-no">試</span><span class="cuh-tx"><b>Bài thử: bộ thủ và thành phần cấu tạo chữ Hán</b><small>Bài thử có sẵn (10 chữ HSK5)</small></span><span class="cuh-go" aria-hidden="true">›</span></button></li></ol></div>`}
/* Banner cố định (dùng chung 3 tab) + 3 dấu triện tiến độ. Tiến độ lấy từ API của từng mục; chưa nạp được thì hiện "–". */
const AS='assets-course/';
function fonts(){if(document.getElementById('lsb-fonts'))return;
  const mk=(id,h)=>{if(document.getElementById(id))return;const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=h;document.head.appendChild(l)};
  mk('lsb-fonts','https://fonts.googleapis.com/css2?family=Liu+Jian+Mao+Cao&text=%E6%B1%89%E8%AF%AD%E8%AF%BE&display=swap');
  mk('lsb-fonts-seal','https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&text=%E6%B1%89%E6%88%90%E9%83%A8&display=swap');
  mk('lsb-fonts-dancing','https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap')}
function bannerHTML(){return `<header class="lsb" aria-label="Bài học"><i class="lsb-sun" aria-hidden="true"></i><svg class="lsb-ink" viewBox="0 0 500 44" preserveAspectRatio="none" aria-hidden="true"><path d="M2 30C120 8 250 40 380 22S470 28 498 20" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg><p class="lsb-cells" aria-hidden="true"><i>汉</i><i>语</i><i>课</i></p><div class="lsb-k">LỚP HỌC HÁN NGỮ</div><h2 class="lsb-h">Bài học</h2><div class="lsb-st"><span data-lsb="journey"><i aria-hidden="true">汉</i>Chữ Hán <b>–</b></span><span data-lsb="idiom"><i aria-hidden="true">成</i>Thành ngữ <b>–</b></span><span data-lsb="radical"><i aria-hidden="true">部</i>Bộ thủ <b>–</b></span></div><img class="lsb-mas" src="${AS}mascot/panda-teacher-reading.webp" alt="" loading="lazy"></header>`}
function prog(k){try{if(k==='journey')return window.HZ_CUR_PROGRESS&&window.HZ_CUR_PROGRESS();const a=k==='idiom'?window.HZ_IDIOM_API:window.HZ_RADICAL_API;return a&&a.progress?a.progress():null}catch(e){return null}}
function paint(){const b=document.getElementById('curbody');if(!b)return 0;let n=0;
  ['journey','idiom','radical'].forEach(k=>{const el=b.querySelector('.lsb [data-lsb="'+k+'"] b');if(!el)return;const r=prog(k);if(r&&r.t){n++;const v=Math.round(100*r.d/r.t)+'%';if(el.textContent!==v)el.textContent=v;el.parentNode.title=r.d+' / '+r.t}});return n}
/* Nạp nền (khi trình duyệt rảnh) để biết tiến độ của Thành ngữ và Bộ thủ ngay từ đầu; vẽ vào khung rời, không hiện ra. */
function warm(){const idle=window.requestIdleCallback||(f=>setTimeout(f,400));idle(()=>{
  const ghost=()=>document.createElement('div');
  if(!window.HZ_IDIOM_API)loadJs('hz-idiom-course.js').then(()=>{try{if(window.HZ_IDIOM_OPEN&&!(window.HZ_IDIOM_CUR&&window.HZ_IDIOM_ITEMS))window.HZ_IDIOM_OPEN(ghost())}catch(e){}});
  if(!window.HZ_RADICAL_API)loadJs('hz-radical-course.js').then(()=>{try{if(window.HZ_RADICAL_OPEN&&!(window.HZ_RADICAL_COURSE))window.HZ_RADICAL_OPEN(ghost())}catch(e){}});
  let n=0;const iv=setInterval(()=>{n++;if(paint()===3||n>20)clearInterval(iv)},700)})}
let NAV=null,OBS=null,PT=0;
function watch(){if(OBS)OBS.disconnect();OBS=new MutationObserver(()=>{if(PT)return;PT=setTimeout(()=>{PT=0;paint()},250)});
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
  paint()}
window.HZ_CUR_SHELL=function(){css();fonts();const b=document.getElementById('curbody');if(!b)return;
  if(!b.querySelector('#cu-j')){b.innerHTML=bannerHTML()+'<nav class="cusw" role="tablist" aria-label="Các mục của Bài học"><button type="button" role="tab" data-cu-sec="journey">Hành trình chữ Hán</button><button type="button" role="tab" data-cu-sec="idiom">Thành ngữ</button><button type="button" role="tab" data-cu-sec="radical">Bộ thủ</button><div class="cusw-sub" hidden role="group" aria-label="Mục của Thành ngữ"><button type="button" data-cu-sub="learn" aria-selected="true">Học thành ngữ</button><button type="button" data-cu-sub="find" aria-selected="false">Tra cứu thành ngữ</button></div></nav><div id="cu-j"></div><div id="cu-i" hidden><div id="cu-i-l"></div><div id="cu-i-f" hidden></div></div><div id="cu-r" hidden></div>';
    NAV=b.querySelector('.cusw');watch();
    NAV.addEventListener('click',e=>{const y=e.target.closest('[data-cu-sub]');if(y){SUB=y.dataset.cuSub;showSec('idiom');return}const x=e.target.closest('[data-cu-sec]');if(x)showSec(x.dataset.cuSec)});
    b.querySelector('#cu-r').addEventListener('click',e=>{const x=e.target.closest('[data-cu-rad]');if(!x)return;
      if(x.dataset.cuRad==='stage'){showSec('journey');const g=document.querySelector('#cu-j [data-c-stage="3"]');if(g)g.click()}
      else{const h=document.querySelector('#tabs [data-t="hz"]');if(h)h.click();if(typeof window.hzCourseOpen==='function')window.hzCourseOpen()}})}
  showSec(SEC);warm()};
})();
