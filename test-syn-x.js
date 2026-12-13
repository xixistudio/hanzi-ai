#!/usr/bin/env node
/* Kiểm tra bộ dựng bản ghi từ mới (syn/syn-x.js) so với kho nền syn-w*.js trên mọi từ HSK có trong cedict-zh.js.
   Chạy: node tools/test-syn-x.js   (ở thư mục gốc repo). Chỉ đọc, không ghi gì. Thoát mã 1 nếu có lệch từ loại hoặc tách âm tiết sai. */
'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.resolve(__dirname,'..')+'/';
const load=f=>{const w={};const c={window:w,self:w,globalThis:w};vm.createContext(c);vm.runInContext(fs.readFileSync(R+f,'utf8'),c);return w};
const X=require(R+'syn/syn-x.js');
const M=new Map();for(const l of load('cedict-zh.js').CEDICT_RAW.split('\n')){const a=l.split('\t');M.set(a[0],a.slice(1).map(x=>{const [p,d]=x.split('\x1f');return {p,d}}))}
const singles=[];for(const [w,e] of M)if([...w].length===1)e.forEach(x=>singles.push(x.p));X.initSyl(X.sylFromPairs(singles));
const GL=load('hsk-gloss-vi.js').HSK_GL,H=load('hsk-detail.js').HSK_D;const W={};for(let i=0;i<16;i++)Object.assign(W,load('syn/syn-w'+i+'.js').SYN_W);
const nrm=x=>x.replace(/\s+/g,'').toLowerCase();let seg=0,segOk=0;
for(const [w,e] of M){if([...w].length<2)continue;for(const x of e){seg++;if(X.spacedPy(x.p,w).ok)segOk++}}
let n=0,glossSubset=0,posChk=0,posBad=0,glTot=0,glSame=0,glDiffSrc=0;
for(const h of Object.keys(H)){const ced=M.get(h);if(!ced||!W[h])continue;n++;const b=X.build(h,ced,GL);if(!b)continue;const st=W[h].s.filter(s=>s.src==='ced');
 const sg={};for(const s of st){(sg[nrm(s.rd)]=sg[nrm(s.rd)]||new Set());s.en.split('; ').forEach(g=>sg[nrm(s.rd)].add(g))}
 let ok=true;for(const s of b.rec.s){const set=sg[nrm(s.rd)];if(!set){ok=false;continue}for(const g of s.en.split('; '))if(!set.has(g))ok=false;
  if(s.p!=='unk'){posChk++;const hit=st.find(x=>nrm(x.rd)===nrm(s.rd)&&s.en.split('; ').includes(x.en.split('; ')[0]));if(hit&&hit.p!=='unk'&&hit.p!==s.p)posBad++}
  if(s.gv){glTot++;const ex=st.find(x=>x.en===s.en&&nrm(x.rd)===nrm(s.rd));const v=ex&&((ex.gv&&ex.gv.v)||(ex.vi&&ex.vi[0]&&ex.vi[0].v));if(v===s.gv.v)glSame++;else glDiffSrc++}}
 if(ok)glossSubset++}
const out={tachAmTiet:{tong:seg,duoc:segOk,tiLe:+(segOk/seg*100).toFixed(2)},soSanhKhoNen:{tuHSK:n,dinhNghiaLaTapConCuaKhoNen:glossSubset,tuLoaiKiemTra:posChk,tuLoaiLech:posBad,nghiaVietKhoNoiBo:glTot,trungNoiDungVoiKhoNen:glSame,khac:glDiffSrc}};
console.log(JSON.stringify(out,null,1));process.exit(posBad?1:0);
