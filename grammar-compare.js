/* Hanzi AI — Phân biệt từ & cấu trúc (dữ liệu gốc).
   Nội dung do Claude biên soạn, chưa được giáo viên duyệt: source ghi rõ ở từng bài.
   Bản chỉnh sửa của người học nằm trong localStorage "hanziai.compare.v1" và được ưu tiên khi hiển thị.
   Cấu trúc một bài:
   - items[i]: từ/cấu trúc được so sánh (w, p, vi, explain); deep[i] là giải thích sâu cùng chỉ số i.
   - scenes[]: bảng ví dụ đối chiếu. Mỗi hàng là một tình huống; cells[i] tương ứng items[i] (null = không dùng được).
   - replace[]: khi nào có thể thay thế (level: full | partial | context).
   - nonreplace[]: khi nào không thể thay thế (kind: grammar | unnatural | nuance | context), có câu sai và cách sửa.
   - Mỗi câu ví dụ: c(zh, py, vi, hl); hl là chữ được làm nổi bật trong câu.
   Cách thêm bài mới: thêm object vào cuối mảng với id mới duy nhất "cmp-…". Không đổi id bài cũ. */
(function(){
const c=(zh,py,vi,hl)=>({zh,py,vi,hl});
window.HSK_CMP=[
{id:'cmp-ganshou-ganjue-gandao-juede',type:'vocab',updated:'2026-12-08',
 summary:'Các cách diễn đạt cảm nhận',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'感受',p:'gǎnshòu',vi:'cảm nhận; cảm tưởng',explain:'Động từ: cảm nhận được điều gì qua trải nghiệm. Danh từ: cảm tưởng, cảm nhận sâu sắc.'},
  {w:'感觉',p:'gǎnjué',vi:'cảm giác; cảm thấy',explain:'Danh từ: cảm giác từ giác quan hoặc ấn tượng. Động từ: cảm thấy, có thể nêu nhận định nhẹ.'},
  {w:'感到',p:'gǎndào',vi:'cảm thấy',explain:'Động từ, đi với tính từ hoặc từ chỉ cảm xúc. Hơi trang trọng, hay gặp trong văn viết.'},
  {w:'觉得',p:'juéde',vi:'cảm thấy; cho rằng',explain:'Động từ, vừa nói cảm giác vừa nêu ý kiến. Khẩu ngữ, thân mật.'}],
 deep:[
  {core:'Cảm nhận, trải nghiệm bên trong khi tiếp xúc với điều gì đó.',pos:'Động từ hoặc danh từ (的感受).',patterns:['感受到 + danh từ / tính từ','…的感受'],collocs:['感受到温暖 / 压力 / 快乐','深刻的感受','谈感受'],style:'Trang trọng, hay dùng trong văn viết và khi nói về trải nghiệm sâu.',errors:['Dùng 感受 để đánh giá người khác: *我感受他很努力.','Bỏ 到 khi nói cảm nhận được điều gì: nên là 感受到压力.']},
  {core:'Cảm giác từ giác quan, hoặc cảm nhận mang tính trực giác.',pos:'Danh từ hoặc động từ.',patterns:['感觉 + tính từ / mệnh đề','有…的感觉','感觉到 + danh từ'],collocs:['有点儿感觉','感觉很好 / 不舒服','一种奇怪的感觉'],style:'Trung tính, dùng rất phổ biến.',errors:['Viết *很感觉 (thừa 很).','Dùng 感觉 trong văn bản trang trọng: nên cân nhắc 感到 hoặc 感受.']},
  {core:'Cảm thấy một trạng thái hoặc cảm xúc.',pos:'Động từ.',patterns:['感到 + tính từ / cảm xúc','感到很 + tính từ'],collocs:['感到高兴 / 荣幸 / 遗憾 / 压力'],style:'Trang trọng, thiên về văn viết.',errors:['Dùng 感到 để nêu ý kiến: *我感到他会来 nghe không tự nhiên, nên dùng 觉得.','Dùng 感到 làm danh từ: *的感到.']},
  {core:'Cảm thấy, hoặc cho rằng (nêu ý kiến nhẹ).',pos:'Động từ.',patterns:['觉得 + tính từ','觉得 + mệnh đề','觉得 + 很 + tính từ'],collocs:['觉得不错 / 好吃 / 有道理'],style:'Khẩu ngữ, thân mật.',errors:['Dùng 觉得 trong văn bản trang trọng khiến câu nghe thiếu nghiêm túc.','Nhầm 觉得 với 认为: 认为 mang tính lập luận hơn.']}],
 same:['觉得, 感觉, 感到 đều có nghĩa "cảm thấy" và đều đi được với tính từ chỉ cảm giác.','Cả bốn từ đều nói về trải nghiệm bên trong của người nói.'],
 scenes:[
  {sit:'Cảm nhận qua cơ thể, giác quan',cells:[c('我感受到了风的凉意。','Wǒ gǎnshòu dào le fēng de liángyì.','Tôi cảm nhận được cái lạnh của gió.','感受到'),c('我感觉有点儿凉。','Wǒ gǎnjué yǒudiǎnr liáng.','Tôi thấy hơi lạnh.','感觉'),c('我感到有点儿凉。','Wǒ gǎndào yǒudiǎnr liáng.','Tôi thấy hơi lạnh.','感到'),c('我觉得有点儿凉。','Wǒ juéde yǒudiǎnr liáng.','Tôi thấy hơi lạnh.','觉得')]},
  {sit:'Nhận định, cảm giác trực giác',cells:[null,c('我感觉他不会来。','Wǒ gǎnjué tā bú huì lái.','Tôi có cảm giác anh ấy sẽ không đến.','感觉'),null,c('我觉得他不会来。','Wǒ juéde tā bú huì lái.','Tôi nghĩ anh ấy sẽ không đến.','觉得')]},
  {sit:'Hỏi cảm nhận về một sự việc',cells:[c('请谈谈你对这次活动的感受。','Qǐng tántan nǐ duì zhè cì huódòng de gǎnshòu.','Hãy nói về cảm nhận của bạn về hoạt động này.','感受'),c('你对这次活动感觉怎么样？','Nǐ duì zhè cì huódòng gǎnjué zěnmeyàng?','Bạn thấy hoạt động này thế nào?','感觉'),null,c('你觉得这次活动怎么样？','Nǐ juéde zhè cì huódòng zěnmeyàng?','Bạn thấy hoạt động này thế nào?','觉得')]},
  {sit:'Cảm xúc khi nghe tin vui',cells:[c('大家都感受到了这份喜悦。','Dàjiā dōu gǎnshòu dào le zhè fèn xǐyuè.','Mọi người đều cảm nhận được niềm vui này.','感受到'),c('听到这个消息，我感觉很高兴。','Tīngdào zhège xiāoxi, wǒ gǎnjué hěn gāoxìng.','Nghe tin này, tôi thấy rất vui.','感觉'),c('听到这个消息，大家都感到很高兴。','Tīngdào zhège xiāoxi, dàjiā dōu gǎndào hěn gāoxìng.','Nghe tin này, mọi người đều thấy rất vui.','感到'),c('听到这个消息，我觉得很高兴。','Tīngdào zhège xiāoxi, wǒ juéde hěn gāoxìng.','Nghe tin này, tôi thấy rất vui.','觉得')]}],
 replace:[
  {ctx:'Cảm giác đơn giản như mệt, lạnh',words:'觉得 / 感到',level:'partial',explain:'Thay được về nghĩa, khác về văn phong. 感到 trang trọng hơn; 觉得 khẩu ngữ hơn.',before:c('我觉得很累。','Wǒ juéde hěn lèi.','Tôi thấy rất mệt.','觉得'),after:c('我感到很累。','Wǒ gǎndào hěn lèi.','Tôi thấy rất mệt.','感到')},
  {ctx:'Cảm nhận sự ấm áp từ người khác',words:'感受 / 感到',level:'context',explain:'Cả hai đều nói về cảm thấy ấm áp, nhưng 感受 nhấn mạnh trải nghiệm đã được tiếp nhận và cần 到 + danh từ. Không nói *感受很温暖.',before:c('我感受到了温暖。','Wǒ gǎnshòu dào le wēnnuǎn.','Tôi cảm nhận được sự ấm áp.','感受到'),after:c('我感到很温暖。','Wǒ gǎndào hěn wēnnuǎn.','Tôi cảm thấy rất ấm áp.','感到')}],
 nonreplace:[
  {ctx:'Nêu đánh giá, ý kiến về người khác',kind:'unnatural',bad:c('我感受他很努力。','Wǒ gǎnshòu tā hěn nǔlì.','Tôi cảm nhận anh ấy rất chăm chỉ.','感受'),good:c('我觉得他很努力。','Wǒ juéde tā hěn nǔlì.','Tôi thấy anh ấy rất chăm chỉ.','觉得'),why:'感受 gắn với trải nghiệm qua tiếp xúc, không dùng để đánh giá người khác.'},
  {ctx:'Danh từ trong cụm "cảm nhận"',kind:'grammar',bad:c('谈谈你的感到。','Tántan nǐ de gǎndào.','Nói về cảm thấy của bạn.','感到'),good:c('谈谈你的感受。','Tántan nǐ de gǎnshòu.','Hãy nói về cảm nhận của bạn.','感受'),why:'感到 là động từ, không đứng sau 的 làm danh từ.'}],
 notes:['Không nói *我感受很累: muốn nói cảm thấy mệt, dùng 觉得, 感觉 hoặc 感到.','感受 thường cần 到 khi nói cảm nhận được điều gì: 感受到压力, 感受到温暖.']},

{id:'cmp-qingjing-qingkuang',type:'vocab',updated:'2026-12-08',
 summary:'Cảnh tượng và tình hình',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'情景',p:'qíngjǐng',vi:'cảnh tượng, khung cảnh',explain:'Danh từ: cảnh tượng cụ thể gắn với một lúc, một nơi, có tính hình ảnh.'},
  {w:'情况',p:'qíngkuàng',vi:'tình hình, tình trạng',explain:'Danh từ: tình hình, hoàn cảnh của người hoặc sự việc, có thể thay đổi.'}],
 deep:[
  {core:'Cảnh tượng cụ thể, thường gắn với một thời điểm và có hình ảnh rõ.',pos:'Danh từ.',patterns:['…的情景','想起 / 回忆 / 难忘 + 的情景'],collocs:['难忘的情景','当时的情景','感人的情景'],style:'Văn viết, miêu tả, hoài niệm.',errors:['Dùng 情景 cho tình trạng sức khỏe hay công việc.']},
  {core:'Tình hình, tình trạng của người hoặc sự việc tại một thời điểm.',pos:'Danh từ.',patterns:['…的情况','在…情况下','了解 / 介绍 / 掌握 + 情况'],collocs:['具体情况','身体情况','经济情况','现场情况'],style:'Trung tính, dùng rất phổ biến.',errors:['Nói *情况很美 để tả cảnh đẹp (nên dùng 情景 hoặc 景色).']}],
 same:['Cả hai đều là danh từ, nói về trạng thái của sự việc tại một thời điểm.'],
 scenes:[
  {sit:'Cảnh tượng nhớ lại',cells:[c('我常常想起小时候过年的情景。','Wǒ chángcháng xiǎngqǐ xiǎoshíhou guònián de qíngjǐng.','Tôi thường nhớ lại cảnh ăn Tết hồi nhỏ.','情景'),null]},
  {sit:'Tình hình sức khỏe, công việc',cells:[null,c('他的身体情况越来越好了。','Tā de shēntǐ qíngkuàng yuèláiyuè hǎo le.','Tình trạng sức khỏe của anh ấy ngày càng tốt.','情况')]},
  {sit:'Hoàn cảnh khi xảy ra việc',cells:[c('那天分别时的情景，我至今难忘。','Nà tiān fēnbié shí de qíngjǐng, wǒ zhìjīn nánwàng.','Cảnh chia tay hôm đó, đến giờ tôi vẫn khó quên.','情景'),c('在这种情况下，我们只能等。','Zài zhè zhǒng qíngkuàng xià, wǒmen zhǐ néng děng.','Trong tình hình này, chúng tôi chỉ có thể chờ.','情况')]},
  {sit:'Hiện trường một sự việc',cells:[c('事故现场的情景很可怕。','Shìgù xiànchǎng de qíngjǐng hěn kěpà.','Cảnh ở hiện trường vụ tai nạn rất đáng sợ.','情景'),c('事故现场的情况很复杂。','Shìgù xiànchǎng de qíngkuàng hěn fùzá.','Tình hình ở hiện trường vụ tai nạn rất phức tạp.','情况')]}],
 replace:[
  {ctx:'Mô tả hiện trường',words:'情况 / 情景',level:'partial',explain:'Được khi nói về hiện trường hỗn loạn. 情况 nhấn tình hình, 情景 nhấn hình ảnh. Ngoài trường hợp này thường không thay được.',before:c('现场情况很混乱。','Xiànchǎng qíngkuàng hěn hùnluàn.','Tình hình hiện trường rất hỗn loạn.','情况'),after:c('现场情景很混乱。','Xiànchǎng qíngjǐng hěn hùnluàn.','Cảnh tượng hiện trường rất hỗn loạn.','情景')}],
 nonreplace:[
  {ctx:'Tình trạng sức khỏe',kind:'unnatural',bad:c('他的身体情景越来越好了。','Tā de shēntǐ qíngjǐng yuèláiyuè hǎo le.','Cảnh tượng sức khỏe của anh ấy ngày càng tốt.','情景'),good:c('他的身体情况越来越好了。','Tā de shēntǐ qíngkuàng yuèláiyuè hǎo le.','Tình trạng sức khỏe của anh ấy ngày càng tốt.','情况'),why:'情景 gắn với hình ảnh, không dùng cho tình trạng sức khỏe.'},
  {ctx:'Nhớ lại một khung cảnh',kind:'nuance',bad:c('我常常想起那天的情况。','Wǒ chángcháng xiǎngqǐ nà tiān de qíngkuàng.','Tôi thường nhớ lại tình hình ngày hôm đó.','情况'),good:c('我常常想起那天的情景。','Wǒ chángcháng xiǎngqǐ nà tiān de qíngjǐng.','Tôi thường nhớ lại cảnh ngày hôm đó.','情景'),why:'Câu với 情况 vẫn đúng ngữ pháp nhưng nghe như nhớ diễn biến, không phải hình ảnh.'}],
 notes:['Nói về sức khỏe, công việc, tiến độ: dùng 情况. Nói về một cảnh còn in trong trí nhớ: dùng 情景.']},

