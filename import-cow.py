#!/usr/bin/env python3
"""Nhập Chinese Open Wordnet (COW 1.1) vào cow-dict.js. Chạy lại được (kết quả giống nhau với cùng đầu vào).
Dùng:  python3 tools/import-cow.py <cow-1.1.xml> [hsk-data.js] [cow-dict.js]
Tải COW: https://github.com/bond-lab/cow/releases/download/v1.1/cow-1.1.tar.xz  (giấy phép: data-sources/cow/LICENSE)
Chỉ nhập những gì COW có: định nghĩa tiếng Trung, ví dụ, cùng synset, quan hệ synset. Không suy diễn."""
import sys,re,json,subprocess,xml.etree.ElementTree as ET,unicodedata
src=sys.argv[1];hskjs=sys.argv[2] if len(sys.argv)>2 else 'hsk-data.js';out=sys.argv[3] if len(sys.argv)>3 else 'cow-dict.js'
DATE='2026-12-12'
POS={'n':'名词','v':'动词','a':'形容词','s':'形容词','r':'副词'}
REL_KEEP={'antonym','similar','hypernym','hyponym','instance_hypernym','instance_hyponym','also','eq_synonym','entails','is_entailed_by','attribute','mero_part','holo_part','mero_member','holo_member','mero_substance','holo_substance','domain_topic','has_domain_topic','domain_region','has_domain_region','causes','is_caused_by','derivation','agent','exemplifies','is_exemplified_by'}
TM={'a':'āáǎà','e':'ēéěè','i':'īíǐì','o':'ōóǒò','u':'ūúǔù','ü':'ǖǘǚǜ'}
def syl(s):
    m=re.fullmatch(r'([a-zü:]+?)([1-5])?',s.lower().replace('u:','ü').replace('v','ü'))
    if not m:return s
    b,t=m.group(1),int(m.group(2) or 5)
    if t==5:return b
    for v in ('a','e'):
        if v in b:return b.replace(v,TM[v][t-1],1)
    if 'ou' in b:return b.replace('o',TM['o'][t-1],1)
    for v in reversed(b):
        if v in TM:
            i=b.rindex(v);return b[:i]+TM[v][t-1]+b[i+1:]
    return b
def pym(p):return ' '.join(syl(x) for x in p.split()) if p else ''
def norm(p):
    p=unicodedata.normalize('NFD',p.lower().replace('ü','v'));return re.sub(r'[^a-z]','',re.sub(r'[̀-ͯ]','',p)),''.join(c for c in p if c in '̄́̌̀')
def tones(p):  # chuỗi thanh điệu của cụm pinyin có dấu
    r=''
    for s in re.split(r'[\s\']+',p.strip()):
        n=unicodedata.normalize('NFD',s.lower());t='5'
        for c,k in (('̄','1'),('́','2'),('̌','3'),('̀','4')):
            if c in n:t=k
        r+=t
    return r
