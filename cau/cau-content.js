/* Nội dung 30 bài "Phân tích cấu trúc câu" (theo de-cuong-cau-truc-cau.md, phiên bản 5).
   Nhãn nguồn:
   - Lý thuyết và thuật ngữ: soạn từ kiến thức ngữ pháp Hán ngữ thông dụng [CX]. Chưa đối chiếu được với bản gốc của
     từng nguồn trong đề cương (chưa đọc được toàn văn các nguồn đó), nên KHÔNG được coi là đã xác minh.
   - Ví dụ: do Hanzi AI tự soạn [TS]. Chúng được phân tích bằng chính công cụ để kiểm tra độ phủ của bộ quy tắc.
   Pinyin theo chuẩn có dấu thanh. Bản dịch chỉ là nghĩa để hiểu, không phải bản dịch đã kiểm chứng. */
window.CAU_CONTENT={
1:{theory:[
 '<b>语素</b> (ngữ tố) là đơn vị nhỏ nhất có nghĩa, ví dụ 学, 生. <b>词</b> (từ) là đơn vị có thể đứng độc lập để dùng: 学习, 学生.',
 '<b>短语</b> (cụm từ) là tổ hợp từ có quan hệ ngữ pháp, ví dụ 漂亮的花. <b>句子</b> (câu) có ngữ điệu và thường có vị ngữ, ví dụ 他是学生.',
 'Ranh giới ngữ tố / từ dựa vào khả năng đứng độc lập. Trong 学习 và 学生, 学 là một ngữ tố; 学习 là một từ gồm hai ngữ tố. Cùng chữ 学 vẫn có thể là một từ độc lập ở chỗ khác (我学汉语), nên phải xét theo ngữ cảnh.'],
 terms:[['语素','yǔsù','ngữ tố'],['词','cí','từ'],['短语','duǎnyǔ','cụm từ'],['句子','jùzi','câu']],
 examples:[{zh:'他是学生。',py:'Tā shì xuésheng.',vi:'Anh ấy là học sinh.',src:'[TS]'},{zh:'漂亮的花',py:'piàoliang de huā',vi:'bông hoa đẹp (cụm từ)',src:'[TS]'},{zh:'学生',py:'xuésheng',vi:'học sinh (từ gồm hai ngữ tố)',src:'[TS]'}],
 exercises:[{q:'Trong 学习, 学 giữ vai trò gì?',a:'Là một ngữ tố tạo nên từ 学习 (学 + 习). Lưu ý: 学 còn có thể đứng độc lập làm từ ở chỗ khác (như 我学汉语), nên cần xét theo ngữ cảnh.'},{q:'Trong 他是学生, kể tên các từ.',a:'他 / 是 / 学生. Trong 学生 có hai ngữ tố 学 và 生.'}]},
2:{theory:[
 'Từ loại được xác định theo <b>chức năng trong câu</b>, không theo nghĩa tiếng Việt. Một từ có thể đảm nhiệm nhiều chức năng: 学习 là động từ trong 我学习汉语, và làm chủ ngữ trong 学习很重要. Cách gọi từ loại cho các từ như 学习 khác nhau giữa các giáo trình.',
 'Khi chưa có dữ liệu từ loại đáng tin cậy, công cụ hiển thị "Chưa xác định", không suy từ loại từ nghĩa tiếng Việt.'],
 terms:[['词类','cílèi','từ loại'],['功能','gōngnéng','chức năng'],['动词','dòngcí','động từ'],['名词','míngcí','danh từ']],
 examples:[{zh:'我学习汉语。',py:'Wǒ xuéxí Hànyǔ.',vi:'Tôi học tiếng Hán.',src:'[TS]'},{zh:'汉语很难。',py:'Hànyǔ hěn nán.',vi:'Tiếng Hán rất khó.',src:'[TS]'}],
 exercises:[{q:'Trong 我学习汉语, 学习 giữ chức năng gì?',a:'Vị ngữ trung tâm (động từ), kèm tân ngữ 汉语.'}]},
3:{theory:[
 '<b>短语</b> có ít nhất hai thành phần. <b>中心语</b> (trung tâm ngữ) là thành phần quyết định loại cụm và chức năng của cả cụm.',
 'Cụm không có vị ngữ độc lập thường không được coi là câu hoàn chỉnh (trong hội thoại, một cụm vẫn có thể đứng thay câu, ví dụ khi trả lời ngắn). Ví dụ 漂亮的花 là cụm danh ngữ; trung tâm là 花.'],
 terms:[['中心语','zhōngxīnyǔ','trung tâm ngữ'],['短语','duǎnyǔ','cụm từ'],['短语结构','duǎnyǔ jiégòu','kết cấu cụm từ']],
 examples:[{zh:'漂亮的花',py:'piàoliang de huā',vi:'bông hoa đẹp; trung tâm là 花',src:'[TS]'},{zh:'学习汉语',py:'xuéxí Hànyǔ',vi:'học tiếng Hán; trung tâm là 学习',src:'[TS]'},{zh:'很好',py:'hěn hǎo',vi:'rất tốt; trung tâm là 好',src:'[TS]'}],
 exercises:[{q:'Tìm trung tâm ngữ của 学习汉语.',a:'学习 (động từ); 汉语 là tân ngữ.'}]},
4:{theory:[
 '<b>层次分析法</b>: ở mỗi tầng, thường chia thành hai <b>thành phần trực tiếp</b> (phần liệt kê ngang hàng có thể gồm nhiều phần), rồi lặp lại cho từng phần cho tới khi đến từ.',
 'Nên chia ở chỗ có ranh giới ngữ pháp mạnh nhất (chủ–vị, động–tân) trước, không chia theo vị trí chữ.'],
 terms:[['层次分析法','céngcì fēnxī fǎ','phương pháp phân tích theo tầng'],['直接成分','zhíjiē chéngfèn','thành phần trực tiếp']],
 examples:[{zh:'我喜欢喝茶。',py:'Wǒ xǐhuan hē chá.',vi:'Tôi thích uống trà.',src:'[TS]'},{zh:'他很高兴。',py:'Tā hěn gāoxìng.',vi:'Anh ấy rất vui.',src:'[TS]'},{zh:'我们学习汉语。',py:'Wǒmen xuéxí Hànyǔ.',vi:'Chúng tôi học tiếng Hán.',src:'[TS]'}],
 exercises:[{q:'Chia 我们学习汉语 thành hai thành phần trực tiếp đầu tiên.',a:'我们 | 学习汉语.'}]},
5:{theory:[
 '<b>偏正结构</b> (cụm phụ–chính): phần phụ bổ nghĩa cho trung tâm. Phần phụ là định ngữ (trước danh từ) hoặc trạng ngữ (trước động từ, tính từ).',
 'Trợ từ 的 thường đánh dấu định ngữ: 漂亮的花. 很 đứng trước tính từ làm trạng ngữ: 很好.'],
 terms:[['偏正','piānzhèng','phụ–chính'],['定语','dìngyǔ','định ngữ'],['状语','zhuàngyǔ','trạng ngữ']],
 examples:[{zh:'大学生',py:'dàxuéshēng',vi:'sinh viên (đại học + sinh)',src:'[TS]'},{zh:'漂亮的花',py:'piàoliang de huā',vi:'bông hoa đẹp',src:'[TS]'},{zh:'很好',py:'hěn hǎo',vi:'rất tốt',src:'[TS]'}],
 exercises:[{q:'Trong 漂亮的花, đâu là định ngữ, đâu là trung tâm?',a:'漂亮的 là định ngữ; 花 là trung tâm.'}]},
6:{theory:[
 '<b>主谓结构</b> (cụm chủ–vị): có một phần nêu đối tượng và một phần nói về đối tượng đó. Trong cụm, phần đầu là chủ ngữ, phần sau là vị ngữ.',
 'Vị ngữ có thể là động từ hoặc tính từ (kết hợp với 很 thường gặp).'],
 terms:[['主谓','zhǔwèi','chủ–vị'],['主语','zhǔyǔ','chủ ngữ'],['谓语','wèiyǔ','vị ngữ']],
 examples:[{zh:'天气很好',py:'Tiānqì hěn hǎo',vi:'Thời tiết tốt.',src:'[TS]'},{zh:'我很忙',py:'Wǒ hěn máng',vi:'Tôi rất bận.',src:'[TS]'},{zh:'他很高',py:'Tā hěn gāo',vi:'Anh ấy cao.',src:'[TS]'}],
 exercises:[{q:'Tách 天气很好 thành chủ ngữ và vị ngữ.',a:'天气 (chủ ngữ) | 很好 (vị ngữ).'}]},
7:{theory:[
 '<b>动宾结构</b> (cụm động–tân): động từ kèm đối tượng chịu tác động. Đối tượng là tân ngữ.',
 'Ví dụ 喝茶, 看书: 喝 và 看 là động từ, 茶 và 书 là tân ngữ.'],
 terms:[['动宾','dòngbīn','động–tân'],['宾语','bīnyǔ','tân ngữ']],
 examples:[{zh:'喝茶',py:'hē chá',vi:'uống trà',src:'[TS]'},{zh:'看书',py:'kàn shū',vi:'đọc sách',src:'[TS]'},{zh:'学习汉语',py:'xuéxí Hànyǔ',vi:'học tiếng Hán',src:'[TS]'}],
 exercises:[{q:'Trong 看书, xác định động từ và tân ngữ.',a:'看 là động từ; 书 là tân ngữ.'}]},
8:{theory:[
 '<b>中补结构</b> (cụm trung–bổ): phần sau trung tâm bổ sung kết quả, xu hướng, mức độ cho động từ. Ví dụ 听懂 (nghe hiểu), 看完 (xem xong).',
 'Bổ ngữ kết quả thường là động từ hoặc tính từ đứng ngay sau động từ.'],
 terms:[['中补','zhōngbǔ','trung–bổ'],['补语','bǔyǔ','bổ ngữ']],
 examples:[{zh:'听懂',py:'tīngdǒng',vi:'nghe hiểu',src:'[TS]'},{zh:'看完',py:'kànwán',vi:'xem xong',src:'[TS]'},{zh:'我听懂了。',py:'Wǒ tīngdǒng le.',vi:'Tôi nghe hiểu rồi.',src:'[TS]'}],
 exercises:[{q:'Trong 看完, 完 giữ vai trò gì?',a:'Bổ ngữ kết quả, bổ sung cho động từ 看.'}]},
9:{theory:[
 '<b>联合结构</b> (cụm đẳng lập): các thành phần ngang hàng về chức năng, nối bằng 和, 与, 或者 hoặc dấu 、.',
 'Không có thành phần nào phụ thuộc thành phần nào; thường đổi được vị trí mà nghĩa cơ bản không đổi (nhưng nhiều cụm có trật tự cố định, như 男女).'],
 terms:[['联合','liánhé','đẳng lập'],['并列','bìngliè','ngang hàng']],
 examples:[{zh:'老师和学生',py:'lǎoshī hé xuésheng',vi:'giáo viên và học sinh',src:'[TS]'},{zh:'苹果、香蕉',py:'píngguǒ, xiāngjiāo',vi:'táo, chuối',src:'[TS]'},{zh:'我和你',py:'wǒ hé nǐ',vi:'tôi và bạn',src:'[TS]'}],
 exercises:[{q:'Trong 老师和学生, các thành phần có ngang hàng không?',a:'Có; 老师 và 学生 đều là danh từ, ngang hàng về chức năng.'}]},
10:{theory:[
 '<b>主语</b> và <b>谓语</b> là <b>vai trò</b> trong câu đơn, khác với <b>主谓结构</b> (kiểu cụm, bài 6).',
 'Chủ ngữ thường đứng đầu câu và nêu đối tượng; vị ngữ nói về chủ ngữ.'],
 terms:[['主语','zhǔyǔ','chủ ngữ'],['谓语','wèiyǔ','vị ngữ']],
 examples:[{zh:'我是学生。',py:'Wǒ shì xuésheng.',vi:'Tôi là học sinh.',src:'[TS]'},{zh:'他去北京。',py:'Tā qù Běijīng.',vi:'Anh ấy đi Bắc Kinh.',src:'[TS]'}],
 exercises:[{q:'Trong 他去北京, đâu là vị ngữ?',a:'去北京 là vị ngữ; 他 là chủ ngữ.'}]},
11:{theory:[
 '<b>宾语</b> (tân ngữ) thường là đối tượng của động từ. Cần phân biệt với bổ ngữ, dù đều đứng sau động từ.',
 'Ví dụ: 我买了一本书 — 一本书 là tân ngữ; 买了 có 了 là trợ từ thể.'],
 terms:[['宾语','bīnyǔ','tân ngữ'],['补语','bǔyǔ','bổ ngữ']],
 examples:[{zh:'他看书。',py:'Tā kàn shū.',vi:'Anh ấy đọc sách.',src:'[TS]'},{zh:'我买了一本书。',py:'Wǒ mǎi le yì běn shū.',vi:'Tôi đã mua một quyển sách.',src:'[TS]'}],
 exercises:[{q:'Trong 我买了一本书, tân ngữ là gì?',a:'一本书.'}]},
12:{theory:[
 '<b>定语</b> bổ nghĩa cho danh từ trung tâm. Trợ từ 的 thường đánh dấu định ngữ dài hoặc có quan hệ sở hữu. Với quan hệ thân thuộc hoặc tập thể, 的 thường được lược (我妈妈, 我们学校).',
 'Ví dụ: 我的书 (sở hữu); 北京的老师 (địa điểm).'],
 terms:[['定语','dìngyǔ','định ngữ'],['的','de','trợ từ 的']],
 examples:[{zh:'我的书',py:'wǒ de shū',vi:'sách của tôi',src:'[TS]'},{zh:'北京的老师',py:'Běijīng de lǎoshī',vi:'giáo viên ở Bắc Kinh',src:'[TS]'},{zh:'这是我的书。',py:'Zhè shì wǒ de shū.',vi:'Đây là sách của tôi.',src:'[TS]'}],
 exercises:[{q:'Trong 我的书, 的 đánh dấu gì?',a:'的 là dấu hiệu định ngữ: nó đánh dấu 我 là định ngữ bổ nghĩa cho trung tâm 书.'}]},
13:{theory:[
 '<b>状语</b> (trạng ngữ) bổ nghĩa cho động từ hoặc tính từ, thường đứng trước. Trợ từ 地 đánh dấu trạng ngữ dài.',
 'Trạng ngữ có thể là phó từ (很, 不), thời gian (今天), hoặc giới ngữ.'],
 terms:[['状语','zhuàngyǔ','trạng ngữ'],['地','de','trợ từ 地']],
 examples:[{zh:'我今天去北京。',py:'Wǒ jīntiān qù Běijīng.',vi:'Hôm nay tôi đi Bắc Kinh.',src:'[TS]'},{zh:'我不喝茶。',py:'Wǒ bù hē chá.',vi:'Tôi không uống trà.',src:'[TS]'}],
 exercises:[{q:'Trong 我不喝茶, 不 giữ vai trò gì?',a:'Trạng ngữ phủ định, đứng trước và bổ nghĩa cho động ngữ 喝茶 (trung tâm là 喝).'}]},
14:{theory:[
 '<b>补语 (I)</b>: bổ ngữ kết quả (看见), xu hướng (走出来), khả năng (听得懂 / 听不懂).',
 'Bổ ngữ đứng sau động từ và bổ sung thông tin về kết quả hoặc hướng của hành động.'],
 terms:[['结果补语','jiéguǒ bǔyǔ','bổ ngữ kết quả'],['趋向补语','qūxiàng bǔyǔ','bổ ngữ xu hướng'],['可能补语','kěnéng bǔyǔ','bổ ngữ khả năng']],
 examples:[{zh:'我看见他了。',py:'Wǒ kànjiàn tā le.',vi:'Tôi đã thấy anh ấy.',src:'[TS]'},{zh:'他走出来了。',py:'Tā zǒu chūlái le.',vi:'Anh ấy đi ra rồi.',src:'[TS]'}],
 exercises:[{q:'Trong 看见, 见 là loại bổ ngữ nào?',a:'Bổ ngữ kết quả.'}]},
15:{theory:[
 '<b>补语 (II)</b>: bổ ngữ trạng thái/mức độ (跑得很快), số lượng (去过两次), và bổ ngữ giới ngữ (放在桌子上).',
 'Bổ ngữ trạng thái đứng sau 得: 跑得很快. Lưu ý tên gọi: Chinese Grammar Wiki xếp 说得很好 vào bổ ngữ mức độ (degree) và 想得很简单 vào bổ ngữ trạng thái (state); nhiều giáo trình Hán ngữ gọi dạng V + 得 + miêu tả như 跑得很快 là 状态/情态补语. Bài này dùng tên 状态补语 cho dạng V + 得 + miêu tả.'],
 terms:[['状态补语','zhuàngtài bǔyǔ','bổ ngữ trạng thái'],['数量补语','shùliàng bǔyǔ','bổ ngữ số lượng'],['介词补语','jiècí bǔyǔ','bổ ngữ giới ngữ']],
 examples:[{zh:'他跑得很快。',py:'Tā pǎo de hěn kuài.',vi:'Anh ấy chạy rất nhanh.',src:'[TS]'},{zh:'我放在桌子上。',py:'Wǒ fàng zài zhuōzi shàng.',vi:'Tôi đặt (nó) lên bàn. (tân ngữ được lược theo ngữ cảnh)',src:'[TS]'}],
 exercises:[{q:'Trong 跑得很快, 得 đánh dấu loại bổ ngữ nào?',a:'Bổ ngữ trạng thái, 很快 là bổ ngữ.'}]},
16:{theory:[
 'Gán đủ thành phần cho một câu đơn: chủ ngữ, vị ngữ, tân ngữ, định ngữ, trạng ngữ, bổ ngữ, trung tâm.',
 'Kiểm tra: mỗi thành phần chỉ có một vai trò trong cùng một tầng; không thêm thành phần khi không có căn cứ.'],
 terms:[['句子成分','jùzi chéngfèn','thành phần câu']],
 examples:[{zh:'我每天在学校学习汉语。',py:'Wǒ měitiān zài xuéxiào xuéxí Hànyǔ.',vi:'Tôi học tiếng Hán ở trường mỗi ngày.',src:'[TS]'}],
 exercises:[{q:'Gán thành phần cho 我每天在学校学习汉语: chủ ngữ, trạng ngữ, vị ngữ, tân ngữ.',a:'我 (chủ ngữ) | 每天 (trạng ngữ thời gian) | 在学校 (trạng ngữ nơi chốn) | 学习 (trung tâm vị ngữ) | 汉语 (tân ngữ).'}]},
17:{theory:[
 'Nhiều định ngữ hoặc trạng ngữ có thể cùng bổ nghĩa cho một trung tâm, xếp thành nhiều lớp. Lớp gần trung tâm nhất bổ nghĩa trực tiếp nhất.',
 'Phân tích theo tầng: tách lớp ngoài trước, rồi đến lớp trong.'],
 terms:[['多层定语','duō céng dìngyǔ','định ngữ nhiều lớp'],['多层状语','duō céng zhuàngyǔ','trạng ngữ nhiều lớp']],
 examples:[{zh:'我们学校的老师',py:'wǒmen xuéxiào de lǎoshī',vi:'giáo viên của trường chúng tôi',src:'[TS]'},{zh:'他高兴地笑了。',py:'Tā gāoxìng de xiào le.',vi:'Anh ấy vui vẻ cười.',src:'[TS]'}],
 exercises:[{q:'Trong 我们学校的老师, lớp nào sát trung tâm nhất?',a:'Theo cách chia chính của bài: 我们学校的 là định ngữ đứng sát 老师; bên trong nó, 我们 bổ nghĩa cho 学校. Cách chia khác: 我们 | 学校的老师, khi đó 学校的 là lớp sát 老师 nhất còn 我们 bổ nghĩa cho cả 学校的老师. Hai cách khác nhau ở chỗ 我们 bổ nghĩa cho 学校 hay cho 学校的老师; nghĩa gần như không đổi.'}]},
18:{theory:[
 'Cấu trúc lồng nhau: một cụm nằm trong cụm khác, cần vẽ cây với ít nhất ba cấp.',
 'Đọc cây từ gốc xuống: mỗi nút thường chia thành hai thành phần trực tiếp.'],
 terms:[['多层结构','duō céng jiégòu','kết cấu nhiều tầng']],
 examples:[{zh:'我们学校的老师很好',py:'wǒmen xuéxiào de lǎoshī hěn hǎo',vi:'giáo viên của trường chúng tôi rất tốt',src:'[TS]'}],
 exercises:[{q:'Vẽ hai tầng chia đầu tiên của 我们学校的老师很好.',a:'[我们学校的老师] | [很好] — rồi chia 我们学校的老师 thành 我们学校的 | 老师. Cách chia khác cũng khả dĩ: 我们 | 学校的老师.'}]},
19:{theory:[
 '<b>是字句</b>: câu dùng 是 để nối chủ ngữ với danh ngữ hoặc nêu thông tin đồng nhất. Thường dùng: X 是 Y.',
 'Trong công cụ hiện tại, 是 được hiểu là động từ nên kết quả là động–tân; đây là giới hạn cần quy tắc riêng.'],
 terms:[['是字句','shì zì jù','câu có 是'],['判断','pànduàn','phán đoán']],
 examples:[{zh:'他是老师。',py:'Tā shì lǎoshī.',vi:'Anh ấy là giáo viên.',src:'[TS]'},{zh:'这是我的书。',py:'Zhè shì wǒ de shū.',vi:'Đây là sách của tôi.',src:'[TS]'}],
 exercises:[{q:'Trong 他是老师, 是 nối hai phần nào?',a:'Chủ ngữ 他 và danh ngữ 老师.'}]},
20:{theory:[
 '<b>把字句</b>: 把 đưa tân ngữ lên trước động từ, nhấn mạnh kết quả xử lý. Mẫu thường gặp: S + 把 + O + V + bổ ngữ/了.',
 'Động từ trong câu 把 cần có thành phần đi kèm, không đứng trần một mình (了, bổ ngữ kết quả/xu hướng, 在…上, 给…).'],
 terms:[['把字句','bǎ zì jù','câu 把'],['处置','chǔzhì','xử lý']],
 examples:[{zh:'我把书放在桌子上。',py:'Wǒ bǎ shū fàng zài zhuōzi shàng.',vi:'Tôi đặt sách lên bàn.',src:'[TS]'},{zh:'他把门关上了。',py:'Tā bǎ mén guānshàng le.',vi:'Anh ấy đóng cửa lại rồi.',src:'[TS]'}],
 exercises:[{q:'Trong 我把书放在桌子上, tân ngữ đứng ở đâu so với động từ?',a:'Đứng trước động từ, sau 把.'}]},
21:{theory:[
 '<b>被字句</b>: 被 là dấu hiệu bị động, đưa người gây ra hành động vào câu; câu 被 thường nói về điều bất lợi hoặc không mong muốn, và người gây ra hành động có thể được lược (我的车被撞了). Mẫu: O + 被 + S + V + …',
 'Chủ ngữ của câu 被 là đối tượng bị tác động.'],
 terms:[['被字句','bèi zì jù','câu 被'],['被动','bèidòng','bị động']],
 examples:[{zh:'书被他拿走了。',py:'Shū bèi tā názǒu le.',vi:'Quyển sách bị anh ấy lấy đi rồi.',src:'[TS]'},{zh:'饭被我吃完了。',py:'Fàn bèi wǒ chīwán le.',vi:'Cơm bị tôi ăn hết rồi.',src:'[TS]'}],
 exercises:[{q:'Trong 书被他拿走了, ai là người thực hiện hành động?',a:'他.'}]},
22:{theory:[
 '<b>存现句</b>: nói về sự tồn tại, xuất hiện hoặc biến mất ở một nơi. Mẫu: Nơi chốn + 有 + Danh ngữ; hoặc Nơi chốn + động từ + 着/了 + Danh ngữ.',
 'Nơi chốn đứng đầu câu; danh ngữ đứng sau động từ tồn tại.'],
 terms:[['存现句','cún xiàn jù','câu tồn hiện'],['存在','cúnzài','tồn tại']],
 examples:[{zh:'桌子上有一本书。',py:'Zhuōzi shàng yǒu yì běn shū.',vi:'Trên bàn có một quyển sách.',src:'[TS]'}],
 exercises:[{q:'Trong 桌子上有一本书, 桌子上 là gì trong câu tồn hiện?',a:'Nơi chốn (bài này coi là chủ ngữ nơi chốn của câu tồn hiện; một số tài liệu gọi là trạng ngữ nơi chốn).'}]},
23:{theory:[
 '<b>兼语句</b>: tân ngữ của động từ thứ nhất đồng thời là chủ ngữ của động từ thứ hai. Mẫu: S + V₁ + O/S₂ + V₂.',
 'Động từ thường gặp: 让, 叫, 请, 使.'],
 terms:[['兼语','jiānyǔ','kiêm ngữ'],['兼语句','jiānyǔ jù','câu kiêm ngữ']],
 examples:[{zh:'我让他去。',py:'Wǒ ràng tā qù.',vi:'Tôi bảo anh ấy đi.',src:'[TS]'},{zh:'老师叫我们学习。',py:'Lǎoshī jiào wǒmen xuéxí.',vi:'Thầy giáo bảo chúng tôi học.',src:'[TS]'}],
 exercises:[{q:'Trong 我让他去, 他 đóng vai trò gì?',a:'Tân ngữ của 让 và chủ ngữ của 去.'}]},
24:{theory:[
 '<b>连动句</b>: một chủ ngữ với nhiều động từ liên tiếp, các hành động xảy ra theo thứ tự hoặc mục đích.',
 'Ví dụ: 我去北京看朋友 — đi Bắc Kinh rồi thăm bạn.'],
 terms:[['连动','liándòng','liên động'],['连动句','liándòng jù','câu liên động']],
 examples:[{zh:'我去北京看朋友。',py:'Wǒ qù Běijīng kàn péngyou.',vi:'Tôi đi Bắc Kinh thăm bạn.',src:'[TS]'},{zh:'我去商店买东西。',py:'Wǒ qù shāngdiàn mǎi dōngxi.',vi:'Tôi đi cửa hàng mua đồ.',src:'[TS]'}],
 exercises:[{q:'Trong 我去商店买东西, liệt kê các động từ theo thứ tự.',a:'去, 买.'}]},
25:{theory:[
 '<b>Trật tự thành phần</b>: vị trí các thành phần trong câu (chỉ vị trí, không định nghĩa lại vai trò).',
 'Thông thường: thời gian trước nơi chốn trước động từ: 我昨天在学校看见他. Từ chỉ thời gian cũng có thể đứng đầu câu (昨天我在学校看见他), nên bài sắp xếp dưới đây có hơn một đáp án đúng; đáp án mẫu chỉ là một trong số đó.'],
 terms:[['语序','yǔxù','trật tự từ']],
 examples:[{zh:'我昨天在学校看见他。',py:'Wǒ zuótiān zài xuéxiào kànjiàn tā.',vi:'Hôm qua tôi thấy anh ấy ở trường.',src:'[TS]'}],
 exercises:[{q:'Sắp xếp: 在学校 / 我 / 昨天 / 看见他 thành câu đúng.',a:'我昨天在学校看见他。'}]},
26:{theory:[
 '<b>Câu đơn</b> có một cặp chủ–vị ở tầng cao nhất. <b>Câu phức</b> có từ hai vế trở lên, mỗi vế thường có cấu trúc chủ–vị riêng (chủ ngữ có thể được lược khi trùng với vế trước).',
 'Nhận diện vế: tìm các ranh giới ngữ pháp và liên từ.'],
 terms:[['单句','dānjù','câu đơn'],['复句','fùjù','câu phức'],['分句','fēnjù','vế câu']],
 examples:[{zh:'我喜欢吃苹果。',py:'Wǒ xǐhuan chī píngguǒ.',vi:'Tôi thích ăn táo. (câu đơn)',src:'[TS]'},{zh:'因为下雨，所以我没去。',py:'Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.',vi:'Vì trời mưa nên tôi không đi. (câu phức)',src:'[TS]'}],
 exercises:[{q:'Câu 因为下雨，所以我没去 có mấy vế?',a:'Hai vế: 因为下雨 và 所以我没去.'}]},
27:{theory:[
 'Bảy quan hệ ý nghĩa thường gặp giữa các vế: <b>并列</b> (ngang hàng), <b>承接</b> (liên tiếp), <b>递进</b> (tăng tiến), <b>选择</b> (lựa chọn), <b>转折</b> (đối lập), <b>因果</b> (nguyên nhân–kết quả), <b>假设</b> (giả thiết).',
 'Quan hệ được xác định theo nghĩa; từ nối chỉ là dấu hiệu, không phải điều kiện bắt buộc. Danh sách bảy quan hệ này là cách chia cơ bản do Hanzi AI chọn, chưa đối chiếu được với một giáo trình cụ thể; một số giáo trình còn kể thêm điều kiện (条件) và mục đích (目的).'],
 terms:[['并列','bìngliè','ngang hàng'],['转折','zhuǎnzhé','chuyển ý'],['因果','yīnguǒ','nhân quả'],['假设','jiǎshè','giả thiết']],
 examples:[{zh:'因为下雨，所以我没去。',py:'Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.',vi:'Vì trời mưa nên tôi không đi. (nhân quả)',src:'[TS]'},{zh:'虽然天气很好，但是我很忙。',py:'Suīrán tiānqì hěn hǎo, dànshì wǒ hěn máng.',vi:'Tuy thời tiết tốt nhưng tôi rất bận. (chuyển ý)',src:'[TS]'}],
 exercises:[{q:'Quan hệ giữa hai vế trong 虽然天气很好，但是我很忙 là gì?',a:'Chuyển ý (转折).'}]},
28:{theory:[
 '<b>Cặp từ hô ứng</b>: hai từ nối đặt ở hai vế, ví dụ 虽然…但是, 因为…所以, 如果…就, 不但…而且.',
 'Bài này chỉ mô tả hình thức của cặp từ. Quan hệ ý nghĩa là phần của bài 27.'],
 terms:[['虽然…但是','suīrán…dànshì','tuy…nhưng'],['因为…所以','yīnwèi…suǒyǐ','vì…nên'],['不但…而且','bùdàn…érqiě','không những…mà còn']],
 examples:[{zh:'如果下雨，我就不去。',py:'Rúguǒ xiàyǔ, wǒ jiù bú qù.',vi:'Nếu trời mưa thì tôi không đi.',src:'[TS]'},{zh:'他不但聪明，而且努力。',py:'Tā bùdàn cōngming, érqiě nǔlì.',vi:'Anh ấy không những thông minh mà còn chăm chỉ.',src:'[TS]'}],
 exercises:[{q:'Điền từ phù hợp: 如果下雨，我___不去。',a:'就.'}]},
29:{theory:[
 '<b>Câu phức nhiều tầng</b>: một câu gồm nhiều vế, mỗi vế có thể lại là câu phức. Phân tích theo tầng: tách vế lớn trước, rồi đến vế nhỏ.',
 'Mỗi tầng có thể có quan hệ ý nghĩa riêng. Công cụ chỉ cho biết cấu trúc (từ nối + vế), không tự gán quan hệ ý nghĩa cho từng tầng.'],
 terms:[['多重复句','duōchóng fùjù','câu phức nhiều tầng']],
 examples:[{zh:'虽然天气不好，但是我们还是去了公园。',py:'Suīrán tiānqì bù hǎo, dànshì wǒmen háishi qù le gōngyuán.',vi:'Tuy thời tiết không tốt nhưng chúng tôi vẫn đi công viên.',src:'[TS]'}],
 exercises:[{q:'Câu 虽然天气不好，但是我们还是去了公园 có mấy vế lớn?',a:'Hai vế: 虽然天气不好 và 但是我们还是去了公园.'}]},
30:{theory:[
 'Tổng hợp: phân tích một câu dài theo đủ các lớp kiến thức của các bài trước: từ, cụm, thành phần câu, định ngữ–trạng ngữ, kiểu câu đặc biệt, quan hệ vế.',
 'Không định nghĩa quy tắc mới; bài này kiểm tra khả năng tích hợp.'],
 terms:[['分析','fēnxī','phân tích']],
 examples:[{zh:'我昨天在学校的图书馆里看了一本很好的书。',py:'Wǒ zuótiān zài xuéxiào de túshūguǎn lǐ kàn le yì běn hěn hǎo de shū.',vi:'Hôm qua tôi đọc một quyển sách rất hay trong thư viện của trường.',src:'[TS]'}],
 exercises:[{q:'Trong 我昨天在学校的图书馆里看了一本很好的书, tìm trung tâm của cụm 很好的书.',a:'书.'}]}
};