{id:'cmp-yinci-suoyi',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt nguyên nhân – kết quả',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'所以',p:'suǒyǐ',vi:'cho nên, vì vậy',explain:'Liên từ chỉ kết quả, dùng cả khẩu ngữ và văn viết. Thường đi cặp 因为…所以…. Đứng đầu vế kết quả. Có cấu trúc 之所以…是因为….'},
  {w:'因此',p:'yīncǐ',vi:'do đó, vì thế',explain:'Liên từ hoặc phó từ chỉ kết quả, thiên về văn viết. Thường đi với 由于. Có thể đứng trước hoặc sau chủ ngữ.'}],
 deep:[
  {core:'Kết quả, hệ quả từ nguyên nhân đã nêu.',pos:'Liên từ, đứng ở đầu vế kết quả.',patterns:['因为…，所以…','之所以…，是因为…'],collocs:['所以说','所以我…'],style:'Dùng được trong nói và viết.',errors:['Đặt 所以 sau chủ ngữ: *他所以放弃了…','Dùng 所以 ở vế nguyên nhân: *所以下雨，比赛推迟了.']},
  {core:'Kết quả khách quan, hệ quả có tính logic.',pos:'Liên từ hoặc phó từ, đứng trước hoặc sau chủ ngữ.',patterns:['由于…，因此…','…，因此…'],collocs:['因此得到 / 放弃 / 引起'],style:'Thiên về văn viết, trang trọng.',errors:['Dùng 因此 trong lời nói đời thường khiến câu nghe cứng.']}],
 same:['Cả hai đều đứng ở vế sau để nêu kết quả của nguyên nhân ở vế trước.'],
 scenes:[
  {sit:'Nguyên nhân – kết quả đơn giản',cells:[c('因为下雨，所以比赛推迟了。','Yīnwèi xià yǔ, suǒyǐ bǐsài tuīchí le.','Vì trời mưa nên trận đấu bị hoãn.','所以'),c('由于下雨，比赛因此推迟了。','Yóuyú xià yǔ, bǐsài yīncǐ tuīchí le.','Do trời mưa, trận đấu vì thế bị hoãn.','因此')]},
  {sit:'Kết quả do hành động của chủ ngữ',cells:[c('我很累，所以想早点睡。','Wǒ hěn lèi, suǒyǐ xiǎng zǎo diǎnr shuì.','Tôi mệt nên muốn ngủ sớm.','所以'),c('他很努力，因此取得了好成绩。','Tā hěn nǔlì, yīncǐ qǔdé le hǎo chéngjì.','Anh ấy chăm chỉ, do đó đạt kết quả tốt.','因此')]},
  {sit:'Cấu trúc 之所以…是因为…',cells:[c('他之所以成功，是因为他很努力。','Tā zhī suǒyǐ chénggōng, shì yīnwèi tā hěn nǔlì.','Anh ấy thành công là vì anh ấy rất cố gắng.','之所以'),null]},
  {sit:'Kết quả khách quan, trang trọng',cells:[c('天气不好，所以航班取消了。','Tiānqì bù hǎo, suǒyǐ hángbān qǔxiāo le.','Thời tiết xấu nên chuyến bay bị hủy.','所以'),c('天气不好，因此航班取消了。','Tiānqì bù hǎo, yīncǐ hángbān qǔxiāo le.','Thời tiết xấu, do đó chuyến bay bị hủy.','因此')]}],
 replace:[
  {ctx:'Kết quả khách quan trong văn viết',words:'所以 / 因此',level:'partial',explain:'Thay được về nghĩa; 因此 trang trọng hơn.',before:c('这个地区交通方便，所以吸引了很多游客。','Zhège dìqū jiāotōng fāngbiàn, suǒyǐ xīyǐn le hěn duō yóukè.','Khu vực này giao thông thuận tiện nên thu hút nhiều du khách.','所以'),after:c('这个地区交通方便，因此吸引了很多游客。','Zhège dìqū jiāotōng fāngbiàn, yīncǐ xīyǐn le hěn duō yóukè.','Khu vực này giao thông thuận tiện, do đó thu hút nhiều du khách.','因此')},
  {ctx:'Kết quả từ lý do cá nhân',words:'所以 / 因此',level:'context',explain:'Với cảm giác hay ý muốn cá nhân, 所以 tự nhiên hơn. 因此 nghe cứng.',before:c('我很累，所以想早点睡。','Wǒ hěn lèi, suǒyǐ xiǎng zǎo diǎnr shuì.','Tôi mệt nên muốn ngủ sớm.','所以'),after:c('我很累，因此想早点睡。','Wǒ hěn lèi, yīncǐ xiǎng zǎo diǎnr shuì.','Tôi mệt, do đó muốn ngủ sớm.','因此')}],
 nonreplace:[
  {ctx:'Vị trí so với chủ ngữ',kind:'grammar',bad:c('他所以放弃了这个计划。','Tā suǒyǐ fàngqì le zhège jìhuà.','Anh ấy nên đã bỏ kế hoạch này.','所以'),good:c('他因此放弃了这个计划。','Tā yīncǐ fàngqì le zhège jìhuà.','Anh ấy vì thế đã bỏ kế hoạch này.','因此'),why:'所以 không đứng sau chủ ngữ như vậy; 因此 đứng được sau chủ ngữ.'},
  {ctx:'Cấu trúc 之所以…是因为…',kind:'grammar',bad:c('他之所以成功，因此他很努力。','Tā zhī suǒyǐ chénggōng, yīncǐ tā hěn nǔlì.','Anh ấy thành công, vì thế anh ấy rất cố gắng.','因此'),good:c('他之所以成功，是因为他很努力。','Tā zhī suǒyǐ chénggōng, shì yīnwèi tā hěn nǔlì.','Anh ấy thành công là vì anh ấy rất cố gắng.','是因为'),why:'之所以 đi với 是因为, không đi với 因此.'}],
 notes:['Trong văn nói hằng ngày, 所以 tự nhiên hơn. 因此 hợp với bài viết, báo cáo.']},

