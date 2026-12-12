/* Module "Phân tích cấu trúc câu" (nạp lazy từ tab Luyện dịch).
   - Bài học: 7 chương, 30 bài (cau-lessons.js; nội dung cau-content.js). Ví dụ trong bài được phân tích bằng chính công cụ.
   - Phân tích câu: phân đoạn từ điển -> bộ phân tích cú pháp (cau-parser.js) -> sơ đồ cây nhiều tầng.
   Không tạo cấu trúc khi không đủ quy tắc; phần chưa phân tích được hiển thị riêng.
   Khóa lưu trữ: hanziai.cau.progress.v1, hanziai.cau.history.v1 (không dùng chung khóa Luyện dịch). */
(function(){
const LS_PROG='hanziai.cau.progress.v1', LS_HIST='hanziai.cau.history.v1';
const MAX_LEN=300, HIST_MAX=20;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HAN=/\p{Script=Han}/u;
const LEAF_W=92, LEVEL_H=86, PAD=14;

const st={area:'lesson', lessonId:null, input:'', result:null, error:'', host:null, pending:false};

/* ---------- lưu trữ (bọc try/catch) ---------- */
function readLS(k,def){try{const r=JSON.parse(localStorage.getItem(k)||'null');return r&&r.v===1?r:def}catch(e){return def}}
function writeLS(k,obj){try{localStorage.setItem(k,JSON.stringify(obj))}catch(e){}}
function getProg(){return readLS(LS_PROG,{v:1,last:null})}
function setLast(id){const p=getProg();p.last=id;writeLS(LS_PROG,p)}
function getHist(){const h=readLS(LS_HIST,{v:1,items:[]});return Array.isArray(h.items)?h.items:[]}
function pushHist(s){let items=getHist().filter(x=>x&&x.s!==s);items.unshift({t:Date.now(),s});writeLS(LS_HIST,{v:1,items:items.slice(0,HIST_MAX)})}

/* ---------- từ điển & phân đoạn ---------- */
let LEX=null, MAXL=1, LEX_D=false;
/* Từ điển phân đoạn = HSK 3.0 (window.HSK) + từ HSK 2.0 trong hsk-detail.js (window.HSK_D, chỉ lấy từ và pinyin, không lấy từ loại). Dựng lại khi HSK_D đã nạp. */
function lex(){
  const hasD=!!window.HSK_D;
  if(LEX&&LEX_D===hasD)return LEX;
  LEX=new Map(); MAXL=1; LEX_D=hasD;
  const H=window.HSK||{};
  for(const lv in H){const arr=H[lv];if(!Array.isArray(arr))continue;
    for(const row of arr){if(!Array.isArray(row)||!row[0])continue;
      const w=String(row[0]);if(LEX.has(w))continue;
      LEX.set(w,{p:row[1]||'',e:row.slice(2).filter(Boolean).join('; '),lv:Number(lv)||9});
      if(w.length>MAXL)MAXL=w.length;}}
  const XW=(window.CAU_PARSE&&window.CAU_PARSE.EXTRA_WORDS)||{};
  for(const w in XW){if(!LEX.has(w)){LEX.set(w,{p:XW[w],e:''});if(w.length>MAXL)MAXL=w.length}}
  if(hasD){
    for(const w in window.HSK_D){if(LEX.has(w))continue;
      const e=window.HSK_D[w];if(!Array.isArray(e)||!Array.isArray(e[2])||!e[2][0])continue;
      const sense=e[2][0];
      LEX.set(w,{p:sense[1]||'',e:Array.isArray(sense[2])?sense[2].slice(0,4).join('; '):'',lv:3});
      if(w.length>MAXL)MAXL=w.length;}
  }
  return LEX;
}
/* Phân đoạn so khớp dài nhất từ trái sang phải. Chỉ là phân đoạn theo từ điển; có thể sai ở chỗ nhập nhằng. */
/* Phân đoạn: trong mỗi đoạn chữ Hán, chọn cách chia ít ký tự lạ nhất, rồi ít từ nhất (quy hoạch động);
   khi hoà thì ưu tiên từ dài ở đầu. Khác khớp dài nhất từ trái sang, tránh lỗi như 有时+间 thay vì 有+时间. */
function segRun(run,L){
  const n=run.length, f=new Array(n+1), pick=new Array(n+1);
  f[n]=[0,0,0];
  for(let i=n-1;i>=0;i--){
    let best=null,bl=1;
    for(let k=Math.min(MAXL,n-i);k>=1;k--){
      const w=run.slice(i,i+k).join('');
      const known=L.has(w);
      if(k>1&&!known)continue;
      const lvk=known?(L.get(w).lv||9):0;
      const c=[f[i+k][0]+(known?0:1), f[i+k][1]+1, f[i+k][2]+lvk];
      if(!best||c[0]<best[0]||(c[0]===best[0]&&(c[1]<best[1]||(c[1]===best[1]&&c[2]<best[2])))){best=c;bl=k}
    }
    f[i]=best;pick[i]=bl;
  }
  const out=[];let i=0;
  while(i<n){const k=pick[i],w=run.slice(i,i+k).join('');
    if(L.has(w)){const v=L.get(w);out.push({w,type:'w',p:v.p,e:v.e})}else out.push({w,type:'u'});
    i+=k}
  return out;
}
function seg(text){
  const L=lex(), out=[], s=Array.from(String(text));
  let i=0;
  while(i<s.length){
    const ch=s[i];
    if(/\s/.test(ch)){i++;continue}
    if(!HAN.test(ch)){out.push({w:ch,type:'p'});i++;continue}
    let j=i;while(j<s.length&&HAN.test(s[j]))j++;
    out.push(...segRun(s.slice(i,j),L));i=j;
  }
  return out;
}
/* Từ loại: xem posSrc() bên dưới (bảng đóng † + UD CC BY-SA). hsk-detail.js chỉ cấp danh sách từ và pinyin. */
let detailP=null;
function loadPOS(){
  if(window.HSK_D)return Promise.resolve(true);
  if(detailP)return detailP;
  detailP=new Promise(res=>{const s=document.createElement('script');s.src='hsk-detail.js';s.onload=()=>res(!!window.HSK_D);s.onerror=()=>{detailP=null;res(false)};document.head.appendChild(s)});
  return detailP;
}
/* Từ loại: (1) bảng từ đóng tự soạn (window.CAU_POS_CLOSED, đánh dấu †, chưa đối chiếu nguồn) rồi (2) nhãn mở lấy từ UD Chinese-GSDSimp
   (window.CAU_POS_UD, CC BY-SA 4.0). Mã từ loại trong hsk-detail.js KHÔNG còn được dùng: nguồn gốc ghi ở kho trung gian là SUBTLEX-CH + HanLP,
   không xác minh được giấy phép cho phép dùng công khai. Từ ngoài hai bảng này: "Chưa xác định", không suy đoán. */
function posSrc(w){
  const C=window.CAU_POS_CLOSED,U=window.CAU_POS_UD;
  const tbl=(C&&Object.prototype.hasOwnProperty.call(C,w))?C[w].slice():[];
  let ud=(U&&Object.prototype.hasOwnProperty.call(U,w))?U[w].split(' ').filter(c=>tbl.indexOf(c)<0):[];
  // Từ thuộc lớp đóng (đại/giới/liên/trợ/số từ; lượng từ vẫn nhận n vì nhiều lượng từ cũng là danh từ, như 家) trong bảng †: không nhận thêm nhãn danh từ từ kho UD (nhiễu, vd. 把/个 gán NOUN)
  if(tbl.some(c=>'pcuyrm'.indexOf(c)>=0))ud=ud.filter(c=>c==='v'||c==='a'||c==='d');
  return {tbl,ud};
}
function posCodes(w){const s=posSrc(w);return s.tbl.concat(s.ud)}
function posOf(w){const c=posCodes(w);return c.length?c.join(' / '):null}
function viOf(w){const V=window.HSK_VI||{};return V[w]||''}

/* Sửa phân đoạn ở hai chỗ nhập nhằng đã biết (quy tắc cứng, không đoán):
   - AB 不 B (好不好, 对不对): từ hai chữ đứng trước 不 mà chữ cuối trùng với từ sau 不 → tách thành A + B, vì đây là câu hỏi chính phản;
   - 你好 + 吗: "你好吗" là 你 + 好 + 吗, không phải lời chào 你好 + 吗. */
const ORG_SUFFIX=new Set(['大学','学院','公司','医院','银行','学校','中学','小学','公园','饭店','酒店','机场','车站','博物馆','图书馆','出版社']);
const CITIES=new Set(['上海','广州','深圳','天津','南京','杭州','西安','成都','武汉','香港']);
const NUMCH='零一二三四五六七八九十百千万亿两';
function fixSeg(segs){
  const L=lex(), out=[];
  const mk=w=>L.has(w)?{w,type:'w',p:L.get(w).p,e:L.get(w).e}:{w,type:'u'};
  for(let i=0;i<segs.length;i++){
    const t=segs[i],a=segs[i+1],b=segs[i+2];
    if(t.type==='w'&&t.w.length===2&&a&&a.w==='不'&&b&&b.w===t.w[1]){out.push(mk(t.w[0]),mk(t.w[1]));continue}
    // A 不A (对不对): từ thứ hai bị gộp thành một từ 不A trong từ điển -> tách lại
    if(t.type==='w'&&t.w.length===1&&a&&a.w.length===2&&a.w[0]==='不'&&a.w[1]===t.w){out.push(t,mk('不'),mk(t.w));i++;continue}
    // V + 不见/不懂/不到… (听不见): từ điển có 不见; sau động từ, đây là 不 + bổ ngữ kết quả (可能补语)
    if(t.type==='w'&&t.w.length===2&&t.w[0]==='不'&&window.CAU_PARSE.RC_WORDS.has(t.w[1])&&out.length&&posCodes(out[out.length-1].w).indexOf('v')>=0){out.push(mk('不'),mk(t.w[1]));continue}
    // V + 完了/好了…: 了 là trợ từ sau bổ ngữ kết quả, không phải từ ghép (chỉ khi đứng ngay sau một động từ)
    if(t.type==='w'&&t.w.length===2&&t.w[1]==='了'&&t.w!=='为了'&&t.w!=='除了'&&out.length&&posCodes(out[out.length-1].w).indexOf('v')>=0&&L.has(t.w[0])&&(posCodes(t.w[0]).indexOf('v')>=0||posCodes(t.w[0]).indexOf('a')>=0)){out.push(mk(t.w[0]),mk('了'));continue}
    // 的话 (liên từ giả thiết) chỉ giữ nguyên sau động từ/tính từ (你去的话); sau đại từ/danh từ (他的话) tách thành 的 + 话
    // Và chỉ giữ 的话 (giả thiết) khi sau nó là dấu câu, hết câu, đại từ hoặc 就/那: 他说的话没有错 = 他说的 + 话 (không phải điều kiện)
    if(t.type==='w'&&t.w==='的话'&&out.length){const pc=posCodes(out[out.length-1].w);
      const nxt=a&&a.type==='w'?a.w:null,condNext=!a||a.type==='p'||(nxt&&(posCodes(nxt).indexOf('r')>=0||'就那则'.indexOf(nxt)>=0&&nxt.length===1));
      if((pc.indexOf('v')<0&&pc.indexOf('a')<0)||!condNext){
        // 的话 + 题 (有意思的话题): tách 的 + 话题 khi 话 + chữ kế tiếp là một từ trong từ điển, không để lại 话 + 题 rời
        if(a&&a.type==='w'&&a.w.length===1&&L.has('话'+a.w)){out.push(mk('的'),mk('话'+a.w));i++;continue}
        out.push(mk('的'),mk('话'));continue}}
    // AABB (高高兴兴, 干干净净): X X Y Y mà XY là tính từ/động từ trong từ điển → một từ lặp
    if(t.type==='w'&&t.w.length===1&&a&&a.type==='w'&&a.w.length===2&&a.w[0]===t.w&&b&&b.w===a.w[1]&&(posCodes(a.w).indexOf('a')>=0||posCodes(a.w).indexOf('v')>=0)){
      out.push({w:t.w+a.w+b.w,type:'w',p:(t.p||'')+' '+(a.p||'')+' '+(b.p||''),e:a.e||'',redup:true,base:a.w});i+=2;continue}
    // động từ đơn lặp lại (看看, 画画): một từ lặp (AA), không phải hai từ riêng
    if(t.type==='w'&&t.w.length===1&&a&&a.type==='w'&&a.w===t.w&&posCodes(t.w).indexOf('v')>=0&&'的了吗吧呢啊在把被得地和不没是'.indexOf(t.w)<0){out.push({w:t.w+t.w,type:'w',p:t.p||'',e:'',redup:true});i++;continue}
    // tên địa danh + tên loại tổ chức (北京大学, 上海银行): một danh từ riêng ghép, không tách. Danh sách hậu tố do Hanzi AI soạn, chưa đối chiếu nguồn.
    if(t.type==='w'&&a&&a.type==='w'&&ORG_SUFFIX.has(a.w)&&(posCodes(t.w).indexOf('ns')>=0||CITIES.has(t.w))){
      out.push({w:t.w+a.w,type:'w',p:((t.p||'')+' '+(a.p||'')).trim(),e:'',pn:true});i++;continue}
    // hậu tố số nhiều 们 sau danh từ/đại từ có từ loại (孩子们, 朋友们): một từ, không tách. Quy tắc tự soạn, chưa đối chiếu nguồn.
    if(t.type==='u'&&t.w==='儿'&&out.length&&out[out.length-1].type==='w'&&!out[out.length-1].erhua&&!out[out.length-1].plural){ // 儿化: X + 儿 (玩儿, 花儿)
      const pv=out[out.length-1];out[out.length-1]={w:pv.w+'儿',type:'w',p:((pv.p||'')+'r').replace(/\s+r$/,'r'),e:pv.e||'',erhua:true,base:pv.base||pv.w};continue}
    if(t.type==='w'&&a&&a.w==='们'&&(posCodes(t.w).some(c=>c==='n'||c==='nr'||c==='r'))&&t.w!=='们'){out.push({w:t.w+'们',type:'w',p:((t.p||'')+' men').trim(),e:'',plural:true,base:t.w});i++;continue}
    // chuỗi chữ số liền nhau (二十, 一百三十) thành một số từ
    if(t.type==='w'&&t.w.length===1&&NUMCH.indexOf(t.w)>=0&&a&&a.type==='w'&&a.w.length===1&&NUMCH.indexOf(a.w)>=0){
      let w=t.w,k=i+1;while(segs[k]&&segs[k].type==='w'&&segs[k].w.length===1&&NUMCH.indexOf(segs[k].w)>=0){w+=segs[k].w;k++}
      out.push({w,type:'w',p:segs.slice(i,k).map(x=>x.p||'').join(' '),e:'',num:true});i=k-1;continue}
    if(t.type==='w'&&t.w==='有'&&a&&a.type==='w'&&a.w==='没有'){out.push(t,mk('没'),mk('有'));i++;continue}
    if(t.type==='w'&&t.w==='你好'&&a&&a.w==='吗'){out.push(mk('你'),mk('好'));continue}
    out.push(t);
  }
  // Các chữ Hán liền nhau đều chưa có trong từ điển: gộp thành MỘT chuỗi chưa xác định (không khẳng định từng chữ là một từ, cũng không đoán ranh giới từ)
  const merged=[];
  for(const t of out){const pv=merged[merged.length-1];
    if(t.type==='u'&&pv&&pv.type==='u'){pv.w+=t.w;pv.run=true}else merged.push(t.type==='u'?{...t}:t)}
  return merged;
}
/* Phân tích: phân đoạn -> token có từ loại -> bộ phân tích cú pháp. */
function analyze(text){
  const P=window.CAU_PARSE;
  const segs=fixSeg(seg(text));
  const toks=[];
  for(const t of segs){
    if(t.type==='p'){ if(t.w==='、')toks.push({w:'、',py:'',cats:[{c:'C',cost:0}],codes:[],p:'',e:'',vi:'',unknown:false}); else if(/[，,；;：:。！？!?]/.test(t.w)&&toks.length)toks[toks.length-1].brk=true; continue }
    const codes=t.num?['m']:(t.pn?['nz']:(t.plural||t.erhua)?posCodes(t.base):t.redup?posCodes(t.base||t.w[0]):(t.type==='w'?posCodes(t.w):[]));
    const cats=P.catsOf(codes,t.w);
    toks.push({w:t.w,py:t.p||'',cats,codes,p:t.p||'',e:t.e||'',vi:viOf(t.w),unknown:t.type==='u'});
  }
  const parse=P.parse(toks.map(t=>({w:t.w,py:t.py,cats:t.cats,brk:!!t.brk,known:!t.unknown&&t.w!=='、'})));
  // ký tự không phải chữ Hán/dấu câu (chữ Latinh, số...) bị bỏ qua khi phân tích: phải nói rõ, và không để mức tin cậy cao
  const foreign=segs.filter(t=>t.type==='p'&&!/^[\s，,；;：:。！？!?、“”"'‘’（）()…—·《》\-]+$/.test(t.w)).map(t=>t.w).join('');
  if(foreign){
    parse.checks=(parse.checks||[]).concat([{code:'NON_HAN',level:'info',text:'Câu có ký tự không phải chữ Hán ("'+foreign.slice(0,20)+'"). Công cụ bỏ qua các ký tự này, nên sơ đồ chỉ nói về phần chữ Hán, không đại diện cho cả câu.',basis:'Bộ phân tích chỉ nhận chữ Hán; chữ Latinh và chữ số không có quy tắc.'}]);
    if(parse.confidence==='cao'||parse.confidence==='trung bình')parse.confidence='thấp';
  }
  return {text, toks, parse, unknown:toks.filter(t=>t.unknown).map(t=>t.w)};
}

/* ---------- sơ đồ cây nhiều tầng (SVG) ---------- */
const zhOf=n=>n.leaf?n.zh:(n.kids||[]).map(zhOf).join('');
function catLabel(c){return (window.CAU_PARSE.CAT_VI||{})[c]||c}
function shortRel(r){return (r||'').replace(/\s*[\(:].*$/,'').slice(0,24)}
function clip(t,m){t=String(t||'');return t.length>m?t.slice(0,m-1)+'…':t}
function shortFn(f){return clip(String(f||'').replace(/\s*\(.*$/,''),22)}
function isLeaf(n){return n.leaf||!n.kids||!n.kids.length}
function layout(root){
  let li=0, maxD=0;
  (function walk(n,d){
    n._d=d; maxD=Math.max(maxD,d);
    if(isLeaf(n)){n._x=li*LEAF_W+LEAF_W/2;li++;return}
    n.kids.forEach(k=>walk(k,d+1));
    n._x=(n.kids[0]._x+n.kids[n.kids.length-1]._x)/2;
  })(root,0);
  return {W:Math.max(li*LEAF_W,260)+PAD*2, H:(maxD+1)*LEVEL_H+PAD*2};
}
/* Nhãn nút: loại cụm + quan hệ; bỏ phần quan hệ nếu chỉ lặp lại tên loại. */
function nodeLabel(n){
  const c=n.lab||catLabel(n.c),r=shortRel(n.rel);
  if(!r||r.toLowerCase()===c.toLowerCase()||c.toLowerCase().includes(r.toLowerCase()))return clip(c,27);
  return clip(c+' · '+r,27);
}
/* Từ chức năng: chỉ hiện cách đọc nhẹ đầu tiên (的 de, 了 le), tránh làm người học tưởng đọc khác. */
const FN_CATS=new Set(['U','LE','Y','BA','BEI','DC','C','P','JIAN']);
function pyShow(n){const p=n.py||'';return FN_CATS.has(n.c)&&p.indexOf(' / ')>0?p.split(' / ')[0]:p}
function boxOf(n){
  if(isLeaf(n))return {w:LEAF_W-14,h:n.lab?78:n.unparsed?50:62};
  const l1=nodeLabel(n);
  return {w:Math.max(132,Math.min(200,l1.length*7+18)),h:50};
}
function drawTree(root,label,opts){
  const L=layout(root);
  const top=d=>PAD+d*LEVEL_H;
  let edges='', boxes='';
  (function paint(n){
    const b=boxOf(n), x=n._x, y=top(n._d);
    if(isLeaf(n)){
      const cls=n.unparsed||n.c==='X'?'cau-un':'cau-nd';
      if(n.lab){
        boxes+=`<g class="cau-gn" data-nid="${n.id}" tabindex="0" role="button" aria-label="${esc(n.zh+' '+n.lab+(n.fn?', '+n.fn:''))}"><title>${esc(n.zh)} ${esc(n.py||'')} · ${esc(n.lab)}${n.fn?' · '+esc(n.fn):''}</title><rect class="${cls}" x="${x-b.w/2}" y="${y}" width="${b.w}" height="${b.h}" rx="10"/>`;
        boxes+=`<text class="cau-hz" x="${x}" y="${y+24}" text-anchor="middle">${esc(n.zh)}</text>`;
        boxes+=`<text class="cau-ps" x="${x}" y="${y+39}" text-anchor="middle">${esc(clip(n.py||'',15))}</text>`;
        boxes+=`<text class="cau-ps cau-pos" x="${x}" y="${y+53}" text-anchor="middle">${esc(clip(n.lab,14))}</text>`;
        if(n.fn)boxes+=`<text class="cau-fn" x="${x}" y="${y+68}" text-anchor="middle">${esc(clip(n.fn,13))}</text>`;
        boxes+='</g>';
        return;
      }
      boxes+=`<g><title>${esc(n.zh)}${n.py?' '+esc(n.py):''}</title><rect class="${cls}" x="${x-b.w/2}" y="${y}" width="${b.w}" height="${b.h}" rx="10"/>`;
      boxes+=`<text class="cau-hz" x="${x}" y="${y+24}" text-anchor="middle">${esc(n.zh)}</text>`;
      if(n.unparsed)boxes+=`<text class="cau-ps" x="${x}" y="${y+41}" text-anchor="middle">chưa phân tích</text>`;
      else{
        boxes+=`<text class="cau-ps" x="${x}" y="${y+39}" text-anchor="middle">${esc(pyShow(n))}</text>`;
        boxes+=`<text class="cau-ps cau-pos" x="${x}" y="${y+53}" text-anchor="middle">${esc(catLabel(n.c||'X'))}</text>`;
      }
      boxes+='</g>';
      return;
    }
    const l1=nodeLabel(n);
    const gat=n.lab?` class="cau-gn" data-nid="${n.id}" tabindex="0" role="button" aria-label="${esc(zhOf(n)+' '+n.lab+(n.rel?', '+n.rel:''))}"`:'';
    boxes+=`<g${gat}><title>${esc(n.lab||catLabel(n.c))} · ${esc(n.rel||'')}${n.fn?' · chức năng: '+esc(n.fn):''} · ${esc(zhOf(n))}</title><rect class="cau-nt" x="${x-b.w/2}" y="${y}" width="${b.w}" height="${b.h}" rx="10"/>`;
    boxes+=`<text class="cau-lb${(n.c==='Câu'||n.lab==='Câu'||n.lab==='Câu phức')?' cau-rt':''}" x="${x}" y="${y+18}" text-anchor="middle">${esc(l1)}</text>`;
    if(n.fn)boxes+=`<text class="cau-fn" x="${x}" y="${y+35}" text-anchor="middle">${esc(shortFn(n.fn))}</text>`;
    boxes+='</g>';
    for(const k of n.kids){
      const y1=y+b.h, y2=top(k._d), mid=(y1+y2)/2;
      edges+=`<path class="cau-ln${k.unparsed?' dash':''}" d="M${x} ${y1} C${x} ${mid} ${k._x} ${mid} ${k._x} ${y2}"/>`;
      paint(k);
    }
  })(root);
  return `<div class="cau-scroll"><svg class="cau-svg" viewBox="0 0 ${L.W} ${L.H}" width="${L.W}" role="img" aria-label="${esc(label||'Sơ đồ phân tích cấu trúc câu')}">${edges}${boxes}</svg></div>`;
}
/* Cây hiển thị: toàn câu -> cây phân tích; một phần -> nút "Câu" với các đoạn theo thứ tự trong câu. */
function displayRoot(res){
  if(res.status==='full'||res.status==='fragment')return res.best;
  if(res.status==='partial')return {c:'Câu',rel:'',fn:'',kids:(res.flow||[]).map(f=>f.node)};
  return null;
}
/* So sánh cách nhóm của phương án chính với phương án khác: chỉ nêu điểm khác thực sự của hai cây. */
function spansOf(root){
  const out=new Map();let pos=0;
  (function go(n){
    if(isLeaf(n)){pos++;return}
    const s0=pos;n.kids.forEach(go);
    out.set(s0+'-'+(pos-1),{zh:zhOf(n),c:catLabel(n.c),rel:shortRel(n.rel)});
  })(root);
  return {map:out,n:pos};
}
function diffText(a,b){
  if(!a||!b)return '';
  const A=spansOf(a),B=spansOf(b),full='0-'+(A.n-1);
  const onlyA=[...A.map].filter(([k])=>!B.map.has(k)&&k!==full).map(([,v])=>v);
  const onlyB=[...B.map].filter(([k])=>!A.map.has(k)&&k!==full).map(([,v])=>v);
  const fmt=l=>l.slice(0,3).map(v=>'“'+v.zh+'” ('+v.c+')').join(', ');
  if(onlyA.length||onlyB.length)return 'Khác nhau: phương án chính gộp '+(onlyA.length?fmt(onlyA):'(không có cụm riêng)')+'; phương án này gộp '+(onlyB.length?fmt(onlyB):'(không có cụm riêng)')+'.';
  const dif=[...A.map].filter(([k,v])=>B.map.get(k)&&(B.map.get(k).c!==v.c||B.map.get(k).rel!==v.rel));
  if(dif.length){const [k,v]=dif[0];const w=B.map.get(k);return 'Cùng cách nhóm, khác nhãn ở “'+v.zh+'”: chính là '+v.c+(v.rel?' · '+v.rel:'')+', phương án này là '+w.c+(w.rel?' · '+w.rel:'')+'.'}
  return '';
}
/* Diễn giải từng nhánh (chỉ dựa trên cây đã có). */
function branchNotes(root){
  const out=[];
  (function go(n){
    if(isLeaf(n))return;
    if(n.rel)out.push({zh:zhOf(n),rel:n.rel,kids:n.kids.map(k=>({zh:zhOf(k),fn:k.fn||''}))});
    n.kids.forEach(go);
  })(root);
  return out;
}

/* ---------- giao diện: bài học ---------- */
function allLessons(){return window.CAU_LESSONS.lessons}
function byId(id){return allLessons().find(l=>l.id===id)}
function title(l){return l.zh||l.vi}
function chipsFor(ids){return ids.length?ids.map(i=>`<button class="cau-chip" data-go="${i}">Bài ${i}</button>`).join(''):'<span class="cau-mute">Không có</span>'}

function renderLessonList(){
  const D=window.CAU_LESSONS;
  const ts=allLessons().filter(l=>l.zhSrc==='TS').map(l=>l.id);
  let h=`<div class="cau-note">Nội dung bài học do Hanzi AI soạn. Chỉ một số bài có phần kiến thức được đối chiếu với nguồn thật (ghi ở cuối từng bài, kèm mức đọc); các bài còn lại <b>chưa đối chiếu nguồn</b>. Ví dụ tự soạn và được phân tích bằng chính công cụ này.</div>`;
  if(ts.length)h+=`<div class="cau-note cau-warn">Tên tiếng Trung của bài ${ts.join(', ')} do Hanzi AI đặt dựa trên nội dung bài (đề cương không có), chưa đối chiếu với tài liệu nguồn.</div>`;
  const last=getProg().last;
  if(last&&byId(last))h+=`<p><button class="cau-btn ghost" data-open="${last}">Tiếp tục: Bài ${last}</button></p>`;
  for(const c of D.chapters){
    h+=`<h3 class="cau-ch">${esc(c.t)}</h3><div class="cau-list">`;
    for(const id of c.ids){const l=byId(id);if(!l)continue;
      h+=`<button class="cau-card" data-open="${id}"><span class="cau-num">${id}</span><span class="cau-ct"><b class="${l.zh?'zh':''}">${esc(title(l))}</b><span class="cau-mute">${esc(l.obj)}</span><span class="cau-tag">Tiên quyết: ${l.pre.length?l.pre.join(', '):'không'}</span></span></button>`;}
    h+='</div>';
  }
  return h;
}
/* ---------- chú giải riêng cho ví dụ bài học (cau-annot.js): KHÔNG dùng parser ---------- */
let ANN_REG={}, ANN_SEQ=0;
function annNodes(root){const out=[];(function go(n,d){out.push({n,d});(n.kids||[]).forEach(k=>go(k,d+1))})(root,0);return out}
function annBasis(n){
  const A=window.CAU_ANNOT||{};
  if(!n.leaf)return '';
  if(n.c==='mo'||n.c==='pu')return 'Không gán từ loại (ngữ tố hoặc dấu câu).';
  const s=posSrc(n.zh),codes=s.tbl.concat(s.ud);
  if(s.tbl.indexOf(n.c)>=0)return 'Từ loại khớp bảng từ đóng † (tự soạn, chưa đối chiếu nguồn).';
  if(s.ud.indexOf(n.c)>=0)return 'Từ loại khớp dữ liệu UD Chinese-GSDSimp (CC BY-SA 4.0).';
  if(codes.length)return 'Từ loại tự soạn theo chức năng trong ví dụ này. Dữ liệu có sẵn ghi khác ('+codes.join('/')+'): '+((A.CF||{})[n.zh]||'xem ghi chú.');
  return 'Từ loại tự soạn theo chức năng trong ví dụ này (không có dữ liệu nguồn cho từ này).';
}
function annKids(n){return (n.kids||[]).map(k=>(k.leaf?k.zh:zhOf(k))+(k.fn?' ('+k.fn+')':'')).join(' + ')}
function annText(n){return (n.e||'')+(n.leaf?'':(n.e?' ':'')+'Gồm: '+annKids(n)+'.')}
function annInfo(n){
  const head=n.leaf?`<span class="zh">${esc(n.zh)}</span> ${esc(n.py||'')} — <b>${esc(n.full||n.lab)}</b>`:`<span class="zh">${esc(zhOf(n))}</span> — <b>${esc(n.lab)}</b>${n.rel?' · '+esc(n.rel):''}`;
  return `<div>${head}</div>${n.fn?`<div>Chức năng trong cụm/câu: <b>${esc(n.fn)}</b></div>`:''}<div>${esc(annText(n))}</div>${n.leaf?`<div class="cau-mute">${esc(annBasis(n))}</div>`:''}`;
}
function annSrcHtml(a){
  const out=[];
  (a.sr||[]).forEach(r=>{
    if(r.lesson){(window.CAU_REFS||{})[r.lesson]&&(window.CAU_REFS[r.lesson]).forEach(x=>out.push(`<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.n)}</a> — <span class="cau-mute">${esc(x.read)}. ${esc(x.ok)}</span>`))}
    else if(r.rule){const S=(window.CAU_RULE_SRC||{})[r.rule];(S&&S.refs||[]).forEach(x=>out.push(x.u?`<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.n)}</a> — <span class="cau-mute">${esc(x.ok)}</span>`:esc(x.n)))}
  });
  return out.length?`<details><summary>Nguồn đã đối chiếu (${out.length})</summary><ul class="cau-list-ul">${out.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:'';
}
function annotatedHTML(ex,a,lessonId){
  const key='a'+(ANN_SEQ++);ANN_REG[key]=a;
  const A=window.CAU_ANNOT,focus=a.focus&&a.focus[lessonId];
  const nodes=annNodes(a.tree);
  const alts=(a.alts||[]).map(x=>`<li>${esc(x.t)}${x.tree?`<div class="cau-ann cau-alt">${drawTree(x.tree,'Sơ đồ phương án khác')}</div>`:''}</li>`).join('');
  return `<div class="cau-ex cau-ex-a"><div class="zh cau-exz">${esc(ex.zh)}</div><div class="cau-mute">${esc(ex.py||'')}</div><div>${esc(a.tr)}</div>
  <span class="cau-tag">${esc(A.KIND[a.kind])}</span><span class="cau-tag ${a.lv==='src'?'cau-lv-src':'cau-lv-self'}">${esc(A.LV[a.lv])}</span><span class="cau-tag">Chú giải riêng của bài học, không phải kết quả công cụ phân tích tự do</span>
  ${focus?`<div class="cau-note cau-focus"><b>Trọng tâm bài này:</b> ${esc(focus)}</div>`:''}
  <h4>Sơ đồ</h4><div class="cau-ann" data-ak="${key}">${drawTree(a.tree,'Sơ đồ chú giải: '+ex.zh,{ann:true})}</div>
  <p class="cau-mute cau-hint">Bấm một ô trong sơ đồ để xem giải thích.</p>
  <div class="cau-ninfo" id="ni-${key}" aria-live="polite">${annInfo(a.tree)}</div>
  <details><summary>Giải thích tất cả thành phần</summary><ul class="cau-list-ul">${nodes.map(({n,d})=>`<li style="margin-left:${d*12}px"><span class="zh">${esc(n.leaf?n.zh:zhOf(n))}</span> (${esc(n.leaf?n.lab:n.lab+(n.rel?' · '+n.rel:''))}${n.fn?'; '+esc(n.fn):''}): ${esc(annText(n))}</li>`).join('')}</ul></details>
  ${alts?`<div class="cau-note"><b>Phương án phân tích khác</b><ul class="cau-list-ul">${alts}</ul></div>`:''}
  <div class="cau-note"><b>Căn cứ:</b> ${esc(a.scope)}${annSrcHtml(a)}</div>
  <div class="cau-src">Nguồn ví dụ: ${esc(ex.src||'')}. Chú giải do Hanzi AI soạn và rà soát nội bộ; chưa có người bản ngữ hay chuyên gia thẩm định.</div></div>`;
}
function exampleHTML(ex,lessonId){
  const a=(window.CAU_ANNOT||{}).entries&&window.CAU_ANNOT.entries[ex.zh];
  if(a)return annotatedHTML(ex,a,lessonId);
  let tree='', stat='';
  if(!window.HSK_D){
    tree='<p class="cau-mute">Đang tải từ điển từ loại để vẽ sơ đồ…</p>';
  }else{
    const a=analyze(ex.zh);
    const root=displayRoot(a.parse);
    if(root){
      tree=drawTree(root,'Sơ đồ ví dụ');
      stat=a.parse.status==='fragment'?`<span class="cau-tag">Cụm từ, không phải câu hoàn chỉnh</span>`:a.parse.status==='full'?`<span class="cau-tag">Công cụ: mức ${esc(a.parse.confidence)}</span>`:`<span class="cau-tag cau-warn-t">Công cụ chỉ phân tích được một phần ví dụ này</span>`;
    }else{
      stat=`<span class="cau-tag cau-warn-t">Công cụ chưa phân tích được ví dụ này</span>`;
    }
  }
  return `<div class="cau-ex"><div class="zh cau-exz">${esc(ex.zh)}</div><div class="cau-mute">${esc(ex.py||'')}</div><div>${esc(ex.vi||'')}</div>${stat}${tree?`<h4>Sơ đồ</h4>${tree}`:''}
  ${ex.src?`<div class="cau-src">Nguồn ví dụ: ${esc(ex.src)}</div>`:''}</div>`;
}
function renderLessonDetail(id){
  ANN_REG={};
  const l=byId(id);
  if(!l)return '<p class="no">Không tìm thấy bài này.</p>';
  const c=window.CAU_LESSONS.chapters.find(x=>x.ids.includes(id));
  const C=(window.CAU_CONTENT||{})[id];
  let body='';
  if(C){
    body+=`<h4>Lý thuyết</h4><ul class="cau-list-ul">${C.theory.map(t=>`<li>${t}</li>`).join('')}</ul>`;
    if(C.terms&&C.terms.length){
      body+=`<h4>Thuật ngữ</h4><div class="cau-tw"><table class="cau-tbl"><thead><tr><th>Tiếng Trung</th><th>Pinyin</th><th>Tiếng Việt</th></tr></thead><tbody>${C.terms.map(t=>`<tr><td class="zh">${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td></tr>`).join('')}</tbody></table></div>`;
    }
    {const AN=(window.CAU_ANNOT||{}).entries||{};let ns=0,nf=0,nn=0;C.examples.forEach(e=>{const x=AN[e.zh];if(!x)nn++;else if(x.lv==='src')ns++;else nf++});
     body+=`<h4>Ví dụ</h4><p class="cau-mute">Mức xác minh các ví dụ của bài: ${ns} có đối chiếu một phần với nguồn, ${nf} tự biên soạn${nn?`, ${nn} chưa có chú giải`:''}. Chưa ví dụ nào được người bản ngữ hay chuyên gia thẩm định.</p>`}
    body+=C.examples.map(e=>exampleHTML(e,id)).join('');
    if(C.exercises&&C.exercises.length){
      body+=`<h4>Bài tập</h4>${C.exercises.map((x,i)=>`<div class="cau-ex"><div>${i+1}. ${x.q}</div><details><summary>Xem đáp án</summary><div>${x.a}</div></details></div>`).join('')}`;
    }
    body+=`<div class="cau-note cau-status"><b>Trạng thái nguồn:</b> ${esc(C.status)}</div>`;
    if(C.refs&&C.refs.length)body+=`<div class="cau-note"><b>Nguồn đã đối chiếu</b><ul class="cau-list-ul">${C.refs.map(r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">${esc(r.n)}</a> — <span class="cau-mute">${esc(r.read)}</span><br>Xác nhận: ${esc(r.ok)}</li>`).join('')}</ul></div>`;
    if(l.zhSrc==='TS')body+=`<div class="cau-note cau-warn">Tên tiếng Trung của bài này do Hanzi AI đặt dựa trên nội dung bài, chưa đối chiếu với tài liệu nguồn.</div>`;
  }else{
    body+=`<div class="cau-note">Nội dung chi tiết của bài này đang được biên soạn. Hiện chỉ có mục tiêu, tiên quyết, nhóm quy tắc và nguồn đã duyệt.</div>`;
  }
  return `<button class="cau-btn ghost" data-back="1">← Danh sách bài</button>
  <div class="cau-det">
    <p class="cau-mute">${esc(c?c.t:'')}</p>
    <h3 class="${l.zh?'zh':''}">Bài ${id}: ${esc(title(l))}</h3>
    <p><b>Mục tiêu:</b> ${esc(l.obj)}</p>
    <p><b>Tiên quyết:</b> ${chipsFor(l.pre)}</p>
    <p><b>Nhóm quy tắc:</b> <code>${esc(l.rule)}</code></p>
    <p><b>Nguồn:</b> ${esc(l.src)}</p>
    ${body}
  </div>`;
}

/* ---------- giao diện: phân tích câu ---------- */
const CONF_TEXT={
  'cao':['cao','Một cách phân tích duy nhất, mọi từ đều có từ loại trong từ điển và không dùng quy tắc phụ trợ.'],
  'trung bình':['trung bình','Có cấu trúc đầy đủ cho toàn câu nhưng còn nhập nhằng hoặc dùng quy tắc phụ trợ. Xem các phương án thay thế.'],
  'thấp':['thấp','Nhiều cách phân tích gần nhau. Hãy đối chiếu với phương án thay thế trước khi tin kết quả.'],
  'không phân tích được':['không phân tích được','Không tìm được cấu trúc khớp quy tắc. Chỉ hiển thị phân đoạn từ.']
};
/* Kết quả phân tích cấu trúc KHÁC với đánh giá câu đúng/sai: hiển thị riêng, kèm căn cứ. */
const CHK_SRC={AUA_MA:'aua',BA_BARE_V:'ba'};
function judgeBox(res){
  const j=res.judge;if(!j)return '';
  const ck=res.checks||[];
  let h=`<div class="cau-note${j.state==='warn'?' cau-warn':''}" id="cauJudge"><b>Kiểm tra ngữ pháp: ${esc(j.title)}.</b> ${esc(j.text)}`;
  if(ck.length)h+=`<ul class="cau-warnlist">${ck.map(c=>`<li><b>${c.level==='warn'?'Cảnh báo':'Lưu ý'}:</b> ${esc(c.text)}<br><span class="cau-mute">Căn cứ: ${esc(c.basis)}</span>${CHK_SRC[c.code]?srcHtml(CHK_SRC[c.code]):(/^(PART_INIT|DUP_FUNC|BA_END)$/.test(c.code)?'<br><span class="cau-mute"><b>Tự xây dựng, chưa xác minh</b> với nguồn ngoài.</span>':'')}</li>`).join('')}</ul>`;
  h+=`<p class="cau-mute">Sơ đồ chỉ cho biết công cụ đọc cấu trúc câu như thế nào. Có sơ đồ không có nghĩa câu đúng; không có sơ đồ không có nghĩa câu sai.</p></div>`;
  return h;
}
/* Ghi chú cho các quy tắc đặc biệt được dùng trong cây (do Hanzi AI soạn, chưa đối chiếu nguồn). */
const RULE_NOTES=[
  [/^双宾语/,'双宾语: động từ nằm trong danh sách đóng do Hanzi AI soạn (给, 教, 送, 告诉, 问, 借, 还, 递, 通知). Công cụ không kiểm tra người/vật có hợp nghĩa hay không.','dbl'],
  [/^是……的/,'是……的: công cụ chọn cách đọc nhấn mạnh khi 的 đứng cuối vế câu và giữa 是 và 的 có một cụm động hoặc một vế chủ–vị. Cùng chuỗi chữ có thể đọc là câu 是 với 的字结构; nếu có cách đọc đó, nó nằm ở mục phương án thay thế.','shide'],
  [/^A(不|没)A/,'A不A: cùng một từ lặp hai bên 不 (hoặc 有没有) được nhận là câu hỏi chính phản; công cụ không liệt kê cách đọc tách rời "A" và "不 A".','aua'],
  [/^联合 đẳng lập \(liệt kê/,'Dấu phẩy được hiểu là dấu liệt kê vì phần sau dấu phẩy là một thành phần đứng riêng giữa hai dấu phẩy (hoặc đến hết câu). Nếu bạn muốn hiểu mỗi đoạn là một vế câu, hãy xem phương án thay thế.','list'],
  [/^动词拷贝/,'动词拷贝: V + tân ngữ, lặp lại V rồi 得 + bổ ngữ. Công cụ nhận khi chữ đầu của vế trước trùng với động từ lặp lại.','verbcopy'],
  [/^主谓谓语/,'主谓谓语: vị ngữ của câu bản thân là một cụm chủ–vị (chủ ngữ nhỏ + vị ngữ nhỏ). Quy tắc có trọng số cao hơn chủ–vị thường nên chỉ được chọn khi cách đọc khác khó hơn.','svpred'],
  [/^可能补语/,'可能补语: V + 不/得 + bổ ngữ kết quả; bổ ngữ phải nằm trong danh sách đóng do Hanzi AI soạn.','pc'],
  [/thời gian/,'Từ chỉ thời gian được đặt trước động từ (sau chủ ngữ hoặc đầu câu).','time'],
  [/^cụm 的 \(mệnh đề định ngữ/,'Mệnh đề định ngữ: một vế chủ–vị + 的 đứng trước danh từ làm định ngữ (定语), danh từ đó là trung tâm ngữ (中心语).','own'],
  [/tồn hiện|着/,'着 / tồn hiện: V + 着 + danh ngữ sau địa điểm được đọc là câu tồn hiện.','own'],
  [/^能愿/,'能愿: động từ năng nguyện (会, 能, 可以, 想, 要, 应该, 愿意, 敢, 可能; danh sách đóng do Hanzi AI soạn) đứng trước động ngữ chính. Khi sau nó là danh sách ngăn bằng dấu phẩy, công cụ ưu tiên đọc động từ năng nguyện bao cả danh sách; cách đọc hẹp hơn nằm ở phương án thay thế.','own'],
  [/từ chưa xác định từ loại đứng sau/,'Từ chưa có từ loại được đặt vào chức năng danh ngữ chỉ vì vị trí (sau số lượng/chỉ định hoặc sau 的). Công cụ không gán từ loại cho từ đó; mức tin cậy luôn là thấp.','own'],
  [/vị ngữ: từ chưa có từ loại/,'Có từ chưa có dữ liệu từ loại. Công cụ chỉ đặt từ đó vào vị trí vị ngữ theo vị trí trong câu, không gán từ loại cho từ; mức tin cậy luôn là thấp.','own']
];
const ST_TXT={ok:'Có nguồn xác nhận',part:'Xác nhận một phần',own:'Tự xây dựng, chưa xác minh'};
function srcHtml(id){
  const S=(window.CAU_RULE_SRC||{})[id]||(window.CAU_RULE_SRC||{}).own;if(!S)return '';
  const links=(S.refs||[]).map(r=>(r.u?`<a href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">${esc(r.n)}</a>`:`${esc(r.n)} <i>(không có đường dẫn đầy đủ)</i>`)+` — ${esc(r.ok)}`).join('<br>');
  return `<br><span class="cau-mute"><b>${esc(ST_TXT[S.st]||'')}</b> (mức đã đọc ghi ở từng nguồn, ngày 2026-12-12).${S.note?' '+esc(S.note):''}</span>${links?`<br><span class="cau-mute">${links}</span>`:''}`;
}
function ruleNotes(root){
  const out=[],seen={};
  (function w(n){if(!n)return;if(n.rel)RULE_NOTES.forEach(([re,t,id])=>{if(re.test(n.rel)&&!seen[t]){seen[t]=1;out.push([t,id])}});(n.kids||[]).forEach(w)})(root);
  return out;
}
function renderAna(){
  let h=`<div class="cau-in"><textarea id="cauIn" class="zh" maxlength="${MAX_LEN}" placeholder="Nhập hoặc dán câu tiếng Trung…" aria-label="Câu tiếng Trung cần phân tích">${esc(st.input)}</textarea>
    <div class="cau-row"><button class="cau-btn" id="cauGo">Phân tích</button><button class="cau-btn ghost" id="cauClr">Xóa</button><span class="cau-mute">${st.input.length}/${MAX_LEN} ký tự</span></div></div>`;
  if(st.pending)h+=`<p class="cau-mute">Đang tải từ điển từ loại (HSK 2.0)…</p>`;
  if(st.error)h+=`<div class="cau-note cau-warn">${esc(st.error)}</div>`;
  const a=st.result;
  if(a&&!st.pending){
    const res=a.parse;
    const [cl,cn]=res.status==='fragment'?['trung bình (cho cụm này)','Đây là '+res.fragment+', không có vị ngữ, nên công cụ không coi là câu hoàn chỉnh. Mức tin cậy chỉ nói về cấu trúc của cụm.']:res.status==='partial'?['thấp','Chỉ phân tích được một phần câu. Các đoạn còn lại để chưa phân tích, không đoán.']:(CONF_TEXT[res.confidence]||CONF_TEXT['không phân tích được']);
    h+=`<div class="cr-two"><div class="cau-note"><b>Mức tin cậy: ${esc(cl)}.</b> ${esc(cn)}${res.reason&&res.status!=='fragment'?' '+esc(res.reason):''}</div>${judgeBox(res)}</div>`;
    h+=crResult(a);
  }
  const hist=getHist();
  if(hist.length){
    h+=`<h4>Lịch sử gần đây</h4><div class="cau-hist">${hist.map(x=>`<button class="cau-chip zh" data-hist="${esc(x.s)}">${esc(x.s.length>24?x.s.slice(0,23)+'…':x.s)}</button>`).join('')}</div>`;
  }
  return h;
}
/* ---------- kết quả phân tích: câu tô màu + sơ đồ cây dọc + giải thích (dựng từ chính cây của bộ phân tích) ---------- */
const CR_LEG={k1:'主语 Chủ ngữ',k2:'谓语 Vị ngữ',k3:'宾语 Tân ngữ',k4:'状语 Trạng ngữ',k5:'定语 Định ngữ',k6:'补语 Bổ ngữ'};
function crTree(root,counter){
  const go=n=>{
    if(isLeaf(n)){const i=counter.i++,r=sxRole(n),un=r.t==='Chưa phân tích';
      return `<li><button type="button" class="crl ${r.k}${un?' un':''}" data-i="${i}"><b class="zh">${esc(n.zh)}</b><span class="p">${esc(pyShow(n))}</span><span class="r">${esc(r.t)}</span></button></li>`}
    return `<li><div class="crg"><b>${esc(nodeLabel(n))}</b>${n.fn?`<span>${esc(shortFn(n.fn))}</span>`:''}</div><ul>${n.kids.map(go).join('')}</ul></li>`;
  };
  return `<ul class="crt">${go(root)}</ul>`;
}
function crResult(a){
  const res=a.parse,root=displayRoot(res);
  const detail=(title,body,open)=>`<details${open?' open':''}><summary>${title}</summary><div class="dbody">${body}</div></details>`;
  let h='';
  if(!root){
    h+=`<div class="cau-note cau-warn">Không vẽ được cây cho câu này, nên chưa tô màu và không có sơ đồ. Bạn vẫn xem được phân đoạn từ và từ loại bên dưới.</div>`;
    h+=`<section class="cr-card"><h4>Phân đoạn từ và từ loại</h4>${segTable(a)}</section>`;
    return h;
  }
  const leaves=sxLeaves(root),roles=leaves.map(l=>sxRole(l.n));
  const present=['k1','k2','k3','k4','k5','k6'].filter(k=>roles.some(r=>r.k===k));
  /* nhóm theo các nhánh cấp 1 của cây (nhãn lấy từ chính cây, không tự đặt) */
  let groups;
  if(!isLeaf(root)&&root.kids.length>1&&root.kids.some(k=>!isLeaf(k))){groups=[];let at=0;root.kids.forEach(k=>{const c=sxLeaves(k).length;groups.push({lab:isLeaf(k)?'':nodeLabel(k),from:at,to:at+c});at+=c})}
  else groups=[{lab:'',from:0,to:leaves.length}];
  const word=i=>{const l=leaves[i],r=roles[i],un=r.t==='Chưa phân tích';return `<button type="button" class="crw ${r.k}${un?' un':''}" data-i="${i}"><b class="zh">${esc(l.n.zh)}</b><span class="p">${esc(pyShow(l.n))}</span><span class="r">${esc(r.t)}</span></button>`};
  h+=`<section class="cr-card"><h4>Câu đã tô màu <small>bấm một từ để xem ở cả câu và sơ đồ</small></h4>`;
  if(present.length)h+=`<div class="cr-leg">${present.map(k=>`<span class="cr-lg ${k}">${CR_LEG[k]}</span>`).join('')}</div>`;
  h+=`<div class="crw-rows">${groups.map(g=>`<div class="crw-g">${g.lab?`<div class="crw-lab">${esc(g.lab)}</div>`:''}<div class="crw-w">${leaves.slice(g.from,g.to).map((_,j)=>word(g.from+j)).join('')}</div></div>`).join('')}</div>`;
  h+=`<p class="cau-mute cr-hint">Màu thể hiện chức năng trong câu mà công cụ đọc được; từ không có chức năng rõ hoặc chưa phân tích để màu xám.</p></section>`;
  const fm=[];roles.forEach(r=>{if(r.k!=='k0'&&(!fm.length||fm[fm.length-1].t!==r.t))fm.push(r)});
  h+=`<section class="cr-card"><h4>Sơ đồ cây <small>từ cả câu xuống từng cụm nhỏ</small></h4><div class="crt-scroll">${crTree(root,{i:0})}</div>`;
  if(fm.length>=2)h+=`<div class="cr-fm">${fm.map(r=>`<span class="cr-lg ${r.k}">${esc(r.t)}</span>`).join('<i>+</i>')}</div>`;
  h+=`<p class="cau-mute cr-hint">Sơ đồ có thể rộng hơn màn hình: kéo hoặc vuốt ngang trong khung. Nút nét đứt là cụm; hộp có chữ Hán là từ.</p></section>`;
  /* giải thích */
  const acc=[];
  const z=a.text;
  if(fm.length>=2)acc.push(detail('🧭 Trật tự từ',`<p>Thứ tự các thành phần công cụ đọc được trong câu này: <b>${fm.map(r=>esc(r.t)).join(' + ')}</b>. Trong tiếng Trung, trật tự từ quyết định vai trò của từ: trạng ngữ đứng trước động từ, tân ngữ và bổ ngữ đứng sau.</p>`,true));
  const parts=[['的','định ngữ','giữa định ngữ và danh từ trung tâm','漂亮的花'],['地','trạng ngữ','sau trạng ngữ, trước động từ hoặc tính từ','认真地学习'],['得','bổ ngữ','sau động từ hoặc tính từ, dẫn bổ ngữ','学得很好']].filter(x=>z.indexOf(x[0])>=0);
  if(parts.length)acc.push(detail(`🔗 Trợ từ ${parts.map(x=>x[0]).join(' · ')}`,`<table><tr><th>Từ</th><th>Dấu hiệu của</th><th>Đứng ở</th><th>Ví dụ</th></tr>${parts.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[2]}</td><td class="zh">${x[3]}</td></tr>`).join('')}</table><p class="cau-mute">Bảng giải thích chung về chức năng của từng chữ; không khẳng định công cụ đã nhận đúng chữ đó trong câu này.</p>`));
  if(res.status==='full'||res.status==='fragment'){
    const rn=ruleNotes(res.best);
    if(rn.length)acc.push(detail(`🧩 Quy tắc đặc biệt đã dùng (${rn.length})`,`<ul class="cau-warnlist">${rn.map(([t,id])=>`<li>${esc(t)}${srcHtml(id)}</li>`).join('')}</ul>`));
    const notes=branchNotes(res.best);
    if(notes.length)acc.push(detail(`🌿 Giải thích từng nhánh (${notes.length})`,`<ul class="cau-warnlist">${notes.map(n=>`<li><span class="zh">${esc(n.zh)}</span> — ${esc(n.rel)}: ${n.kids.map(k=>`<span class="zh">${esc(k.zh)}</span>${k.fn?' ('+esc(k.fn)+')':''}`).join(' + ')}</li>`).join('')}</ul>`));
  }
  if(res.alternatives&&res.alternatives.length)acc.push(detail(`🔀 Phương án thay thế (${res.alternatives.length})`,`<ul class="cau-warnlist">${res.alternatives.map((x,i)=>`<li><code>${esc(x)}</code><br><span class="cau-mute">${esc(diffText(res.best,(res.alternativeNodes||[])[i]))}</span></li>`).join('')}</ul>`));
  if(res.unparsed&&res.unparsed.length)acc.push(detail('❔ Phần chưa phân tích được',`<ul class="cau-warnlist">${res.unparsed.map(u=>`<li class="zh">${esc(u.zh)}</li>`).join('')}</ul>`));
  acc.push(detail('📝 Bản dịch toàn câu','<p class="cau-mute">Chưa có bản dịch toàn câu đã kiểm chứng. Nghĩa từng từ không được ghép thành bản dịch câu.</p>'));
  acc.push(detail('⚠️ Lưu ý để tránh nhầm',`<ul class="cau-warnlist"><li>Phân đoạn theo từ điển, có thể sai ở chỗ nhập nhằng.</li><li>Bộ quy tắc còn giới hạn. Phần không có quy tắc phù hợp được hiển thị là "chưa phân tích được", không đoán cấu trúc. Công cụ <b>phân tích cấu trúc, không phán đoán câu đúng hay sai</b>: một câu sai vẫn có thể được vẽ cây nếu khớp quy tắc, và một câu đúng vẫn có thể không có cây. Chỉ khi có quy tắc cụ thể bị vi phạm mới có cảnh báo riêng, kèm căn cứ.</li>${a.unknown.length?`<li>${a.unknown.length} chữ/chuỗi chữ chưa có trong từ điển: ${esc([...new Set(a.unknown)].join(' '))}</li>`:''}</ul>`));
  h+=`<section class="cr-card"><h4>Giải thích <small>chạm một từ để mở thẻ</small></h4><div class="cr-ex"><div class="cr-slot"><div class="cr-empty"><img src="assets/grammar/pandas-256/panda-reading.png" alt="" width="88" height="88"><p>Bấm vào một từ trong câu hoặc trong sơ đồ để xem nghĩa, từ loại và vai trò của từ đó.</p></div></div><div class="cr-acc">${acc.join('')}</div></div>`;
  h+=`<details class="cr-seg"><summary>📖 Phân đoạn từ và từ loại</summary><div class="dbody">${segTable(a)}</div></details>`;
  h+=`<p class="cr-draft">Phân tích do công cụ của Hanzi AI tạo theo quy tắc, chưa có giáo viên hoặc người bản ngữ duyệt. Dùng để tham khảo, không phải đáp án chuẩn.</p></section>`;
  st.crCtx={leaves,roles};
  return h;
}
/* Từ loại hiển thị bằng tên tiếng Việt. Ý nghĩa mã lấy từ chính tiêu đề cau-pos-closed.js / cau-pos-ud.js (UD: NOUN, PROPN, VERB+AUX, ADJ, ADV). */
const POS_VI={n:'Danh từ',nz:'Danh từ riêng',v:'Động từ',a:'Tính từ',d:'Phó từ',r:'Đại từ',m:'Số từ',q:'Lượng từ',p:'Giới từ',c:'Liên từ',f:'Phương vị từ',t:'Từ chỉ thời gian',u:'Trợ từ',y:'Trợ từ ngữ khí'};
const POS_CLS={n:'n',nz:'n',v:'v',a:'a',d:'d',r:'r',m:'m',q:'m',p:'p',c:'p',f:'t',t:'t',u:'u',y:'u'};
function posChip(c,ref){
  const nm=POS_VI[c];if(!nm)return '';   // mã lạ: không hiển thị, không đoán
  const tt=ref?'Tham khảo – chưa đối chiếu: bảng từ đóng do Hanzi AI tự soạn':'Nguồn: UD Chinese-GSDSimp (CC BY-SA 4.0), nhãn gộp thô';
  return `<span class="cau-pc cau-pc-${POS_CLS[c]}${ref?' cau-pc-ref':''}" title="${tt}">${nm}${ref?'<sup aria-hidden="true">†</sup><span class="cau-sr"> (tham khảo, chưa đối chiếu)</span>':''}</span>`;
}
function posChips(ud,tbl){return '<span class="cau-pcs">'+ud.map(c=>posChip(c,false)).join('')+tbl.map(c=>posChip(c,true)).join('')+'</span>'}
function segTable(a){
  if(!a.toks.length)return '<p class="cau-mute">Không có chữ Hán.</p>';
  const body=a.toks.map((t,i)=>{
    if(t.unknown)return `<tr class="cau-unk"><td class="zh">${esc(t.w)}</td><td colspan="4" class="cau-mute">Chưa có trong từ điển. Chưa xác định từ loại.</td></tr>`;
    const ps=posSrc(t.w);let tbl=ps.tbl,ud=ps.ud;
    // Lượng từ đứng ngay sau số từ/đại từ chỉ định (一个, 这本): chỉ là lượng từ trong câu này, bỏ nhãn danh từ của kho UD
    const pv=i>0?a.toks[i-1]:null;
    if(tbl.indexOf('q')>=0&&pv&&!pv.unknown&&(pv.num||posSrc(pv.w).tbl.some(c=>c==='m')||'这那哪每几'.indexOf(pv.w)>=0&&pv.w.length===1))ud=ud.filter(c=>c!=='n'&&c!=='nz');
    let posCell;
    if(t.derived){const cs=(t.codes||[]).filter(c=>POS_VI[c]);posCell=cs.length?`<span class="cau-pcs" title="Từ ghép/biến thể: lấy từ loại của từ gốc">${cs.map(c=>posChip(c,false)).join('')}</span>`:'<span class="cau-mute">Chưa xác định từ loại</span>'}
    else if(tbl.length||ud.length)posCell=posChips(ud,tbl);
    else if(t.cats&&t.cats.length)posCell=`<span class="cau-pcs"><span class="cau-pc cau-pc-ref cau-pc-x" title="Tham khảo – chưa đối chiếu: bảng nội bộ do Hanzi AI soạn">${esc(catLabel(t.cats[0].c))}<sup aria-hidden="true">†</sup><span class="cau-sr"> (tham khảo, chưa đối chiếu)</span></span></span>`;
    else posCell='<span class="cau-mute">Chưa xác định từ loại</span>';
    return `<tr><td class="zh">${esc(t.w)}</td><td>${esc(t.py)}</td><td>${posCell}</td><td>${t.vi?esc(t.vi):'<span class="cau-mute">—</span>'}</td><td>${esc(t.e||'')}</td></tr>`;
  }).join('');
  return `<div class="cau-tw"><table class="cau-tbl"><thead><tr><th>Từ</th><th>Pinyin</th><th>Từ loại</th><th>Nghĩa tiếng Việt</th><th>Nghĩa tiếng Anh (từ điển)</th></tr></thead><tbody>${body}</tbody></table></div>
<div class="cau-pnote"><b>Chú giải</b><ul>
<li><b>Từ loại</b> là phân loại của bản thân từ (danh từ, động từ, tính từ…). <b>Chức năng ngữ pháp</b> (chủ ngữ, vị ngữ, tân ngữ…) là vai trò của từ trong câu, nằm ở sơ đồ phía trên. Hai khái niệm này khác nhau.</li>
<li>Một từ có thể mang nhiều từ loại; nhãn thay đổi theo cách dùng và ngữ cảnh.</li>
<li><b>Nguồn:</b> nhãn viền liền lấy từ treebank UD Chinese-GSDSimp (CC BY-SA 4.0), chỉ khi có đủ bằng chứng trong kho. Nhãn viền nét đứt có dấu † là <b>tham khảo – chưa đối chiếu</b>: bảng từ đóng do Hanzi AI tự soạn. Từ không có trong hai nguồn hiển thị “Chưa xác định từ loại”, app không đoán.</li></ul></div>`;
}

/* ---------- điều khiển ---------- */
function renderLessons(){
  if(st.lessonId){setLast(st.lessonId);return renderLessonDetail(st.lessonId)}
  return renderLessonList();
}
function paint(){
  if(!st.host)return;
  const area=st.host.querySelector('#cauArea');
  st.host.querySelectorAll('.cau-area-tabs button').forEach(b=>{const on=b.dataset.a===st.area;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))});
  area.innerHTML=st.area==='lesson'?renderLessons():renderAna();
  const det=area.querySelector('.cau-det');   /* trang bài: mỗi mục h4 thành một mảnh có nhãn dán (chỉ đổi cách hiển thị) */
  if(det){let cur=null;[...det.children].forEach(k=>{if(k.tagName==='H4'){cur=document.createElement('section');cur.className='fx-sec';k.before(cur);cur.append(k)}else if(cur)cur.append(k)})}
  bind();
}
/* Mở bài; nếu từ điển từ loại chưa nạp thì nạp rồi vẽ lại sơ đồ ví dụ. */
function openLesson(id){st.lessonId=id;paint();if(!window.HSK_D)loadPOS().then(()=>paint())}
function runAnalyze(){
  const ta=st.host.querySelector('#cauIn');
  const text=(ta?ta.value:st.input).trim();
  st.input=text; st.error=''; st.result=null;
  if(!text){st.error='Hãy nhập một câu tiếng Trung.';paint();return}
  if(!HAN.test(text)){st.error='Câu nhập vào không có chữ Hán.';paint();return}
  st.pending=true; paint();
  loadPOS().then(ok=>{
    st.pending=false;
    if(!ok)st.error='Không tải được từ điển từ loại (hsk-detail.js). Câu sẽ không được phân tích cú pháp.';
    st.result=analyze(text);
    pushHist(text);
    paint();
  });
}
function bind(){
  const root=st.host;
  root.querySelectorAll('.cau-area-tabs button').forEach(b=>b.onclick=()=>{st.area=b.dataset.a;paint()});
  root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.open));
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.go));
  root.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{st.lessonId=null;paint()});
  const go=root.querySelector('#cauGo'); if(go)go.onclick=runAnalyze;
  const clr=root.querySelector('#cauClr'); if(clr)clr.onclick=()=>{st.input='';st.result=null;st.error='';paint()};
  const ta=root.querySelector('#cauIn'); if(ta)ta.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')runAnalyze()};
  root.querySelectorAll('.cau-ann[data-ak]').forEach(box=>{
    const a=ANN_REG[box.dataset.ak];if(!a)return;
    const idx={};annNodes(a.tree).forEach(({n})=>{idx[n.id]=n});
    const info=root.querySelector('#ni-'+box.dataset.ak);
    const pick=g=>{const n=idx[g.getAttribute('data-nid')];if(!n||!info)return;
      box.querySelectorAll('.cau-sel').forEach(r=>r.classList.remove('cau-sel'));
      const r=g.querySelector('rect');if(r)r.classList.add('cau-sel');info.innerHTML=annInfo(n)};
    box.querySelectorAll('g[data-nid]').forEach(g=>{g.onclick=()=>pick(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g)}}});
  });
  const ctx=st.crCtx,slot=root.querySelector('.cr-slot');
  if(ctx&&slot&&st.result){
    const els=root.querySelectorAll('.crw,.crl');
    const pick=i=>{els.forEach(e=>e.classList.toggle('sel',+e.dataset.i===i));
      slot.innerHTML=sxInfo(ctx.leaves[i],ctx.roles[i]).replace(/class="lg /g,'class="cr-lg ').replace('class="sx-info"','class="cr-info"');
      const sel=root.querySelector('.crl.sel');if(sel&&sel.scrollIntoView)sel.scrollIntoView({block:'nearest',inline:'center'})};
    els.forEach(e=>e.addEventListener('click',()=>pick(+e.dataset.i)));
  }
  root.querySelectorAll('[data-hist]').forEach(b=>b.onclick=()=>{st.input=b.dataset.hist;st.result=null;st.error='';runAnalyze()});
}

function mount(host){
  st.host=host;
  if(!host.querySelector('#cauArea')){
    host.innerHTML=`<div class="cau-wrap"><div class="cau-area-tabs" role="tablist"><button role="tab" data-a="lesson">Bài học</button><button role="tab" data-a="ana">Phân tích câu</button></div><div id="cauArea"></div></div>`;
  }
  host.hidden=false;
  paint();
  if(st.lessonId&&!window.HSK_D)loadPOS().then(()=>paint());
}

/* ---------- phân tích cấu trúc câu nhúng trong từng câu của Luyện dịch ---------- */
/* Định nghĩa phổ thông của từng thành phần (kiến thức ngữ pháp cơ bản, không phải kết luận về câu cụ thể). */
const SX_DEF={k1:'Chủ ngữ là người hoặc vật mà câu nói tới, thường đứng đầu câu, trước vị ngữ.',k2:'Vị ngữ nói về chủ ngữ: hành động, trạng thái hay tính chất. Động từ trung tâm là động từ chính của vị ngữ.',k3:'Tân ngữ thường đứng sau động từ, là đối tượng mà hành động hướng tới.',k4:'Trạng ngữ đứng trước động từ hoặc tính từ, cho biết thời gian, nơi chốn, cách thức, mức độ…',k5:'Định ngữ đứng trước danh từ để bổ nghĩa cho nó; thường nối với trung tâm ngữ bằng 的.',k6:'Bổ ngữ đứng sau động từ hoặc tính từ, bổ sung kết quả, mức độ, xu hướng hay số lượng; hay dẫn bằng 得.',k0:''};
function sxRole(n){
  const f=String(n.fn||'').toLowerCase();
  if(n.unparsed||n.c==='X')return {k:'k0',t:'Chưa phân tích'};
  const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
  const lab=cap(String(n.fn||'').replace(/\s*\(.*$/,'').trim());
  if(/giới từ/.test(f))return {k:'k0',t:lab};
  if(/chủ ngữ/.test(f))return {k:'k1',t:lab};
  if(/tân ngữ/.test(f))return {k:'k3',t:lab};
  if(/trạng ngữ/.test(f))return {k:'k4',t:lab};
  if(/định ngữ/.test(f))return {k:'k5',t:lab};
  if(/bổ ngữ/.test(f))return {k:'k6',t:lab};
  if(/vị ngữ|trung tâm/.test(f))return {k:'k2',t:lab};
  return {k:'k0',t:lab||catLabel(n.c||'X')};
}
function sxLeaves(root){const out=[];(function go(n,anc){if(isLeaf(n)){out.push({n,anc});return}n.kids.forEach(k=>go(k,anc.concat([n])))})(root,[]);return out}
function sxHead(lf,role){
  if(role.k!=='k4'&&role.k!=='k5'&&role.k!=='k6')return '';
  let ch=lf.n;
  for(let i=lf.anc.length-1;i>=0;i--){const A=lf.anc[i];const sib=A.kids.find(k=>k!==ch&&/trung tâm|vị ngữ/i.test(k.fn||''));if(sib)return zhOf(sib);ch=A}
  return '';
}
function sxWhy(lf,role){
  let h='';
  if(SX_DEF[role.k])h+=esc(SX_DEF[role.k]);
  const A=lf.anc.slice().reverse().find(a=>a.rel);
  if(A)h+=(h?' ':'')+'Công cụ xếp từ này vào vị trí đó theo quy tắc “'+esc(shortRel(A.rel))+'” (quy tắc do Hanzi AI soạn, chưa có người bản ngữ duyệt).';
  const z=lf.n.zh||'';
  if(/[的地得]$/.test(z)&&z.length>1)h+=' Chữ '+esc(z.slice(-1))+' đóng vai '+({'的':'dấu hiệu định ngữ','地':'dấu hiệu trạng ngữ','得':'chữ dẫn bổ ngữ'})[z.slice(-1)]+'.';
  return h;
}
function sxInfo(lf,role){
  const w=lf.n.zh,L=lex().get(w),ps=posSrc(w);
  const vi=viOf(w),en=(L&&L.e)||lf.n.e||'';
  const head=sxHead(lf,role);
  let pos='';
  if(ps.tbl.length||ps.ud.length)pos=posChips(ps.ud,ps.tbl);else pos='<span class="cau-mute">Chưa xác định từ loại</span>';
  return `<div class="sx-info" role="status"><div class="hd"><span class="z zh">${esc(w)}</span><span class="p">${esc(pyShow(lf.n))}</span><span class="lg ${role.k}">${esc(role.t||'Thành phần')}</span></div>
<dl><dt>Nghĩa</dt><dd>${vi?esc(vi):(en?esc(en)+' <span class="cau-mute">(EN)</span>':'<span class="cau-mute">Chưa có nghĩa trong từ điển</span>')}</dd>
<dt>Từ loại</dt><dd>${pos}</dd>
<dt>Chức năng</dt><dd>${esc(role.t||'Chưa xác định')}</dd>${head?`<dt>Bổ nghĩa cho</dt><dd><span class="zh">${esc(head)}</span></dd>`:''}</dl>
${sxWhy(lf,role)?`<div class="why"><b>Vì sao?</b> ${sxWhy(lf,role)}</div>`:''}</div>`;
}
function sxTree(root,leaves){
  let i=0;
  const go=n=>{
    if(isLeaf(n)){const idx=i++,r=sxRole(n);return `<button type="button" class="tn lf ${r.k}" data-i="${idx}"><b class="zh">${esc(n.zh)}</b><span>${esc(r.t||'')}</span></button>`}
    const lab=nodeLabel(n);
    return `<div class="tg"><div class="tn nd">${esc(lab)}${n.fn?` <span class="cau-mute">· ${esc(shortFn(n.fn))}</span>`:''}</div><div class="tb">${n.kids.map(go).join('')}</div></div>`;
  };
  return `<div class="sx-tree">${go(root)}</div>`;
}
function sxSections(a,root){
  const res=a.parse,leaves=sxLeaves(root),roles=leaves.map(l=>sxRole(l.n));
  const present=['k1','k2','k3','k4','k5','k6'].filter(k=>roles.some(r=>r.k===k));
  const LEG={k1:'主语 Chủ ngữ',k2:'谓语 Vị ngữ',k3:'宾语 Tân ngữ',k4:'状语 Trạng ngữ',k5:'定语 Định ngữ',k6:'补语 Bổ ngữ'};
  const conf=res.confidence||'';
  let h=`<div class="sec"><h4>B · Thành phần câu</h4>`;
  if(present.length)h+=`<div class="leg">${present.map(k=>`<span class="lg ${k}">${LEG[k]}</span>`).join('')}</div>`;
  h+=`<div class="words">${leaves.map((l,i)=>{const r=roles[i],un=r.t==='Chưa phân tích';return `<button type="button" class="w ${r.k}${un?' un':''}" data-i="${i}"><span class="z zh">${esc(l.n.zh)}</span><span class="p">${esc(pyShow(l.n))}</span><span class="r">${esc(r.t)}</span></button>`}).join('')}</div>
<div class="sx-hint cau-mute">Nhấn vào một từ để xem giải thích.</div><div class="sx-slot"></div></div>`;
  h+=`<div class="sec"><h4>C · Sơ đồ cấu trúc</h4>${sxTree(root,leaves)}`;
  const seq=roles.filter(r=>r.k!=='k0').map(r=>r);const fm=[];roles.forEach(r=>{if(r.k!=='k0'&&(!fm.length||fm[fm.length-1].t!==r.t))fm.push(r)});
  if(fm.length>=2)h+=`<div class="fm">${fm.map(r=>`<span class="${r.k}">${esc(r.t)}</span>`).join('<i>+</i>')}</div>`;
  h+=`</div><div class="sec"><h4>D · Giải thích ngữ pháp</h4>`;
  const z=a.text;
  if(fm.length>=2)h+=`<details open><summary>🧭 Trật tự từ</summary><div class="dbody"><p>Thứ tự các thành phần công cụ đọc được trong câu này: <b>${fm.map(r=>esc(r.t)).join(' + ')}</b>. Trong tiếng Trung, trật tự từ quyết định vai trò của từ: trạng ngữ đứng trước động từ, tân ngữ và bổ ngữ đứng sau.</p></div></details>`;
  const parts=[['的','định ngữ','giữa định ngữ và danh từ trung tâm','漂亮的花'],['地','trạng ngữ','sau trạng ngữ, trước động từ hoặc tính từ','认真地学习'],['得','bổ ngữ','sau động từ hoặc tính từ, dẫn bổ ngữ','学得很好']].filter(x=>z.indexOf(x[0])>=0);
  if(parts.length)h+=`<details><summary>🔗 Trợ từ ${parts.map(x=>x[0]).join(' · ')}</summary><div class="dbody"><table><tr><th>Từ</th><th>Dấu hiệu của</th><th>Đứng ở</th><th>Ví dụ</th></tr>${parts.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[2]}</td><td class="zh">${x[3]}</td></tr>`).join('')}</table><p class="cau-mute">Bảng giải thích chung về chức năng của từng chữ; không khẳng định công cụ đã nhận đúng chữ đó trong câu này.</p></div></details>`;
  const notes=ruleNotes(root);
  if(notes.length)h+=`<details><summary>🧩 Quy tắc đặc biệt được dùng (${notes.length})</summary><div class="dbody"><ul class="cau-warnlist">${notes.map(n=>`<li>${esc(n[0])}</li>`).join('')}</ul></div></details>`;
  h+=`<details><summary>📖 Phân đoạn từ và từ loại</summary><div class="dbody">${segTable(a)}</div></details>`;
  const lim=[];if(res.status==='partial')lim.push('Công cụ chỉ phân tích được một phần câu; phần còn lại hiện là “chưa phân tích”.');
  (res.checks||[]).forEach(c=>lim.push(c.text));
  if(a.unknown.length)lim.push(a.unknown.length+' chữ/chuỗi chưa có trong từ điển: '+a.unknown.join(', ')+'.');
  h+=`<details><summary>⚠️ Lưu ý để tránh nhầm</summary><div class="dbody"><ul class="cau-warnlist">${lim.map(t=>`<li>${esc(t)}</li>`).join('')}<li>Phân đoạn theo từ điển nên có thể sai ở chỗ nhập nhằng. Công cụ chỉ cho biết cách nó đọc cấu trúc câu, không phán đoán câu đúng hay sai.</li></ul></div></details></div>`;
  return {html:h,leaves,roles,conf};
}
function sxPanel(a){
  const root=displayRoot(a.parse);
  if(!root)return `<div class="sec"><p class="cau-mute">Công cụ chưa phân tích được cấu trúc câu này, nên không vẽ sơ đồ. Bạn vẫn xem được phân đoạn từ và từ loại bên dưới.</p></div><div class="sec"><div class="dbody">${segTable(a)}</div></div>`;
  return sxSections(a,root);
}
function mountSentence(host,o){
  if(!host||host.__sx)return;host.__sx=1;
  const zh=String(o.zh||'').trim();if(!zh||!HAN.test(zh))return;
  host.classList.add('cau-scope');
  host.innerHTML=`<div class="px"><button class="bar" type="button" aria-expanded="false"><img src="assets/grammar/pandas-256/panda-thinking.png" alt="" width="40" height="40"><span><b>🔎 Phân tích cấu trúc câu</b><small>Xem từng thành phần làm nhiệm vụ gì</small></span><span class="chev" aria-hidden="true">▾</span></button><div class="panel" hidden></div></div>`;
  const bar=host.querySelector('.bar'),panel=host.querySelector('.panel');let built=false,data=null;
  const build=()=>{
    panel.innerHTML='<p class="cau-mute">Đang phân tích…</p>';
    const ready=window.HSK_D?Promise.resolve(true):loadPOS();
    ready.then(()=>{
      const a=analyze(zh),r=sxPanel(a);
      const root=displayRoot(a.parse);
      const head=`<div class="sec"><h4>A · Câu cần phân tích</h4><p class="zh sx-zh">${esc(zh)}</p>${o.py?`<p class="py">${esc(o.py)}</p>`:''}${o.vi?`<p class="vi">${esc(o.vi)}</p>`:''}<span class="tag">Phân tích tự động theo quy tắc</span>${root&&a.parse.confidence?`<span class="tag">Độ tin cậy: ${esc(a.parse.confidence)}</span>`:''}<span class="tag">Tham khảo – chưa duyệt</span></div>`;
      panel.innerHTML=head+(r.html||r)+`<div class="draft">Phân tích do công cụ của Hanzi AI tạo theo quy tắc, chưa có giáo viên hoặc người bản ngữ duyệt. Dùng để tham khảo, không phải đáp án chuẩn.</div>`;
      if(r.leaves){
        const slot=panel.querySelector('.sx-slot');
        const pick=i=>{
          panel.querySelectorAll('.w,.tn.lf').forEach(e=>e.classList.toggle('sel',+e.dataset.i===i));
          slot.innerHTML=sxInfo(r.leaves[i],r.roles[i]);
          const h=panel.querySelector('.sx-hint');if(h)h.hidden=true;
        };
        panel.querySelectorAll('.w,.tn.lf').forEach(e=>e.addEventListener('click',()=>pick(+e.dataset.i)));
      }
    });
  };
  bar.addEventListener('click',()=>{
    const open=panel.hidden;panel.hidden=!open;bar.setAttribute('aria-expanded',String(open));
    bar.querySelector('.chev').textContent=open?'▴':'▾';
    if(open&&!built){built=true;build()}
  });
}

window.CAU=Object.assign(window.CAU||{},{mountSentence,_posSrc:posSrc,mount, _seg:seg, _analyze:analyze, _lex:lex, _lessons:allLessons, _drawTree:drawTree, _displayRoot:displayRoot, _posOf:posOf});
})();
