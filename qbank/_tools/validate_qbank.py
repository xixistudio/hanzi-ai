# -*- coding: utf-8 -*-
"""Kiểm định tự động ngân hàng bài tập (không thay thế việc duyệt của giáo viên).
Dùng:  python3 _tools/validate_qbank.py [thư_mục_chứa_hsk-grammar.js]
Kiểm: cấu trúc, ID duy nhất, grammar_id/official_ids khớp dữ liệu gốc, đáp án nằm trong lựa chọn, trùng lặp,
thứ tự từ (reorder), pinyin khớp số chữ Hán, chữ phồn thể thường gặp, độ dài giải thích."""
import json,glob,os,re,sys,subprocess,itertools
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=sys.argv[1] if len(sys.argv)>1 else None
NEED=['id','grammar_id','hsk_level','question_type','difficulty','question','correct_answer','explanation_vi','pinyin','translation_vi','tags','answer_sentence']
TYPES={'choose_answer','fill_blank','reorder','fix_error','choose_sentence'}
TRAD=set('們個這說還見對從現開關東區醫臺愛車學習國會長時間書買賣讀請讓門問題頭點裡過後歲'.replace('開','開'))
P=re.compile(r'[，。？！：；、,.?!:;\s“”"…]')
norm=lambda s:P.sub('',s)
errs=[];warn=[]
def E(q,m):errs.append('%s: %s'%(q.get('id','?'),m))
def W(q,m):warn.append('%s: %s'%(q.get('id','?'),m))
known=None
if SRC and os.path.exists(os.path.join(SRC,'hsk-grammar.js')):
    js='''const vm=require('vm'),fs=require('fs');const w={};w.window=w;vm.createContext(w);
for(const f of ['hsk-grammar.js','hsk-grammar-official.js'])vm.runInContext(fs.readFileSync(process.argv[1]+'/'+f,'utf8'),w);
const o={};for(const L in w.HSK_G)w.HSK_G[L].forEach((m,i)=>o[L+'-'+i]=m[0]);
console.log(JSON.stringify({g:o,o:w.HSK_GO.official.map(x=>x.id)}))'''
    known=json.loads(subprocess.check_output(['node','-e',js,SRC]).decode())
