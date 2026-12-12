/* Bộ phân tích cú pháp rút gọn cho "Phân tích cấu trúc câu" (CKY, quy tắc là dữ liệu).
   Đầu vào: mảng token {w, py, cats}; cats = các nhóm từ loại rút từ cau-pos-ud.js và cau-pos-closed.js.
   Đầu ra: cây nhị phân có nhãn quan hệ và chức năng, hoặc phân tích MỘT PHẦN kèm các đoạn chưa phân tích.
   Không tạo cấu trúc khi không có quy tắc phù hợp. Mọi quy tắc đều ghi nhãn và trọng số để người đọc kiểm tra. */
(function(){
const CAT_OF={n:'N',nr:'N',ns:'N',nz:'N',ng:'N',nt:'N',r:'R',t:'T',f:'LOC',v:'V',vn:'V',a:'A',an:'A',ad:'D',d:'D',m:'M',q:'Q',qt:'Q',qv:'Q',p:'P',c:'C',cc:'C',u:'U',y:'Y'};
const CAT_VI={LE:'Trợ từ 了',BA:'Giới từ 把',BEI:'Giới từ 被',JIAN:'Động từ 兼语',YOU:'Động từ 有',VC:'Động từ nêu ý kiến',CS:'Vế có liên từ',EXIST:'Cụm tồn hiện',LOCNP:'Địa điểm',JV:'Cụm 兼语',ADE:'Cụm 地',CPA:'Liên từ + vế',CPV:'Liên từ + vế',BAP:'Cụm 把',BEIP:'Cụm 被',SHI:'Động từ 是',DEM:'Đại từ chỉ định',DVL:'V + 了',YB:'一边/一面',YBP:'一边 + động ngữ',ZHE:'Trợ từ 着',VZ:'V + 着',VR:'V + bổ ngữ',RC:'Bổ ngữ kết quả',NEGP:'Phó từ 不',PCP:'不 + bổ ngữ kết quả',PCV:'V + bổ ngữ khả năng',NQ:'没有/不',TQ:'Đơn vị thời gian',DV:'Động từ 双宾',DVP:'Động từ + tân ngữ gián tiếp',SHD:'Cụm 是 + phần nhấn mạnh',UF:'Trợ từ 的',VLE:'Động từ + 了',DC:'Liên từ (sau chủ ngữ)',S:'Câu',NP:'Danh ngữ',VP:'Động ngữ',AP:'Tính ngữ',PP:'Giới ngữ',PRED:'Vị ngữ',NUM:'Số lượng',DE:'Cụm 的',CONJP:'Liên ngữ',CP:'Bổ ngữ',
  N:'Danh từ',V:'Động từ',A:'Tính từ',D:'Phó từ',R:'Đại từ',T:'Thời gian',M:'Số từ',Q:'Lượng từ',P:'Giới từ',C:'Liên từ',U:'Trợ từ 的/得/地',Y:'Trợ từ ngữ khí',NV:'Động/tính danh từ',LOC:'Phương vị',X:'Chưa rõ từ loại',XW:'Chưa xác định',MOD:'Động từ năng nguyện'};
/* Quy tắc đơn (unary): con -> cha, trọng số, nhãn */
const UN=[
 ['N','NP',0,'danh ngữ'],['T','NP',0,'danh ngữ thời gian'],['R','NP',0,'đại từ'],
 ['V','VP',0,'động ngữ'],['A','AP',0,'tính ngữ'],['VP','PRED',0,'vị ngữ'],['AP','PRED',0,'vị ngữ'],
 ['DE','NP',1,'cụm 的 làm danh ngữ'],['EXIST','VP',0,'động ngữ tồn hiện'],['XW','VP',3,'vị ngữ: từ chưa có từ loại, chức năng chỉ suy từ vị trí trong câu (không gán từ loại cho từ)'],['VP','S',1.5,'câu không có chủ ngữ (vế câu)'],['VR','VP',0,'động ngữ có bổ ngữ'],['PCV','VP',0.1,'động ngữ có bổ ngữ khả năng'],['NUM','PRED',1.2,'vị ngữ số lượng (vd. tuổi, số lượng)'],['AP','S',1.6,'vế câu tính ngữ không có chủ ngữ'],['VLE','VP',0.2,'động từ + 了'],['S','PRED',1.5,'vị ngữ là cụm chủ–vị (主谓谓语: vị ngữ có chủ ngữ nhỏ riêng)']
];
/* Quy tắc nhị phân: [trái, phải, cha, trọng số, quan hệ, chức năng trái, chức năng phải] */
const BIN=[
 ['M','Q','NUM',0,'số lượng','số từ','lượng từ'],
 ['DEM','Q','NUM',0,'指量 (đại từ chỉ định + lượng từ)','đại từ chỉ định','lượng từ'],
 ['NUM','NP','NP',0,'偏正 phụ–chính','định ngữ số lượng','trung tâm ngữ'],
 ['NP','NP','NP',2.5,'偏正 phụ–chính','định ngữ','trung tâm ngữ'],
 ['NP','LOC','NP',0.5,'偏正 (phương vị)','định ngữ','trung tâm ngữ'],
 ['NP','U','DE',1,'cụm 的','định ngữ','trợ từ 的'],
 ['S','U','DE',1,'cụm 的 (mệnh đề định ngữ: chủ–vị + 的)','mệnh đề định ngữ','trợ từ 的'],
 ['VP','U','DE',1,'cụm 的','định ngữ','trợ từ 的'],
 ['AP','U','DE',1,'cụm 的','định ngữ','trợ từ 的'],
 ['DE','NP','NP',0,'偏正 phụ–chính','định ngữ','trung tâm ngữ'],
 ['AP','NP','NP',0.5,'偏正 phụ–chính','định ngữ','trung tâm ngữ'],
 ['C','NP','CONJP',0,'联合 đẳng lập','liên từ','thành phần liên hợp'],
 ['NP','CONJP','NP',0,'联合 đẳng lập','thành phần liên hợp','liên từ + thành phần'],
 ['D','AP','AP',0,'状中 trạng–trung','trạng ngữ','trung tâm ngữ'],
 ['D','VP','VP',0.5,'状中 trạng–trung','trạng ngữ','trung tâm ngữ'],
 ['DC','AP','AP',0.5,'liên từ đứng sau chủ ngữ + tính ngữ','liên từ','tính ngữ'],
 ['DC','VP','VP',0.5,'liên từ đứng sau chủ ngữ + động ngữ','liên từ','động ngữ'],
 ['NP','VP','VP',3,'状中 trạng–trung (danh ngữ làm trạng ngữ)','trạng ngữ','trung tâm ngữ'],
 ['T','VP','VP',0.5,'状中 trạng–trung (thời gian)','trạng ngữ thời gian','trung tâm ngữ'],
 ['T','AP','AP',0.5,'状中 trạng–trung (thời gian)','trạng ngữ thời gian','trung tâm ngữ'],
 ['T','S','S',0.8,'trạng ngữ thời gian đứng đầu câu','trạng ngữ thời gian','câu'],
 ['T','T','T',0.3,'ghép từ chỉ thời gian','thời gian','thời gian'],
 ['PP','S','S',1.2,'trạng ngữ giới ngữ đứng đầu câu','trạng ngữ','câu'],
 ['V','NP','VP',0,'动宾 động–tân','trung tâm ngữ (động từ)','tân ngữ'],
 ['V','VP','VP',1.2,'动宾 (tân ngữ là cụm động)','trung tâm ngữ (động từ)','tân ngữ'],
 ['V','LE','VLE',0.3,'động từ + 了','động từ','trợ từ 了'],
 ['VLE','NP','VP',0,'动宾 (了 đứng sau động từ)','trung tâm ngữ + 了','tân ngữ'],
 ['AP','U','ADE',0,'cụm + 地','định ngữ','trợ từ 地'],
 ['ADE','VP','VP',0,'trạng ngữ (có 地)','trạng ngữ','trung tâm ngữ'],
 ['C','AP','CPA',0,'liên từ + tính ngữ (quan hệ vế)','liên từ','tính ngữ'],
 ['C','VP','CPV',0,'liên từ + động ngữ (quan hệ vế)','liên từ','động ngữ'],
 ['AP','CPA','AP',0.5,'liên từ + tính ngữ','tính ngữ','liên từ + tính ngữ'],
 ['VP','CPV','VP',0.5,'liên từ + động ngữ','động ngữ','liên từ + động ngữ'],
 ['V','RC','VR',0.6,'中补 trung–bổ','trung tâm ngữ','bổ ngữ kết quả'],
 ['V','V','VR',1.0,'中补 trung–bổ','trung tâm ngữ','bổ ngữ'],
 ['VR','LE','VLE',0.3,'động từ + bổ ngữ + 了','động ngữ có bổ ngữ','trợ từ 了'],
 ['U','AP','CP',0.5,'bổ ngữ 得','trợ từ 得','bổ ngữ'],
 ['VP','CP','VP',0.5,'中补 trung–bổ','trung tâm ngữ','bổ ngữ'],
 ['VP','PP','VP',1,'中补 (bổ ngữ giới ngữ)','trung tâm ngữ','bổ ngữ'],
 ['P','NP','PP',0,'giới ngữ','giới từ','tân ngữ của giới từ'],
 ['PP','VP','VP',0.5,'状中 trạng–trung (giới ngữ)','trạng ngữ','trung tâm ngữ'],
 ['VP','Y','VP',1.5,'trợ từ ngữ khí','trung tâm ngữ','trợ từ'],
 ['S','Y','S',0.5,'ngữ khí','câu','trợ từ ngữ khí'],
 ['JIAN','NP','JV',0,'兼语 (động từ 兼语 + tân ngữ)','động từ 兼语','tân ngữ kiêm chủ ngữ'],
 ['JV','VP','VP',-0.4,'兼语 (tân ngữ kiêm chủ ngữ)','động ngữ 兼语','vị ngữ của tân ngữ kiêm chủ ngữ'],
 ['VC','S','VP',0,'动宾 (tân ngữ là câu)','động từ nêu ý kiến','tân ngữ là câu'],
 ['VP','LE','VP',0.5,'trợ từ 了 (thể hoàn thành/đổi trạng thái)','trung tâm ngữ','trợ từ 了'],
 ['S','LE','S',1.5,'trợ từ 了 (cuối câu)','câu','trợ từ 了'],
 ['NP','PRED','S',0,'主谓 chủ–vị','chủ ngữ','vị ngữ'],
 ['NV','PRED','S',0,'主谓 chủ–vị (chủ ngữ là động danh từ/tính danh từ)','chủ ngữ','vị ngữ'],
 ['R','NP','NP',1,'偏正 phụ–chính (đại từ làm định ngữ, không có 的)','định ngữ','trung tâm ngữ'],
 ['BA','NP','BAP',0,'cụm 把 (tân ngữ được đưa lên trước động từ)','把','tân ngữ bị xử lý'],
 ['BAP','VP','VP',0,'把字句: 把 + tân ngữ + động ngữ (kết quả/xử lý)','cụm 把 (trạng ngữ)','động ngữ kèm thành phần kết quả'],
 ['BEI','NP','BEIP',0,'cụm 被 (nêu người/vật gây ra hành động)','被','người/vật gây ra hành động'],
 ['BEIP','VP','VP',0,'被字句: 被 + chủ thể + động ngữ (bị động)','cụm 被 (trạng ngữ)','động ngữ'],
 ['SHI','NP','VP',0,'是字句 (判断 phán đoán): 是 + danh ngữ','động từ 是','danh ngữ làm vị ngữ'],
 ['SHI','VP','SHD',0.3,'是……的 (nhấn mạnh): từ 是 đến 的','是 (mở đầu phạm vi nhấn mạnh)','phần được nhấn mạnh'],
 ['SHI','S','SHD',0.9,'是……的 (nhấn mạnh): từ 是 đến 的','是 (mở đầu phạm vi nhấn mạnh)','phần được nhấn mạnh (có chủ thể riêng)'],
 ['SHD','UF','VP',0.2,'是……的 (cấu trúc nhấn mạnh thông tin đã xảy ra: thời gian/nơi chốn/cách thức/người làm)','phạm vi từ 是','的 (kết thúc phạm vi)'],
 ['DV','NP','DVP',0,'động từ + 间接宾语 (tân ngữ gián tiếp: người nhận)','động từ mang hai tân ngữ','间接宾语 (tân ngữ gián tiếp)'],
 ['DVP','NP','VP',0,'双宾语: động từ + 间接宾语 + 直接宾语','động từ + tân ngữ gián tiếp','直接宾语 (tân ngữ trực tiếp)'],
 ['DVP','S','VP',0.3,'双宾语: động từ + 间接宾语 + nội dung là câu','động từ + tân ngữ gián tiếp','直接宾语 là một câu (nội dung)'],
 ['YOU','NP','EXIST',1,'有 + tân ngữ tồn hiện','động từ 有','tân ngữ tồn hiện'],
 ['NP','LOC','LOCNP',0,'địa điểm (phương vị)','danh ngữ địa điểm','phương vị'],
 ['LOCNP','EXIST','S',-1,'存现 tồn hiện (địa điểm + 有 + danh ngữ)','địa điểm','vị ngữ tồn hiện'],
 ['VP','VP','VP',1.2,'连动 (chuỗi động từ cùng chủ ngữ)','động ngữ thứ nhất','động ngữ thứ hai'],
 ['C','S','CS',0,'liên từ + vế','liên từ','vế'],
 ['S','CS','S',0,'复句 (quan hệ theo liên từ)','vế','liên từ + vế'],
 ['CS','S','S',0,'复句 (vế có liên từ + vế)','vế 1 (có liên từ)','vế 2'],
 ['CS','CS','S',0,'复句 (hai vế có liên từ)','vế 1 (có liên từ)','vế 2 (có liên từ)'],
 ['S','S','S',2,'复句 (ghép vế, quan hệ chưa xác định)','vế 1','vế 2'],
 ['NP','NP','NP',0.2,'联合 đẳng lập (liệt kê: dấu phẩy ngăn cách các thành phần đồng cấp)','thành phần liệt kê','thành phần liệt kê',true],
 ['VP','VP','VP',0.3,'联合 đẳng lập (liệt kê động ngữ: dấu phẩy ngăn cách các thành phần đồng cấp)','thành phần liệt kê','thành phần liệt kê',true],
 ['V','ZHE','VZ',0.3,'động từ + 着 (trạng thái tiếp diễn)','động từ','trợ từ 着'],
 ['VZ','NP','EXIST',0.4,'tân ngữ tồn hiện (động từ + 着 + danh ngữ)','động từ + 着','tân ngữ tồn hiện'],
 ['VZ','NP','VP',0.3,'动宾 (động từ + 着 + tân ngữ)','động từ + 着','tân ngữ'],
 ['NEGP','RC','PCP',0,'不 + bổ ngữ kết quả','不','bổ ngữ kết quả'],
 ['U','RC','PCP',0.3,'得 + bổ ngữ kết quả','trợ từ 得','bổ ngữ kết quả'],
 ['V','PCP','PCV',-0.8,'可能补语 (bổ ngữ khả năng): V + 不/得 + bổ ngữ kết quả','trung tâm ngữ','不/得 + bổ ngữ'],
 ['DV','LE','DVL',0.3,'động từ + 了 (trước tân ngữ gián tiếp)','động từ','trợ từ 了'],
 ['DVL','NP','DVP',0,'动词 + 了 + 间接宾语 (tân ngữ gián tiếp)','động từ + 了','间接宾语 (tân ngữ gián tiếp)'],
 ['YB','VP','YBP',0,'一边 + động ngữ','一边 (đồng thời)','động ngữ'],
 ['YBP','YBP','VP',-0.5,'一边……一边……: hai hành động diễn ra đồng thời','hành động 1','hành động 2'],
 ['PCV','S','VP',0.3,'动宾 (tân ngữ là câu, sau bổ ngữ khả năng)','động ngữ có bổ ngữ khả năng','tân ngữ là câu'],
 ['PCV','NP','VP',0.1,'动宾 (tân ngữ đứng sau bổ ngữ khả năng)','động ngữ có bổ ngữ khả năng','tân ngữ'],
 ['M','TQ','T',0,'từ chỉ thời gian: số + đơn vị (点, 分, 月, 号...)','số từ','đơn vị thời gian'],
 ['T','PRED','PRED',0.5,'trạng ngữ thời gian + vị ngữ','trạng ngữ thời gian','vị ngữ'],
 ['MOD','VP','VP',0.2,'能愿 (động từ năng nguyện + động ngữ chính)','động từ năng nguyện','động ngữ chính'],
 ['NUM','XW','NP',0.8,'偏正 (từ chưa xác định từ loại đứng sau số lượng/chỉ định: coi là danh ngữ theo vị trí, không gán từ loại)','định ngữ số lượng','trung tâm ngữ (từ chưa xác định từ loại)'],
 ['DE','XW','NP',0.6,'偏正 (từ chưa xác định từ loại đứng sau 的: coi là trung tâm danh ngữ theo vị trí, không gán từ loại)','định ngữ (cụm 的)','trung tâm ngữ (từ chưa xác định từ loại)'],
 ['S','NQ','S',0.8,'câu hỏi đuôi: ……了没有 / ……不','câu','没有/不 cuối câu']
];
/* Câu danh ngữ (không có vị ngữ) được chấp nhận với trọng số cao hơn câu có vị ngữ. */
/* Cụm danh từ đứng một mình KHÔNG được coi là câu: xử lý ở cuối parse0 (status 'fragment'). */
const BMAP=new Map(), UMAP=new Map();
for(const r of BIN){const k=r[0]+'|'+r[1];if(!BMAP.has(k))BMAP.set(k,[]);BMAP.get(k).push(r)}
for(const u of UN){if(!UMAP.has(u[0]))UMAP.set(u[0],[]);UMAP.get(u[0]).push(u)}
const K=24, MAX_TOK=70;
const PREF=['S','NP','VP','PRED','AP','PP','NUM','DE','CONJP','CP'];

/* Từ loại có thể có của một token: [{c, cost}]. cost = vị trí đầu tiên của nhóm trong danh sách mã của từ điển
   (mã đứng trước được ưu tiên hơn). Mọi cách đọc đều được giữ để bộ phân tích tự chọn theo ngữ cảnh. */
const WORD_CAT={着:'ZHE',上海:'N',广州:'N',深圳:'N',天津:'N',南京:'N',杭州:'N',西安:'N',成都:'N',武汉:'N',香港:'N',这个:'R',那个:'R',哪个:'R',不但:'DC','、':'C','把':'BA','被':'BEI','了':'LE','每天':'T','今天':'T','明天':'T','昨天':'T'};
/* Động từ có thể mang hai tân ngữ (双宾语): danh sách đóng do Hanzi AI soạn từ các ví dụ quen thuộc, chưa đối chiếu nguồn.
   Chỉ gán thêm một cách đọc; cách đọc động từ thường vẫn được giữ. Không suy từ nghĩa tiếng Việt. */
/* Bổ ngữ kết quả thường gặp sau 不/得 trong 可能补语 (听不懂, 看不见, 吃不完): danh sách đóng do Hanzi AI soạn, chưa đối chiếu nguồn. */
const RC_WORDS=new Set(['懂','见','到','完','清楚','开','上','下','起','出','过','住','动','了']);
/* Động từ năng nguyện: danh sách đóng do Hanzi AI soạn, chưa đối chiếu nguồn. */
const PREP_ONLY=new Set(['比','对','向','往','从','离','替','朝','由','按照','根据','通过','关于','对于','除了','为了']); // chỉ giữ cách đọc giới từ (không làm vị ngữ trần); heuristic tự soạn
const MODALS=new Set(['会','能','可以','想','要','应该','愿意','敢','可能']);
/* Động từ mang tân ngữ là động từ (điều khiển/thái độ/tiếp diễn): không làm trung tâm của bổ ngữ kết quả. Danh sách đóng do Hanzi AI soạn, chưa đối chiếu nguồn. */
const VERB_OBJ_VERBS=new Set(['喜欢','爱','希望','打算','开始','决定','学','请','在','去','来','准备','继续','需要','觉得']);
const DEMQ=new Set(['这个','那个','哪个','这些','那些','哪些']);
const TQ_WORDS=new Set(['点','分','刻','月','号']);
const DV_WORDS=new Set(['给','教','送','告诉','问','借','还','递','通知']);
const VC_WORDS=new Set(['说','想','觉得','知道','希望','认为','告诉','问','以为','相信']);
/* Từ đóng (closed class) không có trong từ điển HSK 2.0: gán nhóm thủ công, ghi rõ trong tài liệu. */
const ALWAYS_CLOSED=new Set(['的','得','地','吗','吧','呢','啊','因为','所以','虽然','但是','但','而且','如果','不过','然后','并且','而']);
const CLOSED={因为:'C',所以:'C',虽然:'C',但是:'C',但:'C',而且:'C',如果:'C',不过:'C',然后:'C',并且:'C',而:'C',
 的:'U',得:'U',地:'U',了:'Y',吗:'Y',呢:'Y',吧:'Y',啊:'Y',让:'JIAN',叫:'JIAN',请:'JIAN',使:'JIAN'};
function catsOf(codes, w){
  if(WORD_CAT[w]){const o=[{c:WORD_CAT[w],cost:0}];if(DEMQ.has(w))o.push({c:'NUM',cost:0.2});return o}
  if(CLOSED[w]&&(ALWAYS_CLOSED.has(w)||!(codes&&codes.length))){return [{c:CLOSED[w],cost:0}]}
  const seen=new Map();
  (codes||[]).forEach((code,idx)=>{const c=CAT_OF[code];if(c&&!seen.has(c))seen.set(c,idx)});
  (codes||[]).forEach((code,idx)=>{if((code==='vn'||code==='an')&&!seen.has('NV'))seen.set('NV',idx+0.8)}); // động danh từ / tính danh từ: chỉ làm chủ ngữ qua quy tắc riêng
  if(PREP_ONLY.has(w)&&seen.has('P'))seen.delete('V');
  if(w==='有'&&seen.has('V'))seen.set('YOU',seen.get('V'));
  if(w==='和'&&seen.has('V'))seen.set('V',seen.get('V')+3); // 和 làm động từ (huò/hé "trộn") hiếm; ưu tiên liên từ/giới từ
  if(MODALS.has(w)&&(seen.has('V')||seen.has('D')))seen.set('MOD',Math.min(seen.get('V')!==undefined?seen.get('V'):9,seen.get('D')!==undefined?seen.get('D'):9)-0.1);
  if(DEMQ.has(w)&&!seen.has('NUM'))seen.set('NUM',(seen.get('R')!==undefined?seen.get('R'):0)+0.2); // 这个/这些 = 这 + 量词: có thể làm định ngữ số lượng
  if(w==='是'&&seen.has('V')){seen.set('SHI',0);seen.set('V',seen.get('V')+0.5)}
  if(VC_WORDS.has(w)&&seen.has('V'))seen.set('VC',seen.get('V'));
  if((w==='这'||w==='那'||w==='哪')&&seen.has('R'))seen.set('DEM',seen.get('R')+0.3);
  if(RC_WORDS.has(w)&&!seen.has('RC'))seen.set('RC',0.5);
  if(w==='不')seen.set('NEGP',0.3);
  if((w==='一边'||w==='一面')&&seen.has('D'))seen.set('YB',seen.get('D'));
  if(TQ_WORDS.has(w))seen.set('TQ',0.2);
  if(DV_WORDS.has(w)&&seen.has('V'))seen.set('DV',seen.get('V'));
  if(CLOSED[w]&&(w==='让'||w==='叫'||w==='请'||w==='使')&&seen.has('V'))seen.set('JIAN',seen.get('V'));
  return [...seen].map(([c,cost])=>({c,cost}));
}

function leaf(t,cat){return {c:cat,zh:t.w,py:t.py||'',leaf:true,sig:cat+':'+t.w,score:0}}
function closeUnary(items){
  const seen=new Set(), out=[];
  const add=it=>{if(seen.has(it.sig))return false;seen.add(it.sig);out.push(it);return true};
  for(const it of items)add(it);
  for(let idx=0;idx<out.length;idx++){
    const it=out[idx];
    for(const u of (UMAP.get(it.c)||[])){
      if(u[1]==='S'&&/^VP\[XW:[^\[\]]*\]$/.test(it.sig))continue; // một từ chưa xác định từ loại đứng một mình không thành câu
      const node={c:u[1],rel:u[3],unary:true,kids:[{...it.node,fn:''}]};
      add({c:u[1],score:it.score+u[2],node,x:it.x,sig:u[1]+'['+it.sig+']'});
    }
  }
  return out;
}
function prune(items){
  const byBest=items.sort((a,b)=>a.score-b.score);
  return byBest.slice(0,K);
}

/* Động từ lặp lại (她唱歌唱得很好 / 他说汉语说得很好): vế sau là V + 得 + bổ ngữ và V trùng chữ đầu của vế trước. */
function firstLeaf(n){while(n&&!n.leaf&&n.kids&&n.kids.length)n=n.kids[0];return n}
function copyVerb(a,b){
  const fa=firstLeaf(a),fb=firstLeaf(b);
  if(!fa||!fb||!fa.zh||!fb.zh||fb.zh.length!==1||fa.zh[0]!==fb.zh)return false;
  const k=b.kids&&b.kids[1];
  return !!(k&&k.c==='CP');
}
function lastLeaf(n){while(n&&!n.leaf&&n.kids&&n.kids.length)n=n.kids[n.kids.length-1];return n}
const PERS=new Set(['我','你','他','她','它','我们','你们','他们','她们','它们','咱们']);
function stripU(n){while(n&&n.unary&&n.kids&&n.kids.length)n=n.kids[0];return n}
/* Vế câu đã đủ chủ ngữ + tân ngữ (không còn chỗ trống cho danh từ trung tâm): làm định ngữ bằng 的 thì khó hơn mệnh đề có chỗ trống. Heuristic tự soạn, chưa có nguồn. */
function saturatedClause(node){
  const s=stripU(node);if(!s||s.c!=='S'||!s.kids||s.kids.length!==2)return false;
  const p=stripU(s.kids[1]);if(!p||!p.rel)return false;
  return /^(动宾 động–tân|动宾 \(了|动宾 \(tân ngữ đứng sau bổ ngữ khả năng|双宾语:)/.test(p.rel)&&!/tân ngữ là câu/.test(p.rel);
}
const deHeaded=n=>{const q=stripU(n);const d=q&&q.c==='NP'&&q.kids&&q.kids.length===2?stripU(q.kids[0]):null;const c=d&&d.c==='DE'&&d.kids&&d.kids[0]?stripU(d.kids[0]):null;return !!(c&&c.c==='S')}; // danh ngữ có mệnh đề định ngữ (chủ–vị + 的)
const isModNode=n=>{const q=stripU(n);if(!(q&&q.rel&&/^(能愿|状中)/.test(q.rel)))return false;const h=q.kids&&q.kids[0]&&stripU(q.kids[0]);return !(h&&h.leaf&&(h.zh==='不'||h.zh==='没'||h.zh==='没有'))}; // phủ định không tính là trạng ngữ dùng chung cho cả danh sách
const DUP=new Set(['的','了','吗','吧','呢','啊','在','把','被','得','地','和','不','没','是']);
function parse0(tokens){
  const n=tokens.length;
  if(n===0)return {status:'none',confidence:'không phân tích được',best:null,segments:[],unparsed:[],alternatives:[],n:0,reason:'Không có chữ Hán để phân tích.'};
  if(n>MAX_TOK)return {status:'none',confidence:'không phân tích được',best:null,segments:[],unparsed:[],alternatives:[],n,reason:'Câu có '+n+' chữ Hán, vượt giới hạn '+MAX_TOK+' cho bộ phân tích hiện tại. Hãy tách câu thành các vế ngắn hơn.'};
  // Từ chức năng giống nhau đứng liền nhau thường không hợp ngữ pháp: không phân tích, không đoán.
  for(let i=1;i<n;i++){if(tokens[i].w===tokens[i-1].w&&DUP.has(tokens[i].w))
    return {status:'none',confidence:'không phân tích được',best:null,segments:[],unparsed:[],alternatives:[],n,reason:'Có hai từ chức năng giống nhau liền nhau ("'+tokens[i].w+tokens[i].w+'"), thường không hợp ngữ pháp. Công cụ không phân tích, không đoán.'}}
  // ranh giới vế câu (dấu phẩy, chấm phẩy...): chỉ S hoặc CS mới được bắc qua ranh giới
  const brk=new Array(n+1).fill(false);tokens.forEach((t,i)=>{if(t.brk&&i+1<n)brk[i+1]=true});
  const crosses=(i,j)=>{for(let b=i+1;b<j;b++)if(brk[b])return true;return false};
  const chart=Array.from({length:n+1},()=>Array.from({length:n+1},()=>[]));
  for(let i=0;i<n;i++){
    const t=tokens[i];
    let cats=t.cats&&t.cats.length?t.cats:[{c:t.known?'XW':'X',cost:0}];
    if((i===n-1||t.brk)&&t.w==='的')cats=cats.concat([{c:'UF',cost:0}]);
    if((i===n-1||t.brk)&&(t.w==='没有'||t.w==='没'||t.w==='不'))cats=cats.concat([{c:'NQ',cost:0}]); // 的 cuối câu: có thể kết thúc cấu trúc 是……的
    chart[i][i+1]=prune(closeUnary(cats.map(x=>({c:x.c,score:x.cost,node:leaf(t,x.c),sig:x.c+':'+t.w}))));
  }
  const AUA_CATS=new Set(['V','A','SHI','YOU','VC']);
  for(let len=2;len<=n;len++){
    for(let i=0;i+len<=n;i++){
      const j=i+len; let items=[];
      const crossing=crosses(i,j);
      // A不A / A没A (câu hỏi chính phản): cùng một từ lặp lại hai bên 不 (有没有 cho 没)
      if(len===3&&tokens[i].w===tokens[i+2].w&&(tokens[i+1].w==='不'||(tokens[i+1].w==='没'&&tokens[i].w==='有'))&&!crossing){
        const neg=tokens[i+1].w;
        for(const x of (tokens[i].cats||[])){
          if(!AUA_CATS.has(x.c))continue;
          const node={c:x.c,rel:'A'+neg+'A 正反问 (câu hỏi chính phản): '+tokens[i].w+' '+neg+' '+tokens[i].w,
            kids:[{...leaf(tokens[i],x.c),fn:'vế khẳng định'},{leaf:true,c:'D',zh:neg,py:tokens[i+1].py||'',fn:'phủ định '+neg},{...leaf(tokens[i+2],x.c),fn:'vế phủ định (lặp lại)'}]};
          items.push({c:x.c,score:x.cost-1,node,sig:'AUA:'+x.c+':'+tokens[i].w});
        }
      }
      for(let k=i+1;k<j;k++){
        const L=chart[i][k], R=chart[k][j];
        const atBrk=!!brk[k];
        const segEnd=(j===n||brk[j]);          // R kết thúc đúng ở ranh giới vế (hoặc hết câu)
        const rCross=crosses(k,j);
        for(const a of L)for(const b of R){
          for(const r of (BMAP.get(a.c+'|'+b.c)||[])){
            if(r[0]==='R'&&r[1]==='NP'&&/^NP\[T[:{]/.test(b.sig))continue; // đại từ + từ thời gian không tạo định ngữ (我每天…)
            if(r[2]==='S'&&(r[1]==='PRED')&&/^PRED\[VP\[XW:[^\[\]]*\]\]$/.test(b.sig))continue; // vị ngữ chỉ là một từ chưa xác định từ loại: không đủ căn cứ để dựng câu
            if(r[0]==='NP'&&r[1]==='VP'&&r[2]==='VP'&&/^VP\[XW:[^\[\]]*\]$/.test(b.sig))continue; // danh ngữ + một từ chưa xác định từ loại: không coi từ đó là động từ
            if(r[0]==='VP'&&r[2]==='VP'&&(r[1]==='PP'||r[1]==='VP')&&/^VP\[XW:[^\[\]]*\]$/.test(a.sig))continue; // từ chưa xác định từ loại không làm trung tâm động ngữ có giới ngữ bổ sung
            if(r[0]==='R'&&r[1]==='NP'&&deHeaded(b.node))continue; // 我 + (…的 + danh từ): sở hữu không có 的 chỉ gắn với danh từ trần, không gắn với cả cụm có 的
            if(r[2]==='VR'&&r[0]==='V'&&r[1]==='V'){const fl=firstLeaf(a.node);if(fl&&(MODALS.has(fl.zh)||VERB_OBJ_VERBS.has(fl.zh)))continue} // động từ năng nguyện không làm trung tâm của bổ ngữ kết quả
            if(r[1]==='U'&&b.node&&b.node.leaf&&((r[2]==='DE'&&b.node.zh!=='的')||(r[2]==='ADE'&&b.node.zh!=='地')))continue; // 的 / 地 / 得 là ba trợ từ kết cấu khác nhau: 的 chỉ làm DE, 地 chỉ làm ADE
            if(r[0]==='U'&&a.node&&a.node.leaf&&(r[2]==='CP'||r[2]==='PCP')&&a.node.zh!=='得')continue; // bổ ngữ chỉ đi sau 得
            const isList=!!r[7];
            let x=a.x||b.x||null;
            if(isList){ // liệt kê bằng dấu phẩy: chỉ khi dấu phẩy nằm đúng chỗ tách; thành phần phải là cả đoạn giữa hai dấu
              if(!atBrk||rCross)continue;
              if(x==='C')continue;
              // thành phần cuối chưa hết đoạn (北京，上海，广州都很大): chỉ khi đã có ≥2 thành phần liệt kê và danh sách bắt đầu từ đầu đoạn
              if(!segEnd&&!(a.x==='L'&&(i===0||brk[i])))continue;
              x='L';
            }else if(atBrk){
              if(r[2]!=='S'&&r[2]!=='CS'&&r[2]!=='CPA'&&r[2]!=='CPV')continue;
              x='C';
            }else if(x==='C'){
              // đã bắc qua dấu phẩy như hai vế: chỉ được thêm trợ từ cuối câu
              if(!(r[2]==='S'&&r[0]==='S'&&(r[1]==='Y'||r[1]==='LE')))continue;
            }
            const rel=(r[2]==='VP'&&r[0]==='VP'&&r[1]==='VP'&&r[4].indexOf('连动')===0&&copyVerb(a.node,b.node))?'动词拷贝 (V+O rồi lặp lại V + 得 + bổ ngữ)':r[4];
            let w=rel!==r[4]?-0.7:(isList&&!segEnd?r[3]+0.3:r[3]);
            if(r[2]==='DE'&&r[0]==='S'&&saturatedClause(a.node))w+=1.5;
            if(r[2]==='DE'&&(r[0]==='S'||r[0]==='VP')&&r[1]==='U'){const ll=lastLeaf(a.node),fl=firstLeaf(a.node);const hasDV=(function f(n){return !!n&&(n.leaf?DV_WORDS.has(n.zh):(n.kids||[]).some(f))})(a.node);if(ll&&ll.leaf&&PERS.has(ll.zh)&&a.node.kids&&!hasDV)w+=2.0} // …V + đại từ nhân xưng + 的: đọc sở hữu (他的 + danh từ) trước; động từ hai tân ngữ (给/教/送…) thì không phạt
            if(r[0]==='D'&&r[1]==='VP'&&r[2]==='VP'&&b.x==='L'&&a.node.leaf&&(a.node.zh==='不'||a.node.zh==='没'||a.node.zh==='没有'))w+=1.2; // phủ định hiếm khi bao cả các vế liệt kê ngăn bằng dấu phẩy
            if(isList&&r[2]==='VP'&&isModNode(a.node)&&!isModNode(b.node))w+=1.5;
            if(isList&&r[2]==='VP'&&!isModNode(a.node)&&isModNode(b.node))w+=1.0; // phần tử đầu trần, phần tử sau có trạng ngữ/năng nguyện riêng: không song song, khó nằm trong cùng phạm vi // 会/trạng ngữ + liệt kê: phạm vi rộng được ưu tiên hơn
            const node={c:r[2],rel,kids:[{...a.node,fn:r[5]},{...b.node,fn:r[6]}]};
            items.push({c:r[2],score:a.score+b.score+w,node,x,sig:r[2]+'{'+rel+'}['+a.sig+' '+b.sig+']'});
          }
        }
      }
      // loại trùng theo chữ ký trước khi cắt tỉa
      const seen=new Set();items=items.filter(x=>{if(seen.has(x.sig))return false;seen.add(x.sig);return true});
      chart[i][j]=prune(closeUnary(items));
    }
  }
  let tops=chart[0][n].filter(x=>x.c==='S');
  // Cụm danh từ trọn câu rẻ hơn hẳn mọi cách đọc thành câu: là cụm từ, không phải câu (我和你: không phải "tôi [động từ 和] bạn")
  if(tops.length){const npTop=chart[0][n].filter(x=>x.c==='NP').sort((a,b)=>a.score-b.score)[0];if(npTop&&npTop.score+1.5<tops[0].score)tops=[]}
  const allKnown=tokens.every(t=>t.cats&&t.cats.length);
  if(!tops.length){
    const alt=chart[0][n].filter(x=>x.c==='NP'||x.c==='VP'||x.c==='AP').sort((a,b)=>a.score-b.score||PREF.indexOf(a.c)-PREF.indexOf(b.c))[0];
    if(alt){
      if(alt.c==='NP'){ // cụm danh từ: KHÔNG phải câu hoàn chỉnh
        return {status:'fragment',fragment:'cụm danh từ',confidence:(alt.sig.indexOf('XW:')>=0||!tokens.every(t=>t.cats&&t.cats.length))?'thấp':'trung bình',best:norm(alt.node),segments:[],unparsed:[],flow:[],alternatives:[],n,score:alt.score,
          reason:'Đây là một cụm danh từ, không có vị ngữ nên không phải câu hoàn chỉnh. Sơ đồ chỉ cho thấy cấu trúc của cụm.'};
      }
      const kind={VP:'câu không có chủ ngữ',AP:'câu tính ngữ'}[alt.c];
      const root={c:'S',rel:kind,kids:[{...alt.node,fn:'nội dung câu'}]};
      return {status:'full',confidence:'trung bình',best:norm(root),segments:[],unparsed:[],flow:[],alternatives:[],n,score:alt.score+1,
        reason:'Câu được nhận là '+kind+' vì không có cấu trúc chủ–vị đầy đủ.'};
    }
  }
  if(tops.length){
    const best=tops[0];
    const bestB=bracketU(norm(best.node));
    const lock=best.sig.indexOf('AUA:')>=0; // câu hỏi chính phản đã nhận diện: không liệt kê cách đọc A / 不A tách rời
    const others=tops.slice(1).filter(x=>x.sig!==best.sig&&bracketU(norm(x.node))!==bestB&&(!lock||x.sig.indexOf('AUA:')>=0));
    let confidence;
    const usedXW=best.sig.indexOf('XW:')>=0;
    if(others.length===0)confidence=(best.score<=0.5&&allKnown)?'cao':'trung bình';
    else confidence=(others[0].score-best.score>=1)?'trung bình':'thấp';
    if(usedXW)confidence='thấp';
    const altMap=new Map();others.forEach(x=>{const nn=norm(x.node),b=bracketU(nn);if(b!==bestB&&!altMap.has(b))altMap.set(b,nn)});
    // chọn tối đa 3 phương án KHÁC NHAU về chỗ khác biệt (không liệt kê các biến thể chỉ khác cùng một chỗ)
    const spanSet=nd=>{const out=new Set();(function w(n,o){if(n.leaf||!n.kids||!n.kids.length)return o+1;let q=o;n.kids.forEach(k=>{q=w(k,q)});out.add(o+'-'+(q-1));return q})(nd,0);return out};
    const bestSp=spanSet(norm(best.node)),chosen=[],chosenDiff=[];
    for(const [k,nn] of [...altMap].slice(0,12)){
      const d=[...spanSet(nn)].filter(x=>!bestSp.has(x));
      const dup=chosenDiff.some(c=>{const inter=d.filter(x=>c.indexOf(x)>=0).length;return inter>0&&inter/Math.max(1,Math.min(d.length,c.length))>=0.5});
      if(dup)continue;chosen.push([bracket(nn),nn]);chosenDiff.push(d);if(chosen.length>=3)break}
    const altList=chosen;
    return {status:'full',confidence,best:norm(best.node),segments:[],unparsed:[],
      alternatives:altList.map(x=>x[0]),alternativeNodes:altList.map(x=>x[1]),n,score:best.score,
      reason:others.length?'Có '+(others.length+1)+' cách phân tích; đã chọn cách có trọng số thấp nhất.':''};
  }
  // phân tích một phần: lấy cụm lớn nhất bắt đầu từ mỗi vị trí, giữ thứ tự theo vị trí trong câu
  const segs=[], unparsed=[], flow=[];
  let i=0;
  while(i<n){
    let got=null;
    for(let j=n;j>i;j--){
      const cell=chart[i][j];
      if(!cell.length)continue;
      const cand=cell.filter(x=>PREF.includes(x.c)&&!/^(VP|PRED|S)\[(VP\[)?XW:[^\[\]]*\]*$/.test(x.sig)).sort((a,b)=>a.score-b.score||PREF.indexOf(a.c)-PREF.indexOf(b.c));
      if(cand.length){got={j,node:norm(cand[0].node)};break}
    }
    if(got){
      segs.push(got.node); flow.push({kind:'seg',start:i,end:got.j,node:got.node}); i=got.j;
    }else{
      const last=unparsed[unparsed.length-1];
      if(last&&last.end===i){last.zh+=tokens[i].w;last.end=i+1;const f=flow[flow.length-1];f.end=i+1;f.node.zh=last.zh}
      else{
        const u={zh:tokens[i].w,start:i,end:i+1};
        unparsed.push(u);
        const node={leaf:true,unparsed:true,zh:tokens[i].w,c:'X',py:''};
        flow.push({kind:'unp',start:i,end:i+1,node,u});
      }
      i++;
    }
  }
  if(!segs.length)return {status:'none',confidence:'không phân tích được',best:null,segments:[],unparsed,flow,alternatives:[],n,reason:'Không tìm được cụm nào khớp quy tắc.'};
  return {status:'partial',confidence:'thấp',best:null,segments:segs,unparsed,flow,alternatives:[],n,
    reason:'Không tìm được một cấu trúc cho toàn câu. Chỉ hiển thị các cụm đã phân tích được; phần còn lại để chưa phân tích.'};
}

/* Bỏ nút đơn (unary) khi hiển thị: nút con kế thừa chức năng của nút đơn. */
/* Quan hệ giữa các vế chỉ được gán khi có từ nối tường minh, và ghi rõ là suy theo từ nối (bảng nội bộ, chưa đối chiếu nguồn). */
const CONN_REL={因为:'因果 (nhân–quả)',所以:'因果 (nhân–quả)',虽然:'转折 (đối lập)',但是:'转折 (đối lập)',但:'转折 (đối lập)',不过:'转折 (đối lập)',如果:'假设 (giả thiết)',不但:'递进 (tăng tiến)',而且:'递进 (tăng tiến)',然后:'承接 (nối tiếp)'};
function connOf(n){ // từ nối đứng đầu một vế CS
  if(!n||n.leaf)return null;
  if(n.c==='CS'&&n.kids[0]&&n.kids[0].leaf)return n.kids[0].zh;
  return null;
}
function clauseRel(n){
  if(n.c!=='S'||n.leaf||n.kids.length!==2)return null;
  const a=connOf(n.kids[0]),b=connOf(n.kids[1]);
  const c=a&&CONN_REL[a]?a:(b&&CONN_REL[b]?b:null);
  return c?'复句 '+CONN_REL[c]+', suy theo từ nối "'+c+'"':null;
}
function norm(node){
  if(node.leaf)return node;
  if(node.unary){const k=norm(node.kids[0]);const o={...k,fn:node.fn||k.fn};if(/主谓谓语/.test(node.rel||''))o.rel='主谓谓语: chủ ngữ nhỏ + vị ngữ nhỏ làm vị ngữ của câu';return o}
  const out={...node,kids:node.kids.map(k=>norm(k))};
  const r=clauseRel(out);if(r)out.rel=r;
  return out;
}
function bracketU(node){ // khung ngoặc không nhãn: dùng để nhận ra hai cách phân tích chỉ khác tên nhãn
  if(node.leaf)return node.zh;
  return '('+node.kids.map(bracketU).join(' ')+')';
}
function bracket(node){
  if(node.leaf)return node.zh;
  return '['+node.c+' '+node.kids.map(bracket).join(' ')+']';
}

/* Từ chức năng/thời gian do bảng quy tắc nội bộ định nhóm, thêm vào từ điển phân đoạn (pinyin ghi tay). */
const EXTRA_WORDS={每天:'měitiān',不但:'bùdàn',着:'zhe',上海:'shànghǎi',广州:'guǎngzhōu',深圳:'shēnzhèn',天津:'tiānjīn',南京:'nánjīng',杭州:'hángzhōu',西安:"xī'ān",成都:'chéngdū',武汉:'wǔhàn',香港:'xiānggǎng',杯:'bēi',瓶:'píng',点儿:'diǎnr',上边:'shàngbian',下边:'xiàbian',前边:'qiánbian',后边:'hòubian',里边:'lǐbian'};
/* ---------- Giai đoạn "kiểm tra ngữ pháp": tách khỏi phân tích cấu trúc ----------
   Có cây KHÔNG có nghĩa câu đúng; không có cây KHÔNG có nghĩa câu sai. Chỉ đưa ra cảnh báo khi một quy tắc nội bộ cụ thể bị vi phạm,
   luôn kèm căn cứ. Các quy tắc này do Hanzi AI soạn, chưa đối chiếu với giáo trình, nên là "cảnh báo dấu hiệu bất thường". */
const BASIS='Quy tắc nội bộ của Hanzi AI (chưa đối chiếu với giáo trình). Đây là cảnh báo dấu hiệu bất thường, không phải kết luận câu sai.';
function walkNodes(n,f){f(n);if(n.kids)n.kids.forEach(k=>walkNodes(k,f))}
function checksFor(tokens,r){
  const out=[],n=tokens.length,w=tokens.map(t=>t.w);
  const add=(code,level,text,basis)=>out.push({code,level,text,basis:basis||BASIS});
  if(!n)return out;
  const PART=['的','了','吗','吧','呢','啊','得','地'];
  if(PART.includes(w[0]))add('PART_INIT','warn','Câu bắt đầu bằng trợ từ "'+w[0]+'". Loại trợ từ này thường đứng sau một từ hoặc cụm khác, hiếm khi đứng đầu câu.');
  for(let i=1;i<n;i++)if(w[i]===w[i-1]&&DUP.has(w[i])){add('DUP_FUNC','warn','Từ chức năng "'+w[i]+'" xuất hiện hai lần liền nhau ("'+w[i]+w[i]+'"). Trong tiếng Hán chuẩn hiếm khi gặp.');break}
  let st=0;
  for(let i=0;i<n;i++){
    if(i===n-1||tokens[i].brk){
      const seg=w.slice(st,i+1);
      const aua=seg.some((x,k)=>k>0&&k<seg.length-1&&(x==='不'||(x==='没'&&seg[k-1]==='有'))&&seg[k-1]===seg[k+1]);
      const qp=seg.indexOf('吗')>=0?'吗':(seg.indexOf('吧')>=0?'吧':null);
      if(aua&&qp)add('AUA_MA','warn','Trong cùng một vế có cả câu hỏi chính phản (A不A) và "'+qp+'". Hai cách này thường không dùng chung trong một vế (nguồn: Skritter cho 吗; bài báo bond-lab cho 吗, 吧, 了). Công cụ chỉ cảnh báo với 吗 và 吧; không cảnh báo với 了 vì 了 còn là trợ từ thể hoàn thành.');
      const last=seg[seg.length-1];
      if(last==='把'||last==='被')add('BA_END','warn','Vế câu kết thúc ngay sau "'+last+'", trong khi "'+last+'" cần có thành phần đi sau.');
      st=i+1;
    }
  }
  if(r.best)walkNodes(r.best,nd=>{
    if(nd.kids&&nd.kids.length===2&&/^把字句/.test(nd.rel||'')&&nd.kids[1].leaf&&nd.kids[1].c==='V')
      add('BA_BARE_V','warn','Trong câu chữ 把, động từ "'+nd.kids[1].zh+'" đứng trơ trọi, không có thành phần đi kèm (了, bổ ngữ, tân ngữ thứ hai...). Mẫu câu 把 thường cần thêm thành phần sau động từ; có ngoại lệ trong khẩu ngữ hoặc văn vần.',BASIS)});
  if(tokens.some(t=>!(t.cats&&t.cats.length)))add('NO_POS','info','Có từ chưa có từ loại ("Chưa xác định"). Công cụ không đủ căn cứ để nhận xét cấu trúc quanh các từ này.','Dữ liệu từ loại không có mục cho từ này; công cụ không suy từ loại từ nghĩa tiếng Việt.');
  if(r.status==='fragment')add('FRAGMENT','info','Đây là một cụm từ ('+r.fragment+'), công cụ không coi là câu hoàn chỉnh. Điều này không có nghĩa là sai: cụm từ có thể là tiêu đề, đáp án ngắn hoặc một phần của câu.','Công cụ chỉ thấy cụm này không có vị ngữ.');
  if(r.status!=='full'&&r.status!=='fragment')add('NO_FULL','info','Công cụ không phân tích được toàn câu. Điều này không có nghĩa câu sai: bộ quy tắc còn giới hạn.','Bộ quy tắc của công cụ chỉ phủ một phần cấu trúc câu tiếng Hán.');
  return out;
}
function parse(tokens){
  const r=parse0(tokens);
  r.checks=checksFor(tokens,r);
  const warns=r.checks.filter(c=>c.level==='warn');
  if(warns.length&&r.confidence==='cao')r.confidence='trung bình';
  r.judge=warns.length
    ?{state:'warn',title:'Có dấu hiệu bất thường (cảnh báo, chưa phải kết luận)',text:'Công cụ thấy '+warns.length+' dấu hiệu bất thường theo quy tắc nội bộ. Xem căn cứ bên dưới.'}
    :{state:'unknown',title:'Chưa đủ căn cứ để đánh giá',text:'Công cụ chỉ cho biết cách nó đọc cấu trúc câu. Không thấy dấu hiệu bất thường theo các quy tắc nội bộ hiện có, nhưng điều đó không chứng minh câu đúng ngữ pháp.'};
  return r;
}
window.CAU_PARSE={parse, bracketU, DV_WORDS, RC_WORDS, norm, bracket, catsOf, CAT_VI, EXTRA_WORDS, RULES:{UN,BIN}};
})();