{id:'cmp-ruo-ruguo',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt giả thiết "nếu"',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'如果',p:'rúguǒ',vi:'nếu',explain:'Liên từ giả thiết, dùng trong mọi phong cách. Hay đi với 就, 那么, 或 如果…的话.'},
  {w:'若',p:'ruò',vi:'nếu',explain:'Liên từ giả thiết, thiên về văn viết, trang trọng (thông báo, văn bản). Hay đi với 则, 便, 就.'}],
 deep:[
  {core:'Nếu, dùng để nêu giả thiết.',pos:'Liên từ.',patterns:['如果…就 / 那么…','如果…的话','如果是…'],collocs:['如果有…','如果没有…'],style:'Dùng được trong mọi phong cách.',errors:['Nhầm 如果 với 假如: 假如 mang tính giả định xa hơn.']},
  {core:'Nếu, giả thiết, văn viết.',pos:'Liên từ.',patterns:['若…则 / 便 / 就…','若是…'],collocs:['若有…','若是如此'],style:'Văn viết, thông báo, trang trọng.',errors:['Dùng 若 trong đối thoại hằng ngày khiến câu nghe lạ.']}],
 same:['Cả hai đều nêu điều kiện giả thiết ở vế trước, vế sau nêu kết quả.'],
 scenes:[
  {sit:'Giả thiết đời thường',cells:[c('如果明天下雨，我们就不去了。','Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.','Nếu mai trời mưa thì chúng ta không đi nữa.','如果'),c('若明天下雨，我们就不去了。','Ruò míngtiān xià yǔ, wǒmen jiù bú qù le.','Nếu mai trời mưa thì chúng ta không đi nữa.','若')]},
  {sit:'Thông báo, văn bản',cells:[c('如果有问题，请及时与我们联系。','Rúguǒ yǒu wèntí, qǐng jíshí yǔ wǒmen liánxì.','Nếu có vấn đề, xin kịp thời liên hệ với chúng tôi.','如果'),c('若有问题，请及时与我们联系。','Ruò yǒu wèntí, qǐng jíshí yǔ wǒmen liánxì.','Nếu có vấn đề, xin kịp thời liên hệ với chúng tôi.','若')]},
  {sit:'Giả thiết với 的话',cells:[c('如果你有时间的话，来我家玩吧。','Rúguǒ nǐ yǒu shíjiān dehuà, lái wǒ jiā wán ba.','Nếu bạn có thời gian thì đến nhà tôi chơi nhé.','如果'),null]},
  {sit:'Cụm cố định',cells:[c('如果是这样，那就太好了。','Rúguǒ shì zhèyàng, nà jiù tài hǎo le.','Nếu đúng như vậy thì tốt quá.','如果是这样'),c('若是如此，那就太好了。','Ruò shì rúcǐ, nà jiù tài hǎo le.','Nếu đúng như vậy thì tốt quá.','若是如此')]}],
 replace:[
  {ctx:'Thông báo trang trọng',words:'如果 / 若',level:'partial',explain:'Thay được về nghĩa; 若 mang sắc thái văn bản.',before:c('如果有疑问，请联系我们。','Rúguǒ yǒu yíwèn, qǐng liánxì wǒmen.','Nếu có thắc mắc, xin liên hệ chúng tôi.','如果'),after:c('若有疑问，请联系我们。','Ruò yǒu yíwèn, qǐng liánxì wǒmen.','Nếu có thắc mắc, xin liên hệ chúng tôi.','若')},
  {ctx:'Giả thiết kết hợp 则 / 就',words:'若…则 / 如果…就',level:'partial',explain:'Cùng cấu trúc giả thiết – kết quả; 若…则 mang tính văn viết.',before:c('若天气不好，活动则改期。','Ruò tiānqì bù hǎo, huódòng zé gǎiqī.','Nếu thời tiết xấu, hoạt động sẽ được dời lại.','若'),after:c('如果天气不好，活动就改期。','Rúguǒ tiānqì bù hǎo, huódòng jiù gǎiqī.','Nếu thời tiết xấu, hoạt động sẽ được dời lại.','如果')}],
 nonreplace:[
  {ctx:'Rủ rê trong đời thường',kind:'unnatural',bad:c('若我们一起去，好吗？','Ruò wǒmen yìqǐ qù, hǎo ma?','Nếu chúng ta cùng đi thì được không?','若'),good:c('如果我们一起去，好吗？','Rúguǒ wǒmen yìqǐ qù, hǎo ma?','Nếu chúng ta cùng đi thì được không?','如果'),why:'若 nghe quá trang trọng cho lời rủ rê thân mật.'},
  {ctx:'Cụm 的话 trong khẩu ngữ',kind:'nuance',bad:c('若你有时间的话，来我家玩吧。','Ruò nǐ yǒu shíjiān dehuà, lái wǒ jiā wán ba.','Nếu bạn có thời gian thì đến nhà tôi chơi nhé.','若'),good:c('如果你有时间的话，来我家玩吧。','Rúguǒ nǐ yǒu shíjiān dehuà, lái wǒ jiā wán ba.','Nếu bạn có thời gian thì đến nhà tôi chơi nhé.','如果'),why:'Câu vẫn đúng nhưng sắc thái quá trang trọng cho lời mời đời thường.'}],
 notes:['Khi nói chuyện hằng ngày, ưu tiên 如果. Gặp 若 chủ yếu khi đọc thông báo, văn bản.']},

