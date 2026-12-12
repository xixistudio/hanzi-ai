/* Học chữ Hán – Chiết tự: bộ máy giáo trình 32 bài (hiển thị, sinh bài tập từ dữ liệu có sẵn, lưu tiến độ localStorage).
   Đọc: HZ_UNI (Unihan), HZ_MMAH (LGPL v3), HZ_HV (Thiều Chửu CC0), hz-data.js (cách đọc), HZ_LIUSHU, HSK (hsk-data.js, giấy phép chưa xác minh).
   Chuyên đề bổ trợ “Họ chữ cùng thanh phù” nằm ở hz-cur-family.js + hz-phonetic.js (nạp khi bấm nút chuyên đề). Không ghi vào bất kỳ dữ liệu nào. Không dùng hsk-vi.js, hz-ids.js, dữ liệu nét Arphic. Không gọi mạng. */
(function(){
'use strict';
const KEY='hanziai.hz.cur1';
const C=window.HZ_CUR;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D={Z:{},M:{},U:{},HV:{},L:{},H:{}};
function loadData(){D={Z:(window.HZ&&window.HZ.c)||{},M:window.HZ_MMAH||{},U:window.HZ_UNI||{},HV:window.HZ_HV||{},L:window.HZ_LIUSHU||{},H:window.HSK||{}};P={}}
let P={};
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const strip=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const kang=i=>String.fromCodePoint(0x2F00+i-1).normalize('NFKC');
const VAR={'亻':['人'],'扌':['手'],'讠':['言'],'阝':['邑','阜'],'刂':['刀'],'艹':['艸'],'辶':['辵'],'门':['門'],'氵':['水'],'纟':['糸'],'钅':['金'],'饣':['食'],'忄':['心'],'灬':['火'],'犭':['犬'],'礻':['示'],'衤':['衣'],'页':['頁'],'贝':['貝'],'车':['車'],'鱼':['魚'],'马':['馬'],'见':['見'],'月':['肉','月'],'攵':['攴'],'罒':['网'],'牜':['牛']};
const AR={'⿰':2,'⿱':2,'⿴':2,'⿵':2,'⿶':2,'⿷':2,'⿸':2,'⿹':2,'⿺':2,'⿻':2,'⿲':3,'⿳':3};
function parse(s){const a=[...s];let i=0;function node(){const c=a[i++];if(c===undefined)return null;if(AR[c]){const k=[];for(let j=0;j<AR[c];j++){const n=node();if(n==null)return null;k.push(n)}return{op:c,kids:k}}return c}
  const t=node();return(t!=null&&i===a.length)?t:null}
const leaves=t=>typeof t==='string'?[t]:t.kids.flatMap(leaves);
const treeTxt=(t,d)=>{d=d||0;return typeof t==='string'?'  '.repeat(d)+t:'  '.repeat(d)+t.op+'\n'+t.kids.map(k=>treeTxt(k,d+1)).join('\n')};
const isHan=c=>/^\p{Script=Han}$/u.test(c);

/* ---------- dữ liệu dẫn xuất ---------- */
function hskSingles(lo,hi){const out=[];for(let l=lo;l<=hi;l++)for(const e of (D.H[String(l)]||[])){if([...e[0]].length===1&&isHan(e[0]))out.push(e[0])}return uniq(out)}
function py(ch){return(D.Z[ch]||{}).p||[]}
function hv(ch){return D.HV[ch]||[]}
function ts(ch){return(D.U[ch]||{}).ts}
function kOf(ch){const u=D.U[ch];return u&&u.rs?kang(u.rs[0]):null}
function radOK(ch){const m=D.M[ch],u=D.U[ch],z=D.Z[ch];if(!m||!m.rad||!m.ids||!u||!u.rs||!z)return false;const K=kang(u.rs[0]),R=m.rad;if(z.r&&z.r!==R)return false;return R===K||(VAR[R]||[]).includes(K)}
function residOK(ch){const u=D.U[ch],m=D.M[ch],r=m&&D.U[m.rad];return !!(u&&u.rs&&u.ts!=null&&r&&r.ts!=null&&u.ts-r.ts===u.rs[1])}
function radpos(ch){const m=D.M[ch];if(!m||!m.ids||!m.rad)return null;const t=parse(m.ids);if(!t||typeof t==='string')return null;const R=m.rad,i=t.kids.findIndex(k=>k===R);if(i<0)return null;
  if(t.op==='⿰'||t.op==='⿲')return i===0?'Bên trái':(i===t.kids.length-1?'Bên phải':null);
  if(t.op==='⿱'||t.op==='⿳')return i===0?'Phía trên':(i===t.kids.length-1?'Phía dưới':null);
  if(t.op==='⿴')return i===0?'Bao toàn phần':null;
  if('⿵⿶⿷⿸⿹⿺'.includes(t.op))return i===0?'Bao nửa':null;return null}
function phA(ch){const m=D.M[ch],z=D.Z[ch];const et=m&&m.et;
  if(!et||et.type!=='pictophonetic'||!et.phonetic)return{s:'u',t:'chưa xác định (hz-mmah.js không xếp là hình thanh, hoặc thiếu dữ liệu)'};
  const ph=et.phonetic,pp=(D.Z[ph]||{}).p||[],cp=(z&&z.p)||[];
  if(!pp.length||!cp.length)return{s:'u',t:'chưa xác định (thiếu cách đọc của '+ph+' hoặc '+ch+')'};
  if(pp.includes(cp[0]))return{s:'p',ph,t:'Gợi âm: '+ph+' ('+pp.join(' / ')+') trùng cả thanh điệu với cách đọc chính của '+ch+' ('+cp[0]+'). Tham khảo, chưa có nguồn độc lập thứ hai.'};
  if(cp.some(x=>pp.some(y=>strip(x)===strip(y))))return{s:'u',t:'chưa xác định: '+ph+' trùng âm nhưng khác thanh điệu ('+pp.join(' / ')+' so với '+cp.join(' / ')+')'};
  return{s:'u',t:'chưa xác định: '+ph+' ('+pp.join(' / ')+') khác âm với '+ch+' ('+cp.join(' / ')+')'}}
function pool(name){if(P[name])return P[name];let r=[];
  if(name==='rad')r=hskSingles(1,6).filter(radOK);
  else if(name==='hv')r=hskSingles(1,6).filter(c=>hv(c).length===1&&py(c).length===1&&D.M[c]);
  else if(name==='trad')r=hskSingles(1,6).filter(c=>{const t=(D.Z[c]||{}).t;return t&&t.length===1&&t[0]!==c});
  else if(name==='ids')r=hskSingles(3,6).filter(c=>D.M[c]&&D.M[c].ids&&parse(D.M[c].ids));
  else if(name==='ph')r=hskSingles(1,6).filter(c=>phA(c).s==='p'&&py(c).length===1&&py((D.M[c].et||{}).phonetic).length===1);
  else if(name==='phc')r=Object.keys(D.M).filter(c=>{const et=D.M[c].et;return et&&et.type==='pictophonetic'&&et.phonetic&&py(c).length===1&&py(et.phonetic).length===1});
  else if(name==='homo'){const g={};for(const c of hskSingles(1,6)){const p=py(c);if(p.length===1&&D.M[c])(g[p[0]]=g[p[0]]||[]).push(c)}r=Object.entries(g).filter(([k,v])=>v.length>=3)}
  else if(name==='polyc'){const m={};for(const e of pool('words'))[...e.w].forEach((c,i)=>{if(py(c).length>=2&&py(c).includes(e.syl[i])&&!py(c).some(x=>x!==e.syl[i]&&strip(x)===e.syl[i])){m[c]=m[c]||{};m[c][e.syl[i]]=m[c][e.syl[i]]||e}});r=Object.entries(m).filter(([c,v])=>Object.keys(v).length>=2).map(([c,v])=>({c,v}))}
  else if(name==='words'){for(let l=4;l<=6;l++)for(const e of (D.H[String(l)]||[])){const w=e[0],n=[...w].length;if(n<2||n>3||!w.split('').every(isHan))continue;const s=String(e[1]||'').trim().split(/\s+/);if(s.length!==n||/[\/,;]/.test(e[1]))continue;r.push({w,py:s.join(' '),syl:s,lv:l})}}
  P[name]=r;return r}

/* ---------- sinh câu hỏi ---------- */
function mk(p,a,wrong,b,x){const w=uniq(wrong.filter(v=>v!==a&&v!=null&&v!==''));if(!w.length)return null;const o=shuf([a,...w.slice(0,3)]);return Object.assign({p,o,a,b},x||{})}
const SVGS=[{n:'横',py:'héng',vn:'nét ngang',d:'M15 52 L85 52'},{n:'竖',py:'shù',vn:'nét sổ',d:'M50 12 L50 88'},{n:'撇',py:'piě',vn:'nét phẩy',d:'M72 14 Q62 62 24 88'},{n:'点',py:'diǎn',vn:'nét chấm',d:'M42 30 L58 52'},{n:'捺',py:'nà',vn:'nét mác',d:'M24 22 Q48 62 86 84'},{n:'提',py:'tí',vn:'nét hất',d:'M18 78 L82 36'}];
const svgOf=(d,w)=>`<svg class="hzcur-svg" viewBox="0 0 100 100" width="${w||64}" height="${w||64}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const STR_ALL='一人大口日山木火水手明好休林森学国你我他说想爱这谁过都对的们吃喝买老家校间事做请'.split('');
const STR_SMALL='口小水田日山'.split('');
const DUK_A='日木人口山水火手大'.split(''),DUK_B='明休好林森想校说'.split('');
const COMP2='明休好林花校时请说'.split('');
const LAYOUT={'⿰':'Trái – phải','⿱':'Trên – dưới','⿴':'Bao toàn phần','⿵':'Bao ba mặt','⿶':'Bao ba mặt','⿷':'Bao ba mặt','⿸':'Bao góc','⿹':'Bao góc','⿺':'Bao góc'};
const LAYOUT_L=['Trái – phải','Trên – dưới','Bao toàn phần','Bao ba mặt','Bao góc'];
const RSIMP=[['言','讠'],['金','钅'],['食','饣'],['糸','纟'],['門','门'],['馬','马'],['魚','鱼'],['貝','贝'],['車','车'],['頁','页']];
const MEAN=[['亻','người'],['女','phụ nữ'],['讠','lời nói'],['口','miệng'],['扌','tay, động tác tay'],['氵','nước'],['灬','lửa'],['木','cây, gỗ'],['日','mặt trời, ngày'],['心','tâm, suy nghĩ'],['辶','đi, di chuyển'],['疒','bệnh'],['艹','cỏ, cây'],['纟','sợi tơ'],['钅','kim loại'],['饣','ăn uống'],['目','mắt'],['足','chân'],['页','đầu'],['门','cửa']];
const MCONF={'亻':['女'],'女':['亻'],'艹':['木'],'木':['艹'],'讠':['口'],'口':['讠']};
const FORM_ALL=['tượng hình','chỉ sự','hội ý','hình thanh'];
const PCMP=['Trùng cả thanh điệu','Trùng âm, khác thanh điệu','Khác âm'];
const pcmp=(a,b)=>a===b?PCMP[0]:(strip(a)===strip(b)?PCMP[1]:PCMP[2]);
const GEN={
 hanviet(){const p=pool('hv');if(p.length<4)return null;const c=pick(p);return mk(`Âm Hán Việt của chữ ${c} (${py(c)[0]}) là gì?`,hv(c)[0],shuf(p).map(x=>hv(x)[0]).filter(v=>v!==hv(c)[0]),`hz-hv.js (Thiều Chửu, CC0) ghi âm Hán Việt của ${c} là “${hv(c)[0]}”.`,{ch:c})},
 hvrev(){const p=pool('hv');if(p.length<4)return null;const c=pick(p),v=hv(c)[0];return mk(`Chữ nào có âm Hán Việt là “${v}”?`,c,shuf(p).filter(x=>hv(x)[0]!==v),`hz-hv.js ghi ${c} đọc Hán Việt là “${v}”.`,{ch:c})},
 trad(){const p=pool('trad');if(p.length<4)return null;const c=pick(p),t=D.Z[c].t[0];return mk(`Chữ phồn thể của ${c} là chữ nào?`,t,shuf(p).map(x=>D.Z[x].t[0]).filter(v=>v!==t),`hz-data.js ghi phồn thể của ${c} là ${t}.`,{ch:c})},
 duk(){const dk=Math.random()<.5,c=pick(dk?DUK_A:DUK_B);return{p:`Chữ ${c} là chữ độc thể hay hợp thể?`,o:shuf(['Độc thể','Hợp thể']),a:dk?'Độc thể':'Hợp thể',b:dk?`${c} không tách thành các thành phần quen thuộc (kiến thức phổ thông, mức tham khảo).`:`${c} gồm từ hai thành phần trở lên (kiến thức phổ thông, mức tham khảo).`,ch:c}},
 comp2(){const c=pick(COMP2),m=D.M[c],t=m&&m.ids&&parse(m.ids);if(!t||typeof t==='string'||t.kids.some(k=>typeof k!=='string'))return null;const a=t.kids.join(' + ');const others=COMP2.filter(x=>x!==c).map(x=>{const q=D.M[x]&&D.M[x].ids&&parse(D.M[x].ids);return q&&typeof q!=='string'&&q.kids.every(k=>typeof k==='string')?q.kids.join(' + '):null});
  return mk(`Theo IDS của hz-mmah.js, chữ ${c} gồm hai thành phần nào?`,a,shuf(others.filter(Boolean)),`hz-mmah.js ghi IDS của ${c} là ${m.ids} (mức tham khảo).`,{ch:c})},
 layout(){const g=pick(['Trái – phải','Trên – dưới','Bao toàn phần','Bao ba mặt','Bao góc']);const p=pool('ids').filter(c=>LAYOUT[parse(D.M[c].ids).op]===g);if(!p.length)return null;const c=pick(p);return{p:`Chữ ${c} có bố cục nào ở tầng ngoài cùng?`,o:shuf(LAYOUT_L),a:g,b:`hz-mmah.js ghi IDS ${D.M[c].ids}; ký hiệu đầu ${parse(D.M[c].ids).op} thuộc nhóm “${g}”.`,ch:c}},
 svgstroke(){const s=pick(SVGS);const lab=x=>`${x.n} (${x.vn})`;return{h:svgOf(s.d,72),p:'Nét trong hình là nét nào?',o:shuf(SVGS.map(lab)),a:lab(s),b:`Hình tự vẽ minh họa ${s.n} (${s.py}). Tên nét theo cách gọi phổ biến, chưa đối chiếu quy phạm.`}},
 strokes(spec){const p=(spec&&spec.pool==='small'?STR_SMALL:STR_ALL).filter(c=>ts(c)!=null);const c=pick(p),n=ts(c);const w=uniq([n-1,n+1,n+2,n-2,n+3]).filter(x=>x>0&&x!==n);return mk(`Chữ ${c} có bao nhiêu nét?`,n+' nét',shuf(w).map(x=>x+' nét'),`Unihan kTotalStrokes ghi ${c} có ${n} nét.`,{ch:c})},
 radical(){const p=pool('rad');if(p.length<6)return null;const c=pick(p),R=D.M[c].rad,K=kOf(c);const w=shuf(p).map(x=>D.M[x].rad).filter(r=>r!==R&&kang(D.U[p.find(y=>D.M[y].rad===r)].rs[0])!==K);return mk(`Bộ thủ tra từ điển của ${c} là chữ nào?`,R,uniq(w),`Unihan kRSUnicode (bộ ${K}) và hz-mmah.js (${R}) cùng ghi nhận bộ này.`,{ch:c})},
 notrad(){const p=pool('rad').filter(c=>{const t=parse(D.M[c].ids);return t&&typeof t!=='string'&&t.kids.length===2&&t.kids.every(k=>typeof k==='string')&&t.kids[0]!==t.kids[1]&&t.kids.includes(D.M[c].rad)});if(p.length<3)return null;const c=pick(p),t=parse(D.M[c].ids),R=D.M[c].rad,o=t.kids.find(k=>k!==R);const ex=shuf(pool('ids')).map(x=>leaves(parse(D.M[x].ids))).flat().filter(l=>!t.kids.includes(l));
  return mk(`Chữ ${c} (IDS ${D.M[c].ids}) có hai thành phần. Trong các chữ dưới đây, chữ nào là thành phần của ${c} nhưng KHÔNG phải bộ thủ tra từ điển?`,o,[R,...uniq(ex)],`Bộ thủ của ${c} là ${R} (Unihan và hz-mmah.js); ${o} là thành phần còn lại.`,{ch:c})},
 radsimp(){const [k,s]=pick(RSIMP);return mk(`Dạng giản thể của bộ ${k} là chữ nào?`,s,shuf(RSIMP.map(x=>x[1])),`Bảng bộ Khang Hy và dạng giản thể thường gặp (mức tham khảo): ${k} → ${s}.`)},
 kangxi(){const p=pool('rad').filter(c=>D.M[c].rad!==kOf(c));if(p.length<4)return null;const c=pick(p),K=kOf(c);return mk(`Bộ Khang Hy (dạng gốc) của chữ ${c} là chữ nào? (Dạng trong chữ: ${D.M[c].rad})`,K,shuf(p).map(kOf).filter(v=>v!==K),`Unihan kRSUnicode ghi ${c} thuộc bộ số ${D.U[c].rs[0]} (${K}); trong chữ có dạng ${D.M[c].rad}.`,{ch:c})},
 yi(){const p=hskSingles(1,6).filter(c=>D.U[c]&&D.U[c].rs&&[163,170].includes(D.U[c].rs[0])&&D.M[c]&&D.M[c].rad==='阝');if(!p.length)return null;const c=pick(p),K=kang(D.U[c].rs[0]);return{p:`Theo Unihan, dạng 阝 trong chữ ${c} thuộc bộ Khang Hy nào?`,o:shuf(['邑','阜']),a:K,b:`Unihan kRSUnicode ghi ${c} thuộc bộ số ${D.U[c].rs[0]} (${K}). Chỉ nhìn hình thì không phân biệt được.`,ch:c}},
 radpos(){const p=pool('rad').filter(radpos);if(!p.length)return null;const g=pick(['Bên trái','Bên phải','Phía trên','Phía dưới','Bao toàn phần','Bao nửa']);const q=p.filter(c=>radpos(c)===g);if(!q.length)return null;const c=pick(q);return{p:`Trong chữ ${c}, bộ ${D.M[c].rad} nằm ở vị trí nào?`,o:shuf(['Bên trái','Bên phải','Phía trên','Phía dưới','Bao toàn phần','Bao nửa']),a:g,b:`hz-mmah.js ghi IDS ${D.M[c].ids}; bộ ${D.M[c].rad} ở vị trí “${g}” (mức tham khảo).`,ch:c}},
 meaning(){const [r,m]=pick(MEAN),cf=MCONF[r]||[];return mk(`Bộ ${r} thường liên quan đến nhóm nghĩa nào?`,m,shuf(MEAN.filter(x=>!cf.includes(x[0])).map(x=>x[1])),`Mức tham khảo: bộ ${r} thường gợi nhóm nghĩa “${m}”. Đây chỉ là xu hướng, có ngoại lệ.`)},
 resid(){const p=pool('rad');if(p.length<4)return null;const c=pick(p.filter(residOK)),n=D.U[c].rs[1],R=D.M[c].rad;const w=uniq([n-1,n+1,n+2,n-2]).filter(x=>x>=0&&x!==n);return mk(`Tra chữ ${c} theo bộ ${R}: theo Unihan, còn lại bao nhiêu nét ngoài bộ?`,n+' nét',shuf(w).map(x=>x+' nét'),`Unihan kRSUnicode ghi ${c}: bộ số ${D.U[c].rs[0]}, còn ${n} nét (tổng ${D.U[c].ts} nét trừ ${D.U[D.M[c].rad].ts} nét của bộ).`,{ch:c})},
 liushu(spec){const types=(spec&&spec.types)||FORM_ALL;const p=Object.keys(D.L).filter(c=>D.L[c].status==='reference'&&types.includes(D.L[c].formation)&&(!spec||!spec.list||spec.list.includes(c)));if(!p.length)return null;const c=pick(p),f=D.L[c].formation;const o=uniq([...types,...FORM_ALL]).slice(0,4);if(!o.includes(f))o[o.length-1]=f;return{p:`Theo dữ liệu tham khảo của dự án, chữ ${c} thuộc loại nào trong lục thư?`,o:shuf(uniq(o)),a:f,b:`hz-liushu.js ghi ${c}: ${f} (mức tham khảo, chưa có nguồn độc lập thứ hai).`,ch:c}},
 phonetic(){const p=pool('ph');if(p.length<5)return null;const c=pick(p),et=D.M[c].et,t=parse(D.M[c].ids);const oth=t&&typeof t!=='string'?leaves(t).filter(l=>l!==et.phonetic):[];const ex=shuf(p).map(x=>D.M[x].et.phonetic);return mk(`Theo hz-mmah.js, thành phần gợi âm của chữ ${c} là chữ nào?`,et.phonetic,[...oth,...ex],phA(c).t,{ch:c})},
 phoncmp(){const p=pool('phc');if(p.length<5)return null;const c=pick(p),ph=D.M[c].et.phonetic,a=py(c)[0],b=py(ph)[0];return{p:`Theo hz-mmah.js, ${ph} là thành phần gợi âm của ${c}. Cách đọc ${ph} (${b}) so với ${c} (${a}):`,o:PCMP.slice(),a:pcmp(a,b),b:`hz-data.js: ${ph} đọc ${b}, ${c} đọc ${a}. Đây là quan sát cách đọc, không phải kết luận từ nguyên.`,ch:c}},
 homophone(){const g=pool('homo');if(g.length<4)return null;const [k,m]=pick(g),c=pick(m),ans=pick(m.filter(x=>x!==c));const w=shuf(g.filter(x=>x[0]!==k)).map(x=>pick(x[1]));return mk(`Chữ nào có cách đọc giống chữ ${c} (${k})?`,ans,w,`hz-data.js (suy ra từ CC-CEDICT): ${c} và ${ans} cùng đọc ${k}.`,{ch:c})},
 polyphone(){const pc=pool('polyc');if(!pc.length)return null;const x=pick(pc),rd=pick(Object.keys(x.v)),e=x.v[rd],c=x.c;const at=[...e.w].map((ch,i)=>ch===c?e.syl[i]:null).filter(Boolean);if(new Set(at).size>1)return null;
  const ex=shuf(pc.filter(y=>y.c!==c).flatMap(y=>Object.keys(y.v))).filter(v=>!py(c).includes(v));
  return mk(`Trong từ ${e.w} (HSK${e.lv}), chữ ${c} đọc là gì?`,rd,[...py(c).filter(v=>v!==rd),...ex],`hsk-data.js ghi ${e.w} đọc ${e.py}; hz-data.js ghi ${c} có các cách đọc: ${py(c).join(', ')}.`,{ch:c})},
 wordhas(){const w=pool('words');const cands=uniq(w.flatMap(e=>[...e.w])).filter(c=>w.filter(e=>e.w.includes(c)).length>=2&&D.Z[c]);if(!cands.length)return null;const c=pick(cands),has=pick(w.filter(e=>e.w.includes(c)));const no=shuf(w.filter(e=>!e.w.includes(c)&&[...e.w].length===[...has.w].length)).map(e=>e.w);return mk(`Từ nào trong các từ sau có chứa chữ ${c}?`,has.w,no,`${has.w} (${has.py}) chứa chữ ${c}. Danh sách từ lấy từ hsk-data.js (giấy phép chưa xác minh).`,{ch:c})},
 wordpy(){const w=pool('words').filter(e=>e.lv>=5&&[...e.w].length===2);if(w.length<6)return null;const e=pick(w);return mk(`Từ ${e.w} đọc là gì?`,e.py,shuf(w).map(x=>x.py),`hsk-data.js ghi ${e.w} đọc ${e.py} (giấy phép danh sách chưa xác minh).`)},
 leafcount(){const p=pool('ids').filter(c=>{const t=parse(D.M[c].ids);if(!t||D.M[c].ids.includes('⿻'))return false;const L=leaves(t),n=L.length;return n>=2&&n<=4&&L.every(l=>D.Z[l])});if(p.length<5)return null;const c=pick(p),t=parse(D.M[c].ids),L=leaves(t),n=L.length;return mk(`Phân tách đến cùng chữ ${c} theo IDS ${D.M[c].ids}: chữ gồm bao nhiêu thành phần?`,n+' thành phần',shuf([1,2,3,4,5].filter(x=>x!==n)).map(x=>x+' thành phần'),`IDS ${D.M[c].ids}: các thành phần ở tầng cuối là ${L.join(', ')}. Chúng không nhất thiết là bộ thủ hay chữ độc lập.`,{ch:c})}
};
const ALLGEN=['strokes','radical','kangxi','radpos','radsimp','meaning','resid','liushu','phonetic','phoncmp','homophone','hanviet','hvrev','trad','layout','leafcount','wordhas','duk','comp2','notrad','polyphone','wordpy','svgstroke'];
function fromSpec(s){try{if(s.g){return GEN[s.g](s)}return{p:s.q,o:shuf(s.o),a:s.a,b:s.b}}catch(e){return null}}
function buildQuiz(les){const out=[],seen=new Set();
  const add=it=>{if(it&&!seen.has(it.p+(it.h||''))&&it.o.includes(it.a)){seen.add(it.p+(it.h||''));out.push(it);return true}return false};
  for(const s of les.quiz){if(s.g==='mix'){for(let i=0;i<400&&out.length<10;i++)add(fromSpec({g:pick(ALLGEN)}));continue}
    for(let t=0;t<30;t++)if(add(fromSpec(s)))break}
  return out}
function buildTest(id){const meta=C.tests[id],specs=C.lessons.filter(l=>l.stage===meta.stage).flatMap(l=>l.quiz).filter(s=>s.g!=='mix');const out=[],seen=new Set();
  for(let i=0;i<800&&out.length<meta.n;i++){const it=fromSpec(pick(specs));if(it&&!seen.has(it.p+(it.h||''))&&it.o.includes(it.a)){seen.add(it.p+(it.h||''));out.push(it)}}
  return out}

/* ---------- tiến độ ---------- */
let ST={ls:{},ts:{}};
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.ls&&v.ts)ST=v}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
const lessonDone=id=>((ST.ls[id]||{}).best||0)>=70;
const stageLessons=n=>C.lessons.filter(l=>l.stage===n);
const stageAllDone=n=>stageLessons(n).every(l=>lessonDone(l.id));
const testDone=id=>((ST.ts[id]||{}).best||0)>=80;

/* ---------- hiển thị ---------- */
const CHIP={ref:['vt p','Tham khảo'],data:['vt p','Dữ liệu dự án'],tip:['vt','Mẹo tự biên soạn'],unk:['vt u','Chưa xác định']};
const LSL={reference:['vt p','Tham khảo'],conflicting:['vt u','Chưa xác minh – nguồn có khác biệt'],unverified:['vt u','Chưa xác minh'],verified:['vt v','Đã xác minh']};
const chBtn=c=>`<button type="button" class="hzcur-ch zh" data-copen="${esc(c)}" aria-label="Mở hồ sơ chữ ${esc(c)}">${esc(c)}</button>`;
function cell(col,ch){const m=D.M[ch]||{},u=D.U[ch],z=D.Z[ch]||{};
  switch(col){
   case'py':return esc(py(ch).join(' / ')||'—');
   case'hv':return esc(hv(ch).join(' / ')||'chưa có');
   case'ts':return u&&u.ts?u.ts+' nét':'—';
   case'rad':{const K=kOf(ch);return m.rad?`<span class="zh">${esc(m.rad)}</span>${K&&K!==m.rad?` <span class="fine">(Khang Hy: ${esc(K)})</span>`:''}`:'—'}
   case'kang':{const K=kOf(ch);return K?`<span class="zh">${esc(K)}</span> <span class="fine">(số ${u.rs[0]})</span>`:'—'}
   case'rs':return u&&u.rs?`bộ ${u.rs[0]} <span class="zh">${esc(kang(u.rs[0]))}</span>, còn ${u.rs[1]} nét`:'—';
   case'ids':return m.ids?`<span class="zh">${esc(m.ids)}</span>`:'chưa có';
   case'tr':return esc((z.t||[]).join(' / ')||'—');
   case'tree':{const t=m.ids&&parse(m.ids);return t?`<pre class="hzcur-tree zh">${esc(treeTxt(t))}</pre>`:'chưa có'}
   case'ph':{const a=phA(ch);return `<span class="${a.s==='p'?'vt p':'vt u'}">${a.s==='p'?'Tham khảo':'Chưa xác định'}</span> ${esc(a.t)}`}
  }return''}
const COLN={py:'Pinyin',hv:'Hán Việt',ts:'Số nét',rad:'Bộ trong chữ',kang:'Bộ Khang Hy',rs:'Tra theo bộ',ids:'IDS',tr:'Phồn thể',tree:'IDS nhiều tầng',ph:'Gợi âm'};
function charsTable(list,cols){const rows=[...list].filter(c=>D.Z[c]||D.M[c]||D.U[c]);
  return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Chữ</th>${cols.map(c=>`<th>${COLN[c]}</th>`).join('')}</tr></thead><tbody>${rows.map(c=>`<tr><td>${chBtn(c)}</td>${cols.map(k=>`<td>${cell(k,c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function liushuTable(list){const rows=[...list].filter(c=>D.L[c]);return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Chữ</th><th>Loại (dữ liệu dự án)</th><th>Mức tin cậy</th><th>Ghi chú</th></tr></thead><tbody>${rows.map(c=>{const r=D.L[c],l=LSL[r.status]||['vt u','Chưa xác minh'];return `<tr><td>${chBtn(c)}</td><td>${esc(r.formation||'chưa xác định')}</td><td><span class="${l[0]}">${l[1]}</span></td><td class="fine">${esc(r.sources||'')}${r.second_source?'; nguồn thứ hai: '+esc(r.second_source):'; chưa có nguồn độc lập thứ hai'}${r.mmah_label_error?'. Nhãn của Make Me a Hanzi cho chữ này sai hoặc thiếu, không dùng làm căn cứ':''}${r.note?'. '+esc(r.note):''}</td></tr>`}).join('')}</tbody></table></div>`}
function special(name){
  if(name==='trial')return `<p><button type="button" class="btn ghost" data-c-trial="1">Mở bài thử Giai đoạn 1: bộ thủ và thành phần (10 chữ HSK5)</button></p>`;
  if(name==='radfreq'){const cnt={};for(const c of hskSingles(1,6)){if(!radOK(c))continue;const r=D.M[c].rad;(cnt[r]=cnt[r]||[]).push(c)}const top=Object.entries(cnt).sort((a,b)=>b[1].length-a[1].length).slice(0,20);
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Bộ</th><th>Số chữ</th><th>Ví dụ</th></tr></thead><tbody>${top.map(([r,v])=>`<tr><td class="zh">${esc(r)}</td><td>${v.length}</td><td class="zh">${esc(v.slice(0,6).join(' '))}</td></tr>`).join('')}</tbody></table></div><p class="fine"><span class="vt p">Dữ liệu dự án</span> Tần suất đếm trên chữ đơn thuộc HSK 1–6 trong hsk-data.js (giấy phép chưa xác minh) theo bộ của hz-mmah.js; chỉ đếm chữ mà Unihan, hz-data.js và hz-mmah.js không mâu thuẫn về bộ.</p>`}
  if(name==='radlimit'){const rows=[...'学靠买'].map(c=>{const u=D.U[c],K=kOf(c);return `<tr><td>${chBtn(c)}</td><td>${K?esc(K)+' (số '+u.rs[0]+')':'—'}</td><td class="zh">${esc((D.Z[c]||{}).r||'—')}</td><td class="zh">${esc((D.M[c]||{}).rad||'—')}</td></tr>`}).join('');
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Chữ</th><th>Unihan</th><th>hz-data.js</th><th>hz-mmah.js</th></tr></thead><tbody>${rows}</tbody></table></div><p class="fine"><span class="vt p">Dữ liệu dự án</span> Bộ tra cứu là quy ước: 学 xếp bộ 子 và 靠 xếp bộ 非 dù nghĩa chữ không gần nghĩa của bộ. Nếu các dữ liệu ghi bộ khác nhau (như 买 ở bảng trên), chưa có kết luận nào là đúng, vì vậy 买 không dùng làm bài tập.</p>`}
  if(name==='homophones'){const g=pool('homo').filter(x=>x[1].length>=5).sort((a,b)=>b[1].length-a[1].length).slice(0,8);
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Cách đọc</th><th>Chữ HSK cùng cách đọc</th></tr></thead><tbody>${g.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="zh">${esc(v.slice(0,12).join(' '))}</td></tr>`).join('')}</tbody></table></div><p class="fine"><span class="vt p">Dữ liệu dự án</span> Nhóm chữ đơn HSK 1–6 một cách đọc, theo hz-data.js (suy ra từ CC-CEDICT, CC BY-SA 4.0).</p>`}
  if(name==='phonstats'){const p=pool('phc');const cnt=[0,0,0];for(const c of p){const a=py(c)[0],b=py(D.M[c].et.phonetic)[0];cnt[PCMP.indexOf(pcmp(a,b))]++}const n=p.length||1,pc=x=>Math.round(100*x/n);
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Quan hệ cách đọc</th><th>Số chữ</th><th>Tỉ lệ</th></tr></thead><tbody>${PCMP.map((l,i)=>`<tr><td>${l}</td><td>${cnt[i]}</td><td>${pc(cnt[i])}%</td></tr>`).join('')}</tbody></table></div><p class="fine"><span class="vt p">Dữ liệu dự án</span> Tính trên ${p.length} chữ hình thanh theo hz-mmah.js mà cả chữ và thành phần gợi âm đều có đúng một cách đọc trong hz-data.js. Đây là thống kê của dự án trên dữ liệu có sẵn, không phải kết luận học thuật.</p>`}
  if(name==='polyphones'){const cs=pool('polyc').slice().sort((a,b)=>Object.keys(b.v).length-Object.keys(a.v).length||a.c.localeCompare(b.c)).slice(0,10);
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Chữ</th><th>Các cách đọc</th><th>Từ ghép HSK4–6, mỗi cách đọc một ví dụ</th></tr></thead><tbody>${cs.map(x=>{const ex=Object.values(x.v).slice(0,4).map(e=>`<span class="zh">${esc(e.w)}</span> (${esc(e.py)})`).join('; ');return `<tr><td>${chBtn(x.c)}</td><td>${esc(py(x.c).join(' / '))}</td><td>${ex}</td></tr>`}).join('')}</tbody></table></div><p class="fine"><span class="vt p">Dữ liệu dự án</span> Chỉ liệt kê chữ có ít nhất hai cách đọc cùng xuất hiện trong các từ HSK4–6 của hsk-data.js (giấy phép chưa xác minh). Cách đọc lấy từ hz-data.js.</p>`}
  if(name==='compounds'){const w=pool('words');const cs=[...'领靠救级据架距'].filter(c=>w.some(e=>e.w.includes(c)));
    return `<div class="hzcur-tw"><table class="hzcur-t"><thead><tr><th>Chữ</th><th>Từ ghép HSK4–6 (pinyin)</th></tr></thead><tbody>${cs.map(c=>`<tr><td>${chBtn(c)}</td><td>${w.filter(e=>e.w.includes(c)).slice(0,5).map(e=>`<span class="zh">${esc(e.w)}</span> (${esc(e.py)})`).join('; ')}</td></tr>`).join('')}</tbody></table></div>`}
  if(name==='analyzer'){const cs=shuf(pool('rad').filter(residOK)).slice(0,14);
    return `<p class="fine">Chọn một chữ để xem phân tích theo bốn bước (dữ liệu dự án, mức tham khảo):</p><div class="hzcur-pick">${cs.map(c=>`<button type="button" class="btn ghost zh" data-c-an="${esc(c)}">${esc(c)}</button>`).join('')}</div><div id="hzcur-an" class="inbox" aria-live="polite"><p class="fine">Chưa chọn chữ.</p></div>`}
  return''}
function analysis(c){const m=D.M[c]||{},u=D.U[c],a=phA(c);
  return `<h4><span class="zh">${esc(c)}</span> ${esc(py(c).join(' / '))}</h4>
   <p><b>Bước 1 – Bộ thủ tra cứu:</b> ${u&&u.rs?'<span class="zh">'+esc(m.rad||kang(u.rs[0]))+'</span>, Unihan: bộ '+u.rs[0]+' ('+esc(kang(u.rs[0]))+'), còn '+u.rs[1]+' nét'+(residOK(c)?'':' (số nét còn lại không khớp phép trừ tổng nét cho nét của bộ: chưa xác định)'):'chưa xác định'}</p>
   <p><b>Bước 2 – Cấu tạo hiện tại:</b> ${m.ids?'<span class="zh">'+esc(m.ids)+'</span> (hz-mmah.js)':'chưa có'}</p>
   <p><b>Bước 3 – Gợi âm:</b> ${esc(a.t)}</p>
   <p><b>Bước 4 – Kết luận:</b> <span class="vt p">Tham khảo</span> ${a.s==='p'?'Có căn cứ tham khảo cho thành phần gợi âm.':'Phần gợi âm chưa xác định.'} Phần gợi nghĩa và nguồn gốc lịch sử: chưa xác định trong dự án.</p>`}
function secHTML(s){
  if(CHIP[s.k]){const c=CHIP[s.k];return `<div class="hzcur-s"><span class="${c[0]}">${c[1]}</span> ${esc(s.t)}</div>`}
  if(s.k==='table')return `<div class="hzcur-s"><span class="vt p">Tham khảo</span> ${esc(s.cap||'Bảng tổng hợp kiến thức phổ thông, chưa đối chiếu trang sách.')}</div><div class="hzcur-tw"><table class="hzcur-t"><thead><tr>${s.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(s.k==='chars')return `<div class="hzcur-s"><span class="vt p">Dữ liệu dự án</span> ${esc(s.note||'')}</div>`+charsTable(s.list,s.cols);
  if(s.k==='liushu')return `<div class="hzcur-s"><span class="vt p">Dữ liệu dự án</span> Phân loại lục thư từ hz-liushu.js; chưa chữ nào có nguồn độc lập thứ hai nên chỉ ở mức tham khảo.</div>`+liushuTable(s.list);
  if(s.k==='svg6')return `<div class="hzcur-svgs">${SVGS.map(x=>`<figure>${svgOf(x.d,56)}<figcaption><span class="zh">${x.n}</span> ${x.py}<br>${x.vn}</figcaption></figure>`).join('')}</div><div class="hzcur-s"><span class="vt">Mẹo tự biên soạn</span> Hình do bài tự vẽ để gợi hướng đi của nét.</div>`;
  if(s.k==='special')return special(s.name);
  return''}

let EL=null;
const AS='assets-course/';
const STAGE_SLUG={1:'discovery',2:'strokes',3:'radicals',4:'structure',5:'pronunciation',6:'application'};
const pic=(f,cls)=>`<img class="${cls||''}" src="${AS}${f}" alt="" loading="lazy">`;
let V={view:'home',id:null,items:[],ans:{},stage:1};
const doneN=()=>C.lessons.filter(l=>lessonDone(l.id)).length;
const NUMH=['','壹','貳','參','肆','伍','陸'];
const stageOf=n=>C.stages.find(s=>s.n===n);
function lessonRow(l){const b=(ST.ls[l.id]||{}).best,d=lessonDone(l.id);
  return `<li><button type="button" class="cls-les${d?' is-done':''}" data-c-lesson="${l.id}"><span class="cls-badge">${l.id}</span><span class="cls-les-t">${esc(l.title)}</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${d?pic('badges/badge-complete.webp','cls-ico')+' '+b+'%':(b==null?'Chưa học':'Đang học '+b+'%')}</span></button></li>`}
function ensureFonts(){if(typeof document==='undefined'||document.getElementById('hzcur-fonts'))return;
  const mk=(id,h)=>{const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href=h;document.head.appendChild(l)};
  mk('hzcur-fonts','https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Nunito:wght@600;700;800&display=swap');
  mk('hzcur-fonts-brush','https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap');
  mk('hzcur-fonts-serif','https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&display=swap');
  mk('hzcur-fonts-hz','https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&text=%E5%AD%B8%E6%BC%A2&display=swap')}
function topHTML(){ensureFonts();const d=doneN(),n=C.lessons.length,p=Math.round(100*d/n);
  const cur=C.stages.find(s=>!stageAllDone(s.n)),stamps=C.stages.map(s=>{const ok=stageAllDone(s.n),now=cur&&cur.n===s.n;return `<span class="cls-st${ok?' is-ok':now?' is-now':''}" title="${esc(s.title)}">${s.n}</span>`}).join('');
  return `<header class="cls-hd">${pic('mascot/panda-teacher-'+teacherImg()+'.webp','cls-hd-mas')}${pic('decor/decor-calligraphy-brush.webp','cls-hd-brush')}<div class="cls-scroll"><i class="cls-roll cls-roll-l"></i><i class="cls-roll cls-roll-r"></i><i class="cls-wt cls-wt-l"></i><i class="cls-wt cls-wt-r"></i><div class="cls-kick2">LỚP HỌC CHỮ HÁN</div><h2 class="cls-h2">Hành trình học chữ Hán</h2><div class="cls-pg"><div class="cls-pg-row"><span>Tiến độ tổng thể · ${d} / ${n} bài</span><b>${p}%</b></div><div class="cls-trk"><i class="cls-trk-bg"></i><i class="cls-trk-fill" style="width:max(14px,${p}%)"></i></div><div class="cls-sts">${stamps}</div></div><span class="cls-seal" aria-hidden="true">學<br>漢</span></div></header>`}
function easelHTML(){return `<aside class="cls-easel"><div class="cls-easel-in"><h3 class="cls-h3 k-toc">Mục lục<small>6 giai đoạn</small></h3><ol class="cls-stages">${C.stages.map(s=>{const ls=stageLessons(s.n),dn=ls.filter(l=>lessonDone(l.id)).length,ok=stageAllDone(s.n),sel=V.stage===s.n;
  return `<li><button type="button" class="cls-stage${sel?' is-sel':''}" data-c-stage="${s.n}" aria-pressed="${sel}"><span class="k-num" aria-hidden="true">${NUMH[s.n]}</span><span class="cls-stage-t"><b>${s.n}. ${esc(s.title)}</b><small>${ls[0].id}–${ls[ls.length-1].id} · ${dn}/${ls.length} bài</small><i class="k-mini"><u style="width:${Math.round(100*dn/ls.length)}%"></u></i></span>${ok?'<em class="k-ok" aria-hidden="true">完</em>':''}</button></li>`}).join('')}</ol></div></aside>`}
function backBar(){return `<div class="cls-backrow"><button type="button" class="cls-back" data-c-home="1">${pic('icons/icon-back.webp','cls-ico20')} Quay lại mục lục</button></div>`}
function famN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.fam1')||'null');return o&&o.fam?Object.values(o.fam).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function semN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.sem1')||'null');return o&&o.fam?Object.values(o.fam).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function confN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.conf1')||'null');return o&&o.grp?Object.values(o.grp).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function polyN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.poly1')||'null');return o&&o.ch?Object.values(o.ch).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function wordsN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.words1')||'null');return o&&o.g?Object.values(o.g).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function idiomN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.idiom1')||'null');return o&&o.g?Object.values(o.g).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function synN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.synonyms1')||'null');return o&&o.g?Object.values(o.g).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function onomN(){try{const o=JSON.parse(localStorage.getItem('hanziai.hz.onomatopoeia1')||'null');return o&&o.g?Object.values(o.g).filter(x=>x&&x.best>=70).length:0}catch(e){return 0}}
function topicBtn(){const n=famN(),m=semN(),k=confN(),y=polyN(),z=wordsN(),u=idiomN(),v=synN(),x8=onomN();return `<ul class="cls-list k-topic"><li><button type="button" class="cls-les cls-test" data-c-topics="phon"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Họ chữ cùng thanh phù 声旁家族</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${n?n+' họ đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="sem"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Họ chữ cùng hình phù 形旁家族</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${m?m+' họ đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="conf"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Nhóm chữ Hán dễ nhầm lẫn 易混淆汉字</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${k?k+' nhóm đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="poly"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Chữ Hán đa âm 多音字</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${y?y+' chữ đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="words"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Từ vựng tiếng Trung dễ nhầm lẫn 易混淆词语</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${z?z+' nhóm đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="idioms"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Thành ngữ và cụm cố định 成语与固定搭配</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${u?u+' nhóm đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="synonyms"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Đồng nghĩa và trái nghĩa 同义词与反义词</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${v?v+' nhóm đã đạt':'Mới'}</span></button></li><li><button type="button" class="cls-les cls-test" data-c-topics="onomatopoeia"><span class="cls-badge">專</span><span class="cls-les-t">Chuyên đề bổ trợ: Từ tượng thanh, từ trạng thái và từ lặp 象声词、状态词与重叠词</span><i class="k-dots" aria-hidden="true"></i><span class="cls-les-s">${x8?x8+' nhóm đã đạt':'Mới'}</span></button></li></ul>`}
function homePanel(){if(!V.hideDone&&doneN()===C.lessons.length)return finishPanel();const s=stageOf(V.stage),ls=stageLessons(V.stage),ok=stageAllDone(V.stage),tb=ST.ts[s.test]||{},dn=ls.filter(l=>lessonDone(l.id)).length;
  const tstate=ok?(tb.best==null?'Chưa làm':(testDone(s.test)?'Đạt ':'Chưa đạt ')+tb.best+'%'):'Mở khi xong mọi bài';
  return `<h3 class="cls-h3 k-chap"><span class="k-seal" aria-hidden="true">${NUMH[s.n]}</span>Giai đoạn ${s.n}: ${esc(s.title)}</h3><p class="cls-sub">${dn}/${ls.length} bài hoàn thành</p>`+
   (ok?`<div class="cls-done">${pic('mascot/panda-teacher-celebrate.webp','cls-mas44')}<span>Bạn đã hoàn thành giai đoạn này.</span></div>`:'')+
   `<ul class="cls-list">${ls.map(lessonRow).join('')}</ul><ul class="cls-list"><li><button type="button" class="cls-les cls-test" data-c-test="${s.test}" ${ok?'':'disabled'}><span class="cls-badge">${s.test}</span><span class="cls-les-t">Kiểm tra cuối giai đoạn ${s.n}</span><span class="cls-les-s">${tstate}</span></button></li></ul>`+
   topicBtn()+
   (doneN()===C.lessons.length?`<div class="cls-done">${pic('icons/icon-trophy.webp','cls-ico48')}<span>Bạn đã hoàn thành cả 32 bài!</span></div>`:'')+
   `<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Mọi nội dung chỉ ở mức “Tham khảo”; chưa có mục nào ở mức “Đã xác minh”. Danh sách HSK lấy từ hsk-data.js, giấy phép chưa xác minh.</div>`}
const quizBlock=()=>`<img id="cls-fbm" class="cls-fbm" alt="" hidden><div id="hzcur-quiz">${qHTML()}</div><div id="hzcur-res">${resultHTML()}</div><p><button type="button" class="cls-nav" data-c-retry="1">${pic('icons/icon-refresh.webp','cls-ico20')} Làm lại với bộ câu hỏi mới</button></p>`;
function lessonPanel(){const l=C.lessons.find(x=>x.id===V.id),i=C.lessons.indexOf(l),pv=C.lessons[i-1],nx=C.lessons[i+1];
  const KN=['ref','unk','table'],TP=['tip'];
  const kn=l.sec.filter(s=>KN.includes(s.k)),tp=l.sec.filter(s=>TP.includes(s.k)),ex=l.sec.filter(s=>!KN.includes(s.k)&&!TP.includes(s.k));
  const blk=(cls,ic,title,arr)=>arr.length?`<section class="cls-block ${cls}"><h4 class="cls-h4">${pic(ic,'cls-ico20')} ${title}</h4>${arr.map(secHTML).join('')}</section>`:'';
  return backBar()+`<div class="cls-head"><span class="cls-badge cls-badge-lg">Bài ${l.id}</span><h3 class="cls-h3">${esc(l.title)}</h3></div>`+
   `<div class="cls-goal">${pic('icons/icon-lightbulb.webp','cls-ico28')}<div><b>Mục tiêu</b><p>${esc(l.goal)}</p></div></div>`+
   blk('cls-b-kn','icons/icon-book-open.webp','Kiến thức trọng tâm',kn)+blk('cls-b-tip','icons/icon-leaf.webp','Mẹo ghi nhớ',tp)+blk('cls-b-ex','icons/icon-example.webp','Ví dụ và dữ liệu',ex)+
   `<h4 class="cls-h4">${pic('icons/icon-pencil.webp','cls-ico20')} Bài tập</h4>`+quizBlock()+
   `<div class="cls-pn">${pv?`<button type="button" class="cls-nav" data-c-lesson="${pv.id}">${pic('icons/icon-back.webp','cls-ico20')} Bài ${pv.id}</button>`:'<span></span>'}${nx?`<button type="button" class="cls-nav" data-c-lesson="${nx.id}">Bài ${nx.id} ${pic('icons/icon-next.webp','cls-ico20')}</button>`:''}</div>`}
function testPanel(){const m=C.stages.find(s=>s.test===V.id);
  return backBar()+`<div class="cls-head"><span class="cls-badge cls-badge-lg">${V.id}</span><h3 class="cls-h3">Kiểm tra cuối giai đoạn ${m.n}</h3></div><p class="fine">${esc(m.title)} · ${V.items.length} câu, đạt từ 80%. Câu hỏi sinh từ dữ liệu của các bài trong giai đoạn; số câu ít hơn quy mô giáo án ban đầu vì chỉ giữ câu có đáp án dựa trên dữ liệu.</p>`+quizBlock()}
const CSS=`.hzcur{padding:14px;text-align:left}.hzcur h3,.hzcur h4{margin:.6em 0 .3em}.hzcur *{min-width:0;overflow-wrap:anywhere}
.hzcur-s{margin:8px 0;line-height:1.5}.hzcur-tw{overflow-x:auto;margin:8px 0}.hzcur-t{border-collapse:collapse;width:100%;font-size:.88rem}
.hzcur-t th,.hzcur-t td{border-bottom:1px solid var(--line,#ddd);padding:5px 8px;text-align:left;vertical-align:top}
.hzcur-tree{margin:0;font-size:.9rem;white-space:pre;overflow-x:auto}
.hzcur-ch{font-size:1.2rem;padding:2px 10px;border:1px solid var(--line,#ddd);border-radius:8px;background:transparent;color:inherit;cursor:pointer}
.hzcur-list{list-style:none;padding:0;margin:6px 0}.hzcur-row{width:100%;text-align:left;padding:8px 10px;margin:3px 0;border:1px solid var(--line,#ddd);border-radius:10px;background:transparent;color:inherit;cursor:pointer;font:inherit}
.hzcur-row:disabled{opacity:.55;cursor:not-allowed}
.hzcur-q{border:1px solid var(--line,#ddd);border-radius:12px;padding:10px;margin:10px 0}.hzcur-o{display:flex;flex-wrap:wrap;gap:8px}
.hzcur-ok{outline:2px solid #2e9e5b}.hzcur-bad{outline:2px solid #d9534f}.hzcur-svgs{display:flex;flex-wrap:wrap;gap:12px;margin:8px 0}.hzcur-svgs figure{margin:0;text-align:center;font-size:.8rem}
.hzcur-svg{color:inherit}.hzcur-pick{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.hzcur-res{margin:10px 0}`+`.cls{position:relative;overflow:hidden;padding:12px;border-radius:22px;color:var(--c-ink);background:linear-gradient(rgba(255,250,245,.82),rgba(255,250,245,.82)),url(assets-course/classroom/classroom-background.webp) center/cover no-repeat;--c-ink:#3d2e5c;--c-sub:#6b5b8a;--c-paper:#fffaf3;--c-lav:#efe7ff;--c-pink:#ffe6f2;--c-yel:#fff2c4;--c-mint:#e0f7ee;--c-line:#e4d9f4}
:root[data-theme="dark"] .cls{--c-ink:#f3eefc;--c-sub:#cfc4e6;--c-paper:#2a2636;--c-lav:#3a3350;--c-pink:#4a2f42;--c-yel:#4a4128;--c-mint:#2c4238;--c-line:#4a4262;box-shadow:inset 0 0 0 9999px rgba(18,14,30,.5)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .cls{--c-ink:#f3eefc;--c-sub:#cfc4e6;--c-paper:#2a2636;--c-lav:#3a3350;--c-pink:#4a2f42;--c-yel:#4a4128;--c-mint:#2c4238;--c-line:#4a4262;box-shadow:inset 0 0 0 9999px rgba(18,14,30,.5)}}
.cls-decor{position:absolute;inset:0;pointer-events:none;z-index:0}
.cls-decor img{position:absolute;opacity:.9}
.cls-d1{top:-8px;left:-10px;width:96px}.cls-d2{bottom:-6px;left:-6px;width:120px}.cls-d3{bottom:-4px;right:-4px;width:110px}.cls-d4{top:10px;right:-8px;width:64px}
.cls-top{position:relative;z-index:1;display:flex;align-items:center;min-height:170px;padding-left:150px;margin-bottom:6px}
.cls-teacher{position:absolute;left:0;bottom:-6px;width:150px;z-index:2;filter:drop-shadow(0 4px 6px rgba(80,50,120,.18))}
.cls-board{flex:1;min-width:0;aspect-ratio:1881/836;max-height:230px;background:url(assets-course/classroom/classroom-blackboard.webp) center/100% 100% no-repeat;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.cls-kick{display:inline-block;align-self:flex-start;background:#efe7ff;color:#4b2e83;font-size:12px;font-weight:500;padding:3px 12px;border-radius:999px;margin-bottom:4px}
.cls-board-in{position:absolute;left:10%;top:24%;width:58%;height:52%;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;align-content:center;column-gap:14px;row-gap:4px;min-width:0}
.cls-kr{flex:0 0 100%;display:block}
.cls-board h2{font-size:clamp(18px,2.6vw,28px);font-weight:500;margin:0;color:#fff}
.cls-board p{margin:2px 0 0;font-size:clamp(13px,1.6vw,17px);color:#ffe27a}
.cls-prog{position:absolute;right:3%;top:50%;transform:translateY(-50%);z-index:3;min-width:190px;display:flex;gap:8px;align-items:center;background:var(--c-paper);border:2px solid var(--c-line);border-radius:16px;padding:8px 12px;min-width:200px;font-size:13px}
.cls-prog b{display:block;font-weight:500}.cls-prog span{color:var(--c-sub);font-size:12px}
.cls-bar{display:block;height:8px;border-radius:4px;background:var(--c-line);overflow:hidden;margin-top:4px}.cls-bar u{display:block;height:100%;background:#9b7be0;border-radius:4px}
.cls-main{position:relative;z-index:1;display:grid;grid-template-columns:minmax(200px,340px) minmax(0,1fr);gap:16px;align-items:start}
.cls-easel{--c-ink:#3d2e5c;--c-sub:#6b5b8a;--c-paper:#fffaf3;--c-lav:#efe7ff;--c-line:#e4d9f4;color:var(--c-ink);position:relative;width:100%;max-width:340px;aspect-ratio:1060/1484;background:url(assets-course/classroom/classroom-wooden-easel.webp) center/100% 100% no-repeat}
.cls-easel-in{position:absolute;left:17%;top:11%;width:64%;height:73%;overflow:auto;padding:8px 6px 0;box-sizing:border-box}
.cls-h3{font-size:16px;font-weight:500;margin:0 0 6px;color:var(--c-ink)}
.cls-stages{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.cls-stage{display:flex;align-items:center;gap:6px;width:100%;text-align:left;padding:4px 6px;border:2px solid transparent;border-radius:14px;background:rgba(255,255,255,.7);color:var(--c-ink);font:inherit;cursor:pointer}
.cls-stage.is-sel{border-color:#9b7be0;background:var(--c-lav)}
.cls-stage-i{width:30px;height:30px;object-fit:contain;flex:0 0 auto}
.cls-stage-t{flex:1;min-width:0;font-size:12px;line-height:1.25}.cls-stage-t small{display:block;color:var(--c-sub);font-size:11px}
.cls-panel{position:relative;background:var(--c-paper);border:2px solid var(--c-line);border-radius:20px;padding:16px 18px;min-width:0;box-shadow:0 6px 0 rgba(120,90,160,.12)}
.cls-sub{font-size:13px;color:var(--c-sub);margin:0 0 10px}
.cls-list{list-style:none;padding:0;margin:0 0 8px;display:flex;flex-direction:column;gap:6px}
.cls-les{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 10px;border:1.5px solid var(--c-line);border-radius:14px;background:var(--c-paper);color:var(--c-ink);font:inherit;cursor:pointer}
.cls-les.is-done{border-color:#7fd1a8;background:var(--c-mint)}
.cls-les:disabled{opacity:.55;cursor:not-allowed}
.cls-les-t{flex:1;min-width:0;font-size:14px}.cls-les-s{font-size:12px;color:var(--c-sub);white-space:nowrap;display:flex;align-items:center;gap:4px}
.cls-badge{display:inline-flex;align-items:center;justify-content:center;min-width:64px;height:28px;padding:0 8px;background:url(assets-course/badges/badge-lesson.webp) center/100% 100% no-repeat;color:#4b2e83;font-weight:500;font-size:13px;flex:0 0 auto}
.cls-badge-lg{min-width:84px;height:34px;font-size:14px}
.cls-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 8px}.cls-head .cls-h3{margin:0}
.cls-backrow{margin-bottom:8px}
.cls-back,.cls-nav{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border:1.5px solid var(--c-line);border-radius:12px;background:var(--c-paper);color:var(--c-ink);font:inherit;font-size:13px;cursor:pointer}
.cls-pn{display:flex;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap}
.cls-goal{display:flex;gap:10px;align-items:flex-start;background:var(--c-yel);border-radius:16px;padding:12px 14px;margin:8px 0}
.cls-goal b{font-weight:500}.cls-goal p{margin:2px 0 0;font-size:14px}
.cls-block{border-radius:16px;padding:10px 14px;margin:10px 0}
.cls-b-kn{background:var(--c-lav)}.cls-b-tip{background:var(--c-mint)}.cls-b-ex{background:var(--c-pink)}
.cls-h4{font-size:15px;font-weight:500;margin:0 0 6px;display:flex;align-items:center;gap:6px}
.cls-done{display:flex;align-items:center;gap:10px;background:var(--c-mint);border-radius:14px;padding:10px 12px;margin:8px 0;font-size:14px}
.cls-src-note{font-size:12px;color:var(--c-sub);margin-top:12px;line-height:1.5}
.cls-fbm{width:84px;height:84px;object-fit:contain;float:right;margin:0 0 6px 8px}
.cls-ico{width:22px;height:22px;object-fit:contain;flex:0 0 auto}
.cls-ico20{width:20px;height:20px;object-fit:contain;flex:0 0 auto}
.cls-ico28{width:28px;height:28px;object-fit:contain;flex:0 0 auto}
.cls-ico48{width:48px;height:48px;object-fit:contain;flex:0 0 auto}
.cls-panel{position:relative}
.cls-board{position:relative}
.cls-board p{display:inline-block;max-width:100%;margin:0;padding:2px 10px;border-radius:999px;background:rgba(30,22,52,.45)}
.cls-mas44{width:44px;height:auto;flex:0 0 auto;vertical-align:middle}
.cls-mas-prog{width:44px;height:44px;object-fit:contain;flex:0 0 auto}
.cls-mas-lg{display:block;width:min(200px,60%);height:auto;margin:0 auto}
.cls-mas-sm{width:64px;height:64px;object-fit:contain}
.cls-baby{position:absolute;right:6px;top:4px;width:72px;height:auto;z-index:1;pointer-events:none}
.cls-fin{position:relative;overflow:hidden;text-align:center;padding:16px 12px;border-radius:18px;background:var(--c-paper);border:2px solid var(--c-line)}
.cls-fin .cls-h3{margin:8px 0 4px}
.cls-fx{position:absolute;width:40px;height:40px;object-fit:contain;opacity:.9;pointer-events:none}
.cls-fx1{left:10px;top:8px}.cls-fx2{right:12px;top:12px}.cls-fx3{left:12%;bottom:12px}.cls-fx4{right:14%;bottom:10px}
.cls-fin-rew{display:flex;justify-content:center;gap:12px;margin:8px 0}
.cls-fin-stats{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.cls-fin-stats span{background:var(--c-lav);border-radius:12px;padding:6px 12px;font-size:14px}
.cls-fin-act{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.cls-board{font-family:'Chalkboard SE','Chalkboard','Marker Felt','Bradley Hand','Comic Sans MS','Comic Neue',cursive}
.cls-board-in{top:25%;height:46%;left:11%;width:78%;row-gap:6px;flex-direction:column;flex-wrap:nowrap;align-items:center;justify-content:center;text-align:center}
.cls-kr{flex:0 0 auto;display:block}
.cls-kick{display:inline-flex;align-items:center;gap:8px;background:#8b6fd0;color:#fff;border:2px dashed rgba(255,255,255,.75);font-size:12px;font-weight:700;letter-spacing:.02em;padding:4px 14px 4px 10px;border-radius:999px;box-shadow:0 3px 0 rgba(60,40,110,.35)}
.cls-cap{width:17px;height:17px;fill:#fff;flex:0 0 auto}
.cls-tr{display:flex;align-items:center;gap:22px;flex-wrap:nowrap}
.cls-board h2{text-shadow:0 0 1px rgba(255,255,255,.9),1px 1px 0 rgba(255,255,255,.35),0 0 6px rgba(255,255,255,.25);letter-spacing:.03em;opacity:.95;position:relative;font-size:clamp(18px,1.8vw,24px);font-weight:400;color:#f4f1ea;white-space:nowrap;margin:0}
.cls-ul{display:none;position:absolute;left:0;right:4%;bottom:-6px;height:6px;border-radius:6px;background:linear-gradient(90deg,#ffe27a,#ffd34d 70%,rgba(255,211,77,.2))}
.cls-board .cls-bub{flex:0 0 auto;margin:0;display:flex;align-items:center;justify-content:center;text-align:center;background:#fff7e8;color:#5b3d8f;font-size:clamp(13px,1.2vw,15px);font-weight:700;line-height:1.25;padding:6px 14px;border-radius:44% 56% 48% 52%/52% 44% 56% 48%;border:2px dashed rgba(91,61,143,.35);box-shadow:0 4px 0 rgba(60,40,110,.25);max-width:240px}
.cls-bdec{position:absolute;pointer-events:none;object-fit:contain;z-index:2}
.cls-bd-star{width:34px;top:14px;left:50%}
.cls-bd-heart{width:34px;top:24px;right:21%}
.cls-bd-book{width:52px;top:6px;right:25%}
.cls-prog{position:static;transform:none;margin:0 0 8px;min-width:0;display:flex;align-items:center;gap:12px;padding:6px 14px}.cls-prog>div{flex:1;display:flex;align-items:center;gap:12px}.cls-prog b{white-space:nowrap}.cls-prog span{white-space:nowrap}.cls-prog .cls-bar{flex:1;margin:0;height:10px}.cls-mas-prog{display:none}.cls-bdec{display:none}
@media (max-width:760px){.cls-board-in{width:88%;left:6%;top:12%;height:76%;row-gap:6px}
.cls-tr{flex-direction:column;align-items:flex-start;gap:8px}
.cls-board h2{font-size:16px;white-space:nowrap}
.cls-board .cls-bub{max-width:100%;font-size:14px;padding:8px 14px}
.cls-bdec{display:none}
.cls-board-in{width:80%}.cls-baby{position:static;display:block;width:68px;margin:0 auto 8px}.cls-fx3,.cls-fx4{display:none}
 .cls{padding:8px}
 .cls-top{flex-direction:column;align-items:stretch;padding-left:0;min-height:0}
 .cls-teacher{position:static;width:104px;align-self:center;margin-bottom:-6px}
 .cls-board{flex:none;width:100%;aspect-ratio:auto;min-height:190px;padding:0;max-height:none}
 .cls-prog{margin-top:8px;padding:6px 10px;font-size:12px}.cls-prog>div{flex-wrap:wrap;gap:4px 8px}.cls-board-in{height:60%;top:20%;left:13%;width:74%;align-items:center;text-align:center}.cls-tr{align-items:center}.cls-board{min-height:220px}
 .cls-main{grid-template-columns:1fr}
 .cls-easel{max-width:none;aspect-ratio:auto;background:var(--c-paper);border:2px solid var(--c-line);border-radius:16px;padding:10px 10px 8px}
 .cls-easel-in{position:static;width:auto;height:auto;padding:0;overflow:visible}
 .cls-stages{flex-direction:row;overflow-x:auto;padding-bottom:4px}
 .cls-stages li{flex:0 0 200px}
 .cls-decor{display:none}
 .cls-panel{padding:12px}
}

.cls-hd{position:relative;z-index:1;display:block;margin:0 0 10px;min-height:270px;padding:30px 290px 30px 70px;border-radius:22px;overflow:hidden;background:linear-gradient(#8a5a33,#734624);box-shadow:inset 0 0 60px rgba(25,12,4,.55);font-family:'Nunito',system-ui,sans-serif}
.cls-hd::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(178deg,rgba(40,20,8,0) 0 5px,rgba(40,20,8,.22) 5px 6px,rgba(40,20,8,0) 6px 11px,rgba(255,225,180,.10) 11px 12px),repeating-linear-gradient(179deg,rgba(40,20,8,0) 0 17px,rgba(40,20,8,.18) 17px 19px,rgba(40,20,8,0) 19px 31px),repeating-linear-gradient(177deg,rgba(255,225,180,.07) 0 3px,rgba(0,0,0,0) 3px 23px),radial-gradient(ellipse 90px 16px at 22% 38%,rgba(40,20,8,.35),transparent 70%),radial-gradient(ellipse 120px 14px at 70% 62%,rgba(40,20,8,.3),transparent 70%),radial-gradient(ellipse 70px 12px at 88% 22%,rgba(40,20,8,.3),transparent 70%),repeating-linear-gradient(90deg,transparent 0 238px,rgba(30,15,5,.55) 238px 241px,rgba(255,220,170,.12) 241px 243px)}
.cls-scroll{position:relative;z-index:1;min-height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px 24px;border-radius:3px;color:#1f1a17;background-color:#fbf5e9;background-image:radial-gradient(circle at 18% 25%,rgba(210,180,130,.25),transparent 45%),radial-gradient(circle at 88% 80%,rgba(210,180,130,.22),transparent 40%);box-shadow:0 12px 24px rgba(30,20,10,.4)}
.cls-roll{position:absolute;top:-6px;bottom:-6px;width:20px;border-radius:10px;background:linear-gradient(90deg,#e0cfa6,#fbf5e9,#d9c597);box-shadow:0 4px 8px rgba(30,20,10,.3)}
.cls-roll-l{left:-18px}.cls-roll-r{right:-18px}
.cls-wt{position:absolute;top:-8px;width:44px;height:14px;border-radius:4px;background:linear-gradient(#6b4220,#4a2c12);box-shadow:0 4px 6px rgba(0,0,0,.4)}
.cls-wt-l{left:26px}.cls-wt-r{right:26px}
.cls-kick2{font:700 13px 'Nunito',sans-serif;letter-spacing:.3em;color:#8a6a3c}
.cls-h2{margin:4px 0 0;font-family:'Dancing Script','Charm',cursive;font-weight:700;font-size:clamp(40px,5vw,68px);line-height:1.05;color:#1f1a17;text-shadow:0 0 1px rgba(31,26,23,.5)}
.cls-pg{width:min(430px,86%);margin-top:14px}
.cls-pg-row{display:flex;align-items:baseline;justify-content:space-between;font:800 13px 'Nunito',sans-serif;color:#7a5a30;margin-bottom:4px}
.cls-pg-row b{font:800 20px 'Nunito',sans-serif;color:#b3261e}
.cls-trk{position:relative;height:16px}
.cls-trk-bg{position:absolute;inset:3px 0;border-radius:50% 60% 55% 45%/100% 100% 60% 60%;background:linear-gradient(90deg,#e8dcc2,#efe5cf);box-shadow:inset 0 1px 2px rgba(120,90,40,.25)}
.cls-trk-fill{position:absolute;left:0;top:1px;height:14px;max-width:100%;border-radius:50% 70% 60% 40%/100% 100% 60% 60%;background:linear-gradient(90deg,#b3261e,#d9473c);box-shadow:0 1px 3px rgba(179,38,30,.4)}
.cls-sts{display:flex;justify-content:space-between;margin-top:6px}
.cls-st{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:2px dashed #cdbb98;font:800 11px 'Nunito',sans-serif;color:#b8a782}
.cls-st.is-now{border:2px solid #b3261e;color:#b3261e}
.cls-st.is-ok{background:#b3261e;border:2px solid #b3261e;color:#fff}
.cls-seal{position:absolute;right:22px;top:18px;width:42px;height:42px;display:grid;place-items:center;text-align:center;border:3px solid #b3261e;border-radius:6px;color:#b3261e;font:400 16px/1.05 'Ma Shan Zheng','Noto Serif CJK SC',serif;transform:rotate(6deg);background:rgba(179,38,30,.07)}
.cls-hd-mas{position:absolute;right:26px;bottom:0;width:205px;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}
.cls-hd-brush{position:absolute;right:236px;top:40px;width:70px;transform:rotate(24deg);z-index:2;pointer-events:none}
@media (max-width:760px){
.cls-hd{min-height:0;padding:26px 14px 150px 34px}
.cls-scroll{min-height:170px;padding:12px 10px}
.cls-kick2{font-size:10px}
.cls-h2{font-size:38px}
.cls-pg{width:100%;margin-top:8px}.cls-sts{display:none}
.cls-seal{width:32px;height:32px;right:8px;top:8px;font-size:12px;border-width:2px}
.cls-hd-mas{width:150px;right:12px}
.cls-hd-brush{display:none}
.cls-wt{display:none}
}
/* ===== Thư pháp: lớp giao diện (chỉ đổi màu/kiểu, không đổi dữ liệu) ===== */
.cls{--k-paper:#F5F0E6;--k-cream:#EAE1D1;--k-ink:#282720;--k-wood:#76543B;--k-red:#A83C32;--k-jade:#647B70;--k-gold:#B69A65;--k-sub:#6a6253;--k-line:#d6c9b0;--k-wash:rgba(168,60,50,.09);--k-jwash:rgba(100,123,112,.14);--c-ink:var(--k-ink);--c-sub:var(--k-sub);--c-paper:var(--k-paper);--c-line:var(--k-line);--c-lav:var(--k-cream);--c-yel:var(--k-cream);--c-mint:var(--k-jwash);--c-pink:var(--k-wash);
background:var(--k-cream);box-shadow:none;border-radius:14px;font-family:'Nunito',system-ui,sans-serif;color:var(--k-ink)}
:root[data-theme="dark"] .cls{--k-paper:#2b2924;--k-cream:#1d1c18;--k-ink:#eee5d0;--k-wood:#9a7455;--k-red:#d4574b;--k-jade:#8fb0a0;--k-gold:#c9ae78;--k-sub:#b9ae97;--k-line:#4a4538;--k-wash:rgba(212,87,75,.16);--k-jwash:rgba(143,176,160,.16);box-shadow:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .cls{--k-paper:#2b2924;--k-cream:#1d1c18;--k-ink:#eee5d0;--k-wood:#9a7455;--k-red:#d4574b;--k-jade:#8fb0a0;--k-gold:#c9ae78;--k-sub:#b9ae97;--k-line:#4a4538;--k-wash:rgba(212,87,75,.16);--k-jwash:rgba(143,176,160,.16);box-shadow:none}}
.cls-decor{display:none}
.cls-h3,.cls-h4{font-family:'Noto Serif SC','Songti SC','Source Han Serif SC',serif;font-weight:700;color:var(--k-ink)}
.cls-h3{font-size:19px}
.cls-panel{background:var(--k-paper);border:1px solid var(--k-line);border-radius:6px;box-shadow:0 1px 0 var(--k-line),0 8px 18px -12px rgba(40,39,32,.45);background-image:linear-gradient(90deg,rgba(118,84,59,.1),transparent 14px)}
/* mục lục */
.cls-easel{background:var(--k-paper);aspect-ratio:auto;max-width:340px;border:1px solid var(--k-line);border-radius:6px;box-shadow:0 8px 18px -12px rgba(40,39,32,.45)}
.cls-easel-in{position:static;width:auto;height:auto;overflow:visible;padding:14px 12px 10px}
.k-toc{display:flex;align-items:baseline;justify-content:space-between;border-bottom:2px solid var(--k-ink);padding-bottom:6px;margin:0 0 8px}
.k-toc small{font:700 11px 'Nunito',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--k-sub)}
.cls-stages{gap:2px}
.cls-stage{gap:10px;padding:8px 8px;border:0;border-bottom:1px dotted var(--k-line);border-radius:4px;background:transparent;color:var(--k-ink)}
.cls-stage.is-sel{background:linear-gradient(100deg,var(--k-wash),transparent 95%);border-color:transparent;box-shadow:inset 3px 0 0 var(--k-red)}
.k-num{flex:0 0 auto;display:grid;place-items:center;width:32px;height:32px;border:2px solid var(--k-red);border-radius:5px;color:var(--k-red);font:700 17px/1 'Noto Serif SC','Songti SC',serif;transform:rotate(-3deg)}
.cls-stage.is-sel .k-num{background:var(--k-red);color:var(--k-paper)}
.cls-stage-t small{color:var(--k-sub)}.cls-stage-t{font-size:13px}.cls-stage-t b{font-family:'Noto Serif SC','Songti SC',serif;font-weight:700}
.k-mini{display:block;height:3px;margin-top:4px;background:var(--k-line);border-radius:2px;overflow:hidden}.k-mini u{display:block;height:100%;background:var(--k-red);text-decoration:none}
.k-ok{font:700 13px 'Noto Serif SC',serif;font-style:normal;color:var(--k-jade);border:1.5px solid var(--k-jade);border-radius:4px;padding:0 3px}
/* danh sách bài: đường chấm như mục lục */
.cls-list{gap:0}
.cls-les{gap:8px;padding:9px 4px;border:0;border-bottom:1px solid transparent;border-radius:4px;background:transparent}
.cls-les:hover:not(:disabled){background:var(--k-wash)}
.cls-les.is-done{background:transparent;border-color:transparent}
.cls-les .cls-badge{background:none;min-width:34px;height:auto;padding:0;color:var(--k-red);font:700 15px 'Noto Serif SC',serif}
.cls-les-t{flex:0 1 auto;font-size:14px;font-weight:600}
.k-dots{flex:1 1 20px;min-width:14px;align-self:flex-end;height:1px;margin-bottom:5px;border-bottom:2px dotted var(--k-gold)}
.cls-les-s{color:var(--k-sub);font-size:12px}
.cls-les.is-done .cls-les-s{color:var(--k-jade);font-weight:700}
.cls-les.cls-test{margin-top:6px;border-top:1px solid var(--k-line)}
.cls-les.cls-test .cls-badge{color:var(--k-wood)}
.k-chap{display:flex;align-items:center;gap:10px;margin-bottom:2px}
.k-seal{display:grid;place-items:center;flex:0 0 auto;width:38px;height:38px;border-radius:5px;background:var(--k-red);color:var(--k-paper);font:700 20px/1 'Noto Serif SC',serif;transform:rotate(-3deg)}
.cls-done{background:var(--k-jwash);border-left:3px solid var(--k-jade);border-radius:3px}
.cls-src-note{border-top:1px dotted var(--k-line);padding-top:8px}
/* trang bài */
.cls-head .cls-badge{background:none;min-width:0;height:auto;padding:2px 10px;border:2px solid var(--k-red);border-radius:5px;color:var(--k-red);font:700 14px 'Noto Serif SC',serif;transform:rotate(-2deg)}
.cls-head{border-bottom:2px solid var(--k-ink);padding-bottom:8px}
.cls-goal{background:var(--k-cream);border-left:3px solid var(--k-gold);border-radius:3px}
.cls-block{background:transparent;border:0;border-top:1px dotted var(--k-line);border-radius:0;padding:10px 2px}
.cls-h4{font-size:16px;border-bottom:0}
.hzcur-t{font-size:.9rem}.hzcur-t th{font:700 12px 'Nunito',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--k-sub);border-bottom:2px solid var(--k-ink)}
.hzcur-t td,.hzcur-t th{border-bottom-color:var(--k-line)}
.hzcur-ch{position:relative;font-family:'Noto Serif SC','Songti SC','Source Han Serif SC',serif;font-size:1.7rem;line-height:1;min-width:52px;height:52px;padding:0;border:2px solid var(--k-red);border-radius:3px;color:var(--k-ink);
background:linear-gradient(to bottom right,transparent calc(50% - .5px),rgba(168,60,50,.35) 50%,transparent calc(50% + .5px)),linear-gradient(to bottom left,transparent calc(50% - .5px),rgba(168,60,50,.35) 50%,transparent calc(50% + .5px)),linear-gradient(to right,transparent calc(50% - .5px),rgba(168,60,50,.35) 50%,transparent calc(50% + .5px)),linear-gradient(to bottom,transparent calc(50% - .5px),rgba(168,60,50,.35) 50%,transparent calc(50% + .5px)),var(--k-paper)}
.hzcur-q .hzcur-ch{min-width:40px;height:40px;font-size:1.3rem}
.hzcur-t .hzcur-ch{min-width:44px;height:44px;font-size:1.4rem}
/* câu hỏi */
.hzcur-q{background:var(--k-paper);border:1px solid var(--k-line);border-left:3px solid var(--k-gold);border-radius:3px;padding:12px}
.hzcur-q:has(.hzcur-ok:disabled){}
.hzcur-q:has(.hzcur-bad){border-left-color:var(--k-red)}
.hzcur-q:has(.hzcur-ok):not(:has(.hzcur-bad)){border-left-color:var(--k-jade)}
.hzcur-o .btn,.hzcur-o button{border:1.5px solid var(--k-line);border-radius:4px;background:var(--k-paper);color:var(--k-ink);font:600 14px 'Nunito',sans-serif}
.hzcur-o button:hover:not(:disabled){border-color:var(--k-wood)}
.hzcur-o .hzcur-ok{outline:0;border-color:var(--k-jade);background:var(--k-jwash);color:var(--k-ink);box-shadow:inset 0 0 0 1px var(--k-jade)}
.hzcur-o .hzcur-bad{outline:0;border-color:var(--k-red);background:var(--k-wash);color:var(--k-ink);box-shadow:inset 0 0 0 1px var(--k-red)}
.hzcur-fb{color:var(--k-sub)}
.hzcur-q:has(.hzcur-bad) .hzcur-fb{color:var(--k-red)}.hzcur-q:has(.hzcur-ok):not(:has(.hzcur-bad)) .hzcur-fb{color:var(--k-jade)}
.hzcur-res{font-family:'Noto Serif SC',serif;border-top:2px solid var(--k-ink);padding-top:8px}
.cls-back,.cls-nav{border:1.5px solid var(--k-wood);border-radius:4px;background:transparent;color:var(--k-wood);font-weight:700}
.cls-back:hover,.cls-nav:hover{background:var(--k-wash)}
.cls-baby{width:56px;opacity:.95}
/* hoàn thành */
.cls-fin{background:var(--k-paper);border:1px solid var(--k-line);border-radius:6px;padding:34px 16px 22px;position:relative}
.k-wm{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:400 120px/1.05 'Ma Shan Zheng','Noto Serif SC',serif;color:var(--k-red);opacity:.07;pointer-events:none}
.k-fin-seal{position:relative;display:grid;place-items:center;width:92px;height:92px;margin:0 auto 10px;border:4px solid var(--k-red);border-radius:8px;color:var(--k-red);font:700 54px/1 'Noto Serif SC',serif;transform:rotate(-4deg);background:var(--k-wash)}
.cls-fin .cls-h3{position:relative;font-family:'Dancing Script','Noto Serif SC',cursive;font-size:30px}
.cls-fin .cls-sub,.cls-fin-stats,.cls-fin-act{position:relative}
.cls-fin-stats span{background:transparent;border:1px solid var(--k-gold);border-radius:3px}
@media (max-width:760px){
.cls-easel{border-radius:6px;padding:0}
.cls-stages{flex-direction:column;overflow:visible}.cls-stages li{flex:1 1 auto}
.k-fin-seal{width:76px;height:76px;font-size:44px}.cls-fin .cls-h3{font-size:25px}.k-wm{font-size:90px}
}

.hzcur-o .hzcur-ok::after{content:" ✓";font-weight:800;color:var(--k-jade)}
.hzcur-o .hzcur-bad::after{content:" ✗";font-weight:800;color:var(--k-red)}
.hzcur-o .hzcur-ok{background:var(--k-jwash);border-width:2px}
.hzcur-o .hzcur-bad{background:var(--k-wash);border-width:2px}
.hzcur-q:has(.hzcur-bad){background:linear-gradient(var(--k-wash),var(--k-wash)),var(--k-paper)}
.hzcur-q:has(.hzcur-ok):not(:has(.hzcur-bad)){background:linear-gradient(var(--k-jwash),var(--k-jwash)),var(--k-paper)}
.hzcur-fb{font-weight:700}
.k-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.k-chip{display:inline-block;min-width:44px;padding:4px 8px;text-align:center;border-radius:4px;border:1.5px solid;font:700 13px 'Nunito',sans-serif;text-decoration:none}
.k-chip.ok{color:var(--k-jade);border-color:var(--k-jade);background:var(--k-jwash)}.k-chip.bad{color:var(--k-red);border-color:var(--k-red);background:var(--k-wash)}
`;
const DECOR=`<div class="cls-decor" aria-hidden="true">${pic('decor/decor-cloud.webp','cls-d1')}${pic('decor/decor-green-leaves.webp','cls-d2')}${pic('decor/decor-purple-flower.webp','cls-d3')}${pic('decor/decor-gold-star.webp','cls-d4')}</div>`;
/* ===== Tab Bài học: thư viện (giáo trình + hai khu chuyên đề), tìm kiếm và lọc HSK ===== */
const LIBT=[
 {id:'phon',g:1,f:'hz-phonetic.js',D:'HZ_PHON',vi:'Họ chữ cùng thanh phù',zh:'声旁家族',d:'Các chữ chung phần gợi âm.',u:'họ',pr:famN},
 {id:'sem',g:1,f:'hz-semantic.js',D:'HZ_SEMF',vi:'Họ chữ cùng hình phù',zh:'形旁家族',d:'Các chữ chung phần gợi nghĩa.',u:'họ',pr:semN},
 {id:'conf',g:1,f:'hz-confuse.js',D:'HZ_CONF',vi:'Nhóm chữ Hán dễ nhầm lẫn',zh:'易混淆汉字',d:'Phân biệt các chữ giống nhau.',u:'nhóm',pr:confN},
 {id:'poly',g:1,f:'hz-poly.js',D:'HZ_POLY',vi:'Chữ Hán đa âm',zh:'多音字',d:'Một chữ, nhiều cách đọc.',u:'chữ',pr:polyN},
 {id:'words',g:2,f:'hz-words.js',D:'HZ_WORDS',vi:'Từ vựng tiếng Trung dễ nhầm lẫn',zh:'易混淆词语',d:'So sánh các từ hay dùng lẫn.',u:'nhóm',pr:wordsN},
 {id:'idioms',g:2,f:'hz-idioms.js',D:'HZ_IDIOMS',vi:'Thành ngữ và cụm từ cố định',zh:'成语与固定搭配',d:'Thành ngữ và cụm cố định.',u:'mục',pr:idiomN},
 {id:'synonyms',g:2,f:'hz-synonyms.js',D:'HZ_SYNONYMS',vi:'Từ đồng nghĩa và trái nghĩa',zh:'同义词与反义词',d:'Nhóm từ gần nghĩa và đối nghĩa.',u:'nhóm',pr:synN},
 {id:'onomatopoeia',g:2,f:'hz-onomatopoeia.js',D:'HZ_ONOMATOPOEIA',vi:'Từ tượng thanh, từ trạng thái và từ lặp',zh:'象声词、状态词与重叠词',d:'Âm thanh, trạng thái, từ láy.',u:'mục',pr:onomN}
];
const LIBHSK=[['all','Tất cả'],['1-3','HSK 1–3'],['4','HSK 4'],['5-6','HSK 5–6'],['7-9','HSK 7–9']];
const NUMZH=['','一','二','三','四','五','六'];
let LIBIDX=null,LIBP=null;
const nrm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
function libWalk(o,acc){if(o==null)return;if(typeof o==='string'){if(!/^(tat|flo)-\d/.test(o))acc.s.push(o);return}if(typeof o!=='object')return;
  if(Array.isArray(o)){o.forEach(x=>libWalk(x,acc));return}
  for(const k in o){const v=o[k];if(k==='lv'){if(typeof v==='number')acc.lv.add(v);continue}libWalk(v,acc)}}
function libBuild(){const out={};LIBT.forEach(t=>{const D=window[t.D];if(!D)return;const arr=Array.isArray(D)?D:Object.values(D),items=[];
  arr.forEach(g=>{const list=g&&Array.isArray(g.items)?g.items:[g];list.forEach(it=>{const acc={s:[],lv:new Set()};libWalk(it,acc);items.push({s:nrm(acc.s.join(' ')),lv:acc.lv})})});
  out[t.id]={groups:arr.length,items}});return out}
function libLoad(){if(LIBIDX||LIBP||typeof window.hzLoadJs!=='function')return;
  LIBP=Promise.all(LIBT.map(t=>window.hzLoadJs('chuyen-de/'+t.f,1))).then(()=>{LIBIDX=libBuild();LIBP=null;libRefresh()})}
function hskOK(it,h){if(h==='all')return true;const a=[...it.lv];return h==='1-3'?a.some(v=>v>=1&&v<=3):h==='4'?a.includes(4):h==='5-6'?a.some(v=>v===5||v===6):a.includes(7)}
function libMatch(t){const q=nrm(V.q||'').trim(),h=V.hsk||'all',I=LIBIDX&&LIBIDX[t.id];if(!I)return null;
  const toks=q?q.split(/\s+/):[],nm=nrm(t.vi+' '+t.zh+' '+t.d),byName=toks.length&&toks.every(k=>nm.includes(k));
  return I.items.filter(it=>hskOK(it,h)&&(!toks.length||byName||toks.every(k=>it.s.includes(k)))).length}
function libRow(t,i){const n=t.pr(),I=LIBIDX&&LIBIDX[t.id],m=libMatch(t),act=(V.q||'').trim()||(V.hsk||'all')!=='all';
  const tot=I?I.items.length:null,cnt=tot==null?'':(act&&m!=null?m+'/'+tot:tot)+' '+t.u,pg=n?(I?n+'/'+I.groups+' '+(t.u==='họ'||t.u==='chữ'?t.u:'nhóm')+' đã đạt':n+' đã đạt'):'Mới';
  return `<button type="button" class="lib-row" data-c-topics="${t.id}"><span class="lib-n br" aria-hidden="true">${NUMZH[i+1]}</span><span class="lib-rt"><b>${esc(t.vi)}</b><span class="lib-zh">${esc(t.zh)}</span><span class="lib-d">${esc(t.d)}</span></span><span class="lib-rc"><em>${cnt}</em><small>${pg}</small></span></button>`}
function libSec(g,ttl,ch,ghost,sub){const ts=LIBT.filter(t=>t.g===g),act=(V.q||'').trim()||(V.hsk||'all')!=='all';
  const shown=ts.map((t,i)=>({t,i})).filter(x=>{if(!act||!LIBIDX)return true;return libMatch(x.t)>0});
  return `<div class="lib-col"><div class="lib-sec"><span class="lib-ghost br" aria-hidden="true">${ghost}</span><span class="lib-seal">${pic('calligraphy/seal.svg','')}<b class="br">${ch}</b></span><h3 class="lib-h3">${ttl}</h3></div><p class="lib-sd">${sub}</p>`+
   (shown.length?shown.map(x=>libRow(x.t,x.i)).join(''):'<p class="lib-empty">Không có chuyên đề phù hợp ở nhóm này.</p>')+`</div>`}
function libTopics(){const act=(V.q||'').trim()||(V.hsk||'all')!=='all';
  return (act&&!LIBIDX?'<p class="lib-note">Đang tải dữ liệu để tìm kiếm…</p>':'')+(act&&LIBIDX&&(V.hsk||'all')!=='all'?'<p class="lib-note">Mục ngoài danh sách HSK không có cấp nên chỉ hiện ở “Tất cả”.</p>':'')+
   `<div class="lib-two">${libSec(1,'Cấu tạo và nhận diện chữ Hán','構','構','Hiểu chữ được ghép từ đâu và đọc cho đúng.')}${libSec(2,'Mở rộng từ vựng','詞','詞','Dùng từ chính xác, tự nhiên hơn.')}</div>`}
function libChips(){return LIBHSK.map(([k,l])=>`<button type="button" class="lib-chip${(V.hsk||'all')===k?' is-on':''}" data-c-hsk="${k}" aria-pressed="${(V.hsk||'all')===k}">${l}</button>`).join('')}
function libRefresh(){const a=EL&&EL.querySelector('#lib-topics'),c=EL&&EL.querySelector('#lib-chips');if(a)a.innerHTML=libTopics();if(c)c.innerHTML=libChips()}
function libRoad(){return `<div class="lib-road"><svg class="lib-line" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M50 15 C130 6 180 24 250 14 C330 4 380 24 450 14 C500 8 530 16 550 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`+C.stages.map(s=>{const ls=stageLessons(s.n),dn=ls.filter(l=>lessonDone(l.id)).length,ok=stageAllDone(s.n),tb=ST.ts[s.test]||{},sel=V.stage===s.n;
  return `<button type="button" class="lib-nd${sel?' is-sel':''}${ok?' is-ok':''}" data-c-stage="${s.n}" aria-pressed="${sel}"><i class="lib-sn br">${NUMZH[s.n]}</i><b>${esc(s.title)}</b><small>${dn}/${ls.length} bài</small><em>kiểm tra${tb.best!=null?' '+tb.best+'%':''}</em></button>`}).join('')+`</div>`}
function libStage(){if(!V.hideDone&&doneN()===C.lessons.length)return finishPanel();
  const s=stageOf(V.stage),ls=stageLessons(V.stage),ok=stageAllDone(V.stage),tb=ST.ts[s.test]||{},dn=ls.filter(l=>lessonDone(l.id)).length;
  const tstate=ok?(tb.best==null?'Chưa làm':(testDone(s.test)?'Đạt ':'Chưa đạt ')+tb.best+'%'):'Mở khi xong mọi bài';
  return `<h3 class="cls-h3 k-chap"><span class="k-seal" aria-hidden="true">${NUMH[s.n]}</span>Giai đoạn ${s.n}: ${esc(s.title)}</h3><p class="cls-sub">${dn}/${ls.length} bài hoàn thành</p>`+
   (ok?`<div class="cls-done">${pic('mascot/panda-teacher-celebrate.webp','cls-mas44')}<span>Bạn đã hoàn thành giai đoạn này.</span></div>`:'')+
   `<ul class="cls-list">${ls.map(lessonRow).join('')}</ul><ul class="cls-list"><li><button type="button" class="cls-les cls-test" data-c-test="${s.test}" ${ok?'':'disabled'}><span class="cls-badge">${s.test}</span><span class="cls-les-t">Kiểm tra cuối giai đoạn ${s.n}</span><span class="cls-les-s">${tstate}</span></button></li></ul>`}
function libHTML(){return `<div class="lib">
 <div class="lib-bar"><input id="lib-q" class="lib-q" type="search" value="${esc(V.q||'')}" placeholder="Tìm chữ Hán, pinyin, nghĩa hoặc tên chuyên đề" aria-label="Tìm trong chuyên đề"><div id="lib-chips" class="lib-chips" role="group" aria-label="Lọc theo cấp HSK">${libChips()}</div></div>
 <div class="lib-sec"><span class="lib-ghost br" aria-hidden="true">教</span><span class="lib-seal">${pic('calligraphy/seal.svg','')}<b class="br">教</b></span><h3 class="lib-h3">Giáo trình Hán ngữ</h3><small class="lib-meta">${C.lessons.length} bài · ${C.stages.length} giai đoạn · ${C.stages.length} bài kiểm tra</small></div>
 <div class="lib-main"><div class="lib-roadbox">${libRoad()}</div><div class="lib-side">${pic('mascot/panda-teacher-welcome.webp','lib-panda')}<p>Học tuần tự từ giai đoạn một.</p><button type="button" class="lib-btn" data-c-detail="1">Vào giáo trình</button></div></div>
 <section class="lib-detail" id="lib-detail">${libStage()}</section>
 <div id="lib-topics">${libTopics()}</div>
 <div class="lib-foot">${pic('calligraphy/inkstone.svg','lib-deco')}${pic('calligraphy/brush.svg','lib-deco')}${pic('calligraphy/scroll.svg','lib-deco')}<div class="cls-src-note"><span class="vt u">Lưu ý nguồn</span> Mọi nội dung chỉ ở mức “Tham khảo”; chưa có mục nào ở mức “Đã xác minh”. Danh sách HSK lấy từ hsk-data.js, giấy phép chưa xác minh.</div></div></div>`}
const LIBCSS=`
.lib{--l-paper:#F5F0E6;--l-cream:#EAE1D1;--l-ink:#282720;--l-wood:#76543B;--l-red:#A83C32;--l-jade:#647B70;--l-gold:#B69A65;--l-line:rgba(118,84,59,.3);--l-sub:#5b5446;--l-ghost:rgba(40,39,32,.05);--l-onred:#F5F0E6;color:var(--l-ink);margin-top:14px;background:var(--l-paper);border:1px solid var(--l-line);border-radius:12px;padding:18px 22px;position:relative;overflow:hidden}
:root[data-theme="dark"] .lib{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .lib{--l-paper:#1d1b17;--l-cream:#2a2720;--l-ink:#ece4d3;--l-wood:#c9a27a;--l-red:#d8665b;--l-jade:#8fb0a0;--l-gold:#cdb27c;--l-line:rgba(201,162,122,.3);--l-sub:#b3a994;--l-ghost:rgba(236,228,211,.06);--l-onred:#1d1b17}}
.lib .br{font-family:'Ma Shan Zheng','Noto Serif SC','STKaiti','KaiTi',serif;font-weight:400}
.lib-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 22px}
.lib-q{flex:1;min-width:200px;height:38px;box-sizing:border-box;padding:0 12px;background:var(--l-cream);border:1px solid var(--l-line);border-radius:6px;color:var(--l-ink);font:inherit;font-size:14px}
.lib-chips{display:flex;gap:6px;flex-wrap:wrap}
.lib-chip{font:inherit;font-size:13px;padding:7px 11px;border:1px solid var(--l-line);border-radius:4px;background:transparent;color:var(--l-sub);cursor:pointer;min-height:38px}
.lib-chip.is-on{background:var(--l-ink);color:var(--l-paper);border-color:var(--l-ink)}
.lib-sec{position:relative;display:flex;align-items:center;gap:12px;margin:0 0 6px}
.lib-ghost{position:absolute;left:-4px;top:-26px;font-size:92px;color:var(--l-ghost);pointer-events:none;line-height:1}
.lib-seal{position:relative;width:40px;height:40px;flex:none}.lib-seal img{width:40px;height:40px;display:block}
.lib-seal b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--l-onred);font-size:22px}
.lib-h3{position:relative;z-index:1;font:700 18px/1.3 'Noto Serif SC','Songti SC',Georgia,serif;margin:0;color:var(--l-ink)}
.lib-meta{margin-left:auto;font-size:12px;color:var(--l-sub);position:relative}
.lib-sd{margin:0 0 8px;font-size:12.5px;color:var(--l-sub)}
.lib-main{display:grid;grid-template-columns:minmax(0,1fr) 200px;gap:18px;align-items:center;background:var(--l-cream);border:1px solid var(--l-line);border-radius:10px;padding:16px 18px;margin:10px 0 16px}
.lib-road{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
.lib-line{position:absolute;left:0;top:10px;width:100%;height:30px;color:var(--l-wood);opacity:.6;pointer-events:none}
.lib-nd{position:relative;background:none;border:0;padding:0 3px;font:inherit;color:var(--l-ink);text-align:center;cursor:pointer}
.lib-sn{font-style:normal;width:40px;height:40px;background:var(--l-paper);border:1.2px solid var(--l-ink);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:24px}
.lib-nd.is-sel .lib-sn{background:var(--l-red);border-color:var(--l-red);color:var(--l-onred)}
.lib-nd.is-ok .lib-sn{border-color:var(--l-jade);color:var(--l-jade)}.lib-nd.is-ok.is-sel .lib-sn{color:var(--l-onred)}
.lib-nd b{display:block;font-size:12px;font-weight:600;margin-top:6px;line-height:1.3}.lib-nd small{display:block;font-size:11px;color:var(--l-sub)}
.lib-nd em{display:inline-block;font-style:normal;font-size:10.5px;color:var(--l-red);border:1px solid var(--l-red);padding:0 5px;margin-top:3px;border-radius:2px}
.lib-side{text-align:center}.lib-panda{width:92px;height:auto;display:block;margin:0 auto}.lib-side p{margin:2px 0 8px;font-size:12px;color:var(--l-sub)}
.lib-btn{font:inherit;font-size:13px;background:var(--l-red);color:var(--l-onred);border:0;border-radius:4px;padding:8px 14px;cursor:pointer;min-height:38px}
.lib-detail{margin:0 0 30px}
.lib-note{font-size:12px;color:var(--l-sub);margin:0 0 8px}
.lib-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}
.lib-row{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;text-align:left;font:inherit;color:var(--l-ink);background:none;border:0;border-bottom:1px solid var(--l-line);padding:10px 0;cursor:pointer;min-height:44px}
.lib-row:hover{background:var(--l-cream)}
.lib-row .lib-n{font-size:26px;color:var(--l-gold);text-align:center;line-height:1}
.lib-rt{min-width:0}.lib-rt b{display:block;font-size:13.5px;font-weight:600}
.lib-zh{display:block;font:15px 'Noto Serif SC','Songti SC',serif;color:var(--l-wood);margin-top:1px}
.lib-d{display:block;font-size:12px;color:var(--l-sub);margin-top:2px}
.lib-rc{text-align:right;white-space:nowrap}.lib-rc em{display:block;font-style:normal;font-size:12px;color:var(--l-jade)}.lib-rc small{display:block;font-size:11px;color:var(--l-sub)}
.lib-empty{font-size:12.5px;color:var(--l-sub)}
.lib-foot{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px;border-top:1px solid var(--l-line);padding-top:12px}
.lib-deco{width:40px;height:40px;flex:none}.lib-foot .cls-src-note{flex:1;min-width:220px;margin:0}
.lib .cls-list,.lib .cls-h3{max-width:none}
@media (max-width:760px){.lib{padding:14px}.lib-main{grid-template-columns:1fr;padding:12px}.lib-two{grid-template-columns:1fr;gap:22px}
 .lib-road{grid-template-columns:1fr}.lib-line{display:none}
 .lib-nd{display:grid;grid-template-columns:40px 1fr auto;gap:0 10px;text-align:left;padding:6px 0;align-items:center}.lib-nd .lib-sn{grid-row:span 2}.lib-nd b{margin:0}.lib-nd em{grid-row:span 2;grid-column:3;margin:0}
 .lib .cls-les{min-width:0;max-width:100%;box-sizing:border-box}.lib .cls-les-t{min-width:0}.lib .cls-les-s{white-space:normal;text-align:right;max-width:38%;flex:none}.lib-q{min-width:0;width:100%;flex-basis:100%}.lib-meta{display:none}.lib-rc small{white-space:normal;max-width:96px}}
`;
function viewHTML(){if(V.view==='home')return `<div class="hzcur cls">${DECOR}${topHTML()}${libHTML()}</div>`;const p=V.view==='home'?homePanel():V.view==='test'?testPanel():V.view==='topics'?'<div id="hzfam-root"><p class="fine">Đang tải chuyên đề…</p></div>':lessonPanel();
  return `<div class="hzcur cls">${DECOR}${topHTML()}<div class="cls-main">${easelHTML()}<section class="cls-panel">${babyHTML()}${p}</section></div></div>`}
function qHTML(){return V.items.map((q,i)=>{const a=V.ans[i];return `<div class="hzcur-q" data-qi="${i}">${q.h?`<div class="hzcur-qh">${q.h}</div>`:''}<p><b>${i+1}. ${esc(q.p)}</b>${q.ch&&a?` <button type="button" class="hzcur-ch zh" data-copen="${esc(q.ch)}" aria-label="Mở hồ sơ chữ ${esc(q.ch)}">${esc(q.ch)}</button>`:''}</p><div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-c-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine" aria-live="polite">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+esc(q.b):''}</p></div>`}).join('')}
function resultHTML(){const n=V.items.length,k=Object.keys(V.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;const ok=Object.values(V.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);const isT=V.view==='test';const need=isT?80:70;
  const chips=V.items.map((q,i)=>{const x=V.ans[i];return `<a class="k-chip ${x&&x.ok?'ok':'bad'}" href="#" data-c-jump="${i}" title="Câu ${i+1}: ${x&&x.ok?'đúng':'sai'}">${i+1} ${x&&x.ok?'✓':'✗'}</a>`}).join('');
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=need?'Đạt':'Chưa đạt'} (mức đạt ${need}%).</p><div class="k-chips">${chips}</div>`}
const TEACH={lesson:'point',test:'thinking',topics:'reading'},BABY={home:'baby-wave',lesson:'baby-read',test:'baby-study',topics:'baby-read'};
const SEEN_KEY='hanziai.hz.cur.seen';
function teacherImg(){return TEACH[V.view]||(V.view==='home'&&V.mood)||'writing'}
function babyHTML(){if(V.view==='home'&&!V.hideDone&&doneN()===C.lessons.length)return '';return pic('mascot/panda-'+BABY[V.view]+'.webp','cls-baby')}
function moodNow(){let prev=null;try{prev=+localStorage.getItem(SEEN_KEY)||null}catch(e){}const now=Date.now();try{localStorage.setItem(SEEN_KEY,String(now))}catch(e){}
  if(!prev)return doneN()===0?'welcome':null;
  return(now-prev>3*864e5&&doneN()<C.lessons.length)?'sleepy':null}
function finishPanel(){const sd=C.stages.filter(s=>stageAllDone(s.n)).length;
  return `<div class="cls-fin"><span class="k-wm" aria-hidden="true">學<br>漢</span><span class="k-fin-seal" aria-hidden="true">完</span><h3 class="cls-h3">Hoàn thành hành trình học chữ Hán!</h3><p class="cls-sub">Bạn đã đi qua đủ ${C.lessons.length} bài trong ${C.stages.length} giai đoạn. Hãy quay lại ôn bất cứ lúc nào.</p><div class="cls-fin-stats"><span><b>${doneN()}/${C.lessons.length}</b> bài</span><span><b>${sd}/${C.stages.length}</b> giai đoạn</span></div><div class="cls-fin-act"><button type="button" class="cls-nav" data-c-review="1">Xem lại bài học</button><button type="button" class="cls-nav" data-c-list="1">Quay lại danh sách giai đoạn</button><button type="button" class="cls-nav" data-c-topics="1">Chuyên đề: họ chữ thanh phù</button></div></div>`}
function render(){EL.innerHTML=viewHTML();if(!document.getElementById('hzlib-style')){const s=document.createElement('style');s.id='hzlib-style';s.textContent=LIBCSS;document.head.appendChild(s)}if(V.view==='home')libLoad();if(!document.getElementById('hzcur-style')){const s=document.createElement('style');s.id='hzcur-style';s.textContent=CSS;document.head.appendChild(s)}
  if(V.view==='topics'){const M=V.topic==='onomatopoeia'?window.HZ_ONOMATOPOEIA_UI:V.topic==='synonyms'?window.HZ_SYNONYMS_UI:V.topic==='idioms'?window.HZ_IDIOMS_UI:V.topic==='words'?window.HZ_WORDS_UI:V.topic==='poly'?window.HZ_POLY_UI:V.topic==='conf'?window.HZ_CONF_UI:V.topic==='sem'?window.HZ_SEMFAM:window.HZ_FAM;if(M)M.mount(document.getElementById('hzfam-root'))}}
function openProfile(c){if(typeof window.openHz==='function')window.openHz(c,'cur')}
function start(view,id){V.mood=null;V.view=view;V.id=id;V.ans={};V.items=view==='test'?buildTest(id):buildQuiz(C.lessons.find(l=>l.id===id));render();window.scrollTo(0,0)}
function onInput(e){const t=e.target;if(t&&t.id==='lib-q'){V.q=t.value;const a=EL.querySelector('#lib-topics');if(a)a.innerHTML=libTopics()}}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-c-hsk]'))){V.hsk=b.dataset.cHsk;libRefresh();return}
  if((b=t.closest('[data-c-detail]'))){const c=C.stages.find(x=>!stageAllDone(x.n));if(c&&c.n!==V.stage){V.stage=c.n;V.hideDone=true;render()}const d=EL.querySelector('#lib-detail');if(d)d.scrollIntoView({behavior:'smooth',block:'start'});return}
  if((b=t.closest('[data-c-home]'))){V.view='home';V.id=null;V.items=[];V.ans={};render();return}
  if((b=t.closest('[data-c-topics]'))){const lj=window.hzLoadJs,tp=b.dataset.cTopics==='onomatopoeia'?'onomatopoeia':b.dataset.cTopics==='synonyms'?'synonyms':b.dataset.cTopics==='idioms'?'idioms':b.dataset.cTopics==='words'?'words':b.dataset.cTopics==='poly'?'poly':b.dataset.cTopics==='conf'?'conf':b.dataset.cTopics==='sem'?'sem':'phon';if(typeof lj!=='function')return;const fl=tp==='onomatopoeia'?['hz-onomatopoeia.js','hz-cur-onomatopoeia.js']:tp==='synonyms'?['hz-synonyms.js','hz-cur-synonyms.js']:tp==='idioms'?['hz-idioms.js','hz-cur-idioms.js']:tp==='words'?['hz-words.js','hz-cur-words.js']:tp==='poly'?['hz-poly.js','hz-cur-poly.js']:tp==='conf'?['hz-confuse.js','hz-cur-confuse.js']:tp==='sem'?['hz-semantic.js','hz-cur-semfam.js']:['hz-phonetic.js','hz-cur-family.js'];Promise.all(fl.map(f=>lj('chuyen-de/'+f,1))).then(()=>{const M=tp==='onomatopoeia'?window.HZ_ONOMATOPOEIA_UI:tp==='synonyms'?window.HZ_SYNONYMS_UI:tp==='idioms'?window.HZ_IDIOMS_UI:tp==='words'?window.HZ_WORDS_UI:tp==='poly'?window.HZ_POLY_UI:tp==='conf'?window.HZ_CONF_UI:tp==='sem'?window.HZ_SEMFAM:window.HZ_FAM,D=tp==='onomatopoeia'?window.HZ_ONOMATOPOEIA:tp==='synonyms'?window.HZ_SYNONYMS:tp==='idioms'?window.HZ_IDIOMS:tp==='words'?window.HZ_WORDS:tp==='poly'?window.HZ_POLY:tp==='conf'?window.HZ_CONF:tp==='sem'?window.HZ_SEMF:window.HZ_PHON;if(!(M&&D)){if(typeof window.toast==='function')window.toast('Chưa tải được chuyên đề.');return}M.reset();V.view='topics';V.topic=tp;V.id=null;V.items=[];V.ans={};render();window.scrollTo(0,0)});return}
  if((b=t.closest('[data-c-stage]'))){V.view='home';V.id=null;V.items=[];V.ans={};V.hideDone=true;V.stage=+b.dataset.cStage;render();return}
  if((b=t.closest('[data-c-list]'))){V.hideDone=true;V.view='home';V.id=null;V.items=[];V.ans={};render();return}
  if((b=t.closest('[data-c-review]'))){V.hideDone=true;start('lesson','1.1');return}
  if((b=t.closest('[data-c-lesson]'))){start('lesson',b.dataset.cLesson);return}
  if((b=t.closest('[data-c-test]'))){if(!b.disabled)start('test',b.dataset.cTest);return}
  if((b=t.closest('[data-c-jump]'))){e.preventDefault();const q=EL.querySelector(`.hzcur-q[data-qi="${b.dataset.cJump}"]`);if(q)q.scrollIntoView({behavior:'smooth',block:'center'});return}
  if((b=t.closest('[data-c-retry]'))){start(V.view,V.id);return}
  if((b=t.closest('[data-copen]'))){openProfile(b.dataset.copen);return}
  if((b=t.closest('[data-c-trial]'))){const h=document.querySelector('#tabs [data-t="hz"]');if(h)h.click();if(typeof window.hzCourseOpen==='function')window.hzCourseOpen();return}
  if((b=t.closest('[data-c-an]'))){const box=EL.querySelector('#hzcur-an');if(box)box.innerHTML=analysis(b.dataset.cAn);return}
  if((b=t.closest('[data-c-opt]'))){const [i,j]=b.dataset.cOpt.split('|').map(Number),q=V.items[i];if(!q||V.ans[i])return;const ok=q.o[j]===q.a;V.ans[i]={pick:j,ok};
    const box=EL.querySelector(`.hzcur-q[data-qi="${i}"]`);if(box){box.querySelectorAll('[data-c-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});if(q.ch&&!box.querySelector('.hzcur-ch'))box.querySelector('p').insertAdjacentHTML('beforeend',' '+chBtn(q.ch));box.querySelector('.hzcur-fb').textContent=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+q.a+'. ')+q.b}
    const m=EL.querySelector('#cls-fbm');if(m){m.src=AS+(ok?'mascot/panda-teacher-correct.webp':'mascot/panda-teacher-try-again.webp');m.alt=ok?'Đúng':'Chưa đúng';m.hidden=false}
    const n=V.items.length;if(Object.keys(V.ans).length===n){const okn=Object.values(V.ans).filter(a=>a.ok).length,pct=Math.round(100*okn/n);const tgt=V.view==='test'?ST.ts:ST.ls;const cur=tgt[V.id]||{best:null,n:0};cur.best=Math.max(cur.best==null?-1:cur.best,pct);cur.n=(cur.n||0)+1;tgt[V.id]=cur;save();if(pct>=(V.view==='test'?80:70))V.hideDone=false;
      if(m)m.src=AS+(pct>=(V.view==='test'?80:70)?'mascot/panda-teacher-happy.webp':'mascot/panda-teacher-try-again.webp')}
    EL.querySelector('#hzcur-res').innerHTML=resultHTML();return}
}
window.HZ_CUR_OPEN=function(){
  EL=document.getElementById('curbody');if(!EL)return;load();
  const go=()=>{loadData();EL.onclick=onClick;EL.oninput=onInput;V={view:'home',id:null,items:[],ans:{},stage:(V&&V.stage)||1,hideDone:false,mood:moodNow(),q:'',hsk:'all'};render()};
  const hl=()=>(typeof window.hzLoadJs==='function'?window.hzLoadJs('hz-liushu.js',1):Promise.resolve());
  EL.innerHTML='<div class="hzcur cls"><p class="fine">Đang tải dữ liệu chữ…</p></div>';
  if(typeof window.loadHz==='function')window.loadHz(()=>{hl().then(go)});else hl().then(go)};
window.HZ_CUR_TEST={GEN,ALLGEN,buildQuiz,buildTest,loadData,pool,radOK,radpos,phA,parse,kang,viewHTML,state:()=>V};
})();
