/* hsk-exam.js — Ôn tập → Làm đề HSK (HSK 4, 5, 6).
   NGUYÊN TẮC: file này chỉ chứa CODE. Không có đề, audio hay đáp án nào trong repo.
   Người dùng tự nạp "gói đề" (.json) và file nghe (.mp3) từ máy; dữ liệu lưu trong IndexedDB của trình duyệt này,
   không gửi đi đâu. Kết quả làm bài lưu ở localStorage khoá riêng 'hanziai.exam.v1' (không đụng vào hanziai.v1).
   window.HSK_EXAM = { open(level) }.
   Định dạng gói đề (format "hanzi-exam-1"):
   { format, id, level, title,
     audio: { name: "tên file mp3 cần gắn" },            // tuỳ chọn
     sections: [ { id, name, audio: true|false, opts: "ABCD",
                   parts: [ { name, from, to } ],
                   answers: { "1":"C", ... },
                   transcript: { "1":"văn bản lời thoại", ... },   // tuỳ chọn
                   cues: { "1": 12.5, ... } } ] }                    // tuỳ chọn: giây bắt đầu từng câu trong audio */
(function(){
if(window.HSK_EXAM)return;
const LS='hanziai.exam.v1',DBN='hanziai-exam';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const toast=m=>{try{window.toast&&window.toast(m)}catch(e){}};

/* ---------- IndexedDB ---------- */
let dbp;
function db(){if(dbp)return dbp;dbp=new Promise((ok,no)=>{
  const r=indexedDB.open(DBN,1);
  r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('packs'))d.createObjectStore('packs');if(!d.objectStoreNames.contains('audio'))d.createObjectStore('audio')};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return dbp}
async function tx(store,mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction(store,mode);const s=t.objectStore(store);const q=fn(s);t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})}
const put=(s,k,v)=>tx(s,'readwrite',o=>o.put(v,k));
const get=(s,k)=>tx(s,'readonly',o=>o.get(k));
const del=(s,k)=>tx(s,'readwrite',o=>o.delete(k));
const keys=s=>tx(s,'readonly',o=>o.getAllKeys());
async function allPacks(){const d=await db();return new Promise((ok,no)=>{const out=[];const c=d.transaction('packs','readonly').objectStore('packs').openCursor();c.onsuccess=()=>{const x=c.result;if(x){out.push(x.value);x.continue()}else ok(out)};c.onerror=()=>no(c.error)})}

/* ---------- Kết quả làm bài ---------- */
function loadH(){try{const j=JSON.parse(localStorage.getItem(LS)||'{}');return Array.isArray(j.attempts)?j:{attempts:[]}}catch(e){return{attempts:[]}}}
function saveH(h){try{localStorage.setItem(LS,JSON.stringify(h))}catch(e){toast('Không lưu được kết quả (bộ nhớ trình duyệt đầy).')}}
const best=(pack,sec)=>{const a=loadH().attempts.filter(x=>x.pack===pack&&x.sec===sec&&!x.partial);return a.length?Math.max.apply(null,a.map(x=>x.score/x.total)):null};

/* ---------- Kiểm tra gói đề ---------- */
function validPack(p){
  if(!p||p.format!=='hanzi-exam-1')return 'Không phải gói đề Hanzi AI (thiếu format "hanzi-exam-1").';
  if(!/^[\w.-]{1,60}$/.test(p.id||''))return 'Thiếu hoặc sai "id".';
  if(![4,5,6].includes(+p.level))return 'Cấp phải là 4, 5 hoặc 6.';
  if(!Array.isArray(p.sections)||!p.sections.length)return 'Gói đề chưa có phần thi nào.';
  for(const s of p.sections){if(!s.id||!s.answers||!Object.keys(s.answers).length)return 'Phần "'+(s.name||s.id)+'" chưa có đáp án.'}
  return '';
}

