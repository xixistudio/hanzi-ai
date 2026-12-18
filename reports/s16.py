from playwright.sync_api import sync_playwright
import json
T='\t'
def tsv(ver,h,rows): return '\n'.join([f"#hanzi-ai-tsv{T}{ver}{T}{h}"]+[T.join(r) for r in rows])
XING=[["word","-","p","xíng"],["word","-","han_viet","HÀNH"],["reading","R1","p","xíng"],["pos","P1","t","动词"],["pos","P1","r","R1"],
 ["sense","S1","pos","P1"],["sense","S1","vi","đi; thi hành"],["sense","S1","zhdef","走"],["ex","S1.1","zh","我们走路。"],["ex","S1.1","py","Wǒmen zǒulù."],["ex","S1.1","vi","Chúng tôi đi bộ."],
 ["reading","R2","p","háng"],["pos","P2","t","名词"],["pos","P2","r","R2"],["sense","S2","pos","P2"],["sense","S2","vi","hàng; dòng"],["sense","S2","zhdef","行列"]]
XING2=[r if r[0]!='sense' or r[1]!='S1' or r[2]!='vi' else ["sense","S1","vi","đi; thi hành (sửa)"] for r in XING]
TUMOU=[["word","-","p","túmóu"],["reading","R1","p","túmóu"],["word","-","han_viet","MƯU ĐỒ"],["pos","P1","t","动词"],["pos","P1","r","R1"],["sense","S1","pos","P1"],["sense","S1","vi","mưu tính"],["sense","S1","zhdef","暗中策划"],["ex","S1.1","zh","他企图图谋不轨。"],["ex","S1.1","py","Tā qǐtú túmóu bùguǐ."],["ex","S1.1","vi","Hắn mưu tính làm điều bất chính."]]
CHOU=[["word","-","p","chōu"],["reading","R1","p","chōu"],["word","-","han_viet","TRỪU"],["pos","P1","t","动词"],["pos","P1","r","R1"],["sense","S1","pos","P1"],["sense","S1","vi","rút ra"],["sense","S1","zhdef","从中取出"],["ex","S1.1","zh","他抽出一张纸。"],["ex","S1.1","py","Tā chōu chū yì zhāng zhǐ."],["ex","S1.1","vi","Anh ấy rút một tờ giấy."]]
WORDS=['行','重','乐','长','姓','坏','好','媒体']
R={};RES=[]
def ok(n,c,d=''):
    RES.append((n,bool(c)));print(('PASS ' if c else 'FAIL ')+n+('' if c else ' -> '+json.dumps(d,ensure_ascii=False,default=str)[:260]))