{id:'cmp-buzai-zaiyebu',type:'struct',updated:'2026-12-08',
 summary:'Cách diễn đạt không còn tiếp diễn',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'不再',p:'bú zài',vi:'không … nữa',explain:'Phủ định hành động hoặc trạng thái từ nay về sau, nêu sự thay đổi một cách khách quan.'},
  {w:'再也不',p:'zài yě bù',vi:'không bao giờ … nữa',explain:'Phủ định mạnh, mang cảm xúc hoặc quyết tâm. Nói về quá khứ dùng 再也没(有).'}],
 deep:[
  {core:'Không còn nữa, thay đổi khách quan từ nay về sau.',pos:'Phó từ.',patterns:['不再 + động từ / tính từ','不再是…'],collocs:['不再需要 / 存在 / 相信'],style:'Trung tính.',errors:['Dùng 不再 cho việc đã xảy ra trong quá khứ: *他不再回来过.']},
  {core:'Không bao giờ nữa, phủ định mạnh, thường kèm cảm xúc hoặc quyết tâm.',pos:'Phó từ (cụm).',patterns:['再也不 + động từ','再也没(有) + động từ (quá khứ)'],collocs:['再也不想 / 不敢 / 不会'],style:'Khẩu ngữ, có cảm xúc.',errors:['Dùng 再也不 cho thay đổi trung tính, câu nghe kịch.','Bỏ 没 khi nói về quá khứ: *再也不回来过 không tự nhiên.']}],
 same:['Cả hai đều phủ định một hành động hoặc trạng thái từ một thời điểm trở về sau.'],
 scenes:[
  {sit:'Thay đổi trạng thái khách quan',cells:[c('天气不再那么冷了。','Tiānqì bú zài nàme lěng le.','Thời tiết không còn lạnh như thế nữa.','不再'),null]},
  {sit:'Quyết tâm, phản ứng cảm xúc',cells:[c('我不再相信你了。','Wǒ bú zài xiāngxìn nǐ le.','Tôi không tin bạn nữa.','不再'),c('我再也不相信你了！','Wǒ zài yě bù xiāngxìn nǐ le!','Tôi sẽ không bao giờ tin bạn nữa!','再也不')]},
  {sit:'Việc không lặp lại trong quá khứ',cells:[null,c('他离开家乡以后，再也没回来过。','Tā líkāi jiāxiāng yǐhòu, zài yě méi huílái guo.','Sau khi rời quê hương, anh ấy không bao giờ quay lại nữa.','再也没')]},
  {sit:'Thói quen thay đổi',cells:[c('他已经不再抽烟了。','Tā yǐjīng bú zài chōuyān le.','Anh ấy đã không hút thuốc nữa.','不再'),c('他已经再也不抽烟了。','Tā yǐjīng zài yě bù chōuyān le.','Anh ấy đã không bao giờ hút thuốc nữa.','再也不')]}],
 replace:[
  {ctx:'Thói quen thay đổi',words:'不再 / 再也不',level:'partial',explain:'Cả hai đều phủ định việc từ nay không còn. 再也不 mạnh hơn, thường có sắc thái quyết tâm hoặc bực bội.',before:c('他不再迟到了。','Tā bú zài chídào le.','Anh ấy không đến muộn nữa.','不再'),after:c('他再也不迟到了。','Tā zài yě bù chídào le.','Anh ấy không bao giờ đến muộn nữa.','再也不')},
  {ctx:'Lời hứa, quyết tâm',words:'不再 / 再也不',level:'partial',explain:'Lời hứa với 再也不 nghe chắc chắn và mạnh hơn.',before:c('我不再这样做了。','Wǒ bú zài zhèyàng zuò le.','Tôi không làm như vậy nữa.','不再'),after:c('我再也不这样做了！','Wǒ zài yě bù zhèyàng zuò le!','Tôi sẽ không bao giờ làm như vậy nữa!','再也不')}],
 nonreplace:[
  {ctx:'Việc đã không xảy ra trong quá khứ',kind:'unnatural',bad:c('他不再回来过。','Tā bú zài huílái guo.','Anh ấy không quay lại nữa.','不再'),good:c('他再也没回来过。','Tā zài yě méi huílái guo.','Anh ấy không bao giờ quay lại nữa.','再也没'),why:'Nói về việc không xảy ra trong quá khứ dùng 再也没; 不再 không kết hợp tự nhiên với 过.'},
  {ctx:'Thay đổi khách quan nhỏ',kind:'nuance',bad:c('天气再也不那么冷了。','Tiānqì zài yě bù nàme lěng le.','Thời tiết không bao giờ lạnh như thế nữa.','再也不'),good:c('天气不再那么冷了。','Tiānqì bú zài nàme lěng le.','Thời tiết không còn lạnh như thế nữa.','不再'),why:'Câu đúng ngữ pháp nhưng nghe quá mạnh cho một thay đổi khách quan.'}],
 notes:['Chú ý thanh điệu: 不 trước 再 (thanh 4) đọc bú.']},

