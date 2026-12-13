/* Cơ chế xử lý lô nội dung AI cho kho từ vựng — chạy tiếp được từ vị trí trước (việc còn lại luôn được tính lại từ dữ liệu hiện có).
   Thứ tự ưu tiên: 1 pos (từ loại)  2 vi (nghĩa Việt)  3 rd (cách đọc)  4 ex (ví dụ). Lượng từ (cl) KHÔNG do AI tạo: chỉ lấy từ nguồn có căn cứ.
   node tools/syn-ai-io.js status                      -> tiến độ theo cấp HSK × trường × nguồn (ghi syn/syn-progress.json)
   node tools/syn-ai-io.js next [N] [--level L]        -> lô kế tiếp (trường ưu tiên cao nhất còn việc), in TSV
   node tools/syn-ai-io.js export vi|pos|rd|ex [N] [--level L]
   node tools/syn-ai-io.js import vi|pos|rd|ex file.tsv "TÊN MODEL THẬT"
     vi:  id<TAB>tiếng Việt<TAB>ok|unsure|no_equivalent     pos: id<TAB>từ loại (một trong danh sách ứng viên) | unknown
     rd:  id<TAB>cách đọc (một trong các cách đọc Wiktionary ghi cho nghĩa)<TAB>ok|unsure
     ex:  id<TAB>câu Trung<TAB>pinyin<TAB>tiếng Việt   (câu phải chứa từ; pinyin được kiểm bằng pypinyin, sai âm tiết thì bị loại)
   Mỗi mục lưu: model, thời điểm (ISO), mã lô, nội dung nguồn đầu vào (src) và băm đầu vào (inp). Sổ lô: data-sources/ai/batches.json.
   Không có model nào được chạy trong công cụ này: nội dung do người/model được ghi ở tham số MODEL tạo ra. */
const fs=require('fs'),vm=require('vm'),cp=require('child_process');const R=require('path').resolve(__dirname,'..')+'/';
const ld=(f,k)=>{const w={};vm.runInContext(fs.readFileSync(R+f,'utf8'),vm.createContext({window:w}));return k?w[k]:w};
const W={};{const w={};const c=vm.createContext({window:w});for(let k=0;k<16;k++)vm.runInContext(fs.readFileSync(R+'syn/syn-w'+k+'.js','utf8'),c);Object.assign(W,w.SYN_W)}
const synHash=s=>{let x=5381;for(const c of s)x=((x<<5)+x+c.codePointAt(0))>>>0;return x.toString(36)};
const AD=R+'data-sources/ai/';const rd=f=>fs.existsSync(AD+f)?JSON.parse(fs.readFileSync(AD+f,'utf8')):{};
const HS=ld('hsk-data.js','HSK');const LV={};for(const lv of Object.keys(HS).sort((a,b)=>a-b))for(const r of HS[lv])if(r[0]&&!(r[0] in LV))LV[r[0]]=+lv;
const args=process.argv.slice(2);const li=args.indexOf('--level');const LEVEL=li>=0?+args[li+1]:0;if(li>=0)args.splice(li,2);
const [mode,kind,arg3,arg4]=args;
const XR=/^((old|erhua|archaic|Taiwan pr\.|also written|also pr\.)\s*)?(variant|form|abbr\.|short for|see|see also|same as|equivalent to|CL:)\b|^(variant|old variant|erhua variant|archaic variant) of\b/i;
const cut=(t,n)=>String(t||'').replace(/\s+/g,' ').slice(0,n);
const F={vi:'vi-claude.json',pos:'pos-claude.json',rd:'rd-claude.json',ex:'ex-claude.json'};
const ST={};for(const k in F)ST[k]=rd(F[k]);
const hasVi=s=>!!((s.vi&&s.vi.length)||s.gv||s.av),fullEx=s=>(s.ex||[]).some(e=>e.py&&e.vi);
const needs={
 pos:(s,r)=>s.p==='unk'&&r.pc&&r.pc.length&&!ST.pos[s.id]&&!(s.src==='ced'&&XR.test(s.en||'')),
 vi:(s,r)=>!hasVi(s)&&!ST.vi[s.id]&&!(s.src==='ced'&&XR.test(s.en||'')),
 rd:(s,r)=>s.src==='kk'&&/ \/ /.test(s.rd||'')&&!ST.rd[s.id]&&(s.zh||s.en),
 ex:(s,r)=>hasVi(s)&&s.p!=='unk'&&!fullEx(s)&&!ST.ex[s.id]&&!(s.src==='ced'&&XR.test(s.en||''))};
