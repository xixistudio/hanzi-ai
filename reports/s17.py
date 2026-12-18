from playwright.sync_api import sync_playwright
import json
RES=[]
def ok(n,c,d=''):
    RES.append(bool(c));print(('PASS ' if c else 'FAIL ')+n+('' if c else ' -> '+json.dumps(d,ensure_ascii=False,default=str)[:260]))
REL="""(h)=>{try{const d=document.createElement('div');d.innerHTML=synPlainHTML(h);return [...d.querySelectorAll('.dsn')].map(n=>[...n.querySelectorAll('.dvrel .dvsl')].map(x=>x.innerText).join(' | '))}catch(e){return 'ERR:'+e.message}}"""
FP="()=>{const s=JSON.stringify(window.SYN_W||null);let h=5381;for(let i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))|0}return h}"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':1000});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
    pg.goto('file:///home/claude/xixistudio/hanzi-ai/index.html');pg.wait_for_timeout(1500);pg.wait_for_function("typeof l2Open==='function'",timeout=20000)
    pg.evaluate("()=>{loadDetail(()=>{});loadCow(()=>{});loadKaikki(()=>{})}");pg.wait_for_timeout(2500)
    ev=pg.evaluate
    W=['地','几']
    ev("(ws)=>Promise.all(ws.map(h=>new Promise(r=>synLoad(h,()=>r(1)))))",W);pg.wait_for_timeout(300)
    syn0=ev(FP)
    rel0={h:ev(REL,h) for h in W}
    ok('G1 地 có cả hai nguồn quan hệ (COW và Kaikki) ở các nghĩa khác nhau',ev("()=>{const s=SYN_W['地'].s;return s.some(x=>(x.cr||[]).some(y=>y.src==='cow'))&&s.some(x=>(x.cr||[]).some(y=>y.src==='kk'))}"))
    for h in W:
        bad=[]
        for row in rel0[h] if isinstance(rel0[h],list) else []:
            if row and len(set(row.split(' | ')))!=len(row.split(' | ')): bad.append(row)
        ok(f'G2 {h}: không trùng dòng quan hệ trong cùng nghĩa',not bad and not isinstance(rel0[h],str),bad or rel0[h])
    sid=ev("()=>SYN_W['地'].s.find(x=>(x.cr||[]).some(y=>y.src==='cow')).id")
    ev("(sid)=>{const sn=SYN_W['地'].s.find(x=>x.id===sid);CW=cwLoad();CW.uv=CW.uv||{};CW.uv['地']=CW.uv['地']||{};CW.uv['地'][sid]={v:'(người dùng) nghĩa thử',t:Date.now(),inp:synInp(sn)};cwSave()}",sid)
    rel1={h:ev(REL,h) for h in W}
    ok('G3 sửa nghĩa người dùng trên nghĩa có quan hệ COW: quan hệ mọi nghĩa không đổi',rel1['地']==rel0['地'],{'b':rel0['地'][:3],'a':rel1['地'][:3]})
    ok('G4 sửa nghĩa người dùng hiện đúng trên nghĩa đó',ev("(h)=>{const d=document.createElement('div');d.innerHTML=synPlainHTML(h);return d.innerText.includes('(người dùng) nghĩa thử')}",'地'))
    ok('G5 sửa 地 không đổi quan hệ của 几 (từ khác)',rel1['几']==rel0['几'])
    ok('G6 dữ liệu syn không đổi khi sửa',ev(FP)==syn0)
    ev("(h)=>{CW=cwLoad();const o=(CW.uv||{})[h];if(o){delete CW.uv[h];if(!Object.keys(CW.uv).length)delete CW.uv}cwSave()}",'地')
    ok('G7 gỡ chỉnh sửa người dùng: quan hệ 地 trở lại đúng như ban đầu',ev(REL,'地')==rel0['地'])
    ok('G8 không có lỗi JavaScript',errs==[],errs[:3])
    print('SUMMARY',sum(RES),'/',len(RES));b.close()
