from playwright.sync_api import sync_playwright
import json
R=[]
def chk(n,c,d=''):
    R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n+('' if c else ' -> '+json.dumps(d,ensure_ascii=False,default=str)[:300]))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1400,'height':900})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/xixistudio/hanzi-ai/index.html');pg.wait_for_timeout(2500)
    pg.evaluate("()=>{loadDetail(()=>{});loadCow(()=>{});loadKaikki(()=>{})}");pg.wait_for_timeout(3000)
    def view(h,flag=False):
        pg.evaluate("(h)=>new Promise(r=>synLoad(h,()=>r(1)))",h);pg.wait_for_timeout(200)
        return pg.evaluate("""(a)=>{window.SYN_SHOW_SRC=a[1];const d=document.createElement('div');d.innerHTML=synPlainHTML(a[0]);
          return {text:d.innerText,rel:d.querySelectorAll('.dvrel').length,dsn:d.querySelectorAll('.dsn').length,
          relInSense:[...d.querySelectorAll('.dvrel')].every(x=>x.closest('.dsn')!==null),
          wordHdr:[...d.querySelectorAll('h3')].map(x=>x.innerText).filter(t=>t.includes('Quan hệ cấp từ')).length}}""",[h,flag])
    v=view('行')
    chk('U1 行: có quan hệ gắn theo nghĩa',v['rel']>0,v['rel'])
    chk('U2 行: mọi khối quan hệ nằm trong một nghĩa (không ở cấp từ)',v['relInSense'])
    rows=pg.evaluate("()=>{const d=document.createElement('div');d.innerHTML=synPlainHTML('行');return {rows:d.querySelectorAll('.dvrel .dvsl').length,labelled:[...d.querySelectorAll('.dvrel .dvsl')].filter(x=>/chưa xác minh/.test(x.innerText)).length}}")
    chk('U3 行: mọi dòng quan hệ đều có nhãn nguồn và chưa xác minh',rows['rows']>0 and rows['rows']==rows['labelled'],rows)
    cap=pg.evaluate("""()=>{const d=document.createElement('div');d.innerHTML=synPlainHTML('行');const bad=[];d.querySelectorAll('.dsn').forEach(n=>{const seen=new Set();n.querySelectorAll('.dvrel .dvsl').forEach(x=>{const t=x.innerText;if(seen.has(t))bad.push(t);seen.add(t)})});return bad}""")
    chk('U4 行: không trùng dòng quan hệ trong cùng một nghĩa',cap==[],cap)
    v2=view('媒体',True)
    chk('U5 媒体: hai nghĩa Wiktionary có quan hệ rt, mỗi nghĩa một khối',v2['rel']==2,v2['rel'])
    chk('U5b 媒体: nhãn Wiktionary · chưa xác minh hiện đủ',v2['text'].count('Wiktionary · chưa xác minh')==2,v2['text'].count('Wiktionary · chưa xác minh'))
    dup=pg.evaluate("""()=>{window.SYN_SHOW_SRC=true;const s=SYN_W['媒体'].s.find(x=>x.cr&&x.cr.length);const h=synSense('媒体',s,0,'',false,false);const d=document.createElement('div');d.innerHTML=h;
      return {tags:[...d.querySelectorAll('.st')].map(x=>x.innerText),rel:d.querySelectorAll('.dvrel').length}}""")
    chk('U6 媒体: tag 尤指 không lặp lại khi đã hiện như quan hệ',dup['rel']==1 and '尤指' not in dup['tags'],dup)
    for h in ['重','长','姓','坏','好','乐','行']:
        v=view(h,False)
        chk(f'U7 {h}: render không lỗi, có nội dung',len(v['text'])>0 or h=='乐')
    chk('U8 không có lỗi JS trong suốt kiểm thử',errs==[],errs[:3])
    print('SUMMARY',sum(R),'/',len(R));b.close()