{id:'cmp-zai-zhengzai',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt hành động đang diễn ra',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'在',p:'zài',vi:'đang',explain:'Phó từ chỉ hành động đang tiếp diễn. Dùng được với 一直, 总是, 最近 cho hành động kéo dài hoặc lặp lại.'},
  {w:'正在',p:'zhèngzài',vi:'đang (đúng lúc đó)',explain:'Phó từ nhấn mạnh hành động đang diễn ra đúng vào thời điểm nói hoặc thời điểm được nhắc tới. Không dùng với 一直, 总是.'}],
 deep:[
  {core:'Đang, chỉ hành động đang tiến hành (phó từ).',pos:'Phó từ, đứng trước động từ.',patterns:['主语 + 在 + 动词 (+ 呢)','没(有)在 + 动词'],collocs:['一直在 / 总是在 / 最近在'],style:'Trung tính, dùng rất nhiều.',errors:['Nhầm 在 (đang) với 在 (ở): 他在家 là "anh ấy ở nhà".']},
  {core:'Đang, nhấn mạnh đúng thời điểm nói hoặc thời điểm được nhắc tới.',pos:'Phó từ, đứng trước động từ.',patterns:['主语 + 正在 + 动词 (+ 呢)'],collocs:['正在进行 / 开会 / 准备 / 发展'],style:'Trung tính, dùng trong nói và viết.',errors:['Dùng 正在 với 一直 / 总是 / 没: *正在一直, *没正在.']}],
 same:['Cả hai đứng trước động từ, chỉ hành động đang diễn ra, có thể kết hợp với 呢 ở cuối câu.'],
 scenes:[
  {sit:'Đang làm việc ngay lúc nói',cells:[c('他在看电视。','Tā zài kàn diànshì.','Anh ấy đang xem ti vi.','在'),c('他正在看电视。','Tā zhèngzài kàn diànshì.','Anh ấy đang xem ti vi.','正在')]},
  {sit:'Kéo dài nhiều năm',cells:[c('这几年他一直在学汉语。','Zhè jǐ nián tā yìzhí zài xué Hànyǔ.','Mấy năm nay anh ấy vẫn luôn học tiếng Trung.','一直在'),null]},
  {sit:'Thời điểm được nhắc tới',cells:[c('你给我打电话的时候，我在洗澡。','Nǐ gěi wǒ dǎ diànhuà de shíhou, wǒ zài xǐzǎo.','Lúc bạn gọi cho tôi, tôi đang tắm.','在'),c('你给我打电话的时候，我正在洗澡。','Nǐ gěi wǒ dǎ diànhuà de shíhou, wǒ zhèngzài xǐzǎo.','Lúc bạn gọi cho tôi, tôi đang tắm.','正在')]},
  {sit:'Nhấn mạnh "đúng lúc đó"',cells:[c('他在开会，你等一下吧。','Tā zài kāihuì, nǐ děng yíxià ba.','Anh ấy đang họp, bạn chờ một chút nhé.','在'),c('他正在开会，你等一下吧。','Tā zhèngzài kāihuì, nǐ děng yíxià ba.','Anh ấy đang họp, bạn chờ một chút nhé.','正在')]}],
 replace:[
  {ctx:'Hành động đang diễn ra',words:'在 / 正在',level:'partial',explain:'Thay được khi nói đơn giản. 正在 nhấn mạnh thời điểm, hợp với văn viết hoặc bối cảnh có thời điểm cụ thể.',before:c('他在吃饭。','Tā zài chīfàn.','Anh ấy đang ăn cơm.','在'),after:c('他正在吃饭。','Tā zhèngzài chīfàn.','Anh ấy đang ăn cơm.','正在')},
  {ctx:'Câu kết thúc bằng 呢',words:'在 / 正在',level:'partial',explain:'Cả hai đều tự nhiên trong khẩu ngữ khi có 呢.',before:c('他在吃饭呢。','Tā zài chīfàn ne.','Anh ấy đang ăn cơm đấy.','在'),after:c('他正在吃饭呢。','Tā zhèngzài chīfàn ne.','Anh ấy đang ăn cơm đấy.','正在')}],
 nonreplace:[
  {ctx:'Thói quen kéo dài',kind:'unnatural',bad:c('他最近总是正在加班。','Tā zuìjìn zǒngshì zhèngzài jiābān.','Dạo này anh ấy lúc nào cũng đang tăng ca.','正在'),good:c('他最近总是在加班。','Tā zuìjìn zǒngshì zài jiābān.','Dạo này anh ấy lúc nào cũng tăng ca.','在'),why:'正在 không đi với 总是 vì nó nhấn mạnh một thời điểm cụ thể.'},
  {ctx:'Phủ định hành động đang diễn ra',kind:'grammar',bad:c('我没正在看书。','Wǒ méi zhèngzài kàn shū.','Tôi không đang đọc sách.','正在'),good:c('我没在看书。','Wǒ méi zài kàn shū.','Tôi không đang đọc sách.','没在'),why:'正在 không dùng với 没 để phủ định; dùng 没在.'}],
 notes:['Đừng nhầm phó từ 在 (đang) với giới từ 在 (ở): 他在家 là "anh ấy ở nhà".']}
];
})();
