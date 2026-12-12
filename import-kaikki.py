#!/usr/bin/env python3
"""Nhập dữ liệu zh.wiktionary (Kaikki/wiktextract) vào kaikki-dict.js. Chạy lại được; không ghi vào dữ liệu khác.
Dùng:  python3 tools/import-kaikki.py <raw-wiktextract-data.jsonl.gz> [hsk-data.js] [kaikki-dict.js]
Chỉ lấy mục tiếng Trung có phiên âm Pinyin Standard-Chinese (Phổ thông); loại nghĩa có nhãn phương ngữ/vùng không xác định được là Phổ thông.
Không dịch, không viết lại, không bổ sung: mọi chữ trong file ra đều lấy nguyên từ nguồn."""
import sys,re,json,gzip,hashlib,subprocess,unicodedata,collections,os
from urllib.parse import quote
src=sys.argv[1];hskjs=sys.argv[2] if len(sys.argv)>2 else 'hsk-data.js';out=sys.argv[3] if len(sys.argv)>3 else 'kaikki-dict.js'
DATE='2026-12-12'
APP=json.loads(subprocess.run(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const o={};for(const lv in window.HSK)for(const r of window.HSK[lv])if(!o[r[0]])o[r[0]]=r[1];console.log(JSON.stringify(o))",hskjs],capture_output=True,text=True).stdout)
TRAD={}
_t=subprocess.run(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const o=[];for(const h in window.HSK_D)for(const r of window.HSK_D[h][2]||[])if(r[0]&&r[0]!==h)o.push([r[0],h,r[1]]);console.log(JSON.stringify(o))",os.path.join(os.path.dirname(os.path.abspath(hskjs)),'hsk-detail.js')],capture_output=True,text=True).stdout
for t,h,p in json.loads(_t or '[]'):
    if h in APP:TRAD.setdefault(t,[]).append((h,p))   # chỉ dùng làm KHÓA tra cứu; chữ phồn thể không được ghi vào dữ liệu app
def pyplain(p):return re.sub(r'[^a-z]','',unicodedata.normalize('NFD',p.lower().replace('ü','v')).encode('ascii','ignore').decode())
def tones(p):  # chuỗi dấu thanh 1-4 theo thứ tự (bỏ qua thanh nhẹ vì Kaikki viết liền, không tách âm tiết)
    n=unicodedata.normalize('NFD',p.lower());return ''.join(k for c in n for ch,k in (('\u0304','1'),('\u0301','2'),('\u030c','3'),('\u0300','4')) if c==ch)
POSV={'noun':'Danh từ','verb':'Động từ','adj':'Tính từ','adv':'Phó từ','conj':'Liên từ','intj':'Thán từ','pron':'Đại từ','prep':'Giới từ','classifier':'Lượng từ','particle':'Trợ từ','num':'Số từ','name':'Danh từ riêng','phrase':'Thành ngữ / cụm cố định','character':'Nghĩa của chữ','unknown':'Chưa rõ từ loại'}
TAGV={'figuratively':'nghĩa bóng','literally':'nghĩa đen','literary':'văn viết','obsolete':'lỗi thời','archaic':'cổ','attributive':'làm định ngữ','colloquial':'khẩu ngữ','slang':'tiếng lóng','historical':'lịch sử','neologism':'từ mới','Internet':'mạng Internet','dated':'cũ','formal':'trang trọng','derogatory':'miệt thị','euphemistic':'nói tránh','Erhua':'nhi hóa','informal':'thân mật','polite':'lịch sự','humorous':'hài hước','transitive':'ngoại động từ','intransitive':'nội động từ','countable':'đếm được','uncountable':'không đếm được','collective':'tập hợp','abbreviation':'viết tắt','Mainland-China':'dùng ở Trung Quốc đại lục','Taiwan':'dùng ở Đài Loan','Classical':'Hán văn cổ','anatomy':'giải phẫu','alt-of':'cách viết khác','form-of':'dạng của từ khác','honorific':'kính ngữ','broadly':'nghĩa rộng','ergative':'ergative','onomatopoeic':'từ tượng thanh','ideophonic':'từ tượng hình','idiomatic':'thành ngữ hóa','vulgar':'thô tục','sarcastic':'mỉa mai','endearing':'trìu mến','rare':'hiếm','Taiwanese-Mandarin':'Quan thoại Đài Loan','impersonal':'vô nhân xưng','rhetoric':'tu từ','proscribed':'bị cấm dùng','humble':'khiêm xưng','offensive':'xúc phạm','slur':'lăng mạ','poetic':'thơ ca','emphatic':'nhấn mạnh','exalted':'tôn kính','childish':'trẻ con','bureaucratese':'văn hành chính','nonstandard':'không chuẩn','ACG':'ACG (hoạt hình, truyện tranh, game)'}
TOPICV={'computing':'tin học','medicine':'y học','law':'luật','mathematics':'toán học','Buddhism':'Phật giáo','chemistry':'hóa học','military':'quân sự','biology':'sinh học','finance':'tài chính','physics':'vật lý','music':'âm nhạc','philosophy':'triết học','astronomy':'thiên văn','sports':'thể thao','business':'kinh doanh','economics':'kinh tế','linguistics':'ngôn ngữ học','religion':'tôn giáo','pathology':'bệnh lý học','geography':'địa lý','psychology':'tâm lý học','video-games':'trò chơi điện tử','mythology':'thần thoại','cooking':'nấu ăn','physiology':'sinh lý học','botany':'thực vật học','geometry':'hình học','statistics':'thống kê','education':'giáo dục','mahjong':'mạt chược','internet':'Internet','politics':'chính trị','geology':'địa chất','literature':'văn học','architecture':'kiến trúc','logic':'logic','railways':'đường sắt','agriculture':'nông nghiệp','electronics':'điện tử','chess':'cờ'}
DIAL_TAG_RE=re.compile(r'(?i)dialect|(^|-)Min($|-)|Taishan|Shanghai|Hakka|Cantonese|(^|-)Wu($|-)|Xiang|Hokkien|Teochew|Pinghua|(?<!Taiwanese)-Mandarin$|^Northern$')
DIAL_EN={'Cantonese','Min-Nan','Hokkien','Hakka','Teochew','Min-Dong','Taiwanese','Wu','Gan','Xiang','Jin','Min','Pinghua','dialectal','Eastern-Min','Southern-Min','Hainanese','Leizhou','Hong-Kong','Macau','Malaysia','Singapore','Sichuanese','Beijing','Northeastern','Zhongyuan','Jianghuai','Lan-Yin','Jilu','Jiaoliao','Shanghainese','Suzhou'}
DIAL_RE=re.compile(r'話|方言|粵|閩|吳語|吴语|客家|潮州|潮汕|漳|泉|廈|平話|香港|澳門|澳门|馬來|马来|新加坡|區域用語|区域用语|官話|官话|北京|东北|東北|晉語|赣|贛|湘語')
SAFE_RAW={'主要用於官話','主要用於官话','主要用於中國大陸','主要用於中国大陆','主要用於臺灣','主要用于台湾','主要用于中国大陆'}
def dialectal(s):
    if set(s.get('tags',[]))&DIAL_EN:return True
    if any(DIAL_TAG_RE.search(t) for t in s.get('tags',[])+s.get('raw_tags',[])):return True   # nhãn phương ngữ kiểu Min-Bei, Southwestern-Mandarin, Taishanese…
    for r in s.get('raw_tags',[]):
        if r in SAFE_RAW:continue
        if DIAL_RE.search(r):return True
    return False
REL={'synonyms':'syn','antonyms':'ant','related':'rel','hypernyms':'hyper','hyponyms':'hypo','coordinate_terms':'coord','meronyms':'mero','holonyms':'holo'}
st=collections.Counter();words={}
def sound(d):
    L=[];
    for z in d.get('sounds',[]):
        t=z.get('tags',[])
        if 'Pinyin' in t and 'Standard-Chinese' in t and 'Tongyong-Pinyin' not in t and z.get('zh_pron'):
            for c in re.split(r'[，,;、/]',re.sub(r'\s*\(.*?\)','',z['zh_pron'])):
                c=c.strip()
                if c and re.fullmatch(r"[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüêńňǹḿ' ·\-]+",c) and c not in L:L.append(c)   # bỏ đoạn ghi chú lẫn trong trường pinyin
    return L
def compat(a,b):  # cùng cách đọc: cùng chữ cái, thanh trùng (thanh nhẹ Kaikki viết liền nên chỉ so tiền tố)
    if pyplain(a)!=pyplain(b):return False
    x,y=tones(a),tones(b);return x.startswith(y) or y.startswith(x)
def nread(py):
    cl=[]
    for p in py:
        if not any(compat(p,q) for q in cl):cl.append(p)
    return len(cl)
def exs(s,h):
    L=s.get('examples',[]);keep=[];seen=set()
    simp=[e for e in L if 'Simplified-Chinese' in e.get('tags',[])]
    rom_simp={(e.get('roman'),) for e in simp}
    for e in L:
        t=e.get('tags',[]);x=e.get('text','').strip()
        if not x or x in seen:continue
        if 'Simplified-Chinese' in t or not({'Traditional-Chinese'}&set(t)):pass
        elif (e.get('roman'),) in rom_simp:continue   # đã có bản giản thể của cùng câu
        elif h not in x:continue                       # chỉ có bản phồn thể và không chắc là cùng chữ
        seen.add(x);o={'zh':x}
        if e.get('roman'):o['py']=e['roman']
        if e.get('translation'):o['tr']=e['translation']
        if e.get('ref'):o['ref']=e['ref']
        keep.append(o)
    return keep[:5],len(keep)
def build(d,h,w,pos,eid,py,m,via):
    gl=set();S=[]
    for i,s in enumerate(d.get('senses',[])):
        if 'glosses' not in s:st['skip_sense_no_gloss']+=1;continue
        if 'error-lua-timeout' in s.get('tags',[]):st['skip_sense_extract_error']+=1;continue   # nguồn báo lỗi trích xuất: dữ liệu có thể thiếu
        if dialectal(s):st['skip_sense_dialect_or_region']+=1;continue
        g=[x for x in s['glosses'] if x];
        if not g:continue
        ex,nex=exs(s,h);st['examples_dropped_trad_dup']+=0
        o={'id':f"{eid}#s{i}",'g':g,'hash':hashlib.sha1('|'.join(g).encode()).hexdigest()[:6]}
        tg=[TAGV.get(t,t) for t in s.get('tags',[]) if t not in ('no-gloss','Mandarin','Simplified-Chinese','Traditional-Chinese')];rt=[r for r in s.get('raw_tags',[]) if r not in tg]
        if tg:o['tg']=tg
        if rt:o['rt']=rt
        if s.get('topics'):o['tp']=[TOPICV.get(x,x) for x in s['topics']]
        if ex:o['ex']=ex;st['examples']+=len(ex)
        if s.get('alt_of'):o['alt']=[a.get('word') for a in s['alt_of'] if a.get('word')]
        if s.get('form_of'):o['form']=[a.get('word') for a in s['form_of'] if a.get('word')]
        cl=[c['classifier'] for c in s.get('classifiers',[]) if not(set(c.get('tags',[]))&(DIAL_EN|{'Traditional-Chinese'}))]
        if cl:o['cl']=list(dict.fromkeys(cl))
        en=[t['word'] for t in d.get('translations',[]) if t.get('lang_code')=='en' and t.get('sense') and t['sense'] in g and t.get('word')]
        if en:o['en']=list(dict.fromkeys(en))[:6];st['senses_with_en']+=1
        S.append(o);st['senses']+=1
        if g:st['senses_with_gloss']+=1
    if not S:st['skip_entry_no_usable_sense']+=1;return
    rel={}
    for k,t in REL.items():
        L=[]
        for r in d.get(k,[]):
            if r.get('word'):
                z={'w':r['word']}
                if r.get('roman'):z['py']=r['roman']
                if r.get('sense'):z['s']=r['sense']
                if z not in L:L.append(z)
        if L:rel[t]=L[:12];st['relations_'+t]+=len(rel[t])
    e={'id':eid+('@'+h if via else ''),'pos':pos,'pv':POSV.get(pos,pos),'pt':d.get('pos_title') or '','w':w,'py':py,'m':m,'via':'trad' if via else 'direct','url':'https://zh.wiktionary.org/wiki/'+quote(w),'s':S}
    if rel:e['rel']=rel
    words.setdefault(h,[]).append(e);st['entries']+=1
    if m==0:st['entries_pinyin_mismatch']+=1

def main():
    ent_n=collections.Counter()
    for line in gzip.open(src,'rt',encoding='utf8'):
        st['lines']+=1
        d=json.loads(line)
        if d.get('lang_code')!='zh' or d.get('pos') in ('soft-redirect','hard-redirect'):continue
        w=d.get('word');sf=[f['form'] for f in d.get('forms',[]) if f.get('tags')==['Simplified-Chinese'] and not f.get('raw_tags')]   # chỉ dạng giản thể chuẩn; bỏ dạng có thêm nhãn 'alternative' (biến thể, tiếng lóng mạng…)
        hs=[(x,None) for x in ([w]+sf) if x in APP][:1]
        if not hs and w in TRAD:hs=[(h2,[p2 for h3,p2 in TRAD[w] if h3==h2]) for h2 in dict.fromkeys(h3 for h3,_ in TRAD[w])]   # mục viết bằng chữ phồn thể: ghép qua bảng phồn-giản của hsk-detail.js, kèm cách đọc
        if not hs:continue
        st['entries_candidate']+=1
        py=sound(d)
        if not py:st['skip_no_mandarin_pinyin']+=1;continue
        pos=d.get('pos','unknown');ent_n[(w,pos)]+=1;eid=f"kaikki-zh:{w}:{pos}:{ent_n[(w,pos)]}"
        for h,ref in hs:
            if ref and not any(compat(p,q) for p in py for r in ref for q in re.split(r'\s*[/／;,]\s*',r) if q):continue   # cùng chữ phồn thể nhưng khác cách đọc: không thuộc từ này
            m=1 if any(compat(p,q) for p in py for q in re.split(r'\s*[/／;,]\s*',APP[h]) if q) else 0
            if m==1 and nread(py)>1 and pos in('unknown','character'):m=2   # mục chữ có nhiều cách đọc, nguồn không cho biết nghĩa thuộc cách đọc nào
            build(d,h,w,pos,eid,py,m,w!=h and h not in sf)
    st['words_matched']=len(words);st['app_words']=len(APP)
    meta={'name':'zh.wiktionary (dữ liệu Kaikki / wiktextract)','url':'https://kaikki.org/zhwiktionary/','source_page':'https://zh.wiktionary.org/','fetched':DATE,
     'license':'Nội dung Wiktionary: giấy phép CC BY-SA hoặc GFDL (tùy chọn) theo trang Wiktionary:Copyrights mà README chính thức của wiktextract chỉ tới. CHƯA xác nhận: trang giấy phép của Kaikki và của zh.wiktionary không truy cập được; chưa xác nhận số phiên bản CC BY-SA áp dụng cho bản dữ liệu này.',
     'license_url':'https://en.wiktionary.org/wiki/Wiktionary:Copyrights',
     'tool_license':'Công cụ trích xuất wiktextract (© 2018-2020 Tatu Ylonen) theo giấy phép MIT; giấy phép MIT này chỉ áp dụng cho công cụ, không thay cho giấy phép của nội dung Wiktionary (xem data-sources/kaikki/).',
     'attribution':'Mỗi mục có liên kết tới trang zh.wiktionary gốc, nơi xem lịch sử chỉnh sửa và người đóng góp. Dữ liệu trích bằng wiktextract và phân phối bởi Kaikki.org (https://kaikki.org).',
     'citation':'Tatu Ylonen. 2022. Wiktextract: Wiktionary as Machine-Readable Structured Data. LREC 2022, pp. 1317-1325 (README wiktextract đề nghị trích dẫn khi dùng trong công trình học thuật).',
     'sharealike':'Nội dung trong file này là bản trích từ Wiktionary. Nếu chọn CC BY-SA thì bản dẫn xuất phải giữ cùng giấy phép khi phân phối lại; cần xác nhận trước khi phân phối công khai.',
     'status':'Dữ liệu nguồn mở do cộng đồng biên soạn, chưa được xác minh trong Hanzi AI. Định nghĩa giữ nguyên chữ phồn thể như nguồn.'}
    open(out,'w',encoding='utf8').write('/* Tự sinh bởi tools/import-kaikki.py từ zh.wiktionary (Kaikki). Không sửa tay.\n   Giấy phép nội dung Wiktionary: CC BY-SA hoặc GFDL, CHƯA xác nhận đầy đủ (xem meta và data-sources/kaikki/). Phải giữ ghi nguồn khi phân phối lại. */\nwindow.KAIKKI_D='+json.dumps({'meta':meta,'w':words},ensure_ascii=False,separators=(',',':'))+';\n')
    print(json.dumps(st,ensure_ascii=False,indent=0))
main()
