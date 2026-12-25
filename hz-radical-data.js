/* Bài học bộ thủ – FILE DỮ LIỆU DUY NHẤT (hz-radical-data.js).
   Mã hiển thị: hz-radical-course.js (không chứa nội dung). Muốn thêm bộ thủ mới: thêm MỘT đối tượng vào mảng lessons bên dưới (cùng cấu trúc), không cần sửa mã.
   Cấu trúc một bài: {id, radical, title, sub, goals[], explain[{h,p[]}], sections[{id,kind,title,intro,items[]}], quiz[], summary[], sources[]}.
   kind: main = ví dụ chính (A1) · cond = mở rộng có điều kiện (A2, có hộp giới hạn) · warn = cảnh báo nghĩa gốc/hiện đại · read = đọc thêm (không bắt buộc).
   item: {han, trad (dạng phồn/dạng trong Thuyết văn), py, vi, role (vai trò của thành phần), box (hộp nghĩa gốc ↔ hiện đại), words[{han,py,vi,hsk?}]}.
   quiz: {id, q, opts[], ans (chỉ số đáp án đúng), why}. Tiến độ lưu ở localStorage "hanziai.radical.v1" theo id bài và id câu hỏi (đổi thứ tự/ thêm bài không mất tiến độ).
   NGUỒN NỘI DUNG: báo cáo B3.8.2 (b382-xac-minh-ngu-nguyen-nhom-A.md): Thuyết văn giải tự + Đoạn Ngọc Tài chú (bản điện tử swjz.xml, kho cjkvi-dict, GPLv2) làm nguồn chính; bảng dị thể/giản thể (cjkvi-variants, 漢語大字典 và 異體字字典 qua bảng quan hệ) làm nguồn phụ.
   Pinyin chữ đơn và từ ghép lấy từ hsk-data.js. Nghĩa tiếng Việt: hsk-vi.js khi đã có; nếu chưa có thì lấy từ từ điển Trung–Việt β (catusf/tudien, chủ sở hữu và giấy phép chưa xác minh) và đánh dấu vi_src:"tv". Chữ chưa có nghĩa Việt ở mức chữ khớp nghĩa dùng trong bài thì ghi nghĩa theo từ ghép.
   Chỉ chữ nhóm A1 (HSK 1–6) là ví dụ chính. Chữ nhóm B/C (退, 途 …) chỉ xuất hiện ở mục Cảnh báo, không bao giờ như bằng chứng chức năng gợi nghĩa. */