seen_id=set();seen_sent={};seen_q={};stats={}
files=sorted(glob.glob(os.path.join(ROOT,'hsk-grammar','*','*.json')))
for f in files:
    d=json.load(open(f,encoding='utf-8'))
    if known:
        if d['grammar_id'] not in known['g']:errs.append('%s: grammar_id không có trong HSK_G'%d['grammar_id'])
        else:
            if known['g'][d['grammar_id']]!=d['title']:warn.append('%s: title khác dữ liệu gốc (%s)'%(d['grammar_id'],known['g'][d['grammar_id']]))
        for o in d['official_ids']:
            if o not in known['o']:errs.append('%s: official id %s không tồn tại'%(d['grammar_id'],o))
    for q in d['questions']:
        for k in NEED:
            if k not in q or q[k] in ('',None,[]):E(q,'thiếu trường '+k)
        if q['id'] in seen_id:E(q,'ID trùng')
        seen_id.add(q['id'])
        if q['grammar_id']!=d['grammar_id']:E(q,'grammar_id không khớp file')
        if q['question_type'] not in TYPES:E(q,'question_type lạ')
        if q.get('review',{}).get('human_verified'):W(q,'human_verified=true: hãy chắc đã có người duyệt thật')
        t=q['question_type'];s=norm(q['answer_sentence'])
        stats.setdefault(d['grammar_id'],{}).setdefault(t,0);stats[d['grammar_id']][t]+=1
        if s in seen_sent:E(q,'câu đáp án trùng với '+seen_sent[s])
        seen_sent[s]=q['id']
        if t in('choose_answer','choose_sentence'):
            o=[x['text'] for x in q['options']]
            if len(o)!=4 or len(set(o))!=4:E(q,'cần 4 lựa chọn khác nhau')
            if q['correct_answer'] not in o:E(q,'đáp án không nằm trong lựa chọn')
            elif q['options'][o.index(q['correct_answer'])]['key']!=q['correct_key']:E(q,'correct_key sai')
            if t=='choose_sentence' and sum(norm(x)==s for x in o)!=1:E(q,'câu đáp án phải khớp đúng 1 lựa chọn')
        if t=='choose_answer' and '___' in q['question']:
            filled=q['question'].replace('___',q['correct_answer'].replace('……','___'))
            if q['correct_answer'].count('……')==0 and norm(filled)!=s and q['question'].count('___')==1:
                W(q,'câu điền đáp án khác answer_sentence (kiểm tra tay)')
        if t=='fill_blank':
            n=q['question'].count('___');ca=q['correct_answer'];ca=ca if isinstance(ca,list) else [ca]
            if n!=len(ca):E(q,'số chỗ trống %d ≠ số đáp án %d'%(n,len(ca)))
            parts=q['question'].split('___');txt=parts[0]
            for a,pt in zip(ca,parts[1:]):txt+=a+pt
            if 'A：' in txt or 'B：' in txt:txt=txt.split('B：')[-1]
            if norm(txt)!=s:E(q,'điền đáp án không ra answer_sentence: '+txt)
            for acc in q.get('accepted_answers',[]):
                a=acc if isinstance(acc,list) else [acc]
                if len(a)!=n:E(q,'accepted_answers sai số chỗ trống')
        if t=='reorder':
            w=q['words']
            if norm(''.join(w))==s:E(q,'từ chưa xáo trộn')
            if sorted(norm(q['answer_sentence']))!=sorted(''.join(w)):E(q,'words không đủ/thừa so với đáp án')
            for a in q.get('accepted_answers',[]):
                if sorted(norm(a))!=sorted(''.join(w)):E(q,'accepted không dùng đúng bộ từ')
            if len(set(w))<len(w) and not q.get('accepted_answers'):W(q,'có từ lặp: nên kiểm tra các thứ tự khác')
        if t=='fix_error':
            if norm(q['wrong_sentence'])==s:E(q,'câu sai trùng câu đúng')
            for a in q.get('accepted_answers',[]):
                if norm(a)==norm(q['wrong_sentence']):E(q,'accepted trùng câu sai')
        han=re.sub(r'[^一-鿿]','',q['answer_sentence']);syl=re.findall(r'[A-Za-zǖüāáǎàēéěèīíǐìōóǒòūúǔù]+',q['pinyin'])
        if len(han)!=len(syl):E(q,'pinyin %d âm tiết ≠ %d chữ Hán'%(len(syl),len(han)))
        if any(c in TRAD for c in q['answer_sentence']+q['question']):E(q,'có chữ phồn thể')
        if len(q['explanation_vi'])<60:W(q,'giải thích ngắn')
        if t in('choose_answer','choose_sentence'):
            wrong=[x['text'] for x in q['options'] if x['text']!=q['correct_answer']]
            if not any(w[:2] in q['explanation_vi'] or w in q['explanation_vi'] for w in wrong[:1]) and t=='choose_answer':
                W(q,'giải thích có thể chưa nhắc phương án sai')
        k=norm(q['question']) if t!='fix_error' else norm(q['wrong_sentence'])
        if t not in('choose_sentence','reorder') and k in seen_q:E(q,'đề trùng '+seen_q[k])
        seen_q[k]=q['id']
# kiểm tra tương đồng gần (cùng khung câu)
qs=[]
for f in files:
    qs+= json.load(open(f,encoding='utf-8'))['questions']
for a,b in itertools.combinations(qs,2):
    x,y=norm(a['answer_sentence']),norm(b['answer_sentence'])
    if a['grammar_id']==b['grammar_id'] and len(x)>6:
        common=sum(1 for c in set(x) if c in y)/max(len(set(x)),1)
        if common>0.85 and x!=y:W(a,'rất giống %s'%b['id'])
man=json.load(open(os.path.join(ROOT,'manifest.json'),encoding='utf-8'))
tot=sum(i['count'] for i in man['sources']['hsk-grammar']['items'])
if tot!=len(qs):errs.append('manifest total %d ≠ %d câu'%(tot,len(qs)))
print('Số file: %d | Số câu: %d'%(len(files),len(qs)))
for g,v in stats.items():print(' ',g,v)
print('LỖI: %d'%len(errs));[print('  ✗',e) for e in errs]
print('CẢNH BÁO: %d'%len(warn));[print('  !',w) for w in warn]
sys.exit(1 if errs else 0)
