/* Phân tích cấu trúc câu – danh mục 7 chương, 30 bài (theo de-cuong-cau-truc-cau.md, phiên bản 5, mục 2).
   Chỉ chứa mục tiêu, tiên quyết, nhóm quy tắc và nguồn. Nội dung chi tiết từng bài CHƯA biên soạn;
   không có ví dụ hay bản dịch nào được thêm vào đây khi chưa kiểm chứng.
   zh: tên tiếng Trung (null nếu mục 2 chưa có). vi: tên tiếng Việt (dùng khi zh = null). */
window.CAU_LESSONS = {
  chapters: [
    {n:1, t:'Chương 1: Nền tảng và phương pháp phân tích', ids:[1,2,3,4]},
    {n:2, t:'Chương 2: Năm cấu trúc cụm từ', ids:[5,6,7,8,9]},
    {n:3, t:'Chương 3: Thành phần câu', ids:[10,11,12,13,14,15,16]},
    {n:4, t:'Chương 4: Cấu trúc nhiều tầng', ids:[17,18]},
    {n:5, t:'Chương 5: Kiểu câu đặc biệt và trật tự', ids:[19,20,21,22,23,24,25]},
    {n:6, t:'Chương 6: Câu phức', ids:[26,27,28,29]},
    {n:7, t:'Chương 7: Tổng hợp', ids:[30]}
  ],
  lessons: [
    {id:1,  zh:'语素、词、短语与句子', pre:[], rule:'R-UNIT', src:'N5 [QTK]; N3 ch.2 [TT-TT]', obj:'Phân biệt bốn đơn vị ngữ pháp và ranh giới giữa chúng'},
    {id:2,  zh:'词类与语法功能', pre:[1], rule:'R-POS', src:'N5 [QTK]; N2 mục 2 [TT-TT]', obj:'Xác định từ loại theo chức năng trong câu, không theo nghĩa'},
    {id:3,  zh:'短语、短语结构、中心语', pre:[1,2], rule:'R-PH-HEAD', src:'N2 3.1–3.3 [TT-TT]; N8 [QTK]', obj:'Nhận diện cụm, phân loại cấu trúc và tìm trung tâm ngữ'},
    {id:4,  zh:'层次分析法', pre:[3], rule:'R-TREE', src:'N2 3.4 [TT-TT]; N8 [QTK]', obj:'Phân tích theo từng lớp; hiểu vì sao ưu tiên phân tích tầng bậc'},
    {id:5,  zh:'偏正结构', pre:[3,4], rule:'R-PH-MOD', src:'N7 [TT]; N8 [QTK]', obj:'Nhận diện cụm có phần bổ nghĩa và phần được bổ nghĩa'},
    {id:6,  zh:'主谓结构', pre:[3,4], rule:'R-PH-SV', src:'N2 3.3 [TT-TT]; N8 [QTK]', obj:'Nhận diện cụm có quan hệ chủ–vị bên trong'},
    {id:7,  zh:'动宾结构', pre:[3,4], rule:'R-PH-VO', src:'N7 [TT]; N8 [QTK]', obj:'Nhận diện cụm động từ kèm đối tượng hành động'},
    {id:8,  zh:'中补结构', pre:[3,7], rule:'R-PH-VC', src:'N7 [TT]; N8 [QTK]', obj:'Nhận diện cụm có phần bổ sung đứng sau trung tâm'},
    {id:9,  zh:'联合结构', pre:[3,5], rule:'R-PH-COORD', src:'N8 [QTK]; N9 [QTK]', obj:'Nhận diện các phần ngang hàng về chức năng'},
    {id:10, zh:'主语和谓语', pre:[6], rule:'R-S-SUBJ, R-S-PRED', src:'N3 ch.18 [TT-TT]; N1 5.1 [TT: tên bài]; N12 [QTK]', obj:'Xác định chủ ngữ và vị ngữ của câu đơn (vai trò, không phải kiểu cụm)'},
    {id:11, zh:'宾语', pre:[7], rule:'R-S-OBJ', src:'N3 ch.19 [TT-TT]; N1 5.1 [TT: tên bài]', obj:'Xác định tân ngữ và phân biệt với bổ ngữ'},
    {id:12, zh:'定语和中心语', pre:[5], rule:'R-S-ATTR', src:'N3 ch.21 [TT-TT]; N1 5.2 [TT: tên bài]; N8 [QTK]', obj:'Xác định định ngữ và vai trò của 的 trong định ngữ'},
    {id:13, zh:'状语', pre:[12], rule:'R-S-ADV', src:'N3 ch.21 [TT-TT]; N1 5.3 [TT: tên bài]', obj:'Xác định trạng ngữ, vị trí và cơ chế 地'},
    {id:14, zh:'补语 (I): 结果、趋向、可能', pre:[8], rule:'R-C-RES, R-C-DIR, R-C-POT', src:'N3 ch.20 [TT-TT]; N1 6.1–6.3 [TT: tên bài]', obj:'Nhận diện bổ ngữ kết quả, xu hướng, khả năng'},
    {id:15, zh:'补语 (II): 程度、状态、数量、介词短语', pre:[14], rule:'R-C-DEG, R-C-STATE, R-C-QTY, R-C-PP', src:'N3 ch.20 [TT-TT]; N1 7.1–7.4 [TT: tên bài]', obj:'Nhận diện các loại bổ ngữ còn lại (trạng thái, số lượng, giới ngữ)'},
    {id:16, zh:'单句成分的综合分析', zhSrc:'TS', vi:'Tổng kết thành phần câu đơn', pre:[10,11,12,13,14,15], rule:'R-SENT-CHECK', src:'N5 [QTK]; N2 mục 4 [TT-TT]', obj:'Gán đủ thành phần cho một câu đơn'},
    {id:17, zh:'多层定语与多层状语', pre:[12,13], rule:'R-ATTR-MULTI', src:'N8 [QTK]; phần thứ tự lớp [CX]', obj:'Xác định thứ tự các lớp định ngữ và trạng ngữ'},
    {id:18, zh:'短语的嵌套结构', zhSrc:'TS', vi:'Cấu trúc lồng nhau (từ ba cấp trở lên)', pre:[4,17], rule:'R-NEST', src:'N2 3.4 [TT-TT]; N8 [QTK]', obj:'Vẽ và đọc cây có nhiều cấp lồng nhau'},
    {id:19, zh:'是字句', pre:[10,11], rule:'R-SHI', src:'N10 [QTK]; N11 [QTK]; N1 có tên mục, nội dung [CX]', obj:'Nhận diện và dùng 是 trong các kiểu câu'},
    {id:20, zh:'把字句', pre:[14,16], rule:'R-BA', src:'N1 9.1 [TT: tên bài]; N4 B1 [TT: tên mục]; nội dung [CX]', obj:'Nhận diện và dùng câu 把'},
    {id:21, zh:'被字句', pre:[20], rule:'R-BEI', src:'N1 9.2 [TT: tên bài]; N4 B1 [TT: tên mục]; nội dung [CX]', obj:'Nhận diện và dùng câu 被'},
    {id:22, zh:'存现句', pre:[10,13], rule:'R-EXIST', src:'N1 8.2 [TT: tên bài]; nội dung [CX]', obj:'Nhận diện câu tồn tại, xuất hiện, biến mất'},
    {id:23, zh:'兼语句', pre:[7,4], rule:'R-JIAN', src:'N8 [QTK]; nội dung [CX]', obj:'Nhận diện từ vừa là tân ngữ vừa là chủ ngữ'},
    {id:24, zh:'连动句', pre:[4,23], rule:'R-LIAN', src:'N8 [QTK]; nội dung [CX]', obj:'Nhận diện câu nhiều động từ liên tiếp cùng chủ ngữ'},
    {id:25, zh:'句子成分的语序', zhSrc:'TS', vi:'Trật tự thành phần', pre:[16], rule:'R-ORDER', src:'N4 A1 [TT: tên mục]; N5 [QTK]', obj:'Nắm vị trí các thành phần (chỉ vị trí, không định nghĩa lại vai trò)'},
    {id:26, zh:'单句和复句', zhSrc:'TS', vi:'Đơn câu và phức câu', pre:[16], rule:'R-CLAUSE-SPLIT', src:'N5 [QTK]; N2 mục 5–6 [TT-TT]', obj:'Phân biệt câu đơn và câu phức; nhận diện vế câu'},
    {id:27, zh:'分句之间的语义关系', zhSrc:'TS', vi:'Quan hệ ý nghĩa giữa các vế', pre:[26], rule:'R-CLAUSE-REL', src:'N6 [QTK]; N5 [QTK]; N2 mục 6 [TT-TT]', obj:'Nhận diện bảy quan hệ cơ bản (nghĩa), theo cách chia cơ bản của Hanzi AI'},
    {id:28, zh:'关联词语及其搭配', zhSrc:'TS', vi:'Cặp từ hô ứng', pre:[27], rule:'R-CONN', src:'N4 mục 3-2, 3-13, 4-0 [TT: tên mục]; N5 [QTK]; giải thích [CX]', obj:'Dùng đúng cặp từ hô ứng (hình thức), bổ sung cho bài 27'},
    {id:29, zh:'多重复句分析', pre:[27,28,4], rule:'R-CLAUSE-TREE', src:'N2 6.2 [TT-TT]; N5 [QTK]', obj:'Phân tích câu phức nhiều tầng quan hệ'},
    {id:30, zh:'句子的综合分析', zhSrc:'TS', vi:'Phân tích câu hoàn chỉnh', pre:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29], rule:'Không định nghĩa quy tắc mới; kiểm tra tích hợp', src:'Tổng hợp [TH]; ví dụ [TS]', obj:'Phân tích một câu dài theo đủ các lớp kiến thức'}
  ]
};