/* Nguồn đã mở và đọc ngày 2026-12-12 (WebFetch). Chỉ ghi điều trang đó xác nhận; không sao chép nội dung (trang ghi giấy phép: không thương mại, phải ghi nguồn). */
window.CAU_REFS={
 "9": [
  {
   "n": "Chinese Grammar Wiki: Full Grammar List (mục \"Expressing 'and' with 'he'\", A1, Conjunctions)",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Full_Grammar_List",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Có mục 和 nối hai danh từ: Noun 1 + 和 + Noun 2, ví dụ 我和他都不去. Trang không nói về dấu 、 hay 与/或者."
  }
 ],
 "14": [
  {
   "n": "Chinese Grammar Wiki: Result complements",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Result_complements",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Mẫu Chủ ngữ + Động từ + Tính từ/Động từ một âm tiết + 了; bổ ngữ như 好, 错, 完, 到, 懂, 会, 走, 掉; ví dụ 没看懂, 学会了. Trang KHÔNG có 看见 (dùng 看懂, 看清楚; 见 chỉ có trong liên kết tới trang riêng)."
  },
  {
   "n": "Chinese Grammar Wiki: Complement",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Complement",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Liệt kê bổ ngữ kết quả, khả năng, xu hướng, mức độ, trạng thái, số lượng, nơi chốn, thời gian; bổ ngữ khác tân ngữ."
  },
  {
   "n": "Chinese Grammar Wiki: B1 grammar points",
   "u": "https://resources.allsetlearning.com/chinese/grammar/B1_grammar_points",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Trong danh sách B1: bổ ngữ mức độ (得……), xu hướng (来/去, 起来), khả năng (得/不), kết quả (好/完/错)."
  }
 ],
 "15": [
  {
   "n": "Chinese Grammar Wiki: Complement",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Complement",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Xếp 说得很好 vào bổ ngữ mức độ và 想得很简单, 搞得很乱 vào bổ ngữ trạng thái; có bổ ngữ nơi chốn dạng 住在北京. Tên gọi khác với cách dùng 状态补语 cho 跑得很快 trong bài này (xem lưu ý trong bài)."
  },
  {
   "n": "Chinese Grammar Wiki: B1 grammar points",
   "u": "https://resources.allsetlearning.com/chinese/grammar/B1_grammar_points",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Có mục bổ ngữ mức độ (得……)."
  }
 ],
 "20": [
  {
   "n": "Chinese Grammar Wiki: Using \"ba\" sentences",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Using_%22ba%22_sentences",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Mẫu Subj. + 把 + Obj. + [cụm động từ]; động từ không đứng trần, cần bổ ngữ kết quả (完, 错), xu hướng (进去, 过来) hoặc 了; ví dụ 我把作业做完了."
  }
 ],
 "21": [
  {
   "n": "Chinese Grammar Wiki: Using \"bei\" sentences",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Using_%22bei%22_sentences",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Mẫu Subject + 被 (+ người gây ra) + Verb + 了; người gây ra có thể lược; câu 被 có xu hướng mang nghĩa tiêu cực; ví dụ 我被他骗了, 我的车被撞了."
  }
 ],
 "23": [
  {
   "n": "Chinese Grammar Wiki: Jekyll and Hyde 《江可和黑德》 (bảng ngữ pháp của một bài đọc)",
   "u": "https://resources.allsetlearning.com/chinese/grammar/Jekyll_and_Hyde_%E3%80%8A%E6%B1%9F%E5%8F%AF%E5%92%8C%E9%BB%91%E5%BE%B7%E3%80%8B",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Bảng chương 1 có mẫu Subj. + 让/叫/请/使 + Person + Predicate (gọi là causative verbs), ví dụ duy nhất 你为什么不让我去. Thuật ngữ 兼语 KHÔNG xuất hiện trên trang."
  }
 ],
 "27": [
  {
   "n": "Chinese Grammar Wiki: B1 grammar points",
   "u": "https://resources.allsetlearning.com/chinese/grammar/B1_grammar_points",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Có mẫu 虽然……，但是……. Danh sách bảy quan hệ vế câu của bài KHÔNG được trang này xác nhận."
  }
 ],
 "28": [
  {
   "n": "Chinese Grammar Wiki: B1 grammar points",
   "u": "https://resources.allsetlearning.com/chinese/grammar/B1_grammar_points",
   "read": "Đã mở trang ngày 2026-12-12",
   "ok": "Có ba mẫu: 虽然……但是, 如果……就, 不但……而且. Cặp 因为……所以 KHÔNG nằm trong danh sách B1 của trang."
  }
 ]
};