def pyplain(p):return re.sub(r'[^a-z]','',unicodedata.normalize('NFD',p.lower().replace('ü','v')).encode('ascii','ignore').decode())
# ---- đọc từ HSK của app
js=open(hskjs,encoding='utf8').read()
node=subprocess.run(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const o={};for(const lv in window.HSK)for(const r of window.HSK[lv])if(!o[r[0]])o[r[0]]={p:r[1],lv};console.log(JSON.stringify(o))",hskjs],capture_output=True,text=True)
APP=json.loads(node.stdout)
# ---- đọc COW
root=ET.parse(src).getroot();lex=root.find('Lexicon')
ent={};bysyn={}
for e in lex.findall('LexicalEntry'):
    L=e.find('Lemma');pr=L.find('Pronunciation');py=pym((pr.text or '').strip()) if pr is not None else ''
    d={'id':e.get('id'),'w':L.get('writtenForm'),'pos':L.get('partOfSpeech'),'py':py,'s':[]}
    ent[d['id']]=d
    for s in e.findall('Sense'):
        d['s'].append((s.get('synset'),s.get('id'),s.get('confidenceScore')))
        bysyn.setdefault(s.get('synset'),[]).append(d)
syn={}
for s in lex.findall('Synset'):
    syn[s.get('id')]={'ili':s.get('ili'),'pos':s.get('partOfSpeech'),'def':[(x.text or '').strip() for x in s.findall('Definition') if (x.text or '').strip()],'ex':[(x.text or '').strip() for x in s.findall('Example') if (x.text or '').strip()],'rel':[(r.get('relType'),r.get('target')) for r in s.findall('SynsetRelation')]}
def lem(sid,skip=None,n=5):
    seen=[];[seen.append(e['w']) for e in bysyn.get(sid,[]) if e['w']!=skip and e['w'] not in seen];return seen[:n]
words={};st={'app_words':len(APP),'matched_words':0,'senses':0,'defs':0,'ex':0,'rel':0,'py_mismatch':0,'skipped_no_pos':0,'low_conf':0}
byw={}
for e in ent.values():byw.setdefault(e['w'],[]).append(e)
for h,info in sorted(APP.items()):
    es=byw.get(h)
    if not es:continue
    res=[];seen=set()
    for e in es:
        for sid,senseid,cf in e['s']:
            if sid in seen:continue
            sy=syn.get(sid)
            if not sy or sy['pos'] not in POS:st['skipped_no_pos']+=1;continue
            seen.add(sid)
            m=2
            if e['py'] and info['p']:
                m=1 if any(pyplain(e['py'])==pyplain(q) and tones(e['py'])==tones(q) for q in re.split(r'\s*[/／;,]\s*',info['p']) if q) else 0
            if m==0:st['py_mismatch']+=1
            o={'id':senseid,'sy':sid,'ili':sy['ili'],'pos':POS[sy['pos']],'py':e['py'],'m':m}
            if cf:o['cf']=float(cf);st['low_conf']+=1 if float(cf)<0.7 else 0
            if sy['def']:o['def']=sy['def'];st['defs']+=1
            # Ví dụ trong COW thuộc cả synset, không thuộc riêng từ này: chỉ câu chứa chính chữ đang tra được xếp là ví dụ (ex); câu còn lại để riêng (exg)
            e1=[z for z in sy['ex'] if h in z];e2=[z for z in sy['ex'] if h not in z]
            if e1:o['ex']=e1;st['ex']+=len(e1)
            if e2:o['exg']=e2;st['exg']=st.get('exg',0)+len(e2)
            sm=[{'zh':x['w'],'py':x['py']} for x in bysyn[sid] if x['w']!=h][:8]
            seen_s=set();sm=[x for x in sm if not(x['zh'] in seen_s or seen_s.add(x['zh']))]
            if sm:o['mem']=sm
            rel={}
            for t,tg in sy['rel']:
                if t not in REL_KEEP or tg not in syn:continue
                w=lem(tg)
                if not w:continue
                rel.setdefault(t,[])
                if len(rel[t])<6:rel[t].append({'sy':tg,'w':w[:4]});st['rel']+=1
            if rel:o['rel']=rel
            res.append(o)
    if res:
        words[h]=res;st['matched_words']+=1;st['senses']+=len(res)
LIC=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','data-sources','cow','LICENSE'),encoding='utf8').read()
meta={'name':'Chinese Open Wordnet','version':'1.1','url':'https://bond-lab.github.io/cow/','repo':'https://github.com/bond-lab/cow','license':'Giấy phép kiểu WordNet (cho phép dùng, sao chép, sửa, phân phối với mọi mục đích nếu giữ thông báo bản quyền và tuyên bố miễn trừ); xem data-sources/cow/LICENSE','copyright':'Chinese Open Wordnet © 2013-2014 Francis Bond, Shan Wang; 2015-2022 Francis Bond, Luís Morgado da Costa; 2023-2026 Francis Bond. Đồng bộ với Princeton WordNet 3.0.','citation':'Shan Wang and Francis Bond. 2013. Building the Chinese Open Wordnet (COW): Starting from Core Synsets. ALR-11, IJCNLP 2013, pp 10-18.','fetched':DATE,'status':'Dữ liệu nguồn mở, chưa được xác minh trong Hanzi AI. README của COW 1.1 nói bản này được rà soát bằng mô hình AI, không phải bản đã được giáo viên kiểm tra.','pwn':'Cấu trúc synset dựa trên Princeton WordNet 3.0; thông báo giấy phép của Princeton WordNet không nằm trong gói COW 1.1, chưa được xác minh riêng.','licenseText':LIC}
open(out,'w',encoding='utf8').write('/* Tự sinh bởi tools/import-cow.py từ COW 1.1 (xem meta). Không sửa tay.\n   Chinese Open Wordnet: thông báo bản quyền và giấy phép dưới đây phải đi kèm mọi bản sao.\n'+LIC.replace('*/','* /')+'\n*/\nwindow.COW_D='+json.dumps({'meta':meta,'w':words},ensure_ascii=False,separators=(',',':'))+';\n')
print(json.dumps(st,ensure_ascii=False))
