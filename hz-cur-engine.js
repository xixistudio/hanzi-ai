/* Học chữ Hán – Chiết tự: bộ máy giáo trình 32 bài (hiển thị, sinh bài tập từ dữ liệu có sẵn, lưu tiến độ localStorage).
   Đọc: HZ_UNI (Unihan), HZ_MMAH (LGPL v3), HZ_HV (Thiều Chửu CC0), hz-data.js (cách đọc), HZ_LIUSHU, HSK (hsk-data.js, giấy phép chưa xác minh).
   Không ghi vào bất kỳ dữ liệu nào. Không dùng hsk-vi.js, hz-ids.js, dữ liệu nét Arphic. Không gọi mạng. */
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

let V={view:'home',id:null,items:[],ans:{}};
function homeHTML(){const done=C.lessons.filter(l=>lessonDone(l.id)).length;
  return `<div class="hzc hzempty hzcur"><h3>Giáo trình Học chữ Hán – Chiết tự</h3>
  <p class="fine">${C.lessons.length} bài, ${C.stages.length} giai đoạn · dành cho người học HSK5 hướng tới HSK6 · đã hoàn thành ${done}/${C.lessons.length} bài · tiến độ lưu trong trình duyệt này.</p>
  <div class="hzcur-s"><span class="vt u">Lưu ý nguồn</span> Mọi nội dung chỉ ở mức “Tham khảo”; chưa có mục nào ở mức “Đã xác minh”. Danh sách từ HSK 3.0 lấy từ hsk-data.js, giấy phép chưa xác minh. Bài không dùng hsk-vi.js, hz-ids.js hay dữ liệu nét Arphic. Mẹo nhớ do người biên soạn tạo, luôn có nhãn riêng.</div>
  <p class="fine">Nhãn: <span class="vt p">Tham khảo</span> <span class="vt p">Dữ liệu dự án</span> <span class="vt">Mẹo tự biên soạn</span> <span class="vt u">Chưa xác định</span>. Hoàn thành bài khi đạt từ 70% bài tập; hoàn thành giai đoạn khi đạt từ 80% bài kiểm tra cuối giai đoạn (mở khi xong mọi bài của giai đoạn).</p>
  ${C.stages.map(s=>{const ls=stageLessons(s.n),ok=stageAllDone(s.n),tb=ST.ts[s.test]||{};return `<section class="hzcur-stage"><h4>Giai đoạn ${s.n}: ${esc(s.title)}</h4><ul class="hzcur-list">${ls.map(l=>{const b=(ST.ls[l.id]||{}).best;return `<li><button type="button" class="hzcur-row" data-c-lesson="${l.id}"><b>${l.id}</b> ${esc(l.title)} <span class="${lessonDone(l.id)?'vt p':'vt'}">${b==null?'Chưa học':(lessonDone(l.id)?'Hoàn thành ':'Đang học ')+b+'%'}</span></button></li>`}).join('')}
   <li><button type="button" class="hzcur-row" data-c-test="${s.test}" ${ok?'':'disabled'}><b>${s.test}</b> Kiểm tra cuối giai đoạn ${s.n} <span class="${testDone(s.test)?'vt p':'vt'}">${ok?(tb.best==null?'Chưa làm':(testDone(s.test)?'Đạt ':'Chưa đạt ')+tb.best+'%'):'Mở khi xong mọi bài'}</span></button></li></ul></section>`}).join('')}</div>`}