for(const k in window.CAU_CONTENT){const c=window.CAU_CONTENT[k],r=window.CAU_REFS[k];c.refs=r||[];
 c.status=r?'Một phần kiến thức được đối chiếu với nguồn ghi bên dưới (chỉ đúng với điều nguồn xác nhận; mức đã đọc ghi ở từng nguồn). Phần giải thích còn lại, bài tập và đáp án do Hanzi AI soạn [CX]/[TS], chưa xác minh.':'Chưa đối chiếu được với nguồn nào cho bài này. Lý thuyết soạn từ kiến thức ngữ pháp Hán ngữ thông dụng [CX]; ví dụ và bài tập tự soạn [TS]. Chưa xác minh.'}

/* Nguồn đối chiếu cho các QUY TẮC của bộ phân tích (không phải cho bài học). Đọc ngày 2026-12-12.
   Mức đọc ghi riêng ở từng nguồn (trang mở trực tiếp hoặc chỉ đoạn trích tìm kiếm). Phần lớn là trang học tiếng Trung miễn phí hoặc bài báo/luận văn ngôn ngữ học, không phải giáo trình chuẩn.
   st: ok = nguồn xác nhận điều ghi ở "ok"; part = xác nhận một phần; own = tự xây dựng, chưa xác minh. */
