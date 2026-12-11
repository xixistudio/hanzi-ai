/* Học chữ Hán – Chiết tự: giáo trình 32 bài, 6 giai đoạn (nội dung bài giảng).
   Nhãn từng khối: data = dữ liệu có sẵn trong dự án (mức tham khảo); ref = kiến thức phổ thông, chưa đối chiếu trang sách (mức tham khảo);
   tip = mẹo hoặc phương pháp học do người biên soạn tạo, không phải kiến thức học thuật; unk = chưa xác định, nêu rõ giới hạn.
   Không có khối nào ở mức "Đã xác minh". Không dùng hsk-vi.js, hz-ids.js, dữ liệu nét Arphic.
   hsk-data.js chỉ dùng để tra cấp HSK, chọn chữ và từ ghép; giấy phép danh sách này CHƯA xác minh. */
window.HZ_CUR={
 version:1,
 stages:[
  {n:1,title:"Làm quen với chữ Hán",test:"KT1"},
  {n:2,title:"Nét và thứ tự nét",test:"KT2"},
  {n:3,title:"Bộ thủ",test:"KT3"},
  {n:4,title:"Phân tích cấu tạo (Chiết tự)",test:"KT4"},
  {n:5,title:"Âm đọc",test:"KT5"},
  {n:6,title:"Vận dụng phân tích",test:"KT6"}
 ],
 tests:{KT1:{n:12,stage:1},KT2:{n:12,stage:2},KT3:{n:12,stage:3},KT4:{n:12,stage:4},KT5:{n:12,stage:5},KT6:{n:15,stage:6}},
 lessons:[
 {id:"1.1",stage:1,title:"Chữ Hán là gì",goal:"Nêu được quan hệ hình – âm – nghĩa của một chữ và nhận ra mỗi chữ thường ghi một âm tiết.",
  sec:[
   {k:"ref",t:"Mỗi chữ Hán có ba mặt: hình (mặt chữ), âm (cách đọc) và nghĩa. Trong tiếng Hán hiện đại, một chữ thường ghi một âm tiết. Nhiều từ gồm hai chữ trở lên ghép lại, ví dụ 学校 (xué xiào)."},
   {k:"ref",t:"Chữ Hán ghi theo âm tiết, không ghi từng âm vị như bảng chữ cái, nên cách đọc không phải lúc nào cũng suy ra được từ mặt chữ."},
   {k:"chars",list:"学校书你我好",cols:["py","hv","ts"],note:"Âm Hán Việt lấy từ hz-hv.js (Thiều Chửu, CC0). Số nét theo Unihan."},
   {k:"tip",t:"Khi học một chữ mới, gọi tên đủ ba mặt: nhìn hình, đọc pinyin, nhớ nghĩa. Đây là cách học do bài đề xuất, không phải quy phạm."},
   {k:"unk",t:"Nghĩa tiếng Việt của từng chữ: dự án chưa có nguồn nghĩa tiếng Việt được phép dùng cho bài học mới, nên bài này không nêu nghĩa tiếng Việt."}
  ],
  quiz:[{g:"hanviet"},{g:"hvrev"},
   {q:"Một chữ Hán thông thường ghi lại đơn vị nào của tiếng nói?",o:["Một âm tiết","Một âm vị","Một câu","Một từ luôn gồm hai chữ"],a:"Một âm tiết",b:"Kiến thức phổ thông (mức tham khảo): chữ Hán ghi theo âm tiết."}]},
 {id:"1.2",stage:1,title:"Lược sử các thể chữ",goal:"Xếp đúng thứ tự các thể chữ chính và biết lệ biến là bước chuyển từ chữ cổ sang chữ hiện đại.",
  sec:[
   {k:"ref",t:"Thứ tự các thể chữ thường được nêu: 甲骨文 (giáp cốt văn) → 金文 (kim văn) → 篆书 (triện thư) → 隶书 (lệ thư) → 楷书 (khải thư). Các thể không thay nhau đột ngột; nhiều thể tồn tại song song."},
   {k:"table",head:["Thể chữ","Đặc điểm khái quát (tham khảo)"],rows:[
    ["甲骨文","Chữ khắc trên xương thú, mai rùa; nét mảnh, hình còn gần vật."],
    ["金文","Chữ đúc hoặc khắc trên đồ đồng."],
    ["篆书","Nét tròn, đều, nhiều đường cong."],
    ["隶书","Nét được thẳng hóa, bố cục vuông hơn; bước chuyển này thường gọi là lệ biến."],
    ["楷书","Dạng chuẩn, nền của chữ viết và chữ in hiện nay."]]},
   {k:"unk",t:"Niên đại cụ thể của từng thể chữ: chưa xác định trong dự án, bài không nêu năm."},
   {k:"unk",t:"Hình chữ cổ: dự án chưa nhúng hình vì chưa xác minh quyền sử dụng; xem ở liên kết nguồn trong hồ sơ từng chữ."},
   {k:"tip",t:"Hình chữ hiện đại có thể rất khác chữ cổ. Đừng suy nguồn gốc của chữ từ hình giản thể hiện nay (xem bài 4.6)."}
  ],
  quiz:[
   {q:"Trong các thể chữ sau, thể nào xuất hiện sớm nhất theo thứ tự thường nêu?",o:["甲骨文","隶书","楷书","篆书"],a:"甲骨文",b:"Thứ tự thường nêu: 甲骨文, 金文, 篆书, 隶书, 楷书 (mức tham khảo)."},
   {q:"Lệ biến là quá trình nào?",o:["Chuyển từ nét cong của chữ triện sang nét thẳng của chữ lệ","Chuyển từ chữ phồn thể sang giản thể","Chuyển từ chữ khắc xương sang chữ đúc đồng","Chuyển từ chữ lệ sang chữ viết thảo"],a:"Chuyển từ nét cong của chữ triện sang nét thẳng của chữ lệ",b:"Mức tham khảo: lệ biến là bước thẳng hóa nét chữ, thường coi là ranh giới giữa chữ cổ và chữ hiện đại."},
   {q:"Thể chữ nào là nền của chữ in hiện nay?",o:["楷书","金文","甲骨文","篆书"],a:"楷书",b:"Mức tham khảo: 楷书 là dạng chuẩn hiện nay."}]},
 {id:"1.3",stage:1,title:"Chữ giản thể và phồn thể",goal:"Nhận ra các cách giản hóa phổ biến và biết một chữ giản có thể ứng với nhiều chữ phồn.",
  sec:[
   {k:"ref",t:"Chữ giản thể là dạng chữ được chuẩn hóa ở Trung Quốc đại lục; chữ phồn thể vẫn được dùng ở nhiều nơi khác. Bài này dùng chữ giản thể làm chính."},
   {k:"table",head:["Cách giản hóa (cách chia của bài)","Ví dụ giản thể (phồn thể)"],rows:[
    ["Lược bớt nét hoặc bộ phận","声 (聲), 开 (開)"],
    ["Thay phần phức tạp bằng ký hiệu đơn giản","汉 (漢), 对 (對), 观 (觀)"],
    ["Viết thảo rồi chuẩn hóa","书 (書), 门 (門), 马 (馬)"],
    ["Gộp nhiều chữ phồn vào một chữ","发 (發, 髮); 后 (後, và chữ 后 vốn đã có)"]]},
   {k:"ref",t:"Cách chia bốn nhóm trên là cách tổng hợp để dễ học, các sách có thể chia khác nhau."},
   {k:"chars",list:"学国书门对汉观发",cols:["tr"],note:"Chữ phồn thể lấy từ hz-data.js (suy ra từ CC-CEDICT, CC BY-SA 4.0). Một chữ giản có thể có nhiều chữ phồn."},
   {k:"unk",t:"Văn bản giản hóa chính thức (các đợt công bố và số hiệu): dự án chưa có nguồn, bài không nêu chi tiết."}
  ],
  quiz:[{g:"trad"},{g:"trad"},
   {q:"Một chữ giản thể như 发 có thể ứng với bao nhiêu chữ phồn thể?",o:["Có thể nhiều hơn một","Luôn đúng một","Không bao giờ có chữ phồn","Luôn đúng hai"],a:"Có thể nhiều hơn một",b:"Dữ liệu dự án ghi 发 ứng với nhiều chữ phồn (như 發, 髮)."}]},
 {id:"1.4",stage:1,title:"Nét, thành phần, chữ; độc thể và hợp thể",goal:"Phân biệt chữ độc thể với chữ hợp thể và chỉ ra thành phần của chữ hợp thể đơn giản.",
  sec:[
   {k:"ref",t:"Cấu tạo chữ đi theo ba tầng: nét → thành phần (bộ kiện) → chữ. Chữ độc thể (独体字) không tách thành các thành phần quen thuộc, như 日 木 人 口 山. Chữ hợp thể (合体字) ghép từ hai thành phần trở lên, như 明 休 好 林 森."},
   {k:"unk",t:"Ranh giới giữa độc thể và hợp thể có thể khác nhau giữa các sách. Bài chỉ dùng các ví dụ ít gây tranh cãi."},
   {k:"chars",list:"明休好林森",cols:["ids"],note:"Cấu tạo ghi bằng IDS (ký hiệu mô tả cách ghép, học ở bài 1.5), lấy từ hz-mmah.js (Make Me a Hanzi, LGPL v3), mức tham khảo."},
   {k:"tip",t:"Gặp chữ lạ, hãy hỏi: có tách được thành phần quen thuộc không? Cách hỏi này do bài đề xuất."}
  ],
  quiz:[{g:"duk"},{g:"duk"},{g:"comp2"}]},
 {id:"1.5",stage:1,title:"Bố cục chữ hợp thể",goal:"Nhận diện các kiểu bố cục và ký hiệu IDS một tầng tương ứng.",
  sec:[
   {k:"ref",t:"Chuẩn Unicode định nghĩa các ký hiệu mô tả bố cục (IDS); bài này học 12 ký hiệu cơ bản, gom thành 6 nhóm để dễ học (các phiên bản Unicode mới còn thêm vài ký hiệu, bài không dùng). IDS nhiều tầng học ở bài 4.6."},
   {k:"table",head:["Nhóm","Ký hiệu","Ý nghĩa"],rows:[
    ["Trái – phải","⿰ ⿲","Các phần xếp ngang"],
    ["Trên – dưới","⿱ ⿳","Các phần xếp dọc"],
    ["Bao toàn phần","⿴","Một phần bao kín phần còn lại"],
    ["Bao ba mặt","⿵ ⿶ ⿷","Bao từ trên, từ dưới hoặc từ trái"],
    ["Bao góc","⿸ ⿹ ⿺","Bao từ một góc"],
    ["Chồng lên nhau","⿻","Hai phần đè lên nhau"]]},
   {k:"chars",list:"好字国问病这",cols:["ids"],note:"IDS lấy từ hz-mmah.js (LGPL v3), mức tham khảo. Bài không dùng hz-ids.js vì giấy phép chưa xác minh."}
  ],
  quiz:[{g:"layout"},{g:"layout"},{g:"layout"}]},

 {id:"2.1",stage:2,title:"Nét cơ bản",goal:"Gọi tên sáu nét cơ bản và nhận ra hướng đi của từng nét.",
  sec:[
   {k:"ref",t:"Sáu nét cơ bản thường học đầu tiên: 横 (héng, nét ngang), 竖 (shù, nét sổ), 撇 (piě, nét phẩy), 点 (diǎn, nét chấm), 捺 (nà, nét mác), 提 (tí, nét hất)."},
   {k:"svg6"},
   {k:"unk",t:"Tên nét theo quy phạm chính thức: dự án chưa đối chiếu văn bản quy phạm, nên tên trên là cách gọi phổ biến. Hình minh họa do bài tự vẽ, chỉ mang tính gợi hướng đi."},
   {k:"ref",t:"Ví dụ: 一 chỉ có nét 横. 十 gồm 横 và 竖. 人 gồm 撇 và 捺."}
  ],
  quiz:[{g:"svgstroke"},{g:"svgstroke"},{g:"svgstroke"}]},
 {id:"2.2",stage:2,title:"Nét gập và nét móc",goal:"Hiểu nét gập, nét móc viết liền không nhấc bút và tính là một nét.",
  sec:[
   {k:"ref",t:"Một số nét đổi hướng giữa chừng (nét gập, 折) hoặc kết thúc bằng móc (钩). Khi viết liền không nhấc bút, cả nét đó tính là một nét."},
   {k:"table",head:["Tên gọi phổ biến","Ví dụ"],rows:[
    ["横折 (ngang gập)","口: sổ, ngang gập, ngang"],
    ["竖钩 (sổ móc)","小: sổ móc ở giữa và hai nét chấm hai bên (tên chính xác của hai nét chấm: chưa xác định); 水: sổ móc ở giữa"]]},
   {k:"unk",t:"Hệ thống tên đầy đủ của các nét gập, móc: dự án chưa đối chiếu quy phạm, bài chỉ nêu hai nét thường gặp ở trên."},
   {k:"chars",list:"口小水田日山",cols:["ts"],note:"Số nét theo Unihan kTotalStrokes."}
  ],
  quiz:[{g:"strokes",pool:"small"},{g:"strokes",pool:"small"},
   {q:"Một nét gập viết liền không nhấc bút được tính là bao nhiêu nét?",o:["1 nét","2 nét","3 nét","Tùy từng chữ, không có quy tắc"],a:"1 nét",b:"Quy ước đếm nét (mức tham khảo): nét viết liền không nhấc bút tính là một nét."}]},
 {id:"2.3",stage:2,title:"Quy tắc thứ tự nét",goal:"Áp dụng các quy tắc bút thuận phổ biến cho chữ đơn giản.",
  sec:[
   {k:"ref",t:"Các quy tắc phổ biến: (1) trên trước dưới, (2) trái trước phải, (3) ngang trước sổ (十), (4) phẩy trước mác (人), (5) ngoài trước trong, (6) giữa trước hai bên (小), (7) vào trước, đóng sau (国)."},
   {k:"unk",t:"Cách phát biểu quy tắc và các ngoại lệ khác nhau giữa các sách. Dự án chưa đối chiếu văn bản quy phạm, nên bài chỉ nêu ví dụ phổ biến, không nêu ngoại lệ."},
   {k:"unk",t:"Viết nét tương tác (Hanzi Writer): chưa làm vì dữ liệu nét dùng giấy phép Arphic, chưa xác minh. Bài không chứa hình từng nét."},
   {k:"tip",t:"Khi luyện, đọc to tên nét theo thứ tự (ví dụ 十: ngang, sổ). Đây là cách luyện do bài đề xuất."}
  ],
  quiz:[
   {q:"Chữ 十, nét nào viết trước?",o:["Nét ngang","Nét sổ"],a:"Nét ngang",b:"Quy tắc ngang trước sổ (mức tham khảo)."},
   {q:"Chữ 人, nét nào viết trước?",o:["Nét phẩy","Nét mác"],a:"Nét phẩy",b:"Quy tắc phẩy trước mác (mức tham khảo)."},
   {q:"Chữ 小, nét nào viết trước?",o:["Nét sổ ở giữa","Chấm bên trái","Chấm bên phải"],a:"Nét sổ ở giữa",b:"Quy tắc giữa trước hai bên (mức tham khảo)."},
   {q:"Chữ 国, nét đóng ở đáy khung viết khi nào?",o:["Sau cùng","Đầu tiên","Ngay sau nét sổ trái","Trước phần bên trong"],a:"Sau cùng",b:"Quy tắc vào trước, đóng sau (mức tham khảo)."}]},
 {id:"2.4",stage:2,title:"Trường hợp đặc biệt",goal:"Nhớ hai trường hợp phổ biến: bộ 辶 viết sau, nét chấm viết sau cùng ở một số chữ.",
  sec:[
   {k:"ref",t:"Bộ 辶 (đi) nằm bên trái và phía dưới thường viết sau phần bên trong. Ví dụ 这: viết 文 trước, rồi 辶. 过: viết 寸 trước, rồi 辶."},
   {k:"ref",t:"Ở một số chữ, nét chấm viết sau cùng, như 太, 犬, 玉."},
   {k:"unk",t:"Thứ tự nét của các bộ 廴, 匚, 凵: dự án chưa đối chiếu quy phạm, bài không nêu."},
   {k:"chars",list:"这过太犬玉",cols:["ts"],note:"Số nét theo Unihan. Thứ tự nét ở trên là kiến thức phổ thông, mức tham khảo."}
  ],
  quiz:[
   {q:"Trong chữ 这, phần nào viết sau cùng?",o:["辶","文"],a:"辶",b:"Bộ 辶 viết sau phần bên trong (mức tham khảo)."},
   {q:"Trong chữ 过, phần nào viết trước?",o:["寸","辶"],a:"寸",b:"Phần bên trong viết trước, 辶 viết sau (mức tham khảo)."},
   {q:"Chữ nào có nét chấm viết sau cùng?",o:["太","大","木","人"],a:"太",b:"Mức tham khảo: 太 viết ngang, phẩy, mác rồi chấm; 大, 木, 人 không có nét chấm."}]},
 {id:"2.5",stage:2,title:"Đếm số nét",goal:"Đếm đúng số nét và tránh lỗi tính nét gập thành hai nét.",
  sec:[
   {k:"ref",t:"Khi đếm: mỗi nét viết liền tính một nét, kể cả nét gập hay móc. Ví dụ 辶 trong 这 gồm 3 nét, 文 gồm 4 nét, nên 这 là 7 nét."},
   {k:"chars",list:"一人大口日山木明森想",cols:["ts"],note:"Số nét theo Unihan kTotalStrokes (Unicode License v3)."},
   {k:"unk",t:"Số nét của chữ giản thể và phồn thể khác nhau (ví dụ 学 và 學). Tiêu chuẩn đếm của từng sách có thể lệch một nét ở vài chữ hiếm; bài chỉ dùng chữ thông dụng."}
  ],
  quiz:[{g:"strokes"},{g:"strokes"},{g:"strokes"}]},

 {id:"3.1",stage:3,title:"Bộ thủ và thành phần cấu tạo",goal:"Phân biệt bộ thủ (đơn vị tra cứu) với thành phần cấu tạo của chữ.",
  sec:[
   {k:"ref",t:"Bộ thủ (部首) là đơn vị xếp chữ trong từ điển, mỗi chữ có một bộ trong một hệ thống nhất định. Thành phần cấu tạo là các phần thấy trong chữ, có thể nhiều hơn một và không bắt buộc là bộ thủ."},
   {k:"ref",t:"Các hệ thống bộ thủ thường được nhắc: 540 bộ (Thuyết văn), 214 bộ (Khang Hy tự điển), 201 bộ (quy phạm hiện đại GF 0011-2009)."},
   {k:"unk",t:"Văn bản GF 0011-2009 và danh sách đầy đủ của từng hệ: dự án chưa có, bài không nêu chi tiết."},
   {k:"chars",list:"据领救靠",cols:["rad","ids"],note:"Bộ thủ khớp giữa Unihan, hz-data.js và hz-mmah.js; thành phần lấy từ hz-mmah.js."},
   {k:"special",name:"trial"},
   {k:"tip",t:"Bộ thủ tra từ điển không nhất thiết là phần gợi nghĩa (khái niệm gợi nghĩa, gợi âm học ở bài 4.4). Đừng coi mọi thành phần trong IDS là bộ thủ."}
  ],
  quiz:[{g:"radical"},{g:"radical"},{g:"notrad"}]},
 {id:"3.2",stage:3,title:"214 bộ và dạng giản thể",goal:"Nhận ra các bộ thường gặp có dạng giản thể riêng.",
  sec:[
   {k:"ref",t:"Hệ 214 bộ của Khang Hy tự điển dùng dạng phồn thể. Chữ giản thể viết nhiều bộ ở dạng giản hóa."},
   {k:"table",head:["Bộ Khang Hy","Dạng giản thể"],rows:[["言","讠"],["金","钅"],["食","饣"],["糸","纟"],["門","门"],["馬","马"],["魚","鱼"],["貝","贝"],["車","车"],["頁","页"]]},
   {k:"chars",list:"说钱饭红问鲜贵轮领",cols:["rad"],note:"Bộ ghi theo hz-data.js, đã đối chiếu với hz-mmah.js."}
  ],
  quiz:[{g:"radsimp"},{g:"radsimp"},{g:"radical"}]},
 {id:"3.3",stage:3,title:"Biến thể theo vị trí",goal:"Nhận ra biến thể của bộ khi đứng ở các vị trí khác nhau và phân biệt 阝 bên trái với 阝 bên phải.",
  sec:[
   {k:"table",head:["Bộ gốc","Dạng biến thể"],rows:[["人","亻"],["水","氵"],["心","忄"],["手","扌"],["火","灬"],["刀","刂"],["犬","犭"],["衣","衤"],["示","礻"],["艸","艹"],["辵","辶"],["肉","月"]]},
   {k:"ref",t:"Dạng 阝 là hai bộ khác nhau: 阝 bên trái thường là bộ 阜 (như 阶), 阝 bên phải thường là bộ 邑 (như 都). Chỉ nhìn hình thì khó phân biệt, cần xem vị trí hoặc dữ liệu tra cứu."},
   {k:"chars",list:"休河快打热到狗脑被神花这都阶",cols:["kang","rad"],note:"Bộ Khang Hy theo Unihan kRSUnicode; dạng bộ trong chữ theo hz-mmah.js."},
   {k:"ref",t:"Dạng 月 có thể là bộ 肉 hoặc bộ 月 (mặt trăng), nên chỉ nhìn hình không đủ để kết luận."}
  ],
  quiz:[{g:"kangxi"},{g:"yi"},{g:"yi"}]},
 {id:"3.4",stage:3,title:"Vị trí của bộ trong chữ",goal:"Gọi tên vị trí của bộ trong chữ hợp thể.",
  sec:[
   {k:"ref",t:"Bộ có thể đứng bên trái (休), bên phải (到), phía trên (花), phía dưới (想), bao toàn phần (国) hoặc bao nửa (问, 病, 这)."},
   {k:"chars",list:"休到花想国问病这",cols:["ids","rad"],note:"Vị trí suy từ IDS của hz-mmah.js và bộ đã đối chiếu, mức tham khảo."},
   {k:"unk",t:"Bộ ở vị trí giữa: bài chưa có ví dụ đã đối chiếu, nên không nêu."},
   {k:"tip",t:"Vị trí gợi ý nơi nên tìm bộ trong chữ lạ, không phải quy tắc tuyệt đối."}
  ],
  quiz:[{g:"radpos"},{g:"radpos"},{g:"radpos"}]},
 {id:"3.5",stage:3,title:"Bộ thủ theo nhóm nghĩa",goal:"Nhớ các bộ thường gặp theo nhóm nghĩa phổ biến và biết bộ nào xuất hiện nhiều.",
  sec:[
   {k:"table",head:["Bộ","Nhóm nghĩa thường gặp (tham khảo)","Ví dụ"],rows:[
    ["亻","người","休"],["女","phụ nữ","好"],["讠","lời nói","说"],["口","miệng","吃"],["扌","tay, động tác tay","打"],["氵","nước","河"],["灬","lửa","热"],["木","cây, gỗ","树"],["日","mặt trời, ngày","时"],["心","tâm, suy nghĩ","想"],["辶","đi, di chuyển","这"],["疒","bệnh","病"],["艹","cỏ, cây","花"],["纟","sợi tơ","红"],["钅","kim loại","钱"],["饣","ăn uống","饭"],["目","mắt","看"],["足","chân","跑"],["页","đầu","领"],["门","cửa","问"]]},
   {k:"special",name:"radfreq"},
   {k:"ref",t:"Nhóm nghĩa của bộ chỉ là xu hướng, có nhiều ngoại lệ (xem bài 3.6)."}
  ],
  quiz:[{g:"meaning"},{g:"meaning"},{g:"radical"}]},
 {id:"3.6",stage:3,title:"Tra cứu theo bộ và giới hạn của bộ",goal:"Tra chữ theo bộ cộng số nét còn lại và biết bộ không phải lúc nào cũng gợi nghĩa.",
  sec:[
   {k:"ref",t:"Cách tra: xác định bộ, đếm số nét còn lại (không tính bộ), rồi tìm trong mục bộ đó."},
   {k:"chars",list:"据说想国明休",cols:["rs"],note:"Theo Unihan kRSUnicode: số bộ Khang Hy và số nét còn lại."},
   {k:"special",name:"radlimit"},
   {k:"unk",t:"Chữ nào có nhiều cách xếp bộ giữa các từ điển: dự án chưa có nguồn đối chiếu, chỉ ghi nhận chênh lệch giữa các dữ liệu có sẵn như trên."}
  ],
  quiz:[{g:"resid"},{g:"resid"},{g:"radical"}]},

 {id:"4.1",stage:4,title:"Lục thư và các quan điểm hiện đại",goal:"Nêu sáu loại lục thư và phân biệt cách tạo chữ với cách dùng chữ.",
  sec:[
   {k:"table",head:["Loại","Hán","Nội dung khái quát (tham khảo)"],rows:[
    ["Tượng hình","象形","Vẽ hình vật"],
    ["Chỉ sự","指事","Dùng ký hiệu hoặc dấu chỉ ý trừu tượng"],
    ["Hội ý","会意","Ghép các thành phần để biểu ý"],
    ["Hình thanh","形声","Một phần biểu nghĩa, một phần biểu âm"],
    ["Chuyển chú","转注","Có nhiều cách hiểu"],
    ["Giả tá","假借","Mượn chữ có sẵn để ghi từ cùng âm"]]},
   {k:"ref",t:"Nhiều tài liệu chia thành bốn loại tạo chữ (tượng hình, chỉ sự, hội ý, hình thanh) và hai loại dùng chữ (chuyển chú, giả tá), gọi là “bốn thể hai dụng”."},
   {k:"unk",t:"Một số học giả hiện đại đề xuất chia ba loại thay cho lục thư, cách chia cụ thể khác nhau giữa các tác giả. Dự án chưa có nguồn nên bài không nêu chi tiết. Nội dung các loại trên chưa đối chiếu trang Thuyết văn."}
  ],
  quiz:[
   {q:"Loại nào ghép một phần biểu nghĩa với một phần biểu âm?",o:["Hình thanh","Tượng hình","Chỉ sự","Giả tá"],a:"Hình thanh",b:"Định nghĩa phổ thông của 形声 (mức tham khảo)."},
   {q:"Loại nào mượn chữ có sẵn để ghi từ cùng âm?",o:["Giả tá","Hội ý","Tượng hình","Hình thanh"],a:"Giả tá",b:"Định nghĩa phổ thông của 假借 (mức tham khảo)."},
   {q:"Theo cách chia “bốn thể hai dụng”, hai loại nào thuộc cách dùng chữ?",o:["Chuyển chú và giả tá","Hội ý và hình thanh","Tượng hình và chỉ sự","Chỉ sự và giả tá"],a:"Chuyển chú và giả tá",b:"Cách chia này là một quan điểm phổ biến, không phải ý kiến duy nhất (mức tham khảo)."}]},
 {id:"4.2",stage:4,title:"Chữ tượng hình và chữ chỉ sự",goal:"Nhận diện chữ tượng hình và phân biệt chữ chỉ sự qua vài ví dụ.",
  sec:[
   {k:"ref",t:"Chữ tượng hình mô phỏng hình vật. Chữ chỉ sự thêm dấu hoặc ký hiệu để biểu ý, không vẽ một vật cụ thể."},
   {k:"liushu",list:"日口女木本末上下"},
   {k:"unk",t:"八 và 功: dữ liệu dự án ghi nhận các nguồn khác nhau, nên bài không dùng làm ví dụ hay đáp án."}
  ],
  quiz:[{g:"liushu",types:["tượng hình","chỉ sự"],list:"日口女木本末上下"},{g:"liushu",types:["tượng hình","chỉ sự"],list:"日口女木本末上下"},{g:"liushu",types:["tượng hình","chỉ sự"],list:"日口女木本末上下"}]},
 {id:"4.3",stage:4,title:"Chữ hội ý và hội ý kiêm thanh",goal:"Giải thích nghĩa chữ hội ý từ thành phần và nhận ra công thức 亦聲.",
  sec:[
   {k:"ref",t:"Chữ hội ý ghép hai hay nhiều thành phần để biểu ý. Thuyết văn thường dùng công thức “从…从…” khi giải chữ hội ý, và “亦聲” khi phần ghép vừa biểu ý vừa biểu âm."},
   {k:"ref",t:"Để phân biệt với hội ý, bài tập có thêm vài chữ hình thanh (học kỹ ở bài 4.4): 闻, 尚."},
   {k:"liushu",list:"休林森好告必"},
   {k:"unk",t:"Chữ hội ý kiêm thanh: dữ liệu dự án chỉ có 必 ở mức tham khảo, nên bài không có bài tập riêng cho 亦聲."},
   {k:"tip",t:"Mẹo nhớ do bài biên soạn: 休 là người dựa vào cây để nghỉ. Ghi chú của Make Me a Hanzi cũng tương tự nhưng chỉ là giả thuyết, không phải kết luận đã chứng minh."}
  ],
  quiz:[{g:"liushu",types:["hội ý","tượng hình","hình thanh"],list:"休林森好告闻尚"},{g:"liushu",types:["hội ý","tượng hình","hình thanh"],list:"休林森好告闻尚"},{g:"liushu",types:["hội ý","tượng hình","hình thanh"],list:"休林森好告闻尚"}]},
 {id:"4.4",stage:4,title:"Chữ hình thanh",goal:"Tách phần gợi âm và đoán âm đọc ở mức thận trọng.",
  sec:[
   {k:"ref",t:"Chữ hình thanh có một phần gợi âm và một phần gợi nghĩa. Nhóm này chiếm tỉ lệ rất lớn trong chữ Hán. Phần gợi âm cho biết cách đọc gần đúng, nhưng âm có thể đã đổi theo thời gian."},
   {k:"chars",list:"级领距浓据配结救靠架",cols:["ph"],note:"Dữ liệu: hz-mmah.js (type, phonetic) và cách đọc trong hz-data.js. Chỉ gọi là “tham khảo” khi cách đọc khớp cả thanh điệu."},
   {k:"unk",t:"Phần gợi nghĩa của từng chữ: dự án chưa có nguồn xác nhận cho từng trường hợp, nên bài không khẳng định."},
   {k:"liushu",list:"时闻尚"}
  ],
  quiz:[{g:"phonetic"},{g:"phonetic"},{g:"phoncmp"}]},
 {id:"4.5",stage:4,title:"Giả tá và chuyển chú",goal:"Hiểu giả tá dựa trên sự giống âm và biết chuyển chú có nhiều cách hiểu.",
  sec:[
   {k:"ref",t:"Giả tá: mượn một chữ có sẵn để ghi một từ có âm giống, vì từ đó chưa có chữ riêng."},
   {k:"ref",t:"Chuyển chú: các sách giải thích khác nhau, nên không nên gán nhãn này cho từng chữ cụ thể."},
   {k:"liushu",list:"来"},
   {k:"unk",t:"Ví dụ giả tá đã kiểm chứng: dự án chưa có. 来 hiện ghi “chưa xác minh”, nên không dùng làm đáp án."}
  ],
  quiz:[
   {q:"Giả tá dựa trên điều gì?",o:["Sự giống âm giữa từ cần ghi và chữ được mượn","Sự giống hình giữa hai chữ","Sự giống nghĩa giữa hai chữ","Cùng một bộ thủ"],a:"Sự giống âm giữa từ cần ghi và chữ được mượn",b:"Định nghĩa phổ thông của 假借 (mức tham khảo)."},
   {q:"Vì sao bài không gán “chuyển chú” cho từng chữ cụ thể?",o:["Vì khái niệm này có nhiều cách hiểu khác nhau","Vì loại này không tồn tại","Vì chữ chuyển chú rất ít","Vì chữ chuyển chú đã bị bỏ"],a:"Vì khái niệm này có nhiều cách hiểu khác nhau",b:"Các sách giải thích khác nhau (mức tham khảo)."},
   {q:"Theo “bốn thể hai dụng”, giả tá thuộc nhóm nào?",o:["Cách dùng chữ","Cách tạo chữ"],a:"Cách dùng chữ",b:"Cách chia này là một quan điểm phổ biến (mức tham khảo)."}]},
 {id:"4.6",stage:4,title:"Cấu tạo hiện tại, nguồn gốc và mẹo nhớ",goal:"Đọc IDS nhiều tầng và phân biệt ba loại thông tin: từ nguyên, cấu tạo hiện tại, mẹo nhớ.",
  sec:[
   {k:"ref",t:"Ba loại thông tin cần tách riêng: Từ nguyên (nguồn gốc lịch sử, cần nguồn), Cấu tạo hiện tại (các thành phần thấy trong chữ hiện nay, lấy từ dữ liệu), Mẹo nhớ (do người học hoặc người biên soạn tạo)."},
   {k:"chars",list:"想学森爱亲汉观",cols:["tree","tr"],note:"IDS nhiều tầng lấy từ hz-mmah.js, hiển thị thụt lề."},
   {k:"ref",t:"Nhiều chữ giản thể đã mất cấu tạo gốc: 爱 không còn 心 ở giữa như 愛, 亲 không còn 见 như 親, 汉 và 观 thay một phần phức tạp bằng 又. Vì vậy không suy nguồn gốc từ hình giản thể."},
   {k:"tip",t:"Mẹo nhớ có ích cho trí nhớ nhưng không chứng minh nguồn gốc của chữ."}
  ],
  quiz:[{g:"leafcount"},
   {q:"“Chữ 想 hiện nay gồm 相 ở trên và 心 ở dưới” thuộc loại thông tin nào?",o:["Cấu tạo hiện tại","Từ nguyên","Mẹo nhớ"],a:"Cấu tạo hiện tại",b:"Đây là mô tả thành phần thấy trong chữ hiện nay (hz-mmah.js)."},
   {q:"“Thuyết văn xếp một chữ vào loại hội ý” thuộc loại thông tin nào?",o:["Từ nguyên","Cấu tạo hiện tại","Mẹo nhớ"],a:"Từ nguyên",b:"Đây là nhận định về nguồn gốc, cần có nguồn."},
   {q:"“Nhớ 森 là ba cây thành rừng rậm” thuộc loại thông tin nào?",o:["Mẹo nhớ","Từ nguyên","Cấu tạo hiện tại"],a:"Mẹo nhớ",b:"Đây là cách nhớ do người học tạo, không phải nhận định từ nguyên."}]},

 {id:"5.1",stage:5,title:"Pinyin và thanh điệu của chữ",goal:"Đọc đúng pinyin có dấu và áp dụng biến điệu của 一, 不.",
  sec:[
   {k:"ref",t:"Tiếng Hán phổ thông có bốn thanh và thanh nhẹ: ā á ǎ à a. Dấu thanh đặt trên nguyên âm chính; với iu và ui, dấu đặt ở nguyên âm sau (liú, huí)."},
   {k:"chars",list:"妈麻马骂",cols:["py"],note:"Cách đọc lấy từ hz-data.js (suy ra từ CC-CEDICT, CC BY-SA 4.0)."},
   {k:"ref",t:"Biến điệu: 不 trước thanh 4 đọc bú (不是 bú shì). 一 trước thanh 4 đọc yí (一个 yí gè), trước thanh 1, 2, 3 đọc yì (一天 yì tiān). Hai thanh 3 liền nhau: âm đầu đọc thanh 2 (你好 ní hǎo)."}
  ],
  quiz:[
   {q:"不 trong 不是 đọc là gì khi nói liền?",o:["bú","bù","bǔ","bū"],a:"bú",b:"不 trước thanh 4 đọc bú (mức tham khảo)."},
   {q:"一 trong 一个 đọc là gì khi nói liền?",o:["yí","yī","yì","yǐ"],a:"yí",b:"一 trước thanh 4 đọc yí (mức tham khảo)."},
   {q:"一 trong 一天 đọc là gì khi nói liền?",o:["yì","yī","yí","yǐ"],a:"yì",b:"一 trước thanh 1 đọc yì (mức tham khảo)."},
   {q:"Dấu thanh của “liu” viết trên chữ cái nào?",o:["u","i","l"],a:"u",b:"Với iu, dấu đặt ở nguyên âm sau (mức tham khảo)."}]},
 {id:"5.2",stage:5,title:"Thanh mẫu và vận mẫu",goal:"Phân biệt nhóm âm đầu và vài quy tắc viết vận mẫu dễ nhầm.",
  sec:[
   {k:"table",head:["Nhóm thanh mẫu","Âm"],rows:[
    ["Hai môi","b p m"],["Môi răng","f"],["Đầu lưỡi giữa","d t n l"],["Cuống lưỡi","g k h"],["Mặt lưỡi","j q x"],["Uốn lưỡi","zh ch sh r"],["Đầu lưỡi trước (lưỡi phẳng)","z c s"]]},
   {k:"ref",t:"Các cặp dễ nhầm: zh/z, ch/c, sh/s. j, q, x chỉ đi với i và ü; viết ju, qu, xu nhưng nguyên âm thật là ü."},
   {k:"chars",list:"知吃师资次思",cols:["py"],note:"Cách đọc lấy từ hz-data.js."},
   {k:"unk",t:"Tổng số vận mẫu: các sách tính khác nhau, bài không nêu con số."},
   {k:"tip",t:"Luyện theo cặp zh/z, ch/c, sh/s, đọc to và so sánh. Đây là cách luyện do bài đề xuất."}
  ],
  quiz:[
   {q:"Âm nào là âm uốn lưỡi?",o:["zh","z","c","s"],a:"zh",b:"zh ch sh r là nhóm uốn lưỡi (mức tham khảo)."},
   {q:"Trong “ju”, nguyên âm thật sự là gì?",o:["ü","u","i","o"],a:"ü",b:"Sau j, q, x, ü được viết là u (mức tham khảo)."},
   {q:"Âm nào thuộc nhóm đầu lưỡi trước (lưỡi phẳng)?",o:["s","sh","x","g"],a:"s",b:"z c s là nhóm đầu lưỡi phẳng (mức tham khảo)."}]},
 {id:"5.3",stage:5,title:"Chữ đồng âm",goal:"Nhận ra nhóm chữ có cùng cách đọc và hiểu đồng âm không có nghĩa là cùng nghĩa.",
  sec:[
   {k:"ref",t:"Chữ đồng âm có cùng cách đọc (cả thanh điệu) nhưng khác chữ, khác nghĩa. Biết nhóm đồng âm giúp phân biệt khi nghe và khi chọn chữ."},
   {k:"special",name:"homophones"},
   {k:"unk",t:"Đồng âm không có nghĩa là cùng gốc hoặc cùng nghĩa. Bài không nêu nghĩa của các chữ này vì chưa có nguồn nghĩa tiếng Việt được phép."}
  ],
  quiz:[{g:"homophone"},{g:"homophone"},{g:"homophone"}]},
 {id:"5.4",stage:5,title:"Âm Hán Việt và đối chiếu pinyin",goal:"Đối chiếu âm Hán Việt với pinyin của cùng một chữ.",
  sec:[
   {k:"ref",t:"Âm Hán Việt và pinyin là hai cách đọc của cùng một chữ, hình thành ở các thời kỳ và hệ thống khác nhau, nên quan hệ giữa chúng không đều."},
   {k:"chars",list:"学书国医经济历史",cols:["py","hv"],note:"Âm Hán Việt lấy từ hz-hv.js (Thiều Chửu, CC0), cách đọc pinyin lấy từ hz-data.js."},
   {k:"unk",t:"Quy luật chuyển đổi giữa âm Hán Việt và pinyin: chưa xác định trong dự án, bài không nêu quy tắc. Chữ có nhiều âm Hán Việt không dùng làm câu hỏi."},
   {k:"tip",t:"Dùng âm Hán Việt làm điểm tựa trí nhớ cho nghĩa là cách học tự biên soạn của bài, không phải kiến thức học thuật."}
  ],
  quiz:[{g:"hanviet"},{g:"hanviet"},{g:"hvrev"}]},
 {id:"5.5",stage:5,title:"Âm gợi ý từ thành phần",goal:"Đánh giá mức tin cậy của việc đoán âm từ thành phần gợi âm.",
  sec:[
   {k:"ref",t:"Trong chữ hình thanh, thành phần gợi âm đôi khi cho biết âm, nhưng không bảo đảm. Phần dưới đo trực tiếp từ dữ liệu của dự án."},
   {k:"special",name:"phonstats"},
   {k:"tip",t:"Dùng thành phần gợi âm như gợi ý ban đầu, rồi tra lại âm. Đây là cách làm do bài đề xuất."}
  ],
  quiz:[{g:"phoncmp"},{g:"phoncmp"},
   {q:"Có thể tin tuyệt đối vào thành phần gợi âm để đọc chữ lạ không?",o:["Không, chỉ là gợi ý cần kiểm tra lại","Có, luôn đúng cả thanh điệu","Có, nếu chữ là chữ giản thể","Có, nếu chữ có bộ thủ quen"],a:"Không, chỉ là gợi ý cần kiểm tra lại",b:"Số liệu thống kê trong bài cho thấy nhiều chữ không khớp cả thanh điệu."}]},
 {id:"5.6",stage:5,title:"Chữ đa âm",goal:"Nhận ra chữ có nhiều cách đọc và chọn cách đọc theo từ.",
  sec:[
   {k:"ref",t:"Một số chữ có nhiều cách đọc; cách đọc phụ thuộc từ chứa chữ đó."},
   {k:"special",name:"polyphones"},
   {k:"unk",t:"Nghĩa theo từng cách đọc: bài chưa nêu vì chưa có nguồn nghĩa tiếng Việt được phép. Từ ghép lấy từ danh sách HSK trong dự án (giấy phép chưa xác minh)."}
  ],
  quiz:[{g:"polyphone"},{g:"polyphone"},{g:"polyphone"}]},

 {id:"6.1",stage:6,title:"Quy trình phân tích một chữ mới",goal:"Áp dụng bốn bước để phân tích một chữ và gắn đúng mức tin cậy.",
  sec:[
   {k:"ref",t:"Bốn bước: (1) Tra bộ thủ tra cứu. (2) Xem cấu tạo hiện tại (IDS). (3) Xem phần gợi âm nếu dữ liệu cho phép. (4) Kết luận kèm nhãn mức tin cậy."},
   {k:"special",name:"analyzer"},
   {k:"tip",t:"Luôn ghi riêng phần mẹo nhớ của mình, đừng trộn vào kết luận."}
  ],
  quiz:[{g:"radical"},{g:"phoncmp"},
   {q:"Bước nào cần ghi nhãn mức tin cậy?",o:["Bước kết luận","Chỉ bước xem cấu tạo","Không bước nào","Chỉ bước tra bộ"],a:"Bước kết luận",b:"Bài đề xuất gắn nhãn ở bước kết luận (phương pháp tự biên soạn)."}]},
 {id:"6.2",stage:6,title:"Chữ trong từ ghép",goal:"Quan sát một chữ trong các từ ghép HSK4–6 và nhận ra cách đọc trong từ.",
  sec:[
   {k:"ref",t:"Cùng một chữ có thể xuất hiện trong nhiều từ. Nghĩa của chữ trong từ không luôn trùng nghĩa khi đứng riêng."},
   {k:"special",name:"compounds"},
   {k:"unk",t:"Nghĩa của từ: bài không nêu nghĩa tiếng Việt vì chưa có nguồn nghĩa được phép. Danh sách từ lấy từ hsk-data.js (giấy phép chưa xác minh)."}
  ],
  quiz:[{g:"wordhas"},{g:"wordhas"},{g:"wordpy"}]},
 {id:"6.3",stage:6,title:"Chữ có ba thành phần trở lên",goal:"Đọc IDS nhiều tầng để đếm số thành phần của chữ.",
  sec:[
   {k:"ref",t:"IDS có thể lồng nhau: một thành phần ở tầng ngoài lại gồm các thành phần nhỏ hơn. Đọc từ ngoài vào trong."},
   {k:"chars",list:"船哭厚轻替款望",cols:["tree"],note:"IDS nhiều tầng lấy từ hz-mmah.js, hiển thị thụt lề."},
   {k:"ref",t:"Các thành phần ở tầng cuối của IDS không phải lúc nào cũng là bộ thủ hay chữ độc lập."}
  ],
  quiz:[{g:"leafcount"},{g:"leafcount"},{g:"leafcount"}]},
 {id:"6.4",stage:6,title:"Ôn luyện tổng hợp",goal:"Vận dụng các kỹ năng của cả giáo trình qua bộ câu hỏi hỗn hợp.",
  sec:[
   {k:"ref",t:"Bộ câu hỏi dưới đây lấy ngẫu nhiên từ các dạng bài đã học. Mỗi lần làm lại sẽ ra bộ câu hỏi mới."},
   {k:"unk",t:"Chưa có chữ hoặc đáp án nào ở mức “Đã xác minh”; mọi đáp án đều dựa trên dữ liệu mức tham khảo của dự án."}
  ],
  quiz:[{g:"mix"}]}
 ]
};