window.HZ_RADICAL_COURSE={v:1,lessons:[
{id:'r-cao',radical:'艹',title:'Bộ 艹 (thảo đầu)',sub:'Chữ có 艹: hay liên quan cây cỏ, nhưng không phải luôn luôn',
 goals:['Nhận ra 艹 (dạng viết gọn đặt ở trên của 艸, bộ 140) trong chữ Hán.','Biết 艹 thường báo hiệu lĩnh vực cây cỏ ở những chữ như 菜 và 药, nghĩa là "gợi nghĩa".','Hiểu vì sao có chữ chứa 艹 nhưng nghĩa gốc khác hẳn nghĩa hiện đại (草, 荤), nên không suy đoán nghĩa chữ chỉ từ bộ.'],
 explain:[
  {h:'Bộ 艹 là gì?',p:['艹 là dạng viết gọn của 艸 (cỏ, bộ 140 trong 214 bộ Khang Hy), thường đứng ở phía trên chữ.','Thuyết văn giải 艸 là "百芔也" (các loại cỏ).']},
  {h:'Vị trí trong 214 bộ Khang Hy',p:['Bộ số 140 trong bảng Khang Hy là 艸 (bộ thảo), 6 nét. Dạng 艹 chỉ là cách viết gọn ở phía trên chữ (3 nét). Khi tra từ điển, chữ có 艹 xếp vào bộ 艸.','Nguồn: bảng 214 bộ Khang Hy; Unicode Unihan (kRSKangXi) cho việc xếp chữ vào bộ; Thiều Chửu cho tên Hán Việt «thảo».']},
  {h:'Gợi nghĩa nghĩa là gì?',p:['Nhiều chữ gồm một phần gợi nghĩa và một phần gợi âm. Ở 菜 (cài), Thuyết văn ghi: "艸之可食者。从艸。采聲": 艹 báo hiệu cây cỏ ăn được, 采 gợi âm.','Chỉ nói 艹 "gợi nghĩa" khi có nguồn xác nhận cho đúng chữ đó. Ở bài này, chỉ 菜 và 药 đạt mức đó và thuộc HSK 1–6.']},
  {h:'Ba điều cần nhớ',p:['1) 艹 hay gặp ở chữ về cây cỏ, nhưng không phải mọi chữ có 艹 đều nói về thực vật.','2) Nghĩa hiện đại có thể khác nghĩa gốc (xem 草, 荤).','3) Khi gặp chữ mới, hãy đoán nghĩa theo cả từ ghép chứ không chỉ theo bộ.']}],
 sections:[
  {id:'main',kind:'main',title:'Ví dụ chính',intro:'Hai chữ HSK 1–6 có nguồn xác nhận 艹 là phần gợi nghĩa.',items:[
   {han:'菜',trad:'菜',py:'cài',vi:'rau; món ăn',role:'Thuyết văn: "艸之可食者。从艸。采聲". 艹 gợi nghĩa (cây cỏ ăn được), 采 gợi âm.',box:'Nghĩa gốc "cỏ ăn được" gần nghĩa "rau". Nghĩa "món ăn" là nghĩa mở rộng.',words:[{han:'菜单',py:'cài dān',vi:'thực đơn'},{han:'蔬菜',py:'shū cài',vi:'rau củ'}]},
   {han:'药',trad:'藥',py:'yào',vi:'thuốc',role:'Thuyết văn 藥: "治病艸。从艸。樂聲". 艹 gợi nghĩa (cây trị bệnh). Giản thể 药 giữ 艹 và đổi phần âm sang 约.',box:'Nghĩa gốc "cây trị bệnh" và nghĩa "thuốc" cùng lĩnh vực. Phần âm của 药 (约) khác phần âm cổ (樂).',words:[{han:'药店',py:'yào diàn',vi:'hiệu thuốc'},{han:'药品',py:'yào pǐn',vi:'dược phẩm'}]}]},
  {id:'cond',kind:'cond',title:'Mở rộng có điều kiện',intro:'Hai chữ này có nguồn nhưng nghĩa phổ biến hiện đại không trùng hoàn toàn với nghĩa gốc, nên chỉ học sau khi đã nắm hai chữ chính.',items:[
   {han:'茶',trad:'荼',py:'chá',vi:'trà; chè',role:'Thuyết văn không có chữ 茶 mà có 荼: "苦荼也。从艸。余聲". Bảng dị thể của 《漢語大字典》 xếp 荼 là dị thể của 茶; Đoạn Ngọc Tài ghi: "後世荼荈皆用此字". Vì vậy 艹 gợi nghĩa ở chữ 荼.',box:'Nghĩa gốc của 荼 trong Thuyết văn là "苦荼" (rau đắng; Đoạn chú: 荼=苦菜). Nghĩa "trà" xuất hiện về sau.',words:[{han:'红茶',py:'hóng chá',vi:'trà đen'},{han:'茶叶',py:'chá yè',vi:'lá trà (đã chế biến)'}]},
   {han:'蓝',trad:'藍',py:'lán',vi:'màu lam; xanh lam',role:'Thuyết văn 藍: "染靑艸也。从艸。監聲". 艹 gợi nghĩa (cây dùng để nhuộm).',box:'Nghĩa trong Thuyết văn là cây nhuộm xanh, không phải màu. Nghĩa "màu lam" là nghĩa hiện đại, không có trong mục này.',words:[{han:'蔚蓝',py:'wèi lán',vi:'xanh thẳm',vi_src:'tv'}]}]},
  {id:'warn',kind:'warn',title:'Cảnh báo: nghĩa gốc khác nghĩa hiện đại',intro:'Hai chữ này có 艹 nhưng nghĩa hiện nay không giúp đoán nghĩa gốc. Không dùng làm ví dụ chứng minh 艹 chỉ cây cỏ.',items:[
   {han:'草',trad:'草',py:'cǎo',vi:'cỏ',role:'Thuyết văn 草: "草𣁬、櫟實也。一曰象斗。从艸。早聲". 艹 thuộc lĩnh vực cây cỏ.',box:'Nghĩa trong mục Thuyết văn là "草𣁬、櫟實也" (quả/đấu của cây sồi), không phải "cỏ". Để chỉ "cỏ", Thuyết văn dùng chữ 艸. Nghĩa "cỏ" của 草 hiện đại không được mục này xác nhận.',words:[{han:'草地',py:'cǎo dì',vi:'bãi cỏ',vi_src:'tv'},{han:'草原',py:'cǎo yuán',vi:'thảo nguyên',vi_src:'tv'}]},
   {han:'荤',trad:'葷',py:'hūn',vi:'món mặn (thịt, cá)',role:'Thuyết văn 葷: "臭菜也。从艸。軍聲". Đoạn chú: loại rau nồng như hành, hẹ ("葱薤之屬").',box:'Nghĩa gốc: rau có mùi nồng. Nghĩa hiện đại: món mặn có thịt cá, gần như ngược với "rau". Đây là ví dụ rõ nhất cho việc không suy đoán nghĩa chỉ từ bộ.',words:[{han:'荤菜',py:'hūn cài',vi:'món ăn mặn',vi_src:'tv'}]}]},
  {id:'read',kind:'read',title:'Đọc thêm (HSK 7–9, không bắt buộc)',intro:'Các chữ dưới đây cũng được nguồn xác nhận 艹 gợi nghĩa và nghĩa hiện đại cùng lĩnh vực. Chỉ để đọc thêm.',items:[
   {han:'芽',trad:'芽',py:'yá',vi:'mầm',role:'Thuyết văn: "萌也。从艸。牙聲".'},
   {han:'茎',trad:'莖',py:'jīng',vi:'thân cây; cọng',role:'Thuyết văn 莖: "艸木榦也。从艸。巠聲".'},
   {han:'莲',trad:'蓮',py:'lián',vi:'sen',role:'Thuyết văn 蓮: "扶渠之實也。从艸。連聲" (hạt/quả sen).'},
   {han:'荷',trad:'荷',py:'hé',vi:'sen (荷花: hoa sen)',role:'Thuyết văn: "扶渠葉。从艸。何聲" (lá sen).'},
   {han:'蒜',trad:'蒜',py:'suàn',vi:'tỏi',role:'Thuyết văn: "葷菜也…从艸。祘聲".'},
   {han:'葱',trad:'蔥',py:'cōng',vi:'hành',role:'Thuyết văn 蔥: "菜也。从艸。悤聲".'},
   {han:'蒂',trad:'蔕',py:'dì',vi:'cuống (quả)',role:'Thuyết văn 蔕: "𤓰當也。从艸。帶聲". 蒂 là dị thể của 蔕 theo bảng dị thể.'}]}],
 quiz:[
  {id:'q1',q:'Thuyết văn giải 菜 là "艸之可食者". Phần 艹 trong 菜 báo hiệu điều gì?',opts:['Cây cỏ (cây ăn được)','Nước','Đi lại','Kim loại'],ans:0,why:'艹 là dạng gọn của 艸 (cỏ). Ở 菜, 艹 gợi nghĩa còn 采 gợi âm.'},
  {id:'q2',q:'Trong chữ 药 (yào), phần nào là phần gợi nghĩa?',opts:['约','艹','Cả hai như nhau','Không phần nào'],ans:1,why:'Thuyết văn 藥: "治病艸。从艸。樂聲". 艹 gợi nghĩa; phần âm của 药 là 约 (thay cho 樂).'},
  {id:'q3',q:'Đúng hay sai: "Mọi chữ có 艹 đều liên quan đến thực vật".',opts:['Đúng','Sai'],ans:1,why:'Sai. 艹 chỉ là gợi ý ở một số chữ. Nghĩa hiện đại có thể khác, ví dụ 荤 ngày nay là món mặn.'},
  {id:'q4',q:'Nghĩa gốc của 葷 (荤) trong Thuyết văn là gì?',opts:['Rau có mùi nồng (như hành, hẹ)','Thịt và cá','Thuốc chữa bệnh','Màu xanh'],ans:0,why:'Thuyết văn: "臭菜也", Đoạn chú: "葱薤之屬". Nghĩa hiện đại "món mặn" gần như ngược lại.'},
  {id:'q5',q:'Trong Thuyết văn, chữ 草 có nghĩa là gì?',opts:['Cỏ','Quả/đấu của cây sồi','Rau ăn được','Cây thuốc'],ans:1,why:'Thuyết văn: "草𣁬、櫟實也". Để chỉ "cỏ", Thuyết văn dùng 艸. Nghĩa "cỏ" của 草 hiện đại không được mục này xác nhận.'},
  {id:'q6',q:'Chữ nào theo Thuyết văn vốn chỉ cây dùng để nhuộm xanh ("染靑艸")?',opts:['蓝 (藍)','菜','药','茶'],ans:0,why:'Thuyết văn 藍: "染靑艸也". Nghĩa "màu lam" là nghĩa hiện đại.'},
  {id:'q7',q:'Thuyết văn không có chữ 茶 mà có chữ nào được bảng dị thể xếp là dị thể của 茶?',opts:['荼','菜','藥','蓝'],ans:0,why:'Thuyết văn: "荼，苦荼也。从艸。余聲". Nghĩa "trà" xuất hiện về sau.'},
  {id:'q8',q:'Khi gặp một chữ mới có 艹, cách làm đúng là gì?',opts:['Chắc chắn nghĩa là một loại cây','Xem 艹 là gợi ý, rồi kiểm tra nghĩa qua từ ghép/từ điển','Bỏ qua 艹','Đoán theo âm đọc'],ans:1,why:'Bộ chỉ là gợi ý, không phải quy tắc tuyệt đối.'},
  {id:'q9',q:'Trong bảng 214 bộ Khang Hy, bộ số 140 (艸, viết gọn 艹) có mấy nét?',opts:['6 nét','3 nét','5 nét','8 nét'],ans:0,why:'Bộ 艸 có 6 nét trong bảng Khang Hy; dạng gọn 艹 khi viết chỉ có 3 nét.'}],
 summary:['艹 (dạng gọn của 艸, bộ 140) thường đứng trên cùng chữ.','Ví dụ chính: 菜 (rau) và 药 (thuốc), 艹 gợi nghĩa có nguồn xác nhận.','茶 và 蓝 cần ghi nhớ giới hạn nghĩa gốc ↔ hiện đại.','草 và 荤 nhắc rằng nghĩa hiện đại có thể khác nghĩa gốc; không suy đoán nghĩa chỉ từ bộ.'],
 sources:['Thuyết văn giải tự (Hứa Thận) và Thuyết văn giải tự chú (Đoạn Ngọc Tài): bản điện tử swjz.xml, github.com/cjkvi/cjkvi-dict (GPLv2).','cjkvi-variants (bảng giản–phồn, dị thể); quan hệ dị thể 漢語大字典 và 異體字字典 chỉ ở mức quan hệ.','Báo cáo kiểm định nội bộ B3.8.2 (b382-xac-minh-ngu-nguyen-nhom-A.md).']},

{id:'r-chuoc',radical:'辶',title:'Bộ 辶 (sước)',sub:'Chữ có 辶: hay liên quan đi lại, nhưng không phải luôn luôn',
 goals:['Nhận ra 辶 (dạng viết gọn của 辵, bộ 162) trong chữ Hán.','Biết 辶 thường báo hiệu lĩnh vực đi, đường, di chuyển ở 道, 过, 运, 进, 追, 逃.','Hiểu giới hạn: một số chữ có 辶 nhưng nghĩa gốc đổi (达, 递, 避) hoặc 辶 không có trong cấu tạo cổ (退).'],
 explain:[
  {h:'Bộ 辶 là gì?',p:['辶 là dạng viết gọn của 辵 (bộ 162). Thuyết văn giải 辵 là "乍行乍止也" (lúc đi lúc dừng).','Khi viết, 辶 thường nằm ở phía trái và dưới của chữ.']},
  {h:'Vị trí trong 214 bộ Khang Hy',p:['Bộ số 162 trong bảng Khang Hy là 辵 (bộ sước), 7 nét. Dạng 辶 là cách viết gọn (3 nét) ở bên trái và dưới chữ. Khi tra từ điển, chữ có 辶 xếp vào bộ 辵.','Nguồn: bảng 214 bộ Khang Hy; Unicode Unihan (kRSKangXi) cho việc xếp chữ vào bộ; Thiều Chửu cho tên Hán Việt «sước».']},
  {h:'Gợi nghĩa ở các chữ có 辶',p:['Thuyết văn ghi nhiều chữ "从辵 … 聲": 辵 gợi nghĩa (đi, di chuyển), phần còn lại gợi âm. Ví dụ 追: "逐也。从辵。𠂤聲".','Giản thể thường thay phần âm (进 dùng 井, 运 dùng 云, 过 dùng 寸) nhưng vẫn giữ 辶.']},
  {h:'Ba điều cần nhớ',p:['1) 辶 hay gặp ở chữ về đi lại, nhưng không phải mọi chữ có 辶 chỉ chuyển động.','2) Có chữ nghĩa gốc khác nghĩa hiện đại (达, 递, 避).','3) Có chữ chỉ có 辶 ở dạng hiện đại, như 退.']}],
 sections:[
  {id:'main',kind:'main',title:'Ví dụ chính',intro:'Sáu chữ HSK 1–6 có nguồn xác nhận 辶 là phần gợi nghĩa, nghĩa gốc và nghĩa hiện đại cùng lĩnh vực.',items:[
   {han:'道',trad:'道',py:'dào',vi:'đường; con đường',role:'Thuyết văn: "所行道也。从辵首。一達謂之道". Đoạn chú: người đi trên đường nên từ 辵 ("道人所行也、故从辵"); 首 cũng gợi âm.',box:'Nghĩa "đường đi" là nghĩa gốc. Nghĩa "đạo lý" là nghĩa mở rộng (Đoạn chú: 引伸爲道理). Cấu tạo vừa gợi nghĩa vừa gợi âm.',words:[{han:'道路',py:'dào lù',vi:'đường sá, con đường',vi_src:'tv'},{han:'街道',py:'jiē dào',vi:'đường phố; phường'}]},
   {han:'过',trad:'過',py:'guò',vi:'đi qua; vượt qua; qua',role:'Thuyết văn 過: "度也。从辵。咼聲". 辶 gợi nghĩa (đi qua). Giản thể 过 giữ 辶 và đổi phần âm sang 寸.',box:'Nghĩa gốc "đi qua, vượt" cùng lĩnh vực nghĩa hiện đại. Nghĩa "lỗi" là mở rộng (Đoạn chú: 引伸爲有過之過).',words:[{han:'经过',py:'jīng guò',vi:'đi qua; trải qua; quá trình'},{han:'超过',py:'chāo guò',vi:'vượt, vượt quá'}]},
   {han:'运',trad:'運',py:'yùn',vi:'vận chuyển; vận động',role:'Thuyết văn 運: "迻徙也。从辵。軍聲". 辶 gợi nghĩa (dời chuyển). Giản thể 运 giữ 辶 và đổi phần âm sang 云.',box:'Nghĩa gốc "dời chuyển" gần với nghĩa hiện đại "vận chuyển, vận động".',words:[{han:'运输',py:'yùn shū',vi:'vận chuyển'},{han:'运动',py:'yùn dòng',vi:'vận động, thể thao'}]},
   {han:'进',trad:'進',py:'jìn',vi:'tiến; vào',role:'Thuyết văn 進: "登也。从辵。閵省聲". 辶 gợi nghĩa (tiến lên). Giản thể 进 giữ 辶 và đổi phần âm sang 井.',box:'Nghĩa gốc "tiến lên" cùng lĩnh vực nghĩa "tiến, vào".',words:[{han:'进入',py:'jìn rù',vi:'vào; tiến vào; bước vào',vi_src:'tv'},{han:'进步',py:'jìn bù',vi:'tiến bộ'}]},
   {han:'追',trad:'追',py:'zhuī',vi:'đuổi; đuổi theo',role:'Thuyết văn: "逐也。从辵。𠂤聲". 辶 gợi nghĩa (đuổi theo).',box:'Nghĩa gốc và nghĩa hiện đại cùng nghĩa "đuổi".',words:[{han:'追求',py:'zhuī qiú',vi:'theo đuổi'},{han:'追赶',py:'zhuī gǎn',vi:'đuổi theo, đuổi kịp',vi_src:'tv'}]},
   {han:'逃',trad:'逃',py:'táo',vi:'trốn; trốn chạy',role:'Thuyết văn: "亡也。从辵。兆聲". Đoạn chú: "亡逃互訓" (亡 và 逃 giải thích cho nhau).',box:'Nghĩa gốc "chạy trốn" trùng nghĩa hiện đại.',words:[{han:'逃跑',py:'táo pǎo',vi:'chạy trốn; bỏ chạy',vi_src:'tv'},{han:'逃避',py:'táo bì',vi:'trốn tránh'}]}]},
  {id:'reserve',kind:'read',title:'Đọc thêm: dự phòng',intro:'Hai chữ cũng đạt chuẩn nhưng để học thêm.',items:[
   {han:'通',trad:'通',py:'tōng',vi:'thông; thông qua',role:'Thuyết văn: "達也。从辵。甬聲".',words:[{han:'通过',py:'tōng guò',vi:'thông qua; đi qua'},{han:'交通',py:'jiāo tōng',vi:'giao thông'}]},
   {han:'逐',trad:'逐',py:'zhú',vi:'đuổi; từng bước',role:'Thuyết văn: "追也。从辵。豖省聲". Đoạn chú sửa bản 鉉 "豚省" thành "豖省聲".',words:[{han:'逐步',py:'zhú bù',vi:'từng bước'},{han:'逐渐',py:'zhú jiàn',vi:'dần dần'}]}]},
  {id:'cond',kind:'cond',title:'Mở rộng có điều kiện',intro:'Ba chữ có nguồn xác nhận 辶 gợi nghĩa, nhưng nghĩa gốc khác nghĩa hiện đại. Học sau sáu chữ chính.',items:[
   {han:'达',trad:'達',py:'dá',vi:'đạt; đến',role:'Thuyết văn 達: "行不相遇也。从辵。羍聲". 辶 gợi nghĩa (đi).',box:'Nghĩa gốc: đi mà không gặp nhau. Đoạn chú: nghĩa "thông đạt" là "今言" (cách dùng về sau). Nghĩa hiện đại "đạt tới, đến" không phải nghĩa gốc.',words:[{han:'达到',py:'dá dào',vi:'đạt được, đạt tới'},{han:'到达',py:'dào dá',vi:'đến nơi'}]},
   {han:'递',trad:'遞',py:'dì',vi:'chuyển; đưa',role:'Thuyết văn 遞: "更易也。从辵。虒聲".',box:'Nghĩa gốc: thay phiên, đổi. Nghĩa hiện đại "chuyển giao, đưa" phát sinh về sau.',words:[{han:'快递',py:'kuài dì',vi:'chuyển phát nhanh',vi_src:'tv'},{han:'传递',py:'chuán dì',vi:'truyền, chuyển giao'}]},
   {han:'避',trad:'避',py:'bì',vi:'tránh',role:'Thuyết văn: "回也。从辵。辟聲".',box:'Nghĩa gốc: vòng, quay (回). Nghĩa "tránh" phát sinh; Đoạn chú: kinh truyện hay mượn 辟 cho 避.',words:[{han:'避免',py:'bì miǎn',vi:'tránh, tránh khỏi'},{han:'躲避',py:'duǒ bì',vi:'lánh, tránh mặt',vi_src:'tv'}]}]},
  {id:'warn',kind:'warn',title:'Cảnh báo: có 辶 nhưng không dùng làm ví dụ gợi nghĩa',intro:'Hai chữ này chưa có nguồn chứng minh 辶 gợi nghĩa. Không dùng làm bằng chứng.',items:[
   {han:'退',trad:'𢓴',py:'tuì',vi:'lui; lùi',role:'Thuyết văn chỉ có chữ 𢓴: "卻也。从彳日夊", không từ 辵. Bảng dị thể liệt kê 𢓴 là dị thể của 退.',box:'Cấu tạo cổ gồm 彳 (đi), 日, 夊 (đi chậm). Chưa có nguồn chứng minh 辶 trong 退 là thành phần gợi nghĩa.',words:[{han:'退休',py:'tuì xiū',vi:'nghỉ hưu'},{han:'退出',py:'tuì chū',vi:'ra khỏi; rút khỏi',vi_src:'tv'}]},
   {han:'途',trad:'途',py:'tú',vi:'đường; đường đi',role:'Thuyết văn không có mục 途. tư liệu xszd.txt (cjkvi-dict) ghi: "本作涂。通作塗".',box:'Chữ gốc là 涂. Chưa chứng minh được vai trò của 辶 trong 途.',words:[{han:'长途',py:'cháng tú',vi:'đường dài'},{han:'前途',py:'qián tú',vi:'tiền đồ, tương lai'}]}]}],
 quiz:[
  {id:'q1',q:'Thuyết văn giải 辵 (dạng đầy đủ của 辶) là gì?',opts:['乍行乍止 (lúc đi lúc dừng)','Cây cỏ','Nước chảy','Kim loại'],ans:0,why:'Thuyết văn: "乍行乍止也". 辶 hay báo hiệu lĩnh vực đi, di chuyển.'},
  {id:'q2',q:'Nghĩa gốc của 道 trong Thuyết văn là gì?',opts:['Đạo lý','Đường đi','Lời nói','Kỹ năng'],ans:1,why:'Thuyết văn: "所行道也". Nghĩa "đạo lý" là mở rộng.'},
  {id:'q3',q:'Trong chữ 进 (jìn), phần nào là phần gợi nghĩa?',opts:['井','辶','Cả hai','Không phần nào'],ans:1,why:'Thuyết văn 進: "从辵。閵省聲". Giản thể 进 đổi phần âm sang 井 nhưng vẫn giữ 辶.'},
  {id:'q4',q:'Đúng hay sai: "Mọi chữ có 辶 đều chỉ chuyển động".',opts:['Đúng','Sai'],ans:1,why:'Sai. Một số chữ có nghĩa gốc khác (達 gốc là "đi mà không gặp nhau"), và 退 không có 辵 trong cấu tạo cổ.'},
  {id:'q5',q:'Theo Thuyết văn, chữ 追 được giải nghĩa thế nào?',opts:['逐也 (đuổi theo)','亡也 (trốn mất)','登也 (lên)','度也 (qua)'],ans:0,why:'Thuyết văn: "追，逐也。从辵。𠂤聲".'},
  {id:'q6',q:'Chữ nào được Thuyết văn giải là "亡也" (trốn, mất)?',opts:['逃','追','道','运'],ans:0,why:'Thuyết văn: "逃，亡也。从辵。兆聲".'},
  {id:'q7',q:'Vì sao 退 chỉ ở mục Cảnh báo, không phải ví dụ chính?',opts:['Thuyết văn ghi dạng cổ 𢓴 gồm 彳 日 夊, không từ 辵','Vì 退 không có nghĩa','Vì 退 rất hiếm','Vì 退 là bộ khác hoàn toàn'],ans:0,why:'Chưa có nguồn chứng minh 辶 trong 退 gợi nghĩa.'},
  {id:'q8',q:'Nghĩa gốc của 達 (达) trong Thuyết văn khác nghĩa hiện đại "đạt tới" ra sao?',opts:['Không khác','Gốc là "đi mà không gặp nhau"; "đạt tới" phát sinh về sau','Gốc là "uống"','Gốc là "ngủ"'],ans:1,why:'Thuyết văn: "行不相遇也"; Đoạn chú: nghĩa "通達" là "今言".'},
  {id:'q9',q:'Trong bảng 214 bộ Khang Hy, bộ số 162 (辵, viết gọn 辶) có mấy nét?',opts:['7 nét','3 nét','5 nét','9 nét'],ans:0,why:'Bộ 辵 có 7 nét trong bảng Khang Hy; dạng gọn 辶 khi viết chỉ có 3 nét.'}],
 summary:['辶 là dạng gọn của 辵 (bộ 162), hay báo hiệu đi, đường, di chuyển.','Sáu ví dụ chính: 道, 过, 运, 进, 追, 逃. Giản thể thường đổi phần âm, giữ 辶.','达, 递, 避 có nghĩa gốc khác nghĩa hiện đại, chỉ học khi đã nắm sáu chữ chính.','退 và 途 chưa có nguồn chứng minh 辶 gợi nghĩa; không dùng làm bằng chứng.'],
 sources:['Thuyết văn giải tự (Hứa Thận) và Thuyết văn giải tự chú (Đoạn Ngọc Tài): bản điện tử swjz.xml, github.com/cjkvi/cjkvi-dict (GPLv2).','xszd.txt (cjkvi-dict) cho ghi chú về 途; bảng dị thể cho 退.','Báo cáo kiểm định nội bộ B3.8.2 (b382-xac-minh-ngu-nguyen-nhom-A.md).']}
]};