window.CAU_RULE_SRC={
  /* Mỗi mục: st = 'ok' (nguồn xác nhận cấu trúc), 'part' (chỉ xác nhận một phần), 'own' (Hanzi AI tự xây dựng).
     Chỉ liệt kê trang đã mở và đọc được ngày 2026-12-12 (kèm ghi chú đúng với những gì trang nói). Không ghi "xác minh" cho điều trang không nêu. */
  dbl:{st:'part',refs:[
   {n:'Lesson 7 Grammar: Verbs that take double objects – Carl Polley (Kapi\'olani CC), Humanities LibreTexts, CC BY-NC-SA; chuyển thể từ Chinese Grammar Wiki (AllSet Learning)',u:'https://human.libretexts.org/Bookshelves/Languages/Chinese/CHN101_Elementary_Mandarin_I_Textbook/08%3A_Shopping/8.10%3A_Lesson_7_Grammar-_Verbs_that_take_double_objects',ok:'Chỉ đọc đoạn trích tìm kiếm: cấu trúc Chủ ngữ + Động từ + Tân ngữ gián tiếp + Tân ngữ trực tiếp. Không thấy danh sách động từ.'},
   {n:'Double-Object Verbs (送, 借, 还, 教, 告诉) – elon.io',u:'https://elon.io/grammar/chinese-mandarin/verbs/giving-verbs',ok:'Đoạn trích: 送 借 还 教 告诉 问 dùng cùng khung với 给 (động từ + người nhận + vật).'}],
   note:'Cấu trúc hai tân ngữ được xác nhận. Trong danh sách của công cụ, 给 教 送 告诉 问 借 还 có thấy trong đoạn trích nguồn; 递 và 通知 CHƯA thấy trong nguồn nào đã đọc. Danh sách là danh sách đóng do Hanzi AI soạn.'},
  pc:{st:'part',refs:[
   {n:'Potential complement – Chinese Grammar Wiki (AllSet Learning)',u:'https://resources.allsetlearning.com/chinese/grammar/Complement%20of%20potentiality',ok:'Đã mở trang: Chủ ngữ + Động từ + 得/不 + Bổ ngữ. Trang KHÔNG chứa 吃不完, 看不起, 听不懂; có 听懂, 看懂, 买不到 và các bổ ngữ 见 懂 完 清楚 明白 干净 到 (cùng các dạng ghép 上来 下去 进去 起来 过去 上去). Giấy phép trang: không dùng cho mục đích thương mại hoặc không ghi nguồn.'},
   {n:'Potential verb complement – Oxford CTCFL (University of Oxford)',u:'https://www.ctcfl.ox.ac.uk/materials_grammar-exercises_pvc',ok:'Đã mở trang: có phần bổ ngữ khả năng với 得/不, có 吃不完, 看不起, 买不起, 看不懂, 看不见, 看得见, 办得了, 学不了, 搞得清楚. Không thấy tuyên bố giấy phép riêng ngoài © University of Oxford.'}],
   note:'Cấu trúc V + 得/不 + bổ ngữ được xác nhận. Trong danh sách bổ ngữ của công cụ (懂 见 到 完 清楚 开 上 下 起 出 过 住 动 了), đã thấy trong hai trang trên: 懂 见 到 完 清楚 了 起. CHƯA thấy làm bổ ngữ khả năng đơn: 开 上 下 出 过 住 动 (chỉ gặp 上 下 过 ở dạng ghép như 上来, 下去, 过去). Danh sách là danh sách đóng do Hanzi AI soạn.'},
  shide:{st:'part',refs:[
   {n:'是……的 (B1-130) – bản sao Chinese Grammar Wiki trên git.yojik.eu (nguồn gốc: AllSet Learning)',u:'https://git.yojik.eu/eric/ChineseGrammarWiki/raw/master/MD/B1.old/Grammar-wiki-B1-130.txt.html',ok:'Đoạn trích: Subj. + 是 + [thông tin nhấn mạnh] + Verb + 的; thường nhấn mạnh thời gian, cách thức, nơi chốn; hay dùng khi nói về quá khứ. Đây là bản sao của bên thứ ba, không phải trang gốc.'},
   {n:'The 是 ... 的 construction in Mandarin – East Asia Student',u:'https://eastasiastudent.net/china/mandarin/shi-de-construction/',ok:'Đoạn trích: nhấn mạnh thời gian, cách thức, nơi chốn; ví dụ 她是昨天去的, 我是在北京学习中文的.'},
   {n:'Introducing Emphasis (Dr Li) – FutureLearn',u:'https://futurelearn.com/info/courses/chinese-grammar-sc/0/steps/404325',ok:'Đoạn trích: nhấn mạnh thời gian, nơi chốn, cách thức; ví dụ 西西是2018年来到上海的.'}],
   note:'Cấu trúc cơ bản được xác nhận. Việc phân biệt với 是 + 的字结构 bằng trọng số, và trường hợp có tân ngữ sau 的, là phần Hanzi AI tự xây dựng.'},
  aua:{st:'part',refs:[
   {n:'A-not-A question – Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/A-not-A_question',ok:'Đã mở trang: các mẫu A-not-A, AB-not-AB, A-not-AB…; ví dụ 你去不去; với thể hoàn thành dùng 没有 thay cho động từ lặp. Trang KHÔNG nói gì về việc dùng cùng 吗/吧/了.'},
   {n:'How to Ask Yes/No Questions in Mandarin Chinese – Gwilym James, Skritter blog (2021)',u:'https://blog.skritter.com/2021/07/how-to-ask-yes-no-questions-in-mandarin-chinese/',ok:'Đã mở trang: nêu rằng A-not-A không dùng cùng 吗; chỉ một trong hai.'},
   {n:'A Constraint-based Analysis of A-NOT-A Questions in Mandarin Chinese – Wenjie Wang, Sanghoun Song, Francis Bond (NTU)',u:'https://bond-lab.github.io/events/2015-hpsg/pdf/A-not-A.pdf',ok:'Đã mở tài liệu (mục 2.3.1; không ghi năm trong trang): A-not-A không đi với các trợ từ cuối câu 了, 吗, 吧, 哦, 耶; bài nêu ngoại lệ: 嘛, 呀, 呢 được phép.'}],
   note:'Xác nhận A-not-A không đi cùng 吗 (Skritter) và 吗, 吧, 了, 哦, 耶 (bond-lab). Cảnh báo của công cụ chỉ áp dụng cho 吗 và 吧; KHÔNG áp dụng cho 了 vì 了 còn là trợ từ thể hoàn thành (如 A没A + 了); chưa áp dụng cho 哦, 耶. Với 呢, 嘛, 呀 không báo (bài nêu là được phép).'},
  time:{st:'ok',refs:[
   {n:'Where Time Words Go – elon.io',u:'https://elon.io/grammar/chinese-mandarin/syntax/time-word-placement',ok:'Đã mở trang: từ chỉ thời điểm đứng trước động từ, ngay sau chủ ngữ (mặc định) hoặc đầu câu; đặt sau động từ là sai. Thời lượng thì khác (đứng sau động từ).'},
   {n:'Time Expression Placement – hsklord.com',u:'https://hsklord.com/grammar/time-expressions',ok:'Đã mở trang: hai vị trí (đầu câu hoặc ngay sau chủ ngữ), luôn trước động từ; không nêu ngoại lệ.'},
   {n:'5.6 Lesson 4 Grammar: word order with time, place, attributives – Carl Polley, Humanities LibreTexts (CC BY-NC-SA, chuyển thể từ Chinese Grammar Wiki)',u:'https://human.libretexts.org/Bookshelves/Languages/Chinese/CHN101_Elementary_Mandarin_I_Textbook/05%3A_Ordering_Food_and_Drink/5.06%3A_Lesson_4_Grammar_-_Chinese_word_order_with_time_place_and_attributives',ok:'Đã mở trang: từ chỉ thời gian thường sau chủ ngữ, trước động từ, đôi khi trước chủ ngữ; thời lượng đứng sau động từ + tân ngữ, không phải từ chỉ thời gian thông thường.'}],
   note:'Xác nhận vị trí của từ chỉ thời điểm. Thời lượng (两年, 半个小时) KHÔNG thuộc quy tắc này. Việc gộp chuỗi (每天早上六点) và danh sách đơn vị 点/分/月/号 là do Hanzi AI tự xây dựng.'},
  verbcopy:{st:'ok',refs:[
   {n:'The Verb-Copying Construction – elon.io',u:'https://elon.io/grammar/chinese-mandarin/syntax/verb-copying',ok:'Đã mở trang: khi động từ có cả tân ngữ và bổ ngữ mức độ nối bằng 得, lặp động từ (他说汉语说得很好); cách khác là đưa tân ngữ lên đầu (汉语他说得很好).'},
   {n:'Saying the Verb Twice: 说汉语说得很好 (HSK 3 Grammar) – Mandarin Temple',u:'https://mandarintemple.com/chinese-grammar/hsk-3/verb-copying-construction',ok:'Đã mở trang: Chủ ngữ + V + tân ngữ + V + bổ ngữ khi bổ ngữ không đứng ngay sau tân ngữ; không cần lặp với kết quả/hướng của chính tân ngữ (吃完饭); với 唱歌, 跑步 chỉ lặp chữ động từ.'},
   {n:'A Formal Analysis of the Verb Copy Construction in Chinese – Ji Fang & Peter Sells, Proceedings of LFG07 (CSLI, 2007)',u:'https://typo.uni-konstanz.de/lfg-proceedings/LFGprocCSLI/LFG2007/papers/lfg07fangsells.pdf',ok:'Đã mở tài liệu: động từ phải lặp trước phần bổ sung đứng sau khi còn thành phần khác (tân ngữ); ví dụ 张三学中文学得很好. Bài gọi phần lặp là adjunct, không phải complement.'}]},
  svpred:{st:'ok',refs:[
   {n:'语言点 主谓谓语句 (HSK 1) – tài liệu bài giảng, ssrudlp.ssru.ac.th (không nêu tác giả)',u:'https://ssrudlp.ssru.ac.th/data-file/teacher_work/file/6c49a44ff3aa3ee3a752e187a8729ea1.pdf',ok:'Đã mở tài liệu: vị ngữ là cụm chủ–vị; ví dụ 我身体很好, 明天天气不太好, 她头发很长, 我们学校学生很多, 奶奶身体很好.'},
   {n:'Two Subjects in a Row: 他身体很好 (主谓谓语句, HSK 2 Grammar) – Mandarin Temple',u:'https://mandarintemple.com/chinese-grammar/hsk-3/subject-predicate-predicate',ok:'Đã mở trang: hai chủ ngữ liền nhau, không từ nối; ví dụ 我奶奶身体很好, 我们学校学生很多.'},
   {n:'略谈现代汉语谓词性主语句的定义及其范围 – 吉田泰謙 (Yoshida Taiken), 関西外国語大学 研究論集 106 (2017)',u:'https://kansaigaidai.repo.nii.ac.jp/record/7778/files/r106_04.pdf',ok:'Đã mở tài liệu: động từ, tính từ, cụm động từ, cụm tính từ và mệnh đề có thể trực tiếp làm chủ ngữ (谓词性主语); ví dụ 学习很重要, 洗衣服非常方便.'}]},
  ba:{st:'part',refs:[
   {n:'A Cartographic Analysis of the Syntactic Structure of Mandarin Ba – Yangyu Sun, luận văn thạc sĩ, Università di Padova (2017/2018)',u:'https://thesis.unipd.it/bitstream/20.500.12608/24450/1/Yangyu_Sun_2017.pdf',ok:'Đã mở tài liệu (đọc phần đầu, 100000/161912 ký tự): vị ngữ của câu 把 không thể là động từ trần; cần thêm thành phần (ví dụ 了).'},
   {n:'Chinese ba Construction in HPSG – Man Gao, University of Victoria (Working Papers in Linguistics)',u:'https://journals.uvic.ca/index.php/WPLC/article/view/5151/2058',ok:'Đã mở tài liệu (không ghi năm trong trang): NP1 把 NP2 VP; động từ trần thường không đúng ngữ pháp, cần 了, 着 hoặc bổ ngữ kết quả/xu hướng.'},
   {n:'The 把 Construction – Oxford CTCFL (University of Oxford)',u:'https://www.ctcfl.ox.ac.uk/materials_grammar-exercises_ba',ok:'Đã mở trang: động từ cần thêm thành phần (bổ ngữ kết quả/xu hướng, 得, 一下, lượng từ hành động, 着); phủ định 没有/别 đứng trước 把; năng nguyện và phó từ đứng trước 把.'}],
   note:'Xác nhận ý chung: động từ trần sau 把 không đủ. Cảnh báo "câu kết thúc bằng 把/被" do Hanzi AI tự thêm, chưa có nguồn.'},
  list:{st:'part',refs:[
   {n:'逗号、顿号、分号、点号等易混标点符号，如何正确使用？ – 人民日报 人民号 (2021-07-24)',u:'https://www.peopleapp.com/rmharticle/30023136777',ok:'Đã mở trang: 顿号 là chỗ ngừng ngắn nhất, thường dùng giữa các từ ngữ song song; dấu phẩy có thể thay khi các thành phần dài hoặc có trợ từ theo sau. Trang KHÔNG dẫn GB/T 15834.'},
   {n:'GB/T 15834-2011 标点符号用法 (bản PDF trên journals.xmu.edu.cn)',u:'https://journals.xmu.edu.cn/download/bzgf/biaodianfuhaoyongfa.pdf',ok:'Đoạn trích tìm kiếm: mục 4.4.3.1 nêu dấu phẩy dùng ngừng giữa các phân câu trong câu phức. Phần về 顿号 giữa các từ song song KHÔNG đọc ở đây.'}],
   note:'Việc coi dấu phẩy giữa các thành phần ngắn là liệt kê, và điều kiện đoạn giữa hai dấu phẩy, là heuristic của Hanzi AI. Tiêu chuẩn thường dùng 、 cho từ ngắn, nên đây là cách đọc có rủi ro.'},
  own:{st:'own',refs:[],note:'Tự xây dựng, chưa xác minh: mệnh đề định ngữ S+的 (chỉ dựa vào định nghĩa chung về 定语), 着 và tồn hiện, danh sách bổ ngữ kết quả, cảnh báo trợ từ đứng đầu câu, từ chức năng lặp, quy tắc tách từ theo ngữ cảnh (AB不B, 的话, AABB, 完了, tên địa danh + tổ chức, hậu tố 们, 儿化, gộp chuỗi chữ chưa có trong từ điển), phạt chọn mệnh đề định ngữ đã đủ tân ngữ, ưu tiên sở hữu (đại từ + 的) hơn mệnh đề định ngữ, ưu tiên phạm vi rộng của động từ năng nguyện trong danh sách, phân biệt cụm danh từ với câu, danh sách động từ mang tân ngữ là động từ (không làm bổ ngữ kết quả), không coi từ chưa có từ loại là trung tâm động ngữ khi đứng bên trái, bảng từ đóng † (đại/giới/liên/lượng/phương vị/trợ/số từ, phó từ thường gặp).'}
};