const keyOf=s=>((s.zh||('E:'+(s.en||'')))+'').replace(/[\s。.；;，,]+$/g,'').trim();
const ORDER=['pos','vi','rd','ex'];
const words=()=>Object.keys(W).filter(h=>!LEVEL||LV[h]===LEVEL).sort((a,b)=>(LV[a]||99)-(LV[b]||99)||a.localeCompare(b));
function rows(k,N){const L=[];const cnt={},seen=new Set();if(k==='vi')for(const h in W)for(const s of W[h].s)if(needs.vi(s,W[h]))cnt[keyOf(s)]=(cnt[keyOf(s)]||0)+1;
 for(const h of words()){const r=W[h];for(const s of r.s){if(!needs[k](s,r))continue;if(k==='vi'){const ky=keyOf(s);if(seen.has(ky))continue;seen.add(ky)}
  const oth=r.s.filter(x=>x.id!==s.id).slice(0,3).map(x=>cut(x.en||x.zh,16)).join(' | ');
  const pcs=k==='pos'?'?['+r.pc.join(',')+']':(s.p==='unk'?'?':s.p);
  L.push([s.id,'HSK'+(LV[h]||'?'),h,s.rd||'',pcs,cut(s.en||'',60),cut(s.zh||'',60),k==='vi'&&cnt[keyOf(s)]>1?'×'+cnt[keyOf(s)]+' nghĩa trùng định nghĩa (điền một lần, tự nhân bản)':k==='ex'?cut((s.vi&&s.vi[0]&&s.vi[0].v)||(s.gv&&s.gv.v)||(s.av&&s.av.v)||(ST.vi[s.id]&&ST.vi[s.id].v)||'',40):oth].join('\t'));
  if(L.length>=N)return L}}return L}
function status(){const P={},bump=(lv,f,k,n=1)=>{const a=(P[lv]=P[lv]||{});const b=(a[f]=a[f]||{total:0,done:0,src:{}});b[k]=(b[k]||0)+n};
 for(const h in W){const lv='HSK'+(LV[h]||'?');const r=W[h];for(const s of r.s){const xr=s.src==='ced'&&XR.test(s.en||'');
  const st=(f,done,src)=>{const a=(P[lv]=P[lv]||{});const b=(a[f]=a[f]||{total:0,done:0,src:{}});b.total++;if(done){b.done++;b.src[src]=(b.src[src]||0)+1}else b.src['chưa có']=(b.src['chưa có']||0)+1};
  st('pos',s.p!=='unk',s.p==='unk'?'':(s.ps==='ai'?'AI':s.ps==='w'?'HSK một từ loại':s.ps==='g'?'quy ước CC-CEDICT':s.ps==='n'?'suy từ phủ định':'nguồn (Kaikki/COW/HSK)'));
  st('vi',hasVi(s),(s.vi&&s.vi.length)?'CVDICT':s.gv?'HSK_GL (kho nội bộ)':s.av?'AI':'');
  if(/ \/ /.test(s.rd||'')||s.rv)st('rd',!/ \/ /.test(s.rd||''),s.rv==='ai'?'AI':s.rv==='ex'?'pinyin ví dụ':s.rv==='rr'?'cách đọc cấp từ':s.rv==='fix'||s.rv==='wn'?'đối chiếu COW/WordNet':'nguồn');
  const ex=(s.ex||[]).filter(e=>e.py&&e.vi);
  st('ex',ex.length>0,ex.some(e=>e.s==='hsx'&&e.lk!=='vi')?'HSK_EX (chắc)':ex.some(e=>e.s==='hsx'&&e.lc==='c')?'HSK_EX (lk vi, chắc)':ex.some(e=>e.s==='hsx')?'HSK_EX (lk vi, cần xem xét)':ex.length?'AI':'');
  st('cl',!!(s.cl&&s.cl.length),'Wiktionary')}}
 const out={at:new Date().toISOString(),levels:P,pending:Object.fromEntries(ORDER.map(k=>[k,Object.values(W).reduce((n,r)=>n+r.s.filter(s=>needs[k](s,r)).length,0)]))};
 fs.writeFileSync(R+'syn/syn-progress.json',JSON.stringify(out,null,1));return out}
if(mode==='status'){const o=status();console.log('Còn lại cần xử lý (kể cả ngoài HSK đang chọn):',JSON.stringify(o.pending));
 for(const lv of Object.keys(o.levels).sort()){console.log('\n'+lv);for(const f of ['pos','vi','rd','ex','cl']){const b=o.levels[lv][f];if(!b)continue;console.log('  '+f.padEnd(4),String(b.done).padStart(6)+'/'+String(b.total).padEnd(6),(100*b.done/b.total).toFixed(1).padStart(5)+'%','|',Object.entries(b.src).map(([k,v])=>k+' '+v).join('; '))}}
 console.log('\n-> syn/syn-progress.json')}