function qHTML(){return V.items.map((q,i)=>{const a=V.ans[i];return `<div class="hzcur-q" data-qi="${i}">${q.h?`<div class="hzcur-qh">${q.h}</div>`:''}<p><b>${i+1}. ${esc(q.p)}</b>${q.ch?` <button type="button" class="hzcur-ch zh" data-copen="${esc(q.ch)}" aria-label="Mở hồ sơ chữ ${esc(q.ch)}">${esc(q.ch)}</button>`:''}</p><div class="hzcur-o">${q.o.map((o,j)=>{let cl='btn ghost';if(a){if(o===q.a)cl+=' hzcur-ok';else if(a.pick===j)cl+=' hzcur-bad'}return `<button type="button" class="${cl}" data-c-opt="${i}|${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}</div><p class="hzcur-fb fine" aria-live="polite">${a?(a.ok?'Đúng. ':'Chưa đúng. Đáp án: '+esc(q.a)+'. ')+esc(q.b):''}</p></div>`}).join('')}
function resultHTML(){const n=V.items.length,k=Object.keys(V.ans).length;if(!n||k<n)return `<p class="fine">Đã trả lời ${k}/${n}.</p>`;const ok=Object.values(V.ans).filter(a=>a.ok).length,pct=Math.round(100*ok/n);const isT=V.view==='test';const need=isT?80:70;
  return `<p class="hzcur-res"><b>Kết quả: ${ok}/${n} (${pct}%)</b> · ${pct>=need?'Đạt':'Chưa đạt'} (mức đạt ${need}%).</p>`}
function viewHTML(){
  if(V.view==='home')return homeHTML();
  const isT=V.view==='test';let head;
  if(isT){const m=C.stages.find(s=>s.test===V.id);head=`<h3>${V.id}: Kiểm tra cuối giai đoạn ${m.n}</h3><p class="fine">${esc(m.title)} · ${V.items.length} câu, đạt từ 80%. Câu hỏi sinh từ dữ liệu của các bài trong giai đoạn; số câu ít hơn quy mô giáo án ban đầu vì chỉ giữ câu có đáp án dựa trên dữ liệu.</p>`}
  else{const l=C.lessons.find(x=>x.id===V.id);head=`<h3>Bài ${l.id}: ${esc(l.title)}</h3><p class="fine">Giai đoạn ${l.stage} · Mục tiêu: ${esc(l.goal)}</p>`+l.sec.map(secHTML).join('')+'<h4>Bài tập</h4>'}
  return `<div class="hzc hzempty hzcur"><p><button type="button" class="btn ghost" data-c-home="1">← Mục lục giáo trình</button></p>${head}<div id="hzcur-quiz">${qHTML()}</div><div id="hzcur-res">${resultHTML()}</div><p><button type="button" class="btn ghost" data-c-retry="1">Làm lại với bộ câu hỏi mới</button></p></div>`}
let EL=null;
function render(){EL.innerHTML=viewHTML();if(!document.getElementById('hzcur-style')){const s=document.createElement('style');s.id='hzcur-style';s.textContent=CSS;document.head.appendChild(s)}}
const CSS=`.hzcur{padding:14px;text-align:left}.hzcur h3,.hzcur h4{margin:.6em 0 .3em}.hzcur *{min-width:0;overflow-wrap:anywhere}
.hzcur-s{margin:8px 0;line-height:1.5}.hzcur-tw{overflow-x:auto;margin:8px 0}.hzcur-t{border-collapse:collapse;width:100%;font-size:.88rem}
.hzcur-t th,.hzcur-t td{border-bottom:1px solid var(--line,#ddd);padding:5px 8px;text-align:left;vertical-align:top}
.hzcur-tree{margin:0;font-size:.9rem;white-space:pre;overflow-x:auto}
.hzcur-ch{font-size:1.2rem;padding:2px 10px;border:1px solid var(--line,#ddd);border-radius:8px;background:transparent;color:inherit;cursor:pointer}
.hzcur-list{list-style:none;padding:0;margin:6px 0}.hzcur-row{width:100%;text-align:left;padding:8px 10px;margin:3px 0;border:1px solid var(--line,#ddd);border-radius:10px;background:transparent;color:inherit;cursor:pointer;font:inherit}
.hzcur-row:disabled{opacity:.55;cursor:not-allowed}
.hzcur-q{border:1px solid var(--line,#ddd);border-radius:12px;padding:10px;margin:10px 0}.hzcur-o{display:flex;flex-wrap:wrap;gap:8px}
.hzcur-ok{outline:2px solid #2e9e5b}.hzcur-bad{outline:2px solid #d9534f}.hzcur-svgs{display:flex;flex-wrap:wrap;gap:12px;margin:8px 0}.hzcur-svgs figure{margin:0;text-align:center;font-size:.8rem}
.hzcur-svg{color:inherit}.hzcur-pick{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.hzcur-res{margin:10px 0}`;
function openProfile(c){if(typeof window.openHz==='function')window.openHz(c,'cur')}
function start(view,id){V.view=view;V.id=id;V.ans={};V.items=view==='test'?buildTest(id):buildQuiz(C.lessons.find(l=>l.id===id));render();window.scrollTo(0,0)}
function onClick(e){const t=e.target;let b;
  if((b=t.closest('[data-c-home]'))){V={view:'home',id:null,items:[],ans:{}};render();return}
  if((b=t.closest('[data-c-lesson]'))){start('lesson',b.dataset.cLesson);return}
  if((b=t.closest('[data-c-test]'))){if(!b.disabled)start('test',b.dataset.cTest);return}
  if((b=t.closest('[data-c-retry]'))){start(V.view,V.id);return}
  if((b=t.closest('[data-copen]'))){openProfile(b.dataset.copen);return}
  if((b=t.closest('[data-c-trial]'))){if(typeof window.hzCourseOpen==='function')window.hzCourseOpen();return}
  if((b=t.closest('[data-c-an]'))){const box=EL.querySelector('#hzcur-an');if(box)box.innerHTML=analysis(b.dataset.cAn);return}
  if((b=t.closest('[data-c-opt]'))){const [i,j]=b.dataset.cOpt.split('|').map(Number),q=V.items[i];if(!q||V.ans[i])return;const ok=q.o[j]===q.a;V.ans[i]={pick:j,ok};
    const box=EL.querySelector(`.hzcur-q[data-qi="${i}"]`);if(box){box.querySelectorAll('[data-c-opt]').forEach((x,k)=>{x.disabled=true;if(q.o[k]===q.a)x.classList.add('hzcur-ok');else if(k===j)x.classList.add('hzcur-bad')});box.querySelector('.hzcur-fb').textContent=(ok?'Đúng. ':'Chưa đúng. Đáp án: '+q.a+'. ')+q.b}
    const n=V.items.length;if(Object.keys(V.ans).length===n){const okn=Object.values(V.ans).filter(a=>a.ok).length,pct=Math.round(100*okn/n);const tgt=V.view==='test'?ST.ts:ST.ls;const cur=tgt[V.id]||{best:null,n:0};cur.best=Math.max(cur.best==null?-1:cur.best,pct);cur.n=(cur.n||0)+1;tgt[V.id]=cur;save()}
    EL.querySelector('#hzcur-res').innerHTML=resultHTML();return}
}
window.HZ_CUR_OPEN=function(){
  EL=document.getElementById('hzbody');if(!EL)return;load();
  const go=()=>{loadData();EL.onclick=onClick;V={view:'home',id:null,items:[],ans:{}};render()};
  const hl=()=>(typeof window.hzLoadJs==='function'?window.hzLoadJs('hz-liushu.js',1):Promise.resolve());
  EL.innerHTML='<div class="hzc hzempty"><p class="c">Đang tải dữ liệu chữ…</p></div>';
  if(typeof window.loadHz==='function')window.loadHz(()=>{hl().then(go)});else hl().then(go)};
window.HZ_CUR_TEST={GEN,ALLGEN,buildQuiz,buildTest,loadData,pool,radOK,radpos,phA,parse,kang,viewHTML,state:()=>V};
})();