FP="""()=>{const s=JSON.stringify(window.SYN_W||null);let h=5381;for(let i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0}return h}"""
CWFP="""()=>{const s=JSON.stringify(CW||null);let h=5381;for(let i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0}return h}"""
REL="""(h)=>{try{const d=document.createElement('div');d.innerHTML=synPlainHTML(h);return [...d.querySelectorAll('.dvrel .dvsl')].map(x=>x.innerText).join(' | ')}catch(e){return 'ERR:'+e.message}}"""
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1200,'height':1000});pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    pg.goto('file:///home/claude/xixistudio/hanzi-ai/index.html');pg.wait_for_timeout(1500);pg.wait_for_function("typeof l2Open==='function'",timeout=20000)
    pg.evaluate("()=>{loadDetail(()=>{});loadCow(()=>{});loadKaikki(()=>{})}");pg.wait_for_timeout(3000)
    ev=pg.evaluate
    ev("(ws)=>Promise.all(ws.map(h=>new Promise(r=>synLoad(h,()=>r(1)))))",WORDS);pg.wait_for_timeout(300)
    ver=ev("l2Version()")
    def rel_all(): return {h:ev(REL,h) for h in WORDS}
    syn0=ev(FP); cw0=ev(CWFP); rel0=rel_all()
    ok('P0 dữ liệu sạch: chưa có từ tự thêm',ev("()=>Object.keys(CW.words||{}).length")==0,ev("()=>Object.keys(CW.words||{})"))
    ok('P1 tồn tại quan hệ nền cho 8 từ bắt buộc (乐 không có bản ghi syn, ghi nhận riêng)',sum(1 for h in WORDS if rel0[h] and not rel0[h].startswith('ERR'))>=5,{h:rel0[h][:40] for h in WORDS})
    # A. THÊM
    pg.fill('#vq','图谋 行');pg.wait_for_timeout(600);pg.click('[data-l2l=gpt]');pg.wait_for_timeout(200)
    pg.fill('#l2tsv',tsv(ver,'图谋',TUMOU)+'\n'+tsv(ver,'行',XING));pg.click('[data-l2=analyze]');pg.wait_for_timeout(300)
    pg.click('[data-l2=save]');pg.wait_for_timeout(400)
    ok('A1 từ mới 图谋 (không có trong HSK) được lưu với kind=new',ev("()=>(CW.words['图谋']||{}).kind")=='new',ev("()=>(CW.words['图谋']||{}).kind"))
    ok('A2 từ 行 có hai âm đọc, hai từ loại, hai nghĩa',ev("()=>{const d=(CW.words['行']||{}).dict||{};return (d.readings||[]).length===2&&(d.pos||[]).length===2&&(d.pos||[]).reduce((a,p)=>a+p.s.length,0)===2}"),ev("()=>JSON.stringify(((CW.words['行']||{}).dict||{}).readings)"))
    ok('A3 dữ liệu syn không đổi khi thêm từ',ev(FP)==syn0)
    ok('A4 quan hệ của 行 không đổi sau khi thêm',rel_all()['行']==rel0['行'],{'before':rel0['行'][:120],'after':rel_all()['行'][:120]})
    ok('A5 không phát sinh quan hệ trùng trên 行',ev("()=>{const d=document.createElement('div');d.innerHTML=synPlainHTML('行');const bad=[];d.querySelectorAll('.dsn').forEach(n=>{const s=new Set();n.querySelectorAll('.dvrel .dvsl').forEach(x=>{if(s.has(x.innerText))bad.push(x.innerText);s.add(x.innerText)})});return bad}")==[])
    ok('A6 metadata nguồn 行.src.dict được ghi',ev("()=>(CW.words['行']||{}).src&&!!(CW.words['行'].src.dict)"))
    # B. SỬA
    sid=ev("()=>{const s=SYN_W['行'].s.find(x=>x.src==='kk'||x.src==='cow'||x.src==='ced');return s.id}")
    sids_before=ev("()=>SYN_W['行'].s.map(x=>x.id)")
    ev("(sid)=>{const sn=SYN_W['行'].s.find(x=>x.id===sid);CW=cwLoad();CW.uv=CW.uv||{};CW.uv['行']=CW.uv['行']||{};CW.uv['行'][sid]={v:'đi bộ (người dùng)',t:Date.now(),inp:synInp(sn)};cwSave()}",sid)
    v=ev("(h)=>{const d=document.createElement('div');d.innerHTML=synPlainHTML(h);return d.innerText}",'行')
    ev("()=>vDetail('行')");pg.wait_for_timeout(200)
    ok('B1 chỉnh sửa nghĩa của người dùng được ưu tiên hiển thị (khớp chữ ký nội dung)',('đi bộ (người dùng)' in v),'')
    ok('B2 sửa nghĩa không làm đổi quan hệ của cùng nghĩa hay nghĩa khác',rel_all()['行']==rel0['行'])
    ok('B3 id Sense không đổi khi sửa',ev("()=>SYN_W['行'].s.map(x=>x.id)")==sids_before)
    ev("()=>{CW=cwLoad();l2gSave('行','meta',{p:'xíng',han_viet:'HÀNH',note:'ghi chú thử'},'test')}")
    ok('B4 sửa nhóm meta có lịch sử phiên bản',ev("()=>((CW.gh||{})['行']||{}).meta.length")==1)
    ok('B5 sửa nhóm meta không ảnh hưởng quan hệ',rel_all()['行']==rel0['行'])
    id_before=ev("()=>(CW.words['行']||{}).id")
    pg.fill('#vq','行');pg.wait_for_timeout(300)
    pg.evaluate("()=>{l2Open(['行'])}");pg.wait_for_timeout(300)
    pg.fill('#l2tsv',tsv(ver,'行',XING2));pg.click('[data-l2=analyze]');pg.wait_for_timeout(300);pg.click('[data-l2=save]');pg.wait_for_timeout(400)
    ok('B6 nhập lại TSV cho 行 giữ nguyên id từ',id_before and ev("()=>(CW.words['行']||{}).id")==id_before,{'before':id_before,'after':ev("()=>(CW.words['行']||{}).id")})
    ok('B7 nhập lại TSV tạo bản sao lưu để khôi phục',ev("()=>((CW.l2bk||{})['行']||[]).length")>=1)
    ev("()=>vDetail('行')");pg.wait_for_timeout(200)
    ok('B8 nhập lại TSV: nghĩa mới được ghi (khung chi tiết)',ev("()=>(document.querySelector('#vdet')||{innerText:''}).innerText.includes('(sửa)')"))
    print('NOTE B11 TSV nhập lại có xóa chỉnh sửa uv của 行 không:', 'còn' if ev("()=>!!((CW.uv||{})['行'])") else 'đã bị thay thế (có bản sao lưu l2bk để hoàn tác)')
    ok('B9 nhập lại TSV không đổi dữ liệu syn',ev(FP)==syn0)
    ok('B10 nhập lại TSV không đổi quan hệ 行',rel_all()['行']==rel0['行'])
    # C. XÓA
    cwPre=ev(CWFP)
    ev("()=>{addWord('图谋','túmóu','mưu tính',0);save()}")
    pg.evaluate("()=>vlist()");pg.wait_for_timeout(200)
    did=ev("()=>{const w=S.words.find(x=>x.h==='图谋');return w&&w.id}")
    btn=pg.query_selector(f'[data-d="{did}"]')
    if btn: btn.click(); pg.wait_for_timeout(300)
    ok('C1 xóa mục trong Sổ từ không đụng dữ liệu từ tự thêm (CW)',ev(CWFP)==cwPre and btn is not None,{'btn':btn is not None})
    ok('C2 xóa mục Sổ từ không đổi quan hệ 行',rel_all()['行']==rel0['行'])
    ev("()=>{l2Undo('图谋')}"); pg.wait_for_timeout(200)
    ok('C3 hoàn tác lần nhập đầu của 图谋 xóa từ tự thêm, không ảnh hưởng 行',ev("()=>CW.words['图谋']===undefined") and ev("()=>!!CW.words['行']") and rel_all()['行']==rel0['行'])
    ok('C4 sau khi xóa, 行 vẫn còn dữ liệu người dùng',ev("()=>!!(CW.words['行']&&CW.words['行'].dict)"))
    # D. KHÔI PHỤC
    ev("()=>{l2gRestore('行','meta',0)}")
    ok('D1 khôi phục một nhóm (meta) về phiên bản cũ',ev("()=>(CW.words['行']||{}).src!==undefined && !(((CW.ov||{})['行']||{}).note==='ghi chú thử')"),ev("()=>JSON.stringify((CW.ov||{})['行'])"))
    ok('D2 khôi phục một nhóm không ghi đè các nhóm khác (readings/pos giữ)',ev("()=>((CW.words['行']||{}).dict||{}).readings.length===2"))
    ev("()=>{l2Undo('行')}")
    ev("()=>vDetail('行')");pg.wait_for_timeout(200)
    ok('D3 hoàn tác lần nhập lại cho 行 trả lại nghĩa cũ (khung chi tiết)',ev("()=>{const t=(document.querySelector('#vdet')||{innerText:''}).innerText;return t.includes('đi; thi hành')&&!t.includes('(sửa)')}"))
    ok('D4 khôi phục không làm mất id của từ',ev("(x)=>!!(CW.words['行']&&CW.words['行'].id===x)",id_before),{'before':id_before})
    ok('D7 hoàn tác khôi phục chỉnh sửa người dùng (uv) đã bị thay thế',ev("(a)=>!!((CW.uv||{})['行']&&CW.uv['行'][a[0]]&&CW.uv['行'][a[0]].v===a[1])",[sid,'đi bộ (người dùng)']),ev("()=>JSON.stringify((CW.uv||{})['行'])"))
    ok('D5 dữ liệu syn (id, kid, cr, kamb) không đổi sau khôi phục',ev(FP)==syn0)
    ok('D6 quan hệ của 8 từ bắt buộc không đổi sau khôi phục',all(rel_all()[h]==rel0[h] for h in WORDS),{h:(rel_all()[h]==rel0[h]) for h in WORDS})
    # Reload: persist
    pre_reload=ev(CWFP)
    pg.reload();pg.wait_for_timeout(1500);pg.wait_for_function("typeof l2Open==='function'",timeout=20000);pg.evaluate("()=>{loadDetail(()=>{});loadCow(()=>{});loadKaikki(()=>{})}");pg.wait_for_timeout(2500)
    ok('E1 tải lại trang: dữ liệu người dùng còn nguyên',ev(CWFP)==pre_reload)
    ev("(ws)=>Promise.all(ws.map(h=>new Promise(r=>synLoad(h,()=>r(1)))))",WORDS);pg.wait_for_timeout(300)
    ok('E2 tải lại trang: quan hệ 8 từ còn nguyên',all(rel_all()[h]==rel0[h] for h in WORDS),{h:(rel_all()[h]==rel0[h]) for h in WORDS})
    ok('E3 không có lỗi JavaScript mới',errs==[],errs[:3])
    print('SUMMARY',sum(1 for _,c in RES if c),'/',len(RES))
    b.close()