else if(mode==='next'){const N=+kind||100;for(const k of ORDER){const L=rows(k,N);if(L.length){console.log(L.join('\n'));console.error('trường:',k,'| số dòng:',L.length);process.exit(0)}}console.error('Hết việc cần AI cho phạm vi này')}
else if(mode==='export'){const L=rows(kind,+arg3||100);console.log(L.join('\n'));console.error('exported',L.length)}
else if(mode==='import'){const file=arg3,model=arg4;if(!model||/qwen|ollama/i.test(model)&&!process.env.REAL_MODEL){console.error('Cần tên model THẬT đã tạo nội dung (không ghi Qwen/Ollama trừ khi đã chạy thật: đặt REAL_MODEL=1)');process.exit(1)}
 const T=fs.readFileSync(file,'utf8').split('\n').filter(x=>x.trim());const O=ST[kind],f=F[kind];const now=new Date().toISOString(),bid=now.replace(/[-:T.Z]/g,'').slice(0,14)+'-'+kind;
 const byId={};const peers={};for(const h in W)for(const s of W[h].s){byId[s.id]=[h,s];if(kind==='vi'&&needs.vi(s,W[h]))(peers[keyOf(s)]=peers[keyOf(s)]||[]).push([h,s])}let n=0,bad={},warn=0,cloned=0;const hz=/[一-鿿]/;
 const rej=why=>{bad[why]=(bad[why]||0)+1};const chk=[];
 for(const ln of T){const a=ln.split('\t');const id=a[0];if(!byId[id]){rej('id-lạ');continue}const [h,s]=byId[id];const r=W[h];const m={m:model,t:now.slice(0,10),at:now,b:bid};
  if(kind==='vi'){const v=(a[1]||'').trim();if(!v){rej('rỗng');continue}if(v===s.en){rej('giống-nguyên-văn-Anh');continue}if(v.length>300){rej('quá-dài');continue}
   const bad2=(v.match(/[一-鿿]+/g)||[]).filter(x=>!(s.zh||'').includes(x)&&!(s.en||'').includes(x)&&!h.includes(x));if(bad2.length){rej('chữ-Hán-lạ-không-có-ở-nguồn');continue}
   O[id]=Object.assign({v,ss:['ok','unsure','no_equivalent'].includes(a[2])?a[2]:'ok',inp:synHash([id,s.zh||'',s.en||''].join('|')),src:{zh:cut(s.zh,200),en:cut(s.en,200),pos:s.p,rd:s.rd||''}},m);n++;
   if(O[id].ss!=='no_equivalent')for(const [h2,s2] of (peers[keyOf(s)]||[])){if(s2.id===id||O[s2.id])continue;O[s2.id]=Object.assign({},O[id],{inp:synHash([s2.id,s2.zh||'',s2.en||''].join('|')),rep:id,src:{zh:cut(s2.zh,200),en:cut(s2.en,200),pos:s2.p,rd:s2.rd||''}});cloned++}}
  else if(kind==='pos'){if(!((r.pc&&r.pc.length)?r.pc:(r.pos||[]).map(x=>x.p)).includes(a[1])){if(a[1]!=='unknown')rej('không-thuộc-ứng-viên');continue}O[id]=Object.assign({p:a[1],src:{zh:cut(s.zh,200),en:cut(s.en,200),cands:r.pc}},m);n++}
  else if(kind==='rd'){const opts=(s.rd||'').split(/\s*\/\s*/);if(!opts.includes(a[1])){rej('không-thuộc-cách-đọc-Wiktionary');continue}O[id]=Object.assign({rd:a[1],ss:a[2]==='unsure'?'unsure':'ok',inp:synHash([id,s.zh||'',s.en||'',s.rd].join('|')),src:{zh:cut(s.zh,200),en:cut(s.en,200),opts}},m);n++}
  else if(kind==='ex'){const zh=(a[1]||'').trim(),py=(a[2]||'').trim(),vi=(a[3]||'').trim();if(!zh||!py||!vi){rej('thiếu-trường');continue}
   if(!zh.includes(h)&&!(r.t||[]).some(t=>zh.includes(t))){rej('câu-không-chứa-từ');continue}chk.push([id,zh,py,vi]);
   O[id]=Object.assign({ex:[{zh,py,vi}],src:{zh:cut(s.zh,200),en:cut(s.en,200),vi:cut((s.vi&&s.vi[0]&&s.vi[0].v)||(s.gv&&s.gv.v)||(s.av&&s.av.v)||'',200)}},m);n++}}
 if(kind==='ex'&&chk.length){const tmp='/tmp/_exchk.txt';fs.writeFileSync(tmp,chk.map(x=>x.join('¦')).join('\n'));
  let out='';try{out=cp.execFileSync('python3',[R+'tools/syn-pinyin-check.py',tmp],{encoding:'utf8'})}catch(e){out=e.stdout||''}
  for(const l of out.split('\n')){if(/'SYLL'/.test(l)){const zh=l.split(' ')[0];const x=chk.find(c=>c[1]===zh);if(x&&O[x[0]]){delete O[x[0]];n--;rej('pinyin-sai-âm-tiết')}}else if(/'TONE'/.test(l))warn++}}
 fs.writeFileSync(AD+f,JSON.stringify(O));
 const B=rd('batches.json');B[bid]={kind,model,at:now,file:require('path').basename(file),inputHash:synHash(fs.readFileSync(file,'utf8')),ok:n,rejected:bad,toneWarn:warn};fs.writeFileSync(AD+'batches.json',JSON.stringify(B,null,1));
 console.log('lô',bid,'| nhập',n,'| nhân bản theo định nghĩa trùng',cloned,'| loại',JSON.stringify(bad),'| cảnh báo thanh (biến điệu/âm nhẹ, cần xem):',warn,'| tổng',kind,Object.keys(O).length)}
else console.log('Dùng: status | next [N] [--level L] | export vi|pos|rd|ex [N] | import <loại> file.tsv "MODEL"')