/* ---------- CSS ---------- */
function css(){if($('#rxcss'))return;const s=document.createElement('style');s.id='rxcss';s.textContent=`
#rexam{display:flex;flex-direction:column;gap:16px;max-width:980px;margin:0 auto}
#rexam[hidden]{display:none}
#rexam .rx-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px}
#rexam h2,#rexam h3{margin:0 0 6px;color:var(--brand)}
#rexam .rx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#rexam .rx-lv{display:flex;gap:8px;flex-wrap:wrap}
#rexam .rx-lv button{border:1px solid var(--lav-m);background:var(--lav-s);color:var(--brand);border-radius:999px;padding:7px 16px;font-weight:700;cursor:pointer}
#rexam .rx-lv button[aria-pressed=true]{background:var(--lav);color:#fff;border-color:var(--lav)}
#rexam .rx-pack{display:flex;flex-direction:column;gap:8px}
#rexam .rx-meta{color:var(--mute);font-size:.9rem}
#rexam .rx-warn{background:var(--sun,#fff0df);border-radius:12px;padding:10px 12px;font-size:.92rem;color:var(--ink)}
#rexam .rx-part{margin:14px 0 6px;font-weight:700;color:var(--brand)}
#rexam .rx-q{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px dashed var(--line)}
#rexam .rx-n{min-width:2.2em;text-align:right;font-weight:700;color:var(--mute)}
#rexam .rx-o{display:flex;gap:6px;flex-wrap:wrap}
#rexam .rx-o button{width:42px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;cursor:pointer}
#rexam .rx-o button[aria-pressed=true]{background:var(--lav);border-color:var(--lav);color:#fff}
#rexam .rx-o button:disabled{cursor:default}
#rexam .rx-q.ok .rx-o button[aria-pressed=true]{background:#1f8a55;border-color:#1f8a55}
#rexam .rx-q.bad .rx-o button[aria-pressed=true]{background:#d4493d;border-color:#d4493d}
#rexam .rx-o button.rx-key{box-shadow:0 0 0 2px #1f8a55 inset}
#rexam .rx-res{display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}
#rexam .rx-big{font-size:2rem;font-weight:800;color:var(--lav)}
#rexam .rx-tr{margin:6px 0 4px 2.9em;padding:8px 10px;background:var(--lav-s);border-radius:10px;white-space:pre-wrap;line-height:1.7}
#rexam audio{width:100%}
#rexam .rx-sticky{position:sticky;top:0;z-index:5;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
#rexam .rx-q.hid{display:none}
`;document.head.appendChild(s)}

/* ---------- Trạng thái ---------- */
let R=null,state={level:4,view:'list',pack:null,sec:null,ans:{},done:false,only:null,url:null,rate:1};
function root(){return $('#rexam')}
function revoke(){if(state.url){try{URL.revokeObjectURL(state.url)}catch(e){}state.url=null}}

/* ---------- Danh sách ---------- */
async function viewList(){
  revoke();state.view='list';
  const packs=(await allPacks()).filter(p=>+p.level===state.level).sort((a,b)=>String(a.title).localeCompare(String(b.title),'vi',{numeric:true}));
  const audioKeys=new Set(await keys('audio'));
  let h=`<div class="rx-card"><div class="rx-row"><button type="button" class="btn ghost" id="rxback">← Quay lại Ôn luyện</button></div>
  <h2 style="margin-top:10px">Làm đề HSK</h2>
  <div class="rx-lv" role="group" aria-label="Chọn cấp">${[4,5,6].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===state.level}">HSK ${l}</button>`).join('')}</div></div>`;
  h+=`<div class="rx-card"><div class="rx-warn"><b>Đề và audio chỉ nằm trên máy này.</b> Trang web chỉ chứa tính năng làm bài. Gói đề và file nghe bạn chọn được lưu trong trình duyệt (IndexedDB), không tải lên mạng và không nằm trong dữ liệu sao lưu. Đổi trình duyệt hoặc xoá dữ liệu trình duyệt thì cần nạp lại.</div>
  <div class="rx-row" style="margin-top:10px"><button type="button" class="btn" id="rximp">+ Nạp gói đề / file nghe từ máy</button><span class="rx-meta">Chọn được nhiều file cùng lúc: file .json của gói đề và file .mp3.</span></div>
  <input type="file" id="rxfile" multiple accept=".json,audio/*,.mp3,.m4a,.wav" hidden></div>`;
  if(!packs.length)h+=`<div class="rx-card"><p class="rx-meta" style="margin:0">Chưa có đề HSK ${state.level} nào trên máy này. Hãy nạp gói đề.</p></div>`;
  for(const p of packs){
    const au=p.audio&&p.audio.name?audioKeys.has(p.audio.name):false;
    h+=`<div class="rx-card rx-pack"><h3>${esc(p.title||p.id)}</h3>${p.note?`<p class="rx-meta" style="margin:0">${esc(p.note)}</p>`:''}`;
    for(const s of p.sections){
      const n=Object.keys(s.answers).length,b=best(p.id,s.id);
      const needA=s.audio&&!au;
      h+=`<div class="rx-row"><b>${esc(s.name||s.id)}</b><span class="rx-meta">${n} câu${b!=null?' · điểm cao nhất '+Math.round(b*100)+'%':''}${s.audio?(au?' · có audio':' · <b>chưa có audio</b>'):''}</span>
      <button type="button" class="btn" data-go="${esc(p.id)}|${esc(s.id)}"${needA?' disabled title="Cần nạp file nghe trước"':''}>Làm bài</button></div>`;
    }
    if(p.audio&&p.audio.name&&!au)h+=`<p class="rx-meta" style="margin:0">Cần file nghe tên: <b>${esc(p.audio.name)}</b>. Dùng nút "Nạp" ở trên để chọn đúng file này.</p>`;
    h+=`<div class="rx-row"><button type="button" class="btn ghost" data-del="${esc(p.id)}">Xoá gói đề này khỏi máy</button></div></div>`;
  }
  root().innerHTML=h;
  $('#rxback').onclick=close;
  root().querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{state.level=+b.dataset.l;viewList()});
  $('#rximp').onclick=()=>$('#rxfile').click();
  $('#rxfile').onchange=e=>importFiles([...e.target.files]).then(()=>{e.target.value=''});
  root().querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.go.split('|');startExam(a,c)});
  root().querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{const id=b.dataset.del;const p=await get('packs',id);if(!p||!confirm('Xoá gói đề "'+(p.title||id)+'" khỏi máy này? (File audio giữ lại.)'))return;await del('packs',id);viewList()});
}

async function importFiles(files){
  let np=0,na=0,bad=[];
  for(const f of files){
    if(/\.json$/i.test(f.name)){
      try{const p=JSON.parse(await f.text());const e=validPack(p);if(e){bad.push(f.name+': '+e);continue}
        await put('packs',p.id,p);np++;if(+p.level>=4&&+p.level<=6)state.level=+p.level}
      catch(err){bad.push(f.name+': không đọc được JSON')}
    }else if(/^audio\//.test(f.type)||/\.(mp3|m4a|wav|ogg)$/i.test(f.name)){
      try{await put('audio',f.name,f);na++}catch(err){bad.push(f.name+': không lưu được (hết dung lượng?)')}
    }else bad.push(f.name+': định dạng không hỗ trợ');
  }
  toast('Đã nạp '+np+' gói đề, '+na+' file nghe'+(bad.length?'. Lỗi: '+bad.join('; '):'.'));
  if(bad.length)console.warn('[Làm đề HSK]',bad);
  viewList();
}

/* ---------- Làm bài ---------- */
async function startExam(packId,secId,only){
  const p=await get('packs',packId);if(!p)return;
  const s=p.sections.find(x=>x.id===secId);if(!s)return;
  revoke();
  state={level:state.level,view:'exam',pack:p,sec:s,ans:{},done:false,only:only||null,url:null,rate:state.rate||1};
  if(s.audio&&p.audio&&p.audio.name){const b=await get('audio',p.audio.name);if(b)state.url=URL.createObjectURL(b)}
  viewExam();window.scrollTo({top:0});
}
const nums=s=>Object.keys(s.answers).map(Number).sort((a,b)=>a-b);
function viewExam(){
  const{pack:p,sec:s}=state;
  const ns=nums(s).filter(n=>!state.only||state.only.includes(n));
  const partOf=n=>(s.parts||[]).find(x=>n>=x.from&&n<=x.to);
  const lettersOf=n=>((partOf(n)||{}).opts||s.opts||'ABCD').split('');
  let h=`<div class="rx-sticky"><div class="rx-row" style="justify-content:space-between"><div class="rx-row"><button type="button" class="btn ghost" id="rxexit">← Thoát</button><b>${esc(p.title||p.id)} · ${esc(s.name||s.id)}${state.only?' · câu sai':''}</b></div><span class="rx-meta" id="rxcnt"></span></div>`;
  if(s.audio){h+=state.url?`<div class="rx-row" style="margin-top:8px"><audio id="rxau" controls preload="auto" src="${state.url}"></audio><label class="rx-meta">Tốc độ <select id="rxrate">${[.75,.9,1,1.15,1.3].map(r=>`<option value="${r}"${r===state.rate?' selected':''}>${r}×</option>`).join('')}</select></label></div>`:`<p class="rx-meta" style="margin:8px 0 0">Chưa có file nghe cho bài này.</p>`}
  h+=`</div><div class="rx-card" id="rxlist">`;
  let lastPart=null;
  for(const n of ns){
    const pt=partOf(n);if(pt&&pt!==lastPart){h+=`<div class="rx-part">${esc(pt.name)}</div>`;lastPart=pt}
    h+=`<div class="rx-q" data-q="${n}"><span class="rx-n">${n}.</span><div class="rx-o">${lettersOf(n).map(l=>`<button type="button" data-q="${n}" data-l="${l}" aria-pressed="false" aria-label="Câu ${n} đáp án ${l}">${l}</button>`).join('')}</div></div>`;
  }
  h+=`</div><div class="rx-card" id="rxfoot"><div class="rx-row"><button type="button" class="btn" id="rxsub">Nộp bài</button><span class="rx-meta">Chọn xong bấm Nộp bài để xem điểm, đáp án và lời thoại.</span></div></div><div id="rxres"></div>`;
  root().innerHTML=h;
  $('#rxexit').onclick=()=>{if(!state.done&&Object.keys(state.ans).length&&!confirm('Thoát và bỏ bài đang làm?'))return;viewList()};
  const au=$('#rxau');if(au){au.playbackRate=state.rate;$('#rxrate').onchange=e=>{state.rate=+e.target.value;au.playbackRate=state.rate}}
  root().querySelectorAll('.rx-o button').forEach(b=>b.onclick=()=>{if(state.done)return;const q=b.dataset.q;state.ans[q]=state.ans[q]===b.dataset.l?undefined:b.dataset.l;if(state.ans[q]===undefined)delete state.ans[q];paint()});
  $('#rxsub').onclick=submit;
  paint();
}
function paint(){
  const{sec:s}=state;const ns=nums(s).filter(n=>!state.only||state.only.includes(n));
  root().querySelectorAll('.rx-o button').forEach(b=>b.setAttribute('aria-pressed',String(state.ans[b.dataset.q]===b.dataset.l)));
  const c=$('#rxcnt');if(c)c.textContent='Đã chọn '+ns.filter(n=>state.ans[n]).length+'/'+ns.length;
}
function submit(){
  const{pack:p,sec:s}=state;const ns=nums(s).filter(n=>!state.only||state.only.includes(n));
  const un=ns.filter(n=>!state.ans[n]).length;
  if(un&&!confirm('Còn '+un+' câu chưa chọn. Vẫn nộp bài?'))return;
  state.done=true;
  let ok=0;const wrong=[];
  for(const n of ns){if(state.ans[n]===s.answers[n])ok++;else wrong.push(n)}
  const h=loadH();h.attempts.push({pack:p.id,sec:s.id,date:Date.now(),score:ok,total:ns.length,wrong,partial:!!state.only});
  if(h.attempts.length>300)h.attempts=h.attempts.slice(-300);saveH(h);
  root().querySelectorAll('.rx-q').forEach(r=>{
    const n=+r.dataset.q;if(!ns.includes(n))return;
    const good=state.ans[n]===s.answers[n];r.classList.add(good?'ok':'bad');
    r.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.dataset.l===s.answers[n])b.classList.add('rx-key')});
    const tr=s.transcript&&s.transcript[n];const cue=s.cues&&s.cues[n];
    if(!good&&(tr||cue!=null)){
      const d=document.createElement('div');d.className='rx-tr';d.style.display='block';
      d.innerHTML=`<div class="rx-meta">Đáp án đúng: <b>${esc(s.answers[n])}</b>${state.ans[n]?' · bạn chọn: '+esc(state.ans[n]):' · bạn chưa chọn'}</div>`+(tr?`<div lang="zh">${esc(tr)}</div>${s.transcriptNote?`<div class="rx-meta" style="margin-top:4px">${esc(s.transcriptNote)}</div>`:''}`:'')+(cue!=null&&state.url?`<button type="button" class="btn ghost" data-cue="${cue}" style="margin-top:6px">▶ Nghe lại câu này</button>`:'');
      r.after(d);
    }else if(!good){
      const d=document.createElement('div');d.className='rx-tr';d.innerHTML=`<div class="rx-meta">Đáp án đúng: <b>${esc(s.answers[n])}</b>${state.ans[n]?' · bạn chọn: '+esc(state.ans[n]):' · bạn chưa chọn'}</div>`;r.after(d);
    }
  });
  root().querySelectorAll('[data-cue]').forEach(b=>b.onclick=()=>{const a=$('#rxau');if(a){a.currentTime=+b.dataset.cue;a.play()}});
  const pct=ns.length?Math.round(ok/ns.length*100):0;
  $('#rxfoot').innerHTML=`<div class="rx-res"><span class="rx-big">${ok}/${ns.length}</span><b>${pct}%</b><span class="rx-meta">${wrong.length?'Sai '+wrong.length+' câu: '+wrong.join(', '):'Đúng hết!'}</span></div>
  <div class="rx-row" style="margin-top:10px">${wrong.length?'<button type="button" class="btn" id="rxre">Làm lại câu sai</button>':''}<button type="button" class="btn ghost" id="rxall">Làm lại cả bài</button><button type="button" class="btn ghost" id="rxlist2">Về danh sách đề</button></div>`;
  if($('#rxre'))$('#rxre').onclick=()=>startExam(p.id,s.id,wrong);
  $('#rxall').onclick=()=>startExam(p.id,s.id);
  $('#rxlist2').onclick=viewList;
  window.scrollTo({top:$('#rxfoot').offsetTop-120,behavior:'smooth'});
}

/* ---------- Mở / đóng ---------- */
function open(level){
  css();R=root();if(!R)return;
  if([4,5,6].includes(+level))state.level=+level;
  if(!window.indexedDB){R.hidden=false;document.querySelector('#review .rv-dash').hidden=true;R.innerHTML='<div class="rx-card">Trình duyệt này không hỗ trợ IndexedDB nên không dùng được Làm đề HSK.</div>';return}
  document.querySelector('#review .rv-dash').hidden=true;
  const d=$('#rdetail');if(d)d.hidden=true;
  R.hidden=false;viewList().catch(e=>{R.innerHTML='<div class="rx-card">Không mở được kho đề trên trình duyệt: '+esc(e&&e.message||e)+'</div>'});
  window.scrollTo({top:0});
}
function close(){revoke();const r=root();if(r){r.hidden=true;r.innerHTML=''}const dsh=document.querySelector('#review .rv-dash');if(dsh)dsh.hidden=false;window.scrollTo({top:0})}
window.HSK_EXAM={open,close,_validPack:validPack};
})();
