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
  {w:'感受',p:'gǎnshòu',hv:'cảm thụ',vi:'cảm nhận; cảm tưởng',explain:'Động từ: cảm nhận được điều gì qua trải nghiệm. Danh từ: cảm tưởng, cảm nhận sâu sắc.'},
  {w:'感觉',p:'gǎnjué',hv:'cảm giác',vi:'cảm giác; cảm thấy',explain:'Danh từ: cảm giác từ giác quan hoặc ấn tượng. Động từ: cảm thấy, có thể nêu nhận định nhẹ.'},
  {w:'感到',p:'gǎndào',hv:'cảm đáo',vi:'cảm thấy',explain:'Động từ, đi với tính từ hoặc từ chỉ cảm xúc. Hơi trang trọng, hay gặp trong văn viết.'},
  {w:'觉得',p:'juéde',hv:'giác đắc',vi:'cảm thấy; cho rằng',explain:'Động từ, vừa nói cảm giác vừa nêu ý kiến. Khẩu ngữ, thân mật.'}],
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
  {w:'情景',p:'qíngjǐng',hv:'tình cảnh',vi:'cảnh tượng, khung cảnh',explain:'Danh từ: cảnh tượng cụ thể gắn với một lúc, một nơi, có tính hình ảnh.'},
  {w:'情况',p:'qíngkuàng',hv:'tình huống',vi:'tình hình, tình trạng',explain:'Danh từ: tình hình, hoàn cảnh của người hoặc sự việc, có thể thay đổi.'}],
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
{id:'cmp-buzai-zaiyebu',type:'struct',updated:'2026-12-08',
 summary:'Cách diễn đạt không còn tiếp diễn',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'不再',p:'bú zài',hv:'bất tái',vi:'không … nữa',explain:'Phủ định hành động hoặc trạng thái từ nay về sau, nêu sự thay đổi một cách khách quan.'},
  {w:'再也不',p:'zài yě bù',hv:'tái dã bất',vi:'không bao giờ … nữa',explain:'Phủ định mạnh, mang cảm xúc hoặc quyết tâm. Nói về quá khứ dùng 再也没(有).'}],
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
  {w:'在',p:'zài',hv:'tại',vi:'đang',explain:'Phó từ chỉ hành động đang tiếp diễn. Dùng được với 一直, 总是, 最近 cho hành động kéo dài hoặc lặp lại.'},
  {w:'正在',p:'zhèngzài',hv:'chính tại',vi:'đang (đúng lúc đó)',explain:'Phó từ nhấn mạnh hành động đang diễn ra đúng vào thời điểm nói hoặc thời điểm được nhắc tới. Không dùng với 一直, 总是.'}],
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
 notes:['Đừng nhầm phó từ 在 (đang) với giới từ 在 (ở): 他在家 là "anh ấy ở nhà".']},
{id:'cmp-bucheng-peichang-mibu',type:'vocab',updated:'2026-12-08',summary:'Bù đắp, đền bù và khắc phục',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'补偿',p:'bǔcháng',vi:'bù đắp; đền bù',hv:'bổ thường',explain:'Động từ hoặc danh từ. Chỉ việc bù lại thiệt hại, tổn thất hoặc thiếu hụt, có thể bằng tiền, bằng vật chất hoặc bằng việc khác. Không nhất thiết có trách nhiệm pháp lý.'},
  {w:'赔偿',p:'péicháng',vi:'bồi thường',hv:'bồi thường',explain:'Động từ hoặc danh từ mang tính trách nhiệm: bên gây thiệt hại phải trả tiền hoặc tài sản cho bên bị hại.'},
  {w:'弥补',p:'míbǔ',vi:'bù đắp; khắc phục',hv:'di bổ',explain:'Động từ. Làm đầy chỗ thiếu hoặc sửa chỗ sai, như sai lầm, thiếu sót, tiếc nuối. Thường không liên quan đến tiền.'}],
 deep:[
  {core:'Bù lại một phần hoặc toàn bộ tổn thất; có thể là vật chất hoặc không.',pos:'Động từ, danh từ (补偿金, 补偿款).',patterns:['补偿 + 损失 / 费用','给予…补偿','得到补偿'],collocs:['经济补偿','补偿金','补偿损失'],style:'Trung tính; hay dùng trong văn bản chính sách và đời sống.',errors:['Dùng 补偿 cho sai lầm cá nhân, nên dùng 弥补.','Nhầm 补偿 với 赔偿 khi nói về trách nhiệm pháp lý.']},
  {core:'Trả tiền hoặc tài sản để bù cho thiệt hại do chính mình gây ra.',pos:'Động từ, danh từ.',patterns:['赔偿 + 损失 / 款项','向…赔偿','要求赔偿'],collocs:['赔偿损失','赔偿金','赔偿责任'],style:'Thiên về bối cảnh pháp lý, tai nạn, hợp đồng, bảo hiểm.',errors:['Nói 赔偿错误 để chỉ việc sửa sai, không tự nhiên.','Dùng 赔偿 khi không có thiệt hại vật chất.']},
  {core:'Làm đầy chỗ thiếu hoặc sửa chỗ sai, bù đắp điều đã bỏ lỡ.',pos:'Động từ.',patterns:['弥补 + 错误 / 缺点 / 不足 / 遗憾','弥补…的损失（多用于抽象）'],collocs:['弥补遗憾','弥补错误','弥补不足'],style:'Trung tính đến hơi trang trọng; hay dùng trong học tập, công việc, tình cảm.',errors:['Dùng 弥补 để nói về việc trả tiền, nên dùng 赔偿 hoặc 补偿.']}],
 same:['Cả ba đều có nghĩa là bù lại điều đã mất hoặc đã thiếu.','Đều dùng được với 损失 khi nói về tổn thất.'],
 scenes:[
  {sit:'Tai nạn, thiệt hại do lỗi của người khác',cells:[c('公司将对受影响的居民给予补偿。','Gōngsī jiāng duì shòu yǐngxiǎng de jūmín jǐyǔ bǔcháng.','Công ty sẽ đền bù cho cư dân bị ảnh hưởng.','补偿'),c('司机需要赔偿车主的损失。','Sījī xūyào péicháng chēzhǔ de sǔnshī.','Tài xế phải bồi thường tổn thất cho chủ xe.','赔偿'),null]},
  {sit:'Sai lầm trong công việc',cells:[null,null,c('他想办法弥补自己的错误。','Tā xiǎng bànfǎ míbǔ zìjǐ de cuòwù.','Anh ấy tìm cách khắc phục sai lầm của mình.','弥补')]},
  {sit:'Tiếc nuối trong tình cảm',cells:[null,null,c('我想用行动弥补当年的遗憾。','Wǒ xiǎng yòng xíngdòng míbǔ dāngnián de yíhàn.','Tôi muốn dùng hành động để bù lại tiếc nuối năm xưa.','弥补')]},
  {sit:'Cửa hàng xử lý đơn hàng hỏng',cells:[c('商家给顾客一张补偿券。','Shāngjiā gěi gùkè yì zhāng bǔcháng quàn.','Cửa hàng đưa khách một phiếu đền bù.','补偿'),c('商家按合同赔偿了顾客的损失。','Shāngjiā àn hétong péicháng le gùkè de sǔnshī.','Cửa hàng bồi thường tổn thất cho khách theo hợp đồng.','赔偿'),null]}],
 replace:[
  {ctx:'Thiệt hại vật chất có thể quy ra tiền',words:'补偿 / 赔偿',level:'partial',explain:'Cả hai đều dùng được với tổn thất vật chất. 赔偿 nhấn vào trách nhiệm của bên gây thiệt hại; 补偿 nhấn việc bù lại, có thể do chính sách hoặc bên khác đưa ra, nghe nhẹ trách nhiệm hơn.',before:c('商店赔偿了顾客的损失。','Shāngdiàn péicháng le gùkè de sǔnshī.','Cửa hàng bồi thường tổn thất cho khách.','赔偿'),after:c('商店补偿了顾客的损失。','Shāngdiàn bǔcháng le gùkè de sǔnshī.','Cửa hàng đền bù tổn thất cho khách.','补偿')}],
 nonreplace:[
  {ctx:'Khắc phục sai lầm của bản thân',kind:'unnatural',bad:c('他想赔偿自己的错误。','Tā xiǎng péicháng zìjǐ de cuòwù.','Anh ấy muốn bồi thường cho sai lầm của mình.','赔偿'),good:c('他想弥补自己的错误。','Tā xiǎng míbǔ zìjǐ de cuòwù.','Anh ấy muốn khắc phục sai lầm của mình.','弥补'),why:'赔偿 gắn với việc trả tiền hoặc tài sản. Sai lầm cá nhân không "trả" theo nghĩa đó, nên dùng 弥补.'},
  {ctx:'Tai nạn có người bị hại',kind:'nuance',bad:c('肇事者只需要弥补一点损失。','Zhàoshìzhě zhǐ xūyào míbǔ yìdiǎn sǔnshī.','Người gây tai nạn chỉ cần khắc phục một chút tổn thất.','弥补'),good:c('肇事者需要赔偿受害人的损失。','Zhàoshìzhě xūyào péicháng shòuhàirén de sǔnshī.','Người gây tai nạn cần bồi thường tổn thất cho người bị hại.','赔偿'),why:'Câu với 弥补 đúng ngữ pháp nhưng làm nhẹ trách nhiệm pháp lý, đổi nghĩa so với ý muốn nói.'}],
 notes:['Nhấn trách nhiệm trả tiền: 赔偿. Đền bù chung hoặc theo chính sách: 补偿. Khắc phục sai sót, thiếu hụt: 弥补.']},
{id:'cmp-feiyao-yidingyao-pianyao',type:'vocab',updated:'2026-12-08',summary:'Nhất định phải, cứ đòi, cố tình',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'非要',p:'fēiyào',vi:'cứ đòi; nhất quyết',hv:'phi yếu',explain:'Phó từ. Nhấn mạnh việc nhất quyết làm, thường trái với ý kiến hoặc khuyên can của người khác. Hay dùng với 不可, 才.'},
  {w:'一定要',p:'yídìng yào',vi:'nhất định phải',hv:'nhất định yếu',explain:'Cụm phó từ. Diễn đạt sự bắt buộc hoặc quyết tâm của người nói, không mang sắc thái trái ý.'},
  {w:'偏要',p:'piānyào',vi:'cứ cố tình; nhất định làm ngược lại',hv:'thiên yếu',explain:'Phó từ. Nhấn mạnh sự cố tình làm trái lại, thường để thể hiện sự bướng bỉnh hoặc phản kháng.'}],
 deep:[
  {core:'Nhất quyết làm một việc, dù người khác khuyên hoặc việc đó không cần thiết.',pos:'Phó từ.',patterns:['非要 + động từ','非要…不可','你非要…吗？'],collocs:['非要去','非要这样','非要…才肯'],style:'Khẩu ngữ, thường mang sắc thái phàn nàn.',errors:['Dùng 非要 khi chỉ muốn nói về nghĩa vụ, nên dùng 一定要.']},
  {core:'Bắt buộc phải làm, hoặc quyết tâm làm điều gì.',pos:'Cụm phó từ.',patterns:['一定要 + động từ','一定要记得','一定要注意'],collocs:['一定要来','一定要做到','一定要小心'],style:'Trung tính; dùng cho lời khuyên, nhắc nhở, cam kết.',errors:['Dùng 一定要 để nói người khác cứ đòi làm việc sai, câu nghe như dặn dò.']},
  {core:'Cố tình làm ngược lại với lời khuyên hoặc mong muốn của người khác.',pos:'Phó từ.',patterns:['偏要 + động từ','偏偏要','越…偏要…'],collocs:['偏要说','偏要试','偏要不听'],style:'Khẩu ngữ, mạnh, mang sắc thái bướng bỉnh hoặc thách thức.',errors:['Dùng 偏要 khi chỉ muốn nhấn mạnh sự nhất quyết, nên dùng 非要.']}],
 same:['Đều đi trước động từ để thể hiện ý nhất quyết làm việc gì đó.','非要 và 偏要 đều có thể dùng trong câu có sắc thái trái ý người khác.'],
 scenes:[
  {sit:'Người khác khuyên không nên làm',cells:[c('天气这么冷，你非要出去吗？','Tiānqì zhème lěng, nǐ fēiyào chūqù ma?','Trời lạnh thế này mà anh cứ đòi ra ngoài à?','非要'),null,c('我说不要去，他偏要去。','Wǒ shuō bú yào qù, tā piānyào qù.','Tôi bảo đừng đi, anh ấy cố tình cứ đi.','偏要')]},
  {sit:'Nhắc nhở điều cần làm',cells:[null,c('明天你一定要早点来。','Míngtiān nǐ yídìng yào zǎo diǎnr lái.','Ngày mai anh nhất định phải đến sớm.','一定要'),null]},
  {sit:'Nhất quyết theo ý mình',cells:[c('你非要这样做，我也没办法。','Nǐ fēiyào zhèyàng zuò, wǒ yě méi bànfǎ.','Anh cứ nhất quyết làm vậy thì tôi cũng chịu.','非要'),null,null]},
  {sit:'Cố tình trái lời người lớn tuổi',cells:[null,null,c('爷爷不让他玩手机，他偏要玩。','Yéye bú ràng tā wán shǒujī, tā piānyào wán.','Ông không cho cậu chơi điện thoại, cậu cứ cố tình chơi.','偏要')]}],
 replace:[
  {ctx:'Nhất quyết làm theo ý mình, không có người khuyên',words:'非要 / 一定要',level:'context',explain:'Chỉ đổi được khi không có sắc thái trái ý. Khi có người khuyên can, 非要 là lựa chọn tự nhiên; 一定要 nghe như dặn dò hoặc cam kết.',before:c('我一定要学会这门语言。','Wǒ yídìng yào xuéhuì zhè mén yǔyán.','Tôi nhất định phải học được ngôn ngữ này.','一定要'),after:c('我非要学会这门语言。','Wǒ fēiyào xuéhuì zhè mén yǔyán.','Tôi nhất quyết học được ngôn ngữ này (nghe như cố chấp).','非要')}],
 nonreplace:[
  {ctx:'Lời nhắc hoặc cam kết',kind:'nuance',bad:c('你非要记得带伞。','Nǐ fēiyào jìde dài sǎn.','Anh cứ đòi nhớ mang ô.','非要'),good:c('你一定要记得带伞。','Nǐ yídìng yào jìde dài sǎn.','Anh nhất định phải nhớ mang ô.','一定要'),why:'非要 gợi ý người nói đang phàn nàn hoặc trái ý, không phù hợp để nhắc nhở thân mật.'},
  {ctx:'Người khác cố tình làm ngược lại',kind:'unnatural',bad:c('他一定要不听我的话。','Tā yídìng yào bù tīng wǒ de huà.','Anh ấy nhất định phải không nghe lời tôi.','一定要'),good:c('他偏要不听我的话。','Tā piānyào bù tīng wǒ de huà.','Anh ấy cố tình không nghe lời tôi.','偏要'),why:'一定要 mang nghĩa bắt buộc, không diễn đạt được sự cố ý trái ý; 偏要 đúng nghĩa hơn.'}],
 notes:['Muốn nhắc nhở: 一定要. Muốn phàn nàn người khác cố chấp: 非要. Muốn nhấn mạnh sự cố tình ngược lại: 偏要.']},
{id:'cmp-dingyue-dinggou-goumai',type:'vocab',updated:'2026-12-08',summary:'Đăng ký dịch vụ, đặt hàng và mua',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'订阅',p:'dìngyuè',vi:'đăng ký (báo, tạp chí, dịch vụ định kỳ)',hv:'đính duyệt',explain:'Động từ hoặc danh từ. Đăng ký nhận một thứ đều đặn theo kỳ, như báo, tạp chí, gói dữ liệu, kênh nội dung.'},
  {w:'订购',p:'dìnggòu',vi:'đặt mua trước; đặt hàng',hv:'đính cấu',explain:'Động từ. Đặt mua hàng hóa hoặc vé, thường để nhận sau hoặc theo số lượng lớn; không nhất thiết định kỳ.'},
  {w:'购买',p:'gòumǎi',vi:'mua',hv:'cấu mãi',explain:'Động từ, trang trọng hoặc trung tính. Chỉ việc mua một lần, không hàm ý đặt trước hay định kỳ.'}],
 deep:[
  {core:'Đăng ký nhận một dịch vụ hoặc ấn phẩm đều đặn.',pos:'Động từ, danh từ (订阅号, 订阅费).',patterns:['订阅 + 报纸 / 杂志 / 服务','订阅 + 频道 / 号'],collocs:['订阅杂志','订阅号','取消订阅'],style:'Trung tính; rất phổ biến trong đời sống số.',errors:['Dùng 订阅 cho mua đồ một lần, như mua quần áo, nên dùng 购买.']},
  {core:'Đặt hàng trước, thường để nhận hàng sau.',pos:'Động từ.',patterns:['订购 + 数量 + 商品','订购 + 票 / 餐'],collocs:['订购一批货','订购机票','订购套餐'],style:'Trung tính đến hơi trang trọng; hay gặp trong thương mại và đặt chỗ.',errors:['Dùng 订购 khi muốn nói về đăng ký định kỳ, nên dùng 订阅.']},
  {core:'Hành động mua một thứ, không hàm ý đặt trước hay định kỳ.',pos:'Động từ, danh từ.',patterns:['购买 + 商品','购买力','购买记录'],collocs:['购买商品','购买力','购买意愿'],style:'Trang trọng, hay dùng trong văn bản thương mại, thống kê.',errors:['Dùng 购买 trong lời nói thân mật, nghe cứng; người Việt có thể nói 买 là đủ.']}],
 same:['Đều liên quan đến việc có được hàng hóa hoặc dịch vụ bằng tiền.','订购 và 购买 đều có thể dùng cho một món hàng cụ thể.'],
 scenes:[
  {sit:'Báo, tạp chí định kỳ',cells:[c('我订阅了一份科技杂志。','Wǒ dìngyuè le yí fèn kējì zázhì.','Tôi đăng ký một tạp chí công nghệ.','订阅'),c('我订购了一份科技杂志。','Wǒ dìnggòu le yí fèn kējì zázhì.','Tôi đặt mua một tạp chí công nghệ (lần đó).','订购'),null]},
  {sit:'Mua một món đồ cụ thể',cells:[null,c('我订购了一件定制的衬衫。','Wǒ dìnggòu le yí jiàn dìngzhì de chènshān.','Tôi đặt may một chiếc sơ mi theo yêu cầu.','订购'),c('我购买了一件新衬衫。','Wǒ gòumǎi le yí jiàn xīn chènshān.','Tôi đã mua một chiếc sơ mi mới.','购买')]},
  {sit:'Dịch vụ video, phần mềm theo tháng',cells:[c('她订阅了视频网站的会员服务。','Tā dìngyuè le shìpín wǎngzhàn de huìyuán fúwù.','Cô ấy đăng ký gói thành viên của trang video.','订阅'),null,null]},
  {sit:'Thống kê, văn bản thương mại',cells:[null,null,c('该产品的购买人数持续增加。','Gāi chǎnpǐn de gòumǎi rénshù chíxù zēngjiā.','Số người mua sản phẩm này tiếp tục tăng.','购买')]}],
 replace:[
  {ctx:'Mua hàng hóa thông thường',words:'订购 / 购买',level:'partial',explain:'Khi đơn hàng được đặt trước và nhận sau, cả hai đều dùng được. 购买 nhấn hành vi mua, 订购 nhấn việc đặt trước.',before:c('我想购买这台电脑。','Wǒ xiǎng gòumǎi zhè tái diànnǎo.','Tôi muốn mua chiếc máy tính này.','购买'),after:c('我想订购这台电脑。','Wǒ xiǎng dìnggòu zhè tái diànnǎo.','Tôi muốn đặt mua chiếc máy tính này (có thể chờ hàng về).','订购')}],
 nonreplace:[
  {ctx:'Mua đồ một lần',kind:'unnatural',bad:c('我订阅了一瓶牛奶。','Wǒ dìngyuè le yì píng niúnǎi.','Tôi đăng ký một chai sữa.','订阅'),good:c('我购买了一瓶牛奶。','Wǒ gòumǎi le yì píng niúnǎi.','Tôi mua một chai sữa.','购买'),why:'订阅 gắn với việc nhận đều đặn; mua một lần không dùng 订阅.'},
  {ctx:'Đăng ký dịch vụ tháng',kind:'nuance',bad:c('他购买了杂志的服务，每个月都会收到。','Tā gòumǎi le zázhì de fúwù, měi ge yuè dōu huì shōudào.','Anh ấy mua dịch vụ tạp chí, mỗi tháng đều nhận được.','购买'),good:c('他订阅了杂志，每个月都会收到。','Tā dìngyuè le zázhì, měi ge yuè dōu huì shōudào.','Anh ấy đăng ký tạp chí, mỗi tháng đều nhận được.','订阅'),why:'Câu đúng ngữ pháp nhưng không nói rõ tính định kỳ; 订阅 mới diễn đạt đúng.'}],
 notes:['Nhận định kỳ: 订阅. Đặt trước để nhận sau: 订购. Mua nói chung, văn bản trang trọng: 购买.']},
{id:'cmp-tuice-caice-tuiduan-caixiang-guji',type:'vocab',updated:'2026-12-08',summary:'Suy đoán, phỏng đoán và ước lượng',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'推测',p:'tuīcè',vi:'suy đoán (dựa trên dấu hiệu)',hv:'thôi trắc',explain:'Động từ hoặc danh từ. Đoán điều chưa biết dựa trên dấu hiệu, thông tin có sẵn. Trang trọng hơn 猜测.'},
  {w:'猜测',p:'cāicè',vi:'đoán mò; phỏng đoán',hv:'sai trắc',explain:'Động từ hoặc danh từ. Đoán dựa trên ít thông tin hoặc cảm tính, có thể sai.'},
  {w:'推断',p:'tuīduàn',vi:'suy luận; kết luận',hv:'thôi đoạn',explain:'Động từ. Suy ra kết luận bằng lập luận logic từ các dữ kiện đã biết; mức chắc chắn cao hơn 推测.'},
  {w:'猜想',p:'cāixiǎng',vi:'phỏng đoán; giả thuyết',hv:'sai tưởng',explain:'Động từ hoặc danh từ. Điều người ta nghĩ đến như một khả năng, thường mang tính cá nhân hoặc có thể kiểm chứng sau.'},
  {w:'估计',p:'gūjì',vi:'ước chừng; có lẽ',hv:'cổ kế',explain:'Động từ. Đánh giá mức độ hoặc số lượng gần đúng; trong khẩu ngữ, 估计 còn nghĩa "có lẽ".'}],
 deep:[
  {core:'Đoán điều chưa biết dựa trên dấu hiệu có sẵn.',pos:'Động từ, danh từ.',patterns:['推测 + 出 / 是 + mệnh đề','根据…推测'],collocs:['推测原因','合理的推测','推测结果'],style:'Trang trọng; hay dùng trong báo cáo, phân tích.',errors:['Dùng 推测 cho đoán mò, nghe nặng nề; nên dùng 猜测.']},
  {core:'Đoán mò hoặc đoán theo cảm tính.',pos:'Động từ, danh từ.',patterns:['猜测 + mệnh đề','…的猜测'],collocs:['胡乱猜测','大胆猜测','无端猜测'],style:'Khẩu ngữ hoặc trung tính; đôi khi mang ý tiêu cực.',errors:['Dùng 猜测 cho kết luận có căn cứ rõ ràng, nên dùng 推断.']},
  {core:'Kết luận bằng lập luận từ những điều đã biết.',pos:'Động từ.',patterns:['由…推断出…','可以推断'],collocs:['推断结果','合理推断','推断出'],style:'Trang trọng, logic; hay gặp trong học thuật và pháp lý.',errors:['Dùng 推断 cho một đoán mò cá nhân, nghe quá nghiêm túc.']},
  {core:'Giả thuyết hoặc điều nghĩ đến, thường mang tính cá nhân.',pos:'Động từ, danh từ.',patterns:['猜想 + mệnh đề','大胆的猜想'],collocs:['大胆猜想','科学猜想','我的猜想'],style:'Trung tính, hay dùng trong kể chuyện, khoa học, suy nghĩ riêng.',errors:['Dùng 猜想 khi có chứng cứ và kết luận chắc chắn.']},
  {core:'Ước lượng mức độ, số lượng, hoặc khả năng ở mức gần đúng.',pos:'Động từ.',patterns:['估计 + 有 / 是 + số lượng','估计 + mệnh đề'],collocs:['估计是','估计有','估计值','保守估计'],style:'Khẩu ngữ rất phổ biến; cũng dùng trong báo cáo.',errors:['Dùng 估计 cho một suy luận logic chặt chẽ, nên dùng 推断.']}],
 same:['Đều là phỏng đoán điều chưa xác định.','Các từ đều có thể đứng trước mệnh đề.'],
 scenes:[
  {sit:'Phân tích nguyên nhân sự việc',cells:[c('根据现有资料，我们可以推测原因。','Gēnjù xiànyǒu zīliào, wǒmen kěyǐ tuīcè yuányīn.','Dựa vào tài liệu hiện có, chúng ta có thể suy đoán nguyên nhân.','推测'),c('他只是凭感觉猜测，没有证据。','Tā zhǐshì píng gǎnjué cāicè, méiyǒu zhèngjù.','Anh ấy chỉ đoán theo cảm giác, không có bằng chứng.','猜测'),c('从这些数据可以推断，市场正在变化。','Cóng zhèxiē shùjù kěyǐ tuīduàn, shìchǎng zhèngzài biànhuà.','Từ các số liệu này có thể suy ra thị trường đang thay đổi.','推断'),null,null]},
  {sit:'Ý kiến cá nhân về tương lai',cells:[null,null,null,c('我猜想他明天会来。','Wǒ cāixiǎng tā míngtiān huì lái.','Tôi phỏng đoán anh ấy ngày mai sẽ đến.','猜想'),c('我估计他明天会来。','Wǒ gūjì tā míngtiān huì lái.','Tôi đoán chừng ngày mai anh ấy sẽ đến.','估计')]},
  {sit:'Ước lượng số lượng',cells:[null,null,null,null,c('参加活动的人大约有三百，估计还会增加。','Cānjiā huódòng de rén dàyuē yǒu sānbǎi, gūjì hái huì zēngjiā.','Số người tham gia khoảng ba trăm, ước chừng còn tăng nữa.','估计')]},
  {sit:'Giả thuyết khoa học, mới mẻ',cells:[c('科学家提出了一个大胆的推测。','Kēxuéjiā tíchū le yí ge dàdǎn de tuīcè.','Nhà khoa học đưa ra một suy đoán táo bạo.','推测'),c('这只是一个大胆的猜测。','Zhè zhǐshì yí ge dàdǎn de cāicè.','Đây chỉ là một phỏng đoán táo bạo.','猜测'),null,c('这是一个大胆的猜想。','Zhè shì yí ge dàdǎn de cāixiǎng.','Đây là một giả thuyết táo bạo.','猜想'),null]}],
 replace:[
  {ctx:'Đoán điều gì đó có thể xảy ra',words:'推测 / 猜测 / 估计',level:'partial',explain:'Trong câu đơn giản, 估计 có thể thay 推测 hoặc 猜测 nhưng nghe khẩu ngữ hơn. 推测 mang tính trang trọng; 猜测 nhấn sự thiếu căn cứ. Không đổi được khi cần lập luận logic (dùng 推断).',before:c('我估计他已经走了。','Wǒ gūjì tā yǐjīng zǒu le.','Tôi đoán chừng anh ấy đã đi rồi.','估计'),after:c('我推测他已经走了。','Wǒ tuīcè tā yǐjīng zǒu le.','Tôi suy đoán anh ấy đã đi rồi (nghe trang trọng hơn).','推测')}],
 nonreplace:[
  {ctx:'Kết luận có lập luận từ dữ kiện',kind:'nuance',bad:c('由这些证据可以猜测，他是凶手。','Yóu zhèxiē zhèngjù kěyǐ cāicè, tā shì xiōngshǒu.','Từ những chứng cứ này có thể đoán anh ta là hung thủ.','猜测'),good:c('由这些证据可以推断，他是凶手。','Yóu zhèxiē zhèngjù kěyǐ tuīduàn, tā shì xiōngshǒu.','Từ những chứng cứ này có thể suy ra anh ta là hung thủ.','推断'),why:'猜测 nghe như đoán mò, không khớp với lập luận dựa trên chứng cứ. Đổi nghĩa mức độ chắc chắn.'},
  {ctx:'Số liệu, ước lượng',kind:'unnatural',bad:c('他估计的结论是经过严密推理得出的。','Tā gūjì de jiélùn shì jīngguò yánmì tuīlǐ dé chū de.','Kết luận ông ấy ước chừng được rút ra qua suy luận chặt chẽ.','估计'),good:c('他推断的结论是经过严密推理得出的。','Tā tuīduàn de jiélùn shì jīngguò yánmì tuīlǐ dé chū de.','Kết luận ông ấy suy ra là qua suy luận chặt chẽ.','推断'),why:'估计 nghe như ước chừng, không đúng với suy luận chặt chẽ.'}],
 notes:['Chắc chắn có căn cứ: 推断. Suy đoán trang trọng: 推测. Đoán cảm tính: 猜测. Ý nghĩ cá nhân, giả thuyết: 猜想. Ước chừng, khẩu ngữ: 估计.']},
{id:'cmp-zai-zai',type:'struct',updated:'2026-12-08',summary:'Phân biệt 在 và 再 (cùng âm zài, khác chức năng)',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'在',p:'zài',vi:'ở; đang (phó từ chỉ tiến hành)',hv:'tại',explain:'Giới từ chỉ nơi chốn (ở), hoặc phó từ đứng trước động từ chỉ hành động đang diễn ra. Không mang nghĩa lặp lại.'},
  {w:'再',p:'zài',vi:'lại; nữa; rồi mới',hv:'tái',explain:'Phó từ chỉ sự lặp lại hoặc tiếp tục ở tương lai, hoặc sự tiếp theo sau khi một việc xong. Không chỉ nơi chốn.'}],
 deep:[
  {core:'Chỉ vị trí (ở) hoặc tiến trình đang diễn ra.',pos:'Giới từ (ở), phó từ (đang).',patterns:['在 + địa điểm','主语 + 在 + động từ'],collocs:['在家','在学校','在看书'],style:'Dùng rất phổ biến trong mọi phong cách.',errors:['Dùng 在 để nói "lại" khi lặp lại hành động, câu sai nghĩa.']},
  {core:'Lặp lại hoặc tiếp tục trong tương lai, hoặc việc tiếp theo.',pos:'Phó từ.',patterns:['再 + động từ','再 + 一次 / 一遍','先…再…'],collocs:['再来一次','再说','明天再去'],style:'Dùng trong mọi tình huống, hay gặp trong yêu cầu, rủ rê.',errors:['Dùng 再 để chỉ vị trí, như "再家" (sai); với vị trí dùng 在.']}],
 same:['Cùng âm zài (thanh 4), dễ nhầm khi nghe và viết.'],
 form:'在 + nơi chốn / 在 + động từ; 再 + động từ (lần nữa / tiếp theo)',
 scenes:[
  {sit:'Nói về vị trí',cells:[c('他在学校。','Tā zài xuéxiào.','Anh ấy ở trường.','在'),null]},
  {sit:'Yêu cầu làm lại',cells:[null,c('请再说一遍。','Qǐng zài shuō yí biàn.','Xin nói lại một lần nữa.','再')]},
  {sit:'Hành động đang diễn ra',cells:[c('她在做饭。','Tā zài zuò fàn.','Cô ấy đang nấu ăn.','在'),null]},
  {sit:'Hẹn gặp lại',cells:[null,c('下次再见。','Xiàcì zàijiàn.','Lần sau gặp lại.','再')]}],
 replace:[],
 nonreplace:[
  {ctx:'Nói về nơi chốn',kind:'grammar',bad:c('我再家里。','Wǒ zài jiālǐ.','Tôi lại trong nhà. (sai)','再'),good:c('我在家里。','Wǒ zài jiālǐ.','Tôi ở trong nhà.','在'),why:'再 không chỉ nơi chốn; 在 mới là giới từ chỉ vị trí.'},
  {ctx:'Nói về việc lặp lại',kind:'grammar',bad:c('请在说一遍。','Qǐng zài shuō yí biàn.','Xin ở nói một lần. (sai)','在'),good:c('请再说一遍。','Qǐng zài shuō yí biàn.','Xin nói lại một lần nữa.','再'),why:'Lặp lại hành động dùng 再, không dùng 在.'}],
 notes:['Hai từ cùng âm zài, khi nghe dễ nhầm. Hỏi "ở đâu" hay "đang làm": 在. Nói lại, làm tiếp, làm sau: 再.','又 (yòu) chỉ việc lặp lại đã xảy ra: 他又迟到了 (anh ấy lại đến muộn). 再 (zài) chỉ việc lặp lại trong tương lai: 明天再说 (ngày mai nói tiếp).']},
{id:'cmp-xue-xueye',type:'vocab',updated:'2026-12-08',summary:'Máu và dịch máu',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'血',p:'xuè',vi:'máu',hv:'huyết',explain:'Danh từ. Chất lỏng đỏ trong cơ thể; cũng xuất hiện trong nhiều từ ghép và thành ngữ như 流血, 血型.'},
  {w:'血液',p:'xuèyè',vi:'máu; dịch máu (thuật ngữ)',hv:'huyết dịch',explain:'Danh từ. Chỉ máu như một mô sống trong cơ thể; dùng trong y học, sinh học, văn bản trang trọng.'}],
 deep:[
  {core:'Máu nói chung, dùng rộng rãi trong đời sống.',pos:'Danh từ.',patterns:['流血','血型','血压'],collocs:['流血','出血','血型','血汗'],style:'Trung tính, dùng trong mọi phong cách.',errors:['Dùng 血液 trong các cụm quen thuộc như 流血, nghe cứng.']},
  {core:'Máu dưới góc độ y học, sinh học, khi nói về thành phần và tuần hoàn.',pos:'Danh từ.',patterns:['血液循环','血液检查','血液中的…'],collocs:['血液循环','血液检查','血液样本'],style:'Trang trọng, chuyên môn, văn bản y tế.',errors:['Dùng 血液 trong đời sống thường ngày khi nói "chảy máu", câu nghe lạ.']}],
 same:['Đều chỉ máu trong cơ thể người.'],
 scenes:[
  {sit:'Bị thương, chảy máu',cells:[c('他的手在流血。','Tā de shǒu zài liúxuè.','Tay anh ấy đang chảy máu.','血'),null]},
  {sit:'Xét nghiệm y tế',cells:[c('医生要抽血做检查。','Yīshēng yào chōuxuè zuò jiǎnchá.','Bác sĩ muốn lấy máu xét nghiệm.','血'),c('医生要做血液检查。','Yīshēng yào zuò xuèyè jiǎnchá.','Bác sĩ muốn làm xét nghiệm máu.','血液')]},
  {sit:'Nhóm máu, tuần hoàn',cells:[c('他是 O 型血。','Tā shì O xíng xuè.','Anh ấy nhóm máu O.','血'),c('血液在身体里循环。','Xuèyè zài shēntǐ lǐ xúnhuán.','Máu lưu thông trong cơ thể.','血液')]}],
 replace:[
  {ctx:'Nói về máu trong đời sống',words:'血 / 血液',level:'partial',explain:'Trong nhiều câu có thể đổi, nhưng 血液 trang trọng và chuyên môn hơn. Các cụm quen thuộc như 流血, 血型 không đổi được.',before:c('医院需要一些血。','Yīyuàn xūyào yìxiē xuè.','Bệnh viện cần một ít máu.','血'),after:c('医院需要一些血液。','Yīyuàn xūyào yìxiē xuèyè.','Bệnh viện cần một ít dịch máu (nghe trang trọng).','血液')}],
 nonreplace:[
  {ctx:'Cụm cố định',kind:'unnatural',bad:c('他的血液型是 A 型。','Tā de xuèyè xíng shì A xíng.','Nhóm máu của anh ấy là A.','血液'),good:c('他是 A 型血。','Tā shì A xíng xuè.','Anh ấy nhóm máu A.','血'),why:'Cụm 血型 và 型血 có cách nói riêng; 血液型 không đúng.'},
  {ctx:'Chảy máu do vết thương',kind:'nuance',bad:c('伤口里流出了血液。','Shāngkǒu lǐ liúchū le xuèyè.','Từ vết thương chảy ra dịch máu.','血液'),good:c('伤口里流出了血。','Shāngkǒu lǐ liúchū le xuè.','Từ vết thương chảy ra máu.','血'),why:'Cách nói thân mật tự nhiên là 血; 血液 nghe như thuật ngữ y học.'}],
 notes:['Đời sống, cụm thành ngữ: 血. Y học, văn bản trang trọng: 血液.']},
{id:'cmp-chabuduo-jihu',type:'vocab',updated:'2026-12-08',summary:'Gần như và xấp xỉ',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'差不多',p:'chàbuduō',vi:'gần như; xấp xỉ; tạm được',hv:'sai bất đa',explain:'Phó từ hoặc tính từ. Chỉ mức độ gần đúng, sấp sỉ, hoặc "tàm tạm". Dùng cho thời gian, số lượng, mức độ.'},
  {w:'几乎',p:'jīhū',vi:'gần như; hầu như',hv:'kỷ hồ',explain:'Phó từ. Nhấn mạnh sự gần như hoàn toàn; hay đi với 都, 没有, 不, và các từ chỉ tuyệt đối như 每天, 所有.'}],
 deep:[
  {core:'Xấp xỉ, gần bằng nhau; có thể chỉ thời gian hoặc số lượng ước chừng.',pos:'Phó từ, tính từ.',patterns:['差不多 + 时间 / 数量','差不多 + 形容词','差不多一样'],collocs:['差不多八点','差不多一样','差不多可以了'],style:'Khẩu ngữ, rất phổ biến; cũng mang nghĩa "tạm được".',errors:['Dùng 差不多 với 每天, 所有, 都 để nhấn tuyệt đối: câu không tự nhiên.']},
  {core:'Gần như hoàn toàn; nhấn mạnh mức độ gần sát tuyệt đối.',pos:'Phó từ.',patterns:['几乎 + 都 / 每 / 所有','几乎没有','几乎不'],collocs:['几乎每天','几乎都','几乎没有'],style:'Trung tính, dùng trong mọi phong cách.',errors:['Dùng 几乎 cho thời gian ước chừng như "几乎八点", không tự nhiên.']}],
 same:['Đều chỉ mức độ gần, chưa đến mức hoàn toàn.'],
 scenes:[
  {sit:'Chỉ thời gian ước chừng',cells:[c('我们差不多八点到。','Wǒmen chàbuduō bā diǎn dào.','Chúng tôi khoảng tám giờ sẽ đến.','差不多'),null]},
  {sit:'Nhấn mạnh gần như tất cả',cells:[null,c('我几乎每天都练习。','Wǒ jīhū měitiān dōu liànxí.','Tôi gần như ngày nào cũng luyện tập.','几乎')]},
  {sit:'Hai sự việc giống nhau',cells:[c('这两件衣服差不多一样。','Zhè liǎng jiàn yīfu chàbuduō yíyàng.','Hai chiếc áo này gần như giống nhau.','差不多'),c('这两件衣服几乎一样。','Zhè liǎng jiàn yīfu jīhū yíyàng.','Hai chiếc áo này gần như giống hệt nhau.','几乎')]},
  {sit:'Phủ định gần như hoàn toàn',cells:[null,c('他几乎没有迟到过。','Tā jīhū méiyǒu chídào guo.','Anh ấy gần như chưa từng đến muộn.','几乎')]}],
 replace:[
  {ctx:'Mô tả mức độ gần giống nhau',words:'差不多 / 几乎',level:'partial',explain:'Khi nói "gần giống nhau", hai từ đều dùng được. 差不多 nhẹ và khẩu ngữ; 几乎 nhấn mạnh gần như tuyệt đối.',before:c('这两个方案差不多。','Zhè liǎng ge fāng\'àn chàbuduō.','Hai phương án này gần như nhau.','差不多'),after:c('这两个方案几乎一样。','Zhè liǎng ge fāng\'àn jīhū yíyàng.','Hai phương án này gần như y hệt.','几乎')}],
 nonreplace:[
  {ctx:'Thời gian ước chừng',kind:'unnatural',bad:c('我们几乎八点到。','Wǒmen jīhū bā diǎn dào.','Chúng tôi gần tám giờ mới đến. (không tự nhiên)','几乎'),good:c('我们差不多八点到。','Wǒmen chàbuduō bā diǎn dào.','Chúng tôi khoảng tám giờ sẽ đến.','差不多'),why:'几乎 nhấn mạnh gần như hoàn toàn; giờ giấc ước chừng dùng 差不多.'},
  {ctx:'Mức độ hoàn toàn trong câu',kind:'nuance',bad:c('我差不多每天都练习。','Wǒ chàbuduō měitiān dōu liànxí.','Tôi khoảng ngày nào cũng luyện tập.','差不多'),good:c('我几乎每天都练习。','Wǒ jīhū měitiān dōu liànxí.','Tôi gần như ngày nào cũng luyện tập.','几乎'),why:'差不多 đi với 每天 làm câu nghe lỏng; 几乎 đúng nghĩa nhấn mạnh tần suất.'}],
 notes:['Giờ giấc, số lượng ước chừng: 差不多. Gần như tuyệt đối, đi với 每天, 都, 没有: 几乎.']},
{id:'cmp-zuobuxia-zuobuzhu',type:'struct',updated:'2026-12-08',summary:'Không đủ chỗ ngồi và không ngồi yên được',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'坐不下',p:'zuò bu xià',vi:'không đủ chỗ ngồi',hv:'tọa bất hạ',form:'坐 + 不 + 下 (không đủ chỗ)',explain:'Cấu trúc khả năng phủ định (V 不下): chỉ không đủ chỗ để chứa, để ngồi. Hay dùng khi nói về không gian.'},
  {w:'坐不住',p:'zuò bu zhù',vi:'không ngồi yên được',hv:'tọa bất trụ',form:'坐 + 不 + 住 (không ngồi yên)',explain:'Cấu trúc khả năng phủ định (V 不住): chỉ không thể ngồi yên, bồn chồn, sốt ruột. Nói về trạng thái người.'}],
 deep:[
  {core:'Không đủ chỗ cho số người hoặc vật, khả năng chứa đựng.',pos:'Động từ + bổ ngữ khả năng.',patterns:['坐不下 + 人 / 数量','…坐不下'],collocs:['坐不下这么多人','房间坐不下'],style:'Khẩu ngữ, dùng trong đời sống.',errors:['Dùng 坐不下 để nói về trạng thái bồn chồn, nên dùng 坐不住.']},
  {core:'Không thể ngồi yên, do bồn chồn, sốt ruột hoặc không tập trung.',pos:'Động từ + bổ ngữ khả năng.',patterns:['坐不住 + 了','…得坐不住'],collocs:['急得坐不住','坐不住了','坐不住的孩子'],style:'Khẩu ngữ, mô tả trạng thái cảm xúc.',errors:['Dùng 坐不住 cho không gian chật, câu không tự nhiên.']}],
 same:['Đều có dạng V 不 + bổ ngữ, dùng để nói về khả năng hoặc không thể.'],
 scenes:[
  {sit:'Phòng quá nhỏ, không đủ chỗ',cells:[c('这个房间太小，坐不下这么多人。','Zhège fángjiān tài xiǎo, zuò bu xià zhème duō rén.','Căn phòng này quá nhỏ, không đủ chỗ cho nhiều người như vậy.','坐不下'),null]},
  {sit:'Người quá sốt ruột, không yên',cells:[null,c('他等得急，坐不住了。','Tā děng de jí, zuò bu zhù le.','Anh ấy chờ sốt ruột, không ngồi yên được nữa.','坐不住')]},
  {sit:'Trẻ nhỏ không chịu ngồi yên',cells:[null,c('小朋友坐不住，一直在动。','Xiǎopéngyǒu zuò bu zhù, yìzhí zài dòng.','Bọn trẻ không ngồi yên, cứ ngọ nguậy.','坐不住')]}],
 replace:[],
 nonreplace:[
  {ctx:'Nói về không gian',kind:'grammar',bad:c('这间教室坐不住这么多学生。','Zhè jiān jiàoshì zuò bu zhù zhème duō xuésheng.','Lớp học này không ngồi yên nổi nhiều học sinh như vậy. (sai nghĩa)','坐不住'),good:c('这间教室坐不下这么多学生。','Zhè jiān jiàoshì zuò bu xià zhème duō xuésheng.','Lớp học này không đủ chỗ cho nhiều học sinh như vậy.','坐不下'),why:'坐不住 nói về trạng thái người; không gian chật dùng 坐不下.'},
  {ctx:'Nói về trạng thái người',kind:'nuance',bad:c('他太紧张了，坐不下，一直在看表。','Tā tài jǐnzhāng le, zuò bu xià, yìzhí zài kàn biǎo.','Anh ấy quá căng thẳng, không đủ chỗ ngồi, cứ nhìn đồng hồ.','坐不下'),good:c('他太紧张了，坐不住，一直在看表。','Tā tài jǐnzhāng le, zuò bu zhù, yìzhí zài kàn biǎo.','Anh ấy quá căng thẳng, không ngồi yên được, cứ nhìn đồng hồ.','坐不住'),why:'Trạng thái bồn chồn dùng 坐不住; 坐不下 làm câu lạc nghĩa.'}],
 notes:['Không gian không đủ chỗ: 坐不下. Người không ngồi yên được vì sốt ruột: 坐不住.','不下 cũng dùng cho 吃不下 (ăn không nổi, không ăn thêm được) và 装不下 (không chứa vừa). 吃不下 không chỉ có nghĩa “không muốn ăn”.']},
{id:'cmp-zhiyao-zhiyou',type:'struct',updated:'2026-12-08',summary:'只要……就…… và 只有……才……: điều kiện đủ và điều kiện cần',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'只要……就……',p:'zhǐyào…jiù…',vi:'chỉ cần … thì …',hv:'chỉ yếu · tựu',form:'只要 + điều kiện đủ，就 + kết quả',explain:'Nêu điều kiện đủ: có điều kiện này là đủ để có kết quả. Không nói điều kiện là duy nhất.'},
  {w:'只有……才……',p:'zhǐyǒu…cái…',vi:'chỉ khi … mới …',hv:'chỉ hữu · tài',form:'只有 + điều kiện cần，才 + kết quả',explain:'Nêu điều kiện cần: không có điều kiện này thì không có kết quả. Nhấn mạnh tính duy nhất.'}],
 deep:[
  {core:'Điều kiện đủ: chỉ cần điều kiện này xảy ra thì kết quả sẽ xảy ra.',pos:'Cụm liên từ.',patterns:['只要…就…','只要…，就…','只要…，都…'],collocs:['只要努力就…','只要你来就…','只要愿意就…'],style:'Khẩu ngữ và văn viết đều dùng.',errors:['Dùng 只要 để nói điều kiện là duy nhất, thực ra đó là 只有.']},
  {core:'Điều kiện cần: nếu không có điều kiện này thì không có kết quả.',pos:'Cụm liên từ.',patterns:['只有…才…','只有…，才…','只有…，否则…'],collocs:['只有努力才能…','只有坚持才能…'],style:'Trung tính đến nhấn mạnh; hay gặp trong lời khuyên, nhận định.',errors:['Thay 只有 bằng 只要 để nói "đúng là như vậy": đổi nghĩa hoàn toàn.']}],
 same:['Đều có "只" và liên quan đến điều kiện.','Cả hai đều đi với vế kết quả ở sau.'],
 scenes:[
  {sit:'Lời khuyên về nỗ lực',cells:[c('只要努力，就能有好成绩。','Zhǐyào nǔlì, jiù néng yǒu hǎo chéngjì.','Chỉ cần cố gắng là có thể đạt kết quả tốt.','只要'),c('只有努力，才能有好成绩。','Zhǐyǒu nǔlì, cái néng yǒu hǎo chéngjì.','Chỉ khi cố gắng mới có kết quả tốt.','只有')]},
  {sit:'Điều kiện để được nhận',cells:[c('只要你符合条件，就可以申请。','Zhǐyào nǐ fúhé tiáojiàn, jiù kěyǐ shēnqǐng.','Chỉ cần bạn đủ điều kiện là có thể nộp đơn.','只要'),null]},
  {sit:'Điều kiện duy nhất để thành công',cells:[null,c('只有认真学习，才能学好汉语。','Zhǐyǒu rènzhēn xuéxí, cái néng xuéhǎo Hànyǔ.','Chỉ khi học nghiêm túc mới học tốt tiếng Trung.','只有')]},
  {sit:'Thông báo quy định',cells:[null,c('只有通过考试，才能获得证书。','Zhǐyǒu tōngguò kǎoshì, cái néng huòdé zhèngshū.','Chỉ khi đậu kỳ thi mới được cấp chứng chỉ.','只有')]}],
 replace:[],
 nonreplace:[
  {ctx:'Nhận định cần / đủ, đổi nghĩa',kind:'nuance',bad:c('只有努力，就能有好成绩。','Zhǐyǒu nǔlì, jiù néng yǒu hǎo chéngjì.','Chỉ khi cố gắng thì có kết quả tốt (nghe lạ, không dùng 只有 với 就).','只有'),good:c('只有努力，才能有好成绩。','Zhǐyǒu nǔlì, cái néng yǒu hǎo chéngjì.','Chỉ khi cố gắng mới có kết quả tốt.','只有'),why:'只有 đi với 才 để nhấn điều kiện cần; 只有…就… không phải cặp chuẩn.'},
  {ctx:'Đổi 只要 thành 只有 trong câu quy định',kind:'grammar',bad:c('只有你符合条件，就可以申请。','Zhǐyǒu nǐ fúhé tiáojiàn, jiù kěyǐ shēnqǐng.','Chỉ có bạn đủ điều kiện thì mới được nộp (đổi nghĩa thành duy nhất).','只有'),good:c('只要你符合条件，就可以申请。','Zhǐyào nǐ fúhé tiáojiàn, jiù kěyǐ shēnqǐng.','Chỉ cần bạn đủ điều kiện là có thể nộp đơn.','只要'),why:'只要 chỉ điều kiện đủ, không loại trừ người khác; 只有 nói là duy nhất, đổi nghĩa câu.'}],
 notes:['Đủ là được: 只要…就…. Phải có thì mới được: 只有…才…. Hai cấu trúc không đổi cho nhau được.']},
{id:'cmp-guanyu-duiyu',type:'struct',updated:'2026-12-08',summary:'关于 và 对于: về … và đối với …',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'关于',p:'guānyú',vi:'về (chủ đề, nội dung)',hv:'quan vu',form:'关于 + chủ đề / nội dung',explain:'Giới từ chỉ chủ đề được bàn đến. Dùng được trong tiêu đề, thông báo, nội dung nghiên cứu.'},
  {w:'对于',p:'duìyú',vi:'đối với (đối tượng, đánh giá)',hv:'đối vu',form:'对于 + đối tượng / người / việc，…',explain:'Giới từ chỉ đối tượng mà người nói có thái độ, nhận định hoặc quan hệ. Hay đi với 来说, 而言.'}],
 deep:[
  {core:'Nêu chủ đề hoặc phạm vi nội dung đang bàn.',pos:'Giới từ.',patterns:['关于…的问题 / 通知 / 研究','关于…，…'],collocs:['关于环境的问题','关于开会的通知','关于历史'],style:'Trung tính, dùng nhiều trong văn bản và tiêu đề.',errors:['Dùng 关于 với "对…来说" cho một người, câu lạ.']},
  {core:'Nêu đối tượng mà người nói có thái độ, nhận định, hoặc làm việc gì đó liên quan.',pos:'Giới từ.',patterns:['对于…来说','对于…，…','对于…的看法'],collocs:['对于我来说','对于他','对于这件事'],style:'Trung tính; hay dùng để nêu quan điểm cá nhân.',errors:['Đặt 对于 làm tiêu đề thông báo, không tự nhiên.']}],
 same:['Đều là giới từ, có thể dùng đầu câu.','Đều dùng được trong câu có "…的看法" hoặc "…的问题".'],
 scenes:[
  {sit:'Tiêu đề thông báo',cells:[c('关于开会的通知','Guānyú kāihuì de tōngzhī','Thông báo về cuộc họp','关于'),null]},
  {sit:'Nêu quan điểm về một người',cells:[null,c('对于我来说，家庭最重要。','Duìyú wǒ láishuō, jiātíng zuì zhòngyào.','Đối với tôi, gia đình là quan trọng nhất.','对于')]},
  {sit:'Chủ đề nghiên cứu',cells:[c('关于汉字的历史，我很感兴趣。','Guānyú Hànzì de lìshǐ, wǒ hěn gǎn xìngqù.','Về lịch sử chữ Hán, tôi rất hứng thú.','关于'),c('对于汉字的历史，我很感兴趣。','Duìyú Hànzì de lìshǐ, wǒ hěn gǎn xìngqù.','Đối với lịch sử chữ Hán, tôi rất hứng thú.','对于')]},
  {sit:'Thái độ với một việc',cells:[null,c('对于这个问题，大家有不同的看法。','Duìyú zhège wèntí, dàjiā yǒu bùtóng de kànfǎ.','Về vấn đề này, mọi người có những quan điểm khác nhau.','对于')]}],
 replace:[
  {ctx:'Nêu chủ đề trong câu bình thường',words:'关于 / 对于',level:'partial',explain:'Khi nói về một chủ đề, hai từ đôi khi đổi được. 关于 là chủ đề trung lập; 对于 nhấn vào đối tượng và thái độ của người nói.',before:c('关于这个问题，我们需要再研究。','Guānyú zhège wèntí, wǒmen xūyào zài yánjiū.','Về vấn đề này, chúng ta cần nghiên cứu thêm.','关于'),after:c('对于这个问题，我们需要再研究。','Duìyú zhège wèntí, wǒmen xūyào zài yánjiū.','Đối với vấn đề này, chúng ta cần nghiên cứu thêm.','对于')}],
 nonreplace:[
  {ctx:'Đối tượng cụ thể, "đối với tôi"',kind:'unnatural',bad:c('关于我来说，家庭最重要。','Guānyú wǒ láishuō, jiātíng zuì zhòngyào.','Về tôi mà nói, gia đình quan trọng nhất (không tự nhiên).','关于'),good:c('对于我来说，家庭最重要。','Duìyú wǒ láishuō, jiātíng zuì zhòngyào.','Đối với tôi, gia đình là quan trọng nhất.','对于'),why:'对于…来说 là cụm cố định nêu quan điểm; 关于 không dùng trong cụm này.'},
  {ctx:'Tiêu đề, thông báo',kind:'grammar',bad:c('对于开会的通知','Duìyú kāihuì de tōngzhī','Đối với thông báo về cuộc họp (không dùng làm tiêu đề)','对于'),good:c('关于开会的通知','Guānyú kāihuì de tōngzhī','Thông báo về cuộc họp','关于'),why:'Tiêu đề văn bản thường dùng 关于; 对于 không dùng kiểu này.'}],
 notes:['Chủ đề, nội dung, tiêu đề: 关于. Đối tượng, quan điểm, "đối với ... thì": 对于.']},
{id:'cmp-yiwei-renwei',type:'struct',updated:'2026-12-08',summary:'以为 và 认为: tưởng rằng và cho rằng',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'以为',p:'yǐwéi',vi:'tưởng rằng (nhưng thực tế không phải)',hv:'dĩ vi',form:'以为 + mệnh đề (thường là điều sai)',explain:'Động từ. Diễn đạt điều người ta đã nghĩ, rồi sau đó phát hiện không đúng; thường mang sắc thái bất ngờ.'},
  {w:'认为',p:'rènwéi',vi:'cho rằng; nhận định',hv:'nhận vi',form:'认为 + mệnh đề (ý kiến, nhận định)',explain:'Động từ. Nêu ý kiến hoặc nhận định, không hàm ý đúng hay sai; dùng trong lập luận.'}],
 deep:[
  {core:'Đã nghĩ như vậy, nhưng sự thật khác; thường dùng khi kể lại nhầm lẫn.',pos:'Động từ.',patterns:['以为 + mệnh đề','我以为…，原来…','以为…，其实…'],collocs:['以为是…','我以为你不来了','原来是我以为'],style:'Khẩu ngữ, kể chuyện.',errors:['Dùng 以为 để nêu ý kiến trang trọng, câu nghe như đang kể nhầm lẫn.']},
  {core:'Nêu quan điểm, nhận định của người nói hoặc của một nhóm.',pos:'Động từ.',patterns:['认为…是…','我认为…','人们认为…'],collocs:['认为很重要','认为应该','普遍认为'],style:'Trung tính đến trang trọng; hay dùng trong thảo luận.',errors:['Dùng 认为 để kể về điều đã nghĩ nhầm, sai sắc thái.']}],
 same:['Đều đi với mệnh đề sau.','Đều nói về điều người ta nghĩ.'],
 scenes:[
  {sit:'Kể chuyện hiểu nhầm',cells:[c('我以为你不来了，结果你来了。','Wǒ yǐwéi nǐ bù lái le, jiéguǒ nǐ lái le.','Tôi tưởng bạn không đến, ai ngờ bạn lại đến.','以为'),null]},
  {sit:'Nêu ý kiến cá nhân',cells:[null,c('我认为这个方案可行。','Wǒ rènwéi zhège fāng\'àn kěxíng.','Tôi cho rằng phương án này khả thi.','认为')]},
  {sit:'Lập luận trong thảo luận',cells:[null,c('很多专家认为，这个问题很重要。','Hěn duō zhuānjiā rènwéi, zhège wèntí hěn zhòngyào.','Nhiều chuyên gia cho rằng vấn đề này rất quan trọng.','认为')]},
  {sit:'Tưởng có việc nhưng không phải',cells:[c('我以为今天是星期五，原来是星期六。','Wǒ yǐwéi jīntiān shì xīngqīwǔ, yuánlái shì xīngqīliù.','Tôi tưởng hôm nay là thứ Sáu, hóa ra là thứ Bảy.','以为'),null]}],
 replace:[],
 nonreplace:[
  {ctx:'Kể điều đã nghĩ nhầm',kind:'grammar',bad:c('我认为你不来了，结果你来了。','Wǒ rènwéi nǐ bù lái le, jiéguǒ nǐ lái le.','Tôi cho rằng bạn không đến, kết quả bạn đến (lạc nghĩa).','认为'),good:c('我以为你不来了，结果你来了。','Wǒ yǐwéi nǐ bù lái le, jiéguǒ nǐ lái le.','Tôi tưởng bạn không đến, ai ngờ bạn lại đến.','以为'),why:'认为 là ý kiến; không dùng để kể điều đã sai. Đổi thành 以为 mới đúng nghĩa.'},
  {ctx:'Nêu quan điểm trang trọng',kind:'nuance',bad:c('我以为这个方案可行。','Wǒ yǐwéi zhège fāng\'àn kěxíng.','Tôi tưởng phương án này khả thi (nghe như đoán nhầm).','以为'),good:c('我认为这个方案可行。','Wǒ rènwéi zhège fāng\'àn kěxíng.','Tôi cho rằng phương án này khả thi.','认为'),why:'Nhận định có căn cứ dùng 认为; 以为 gợi ý người nói có thể đang nhầm.'}],
 notes:['Đã nghĩ nhầm, sau đó biết khác: 以为. Nêu ý kiến, nhận định: 认为.']},
{id:'cmp-yibian-youyou',type:'struct',updated:'2026-12-08',summary:'一边……一边…… và 又……又……: vừa … vừa …',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'一边……一边……',p:'yìbiān…yìbiān…',vi:'vừa … vừa … (hai hành động cùng lúc)',hv:'nhất biên · nhất biên',form:'一边 + động từ 1，一边 + động từ 2',explain:'Hai hành động diễn ra cùng lúc. Cả hai vế đều là động từ.'},
  {w:'又……又……',p:'yòu…yòu…',vi:'vừa … vừa … (hai tính chất, trạng thái)',hv:'hựu · hựu',form:'又 + tính từ 1 / động từ 1，又 + tính từ 2 / động từ 2',explain:'Hai tính chất hoặc trạng thái cùng tồn tại. Thường dùng với tính từ hoặc động từ chỉ trạng thái.'}],
 deep:[
  {core:'Hai hành động làm song song.',pos:'Cụm liên từ hai vế.',patterns:['一边…一边…','一边…，一边…'],collocs:['一边吃一边说','一边走一边聊'],style:'Trung tính, khẩu ngữ và văn viết.',errors:['Dùng 一边 với tính từ, như "一边好吃一边便宜", câu sai.']},
  {core:'Hai tính chất cùng tồn tại; thường mô tả sự vật, con người.',pos:'Cụm phó từ hai vế.',patterns:['又…又…','又…又…（形容词）'],collocs:['又好吃又便宜','又大又亮','又累又饿'],style:'Khẩu ngữ, miêu tả.',errors:['Dùng 又…又 với hai hành động song song, cần 一边.']}],
 same:['Đều diễn đạt hai ý cùng xảy ra hoặc cùng tồn tại.','Cả hai đều lặp hai vế cùng cấu trúc.'],
 scenes:[
  {sit:'Hai việc làm cùng lúc',cells:[c('他一边吃饭，一边看电视。','Tā yìbiān chīfàn, yìbiān kàn diànshì.','Anh ấy vừa ăn cơm vừa xem ti vi.','一边'),null]},
  {sit:'Món ăn có hai đặc điểm',cells:[null,c('这家店的菜又好吃又便宜。','Zhè jiā diàn de cài yòu hǎochī yòu piányi.','Món ăn ở quán này vừa ngon vừa rẻ.','又')]},
  {sit:'Đi lại vừa làm việc khác',cells:[c('她一边走路，一边打电话。','Tā yìbiān zǒulù, yìbiān dǎ diànhuà.','Cô ấy vừa đi vừa gọi điện thoại.','一边'),null]},
  {sit:'Mô tả người, vật có hai tính chất',cells:[null,c('房间又大又亮。','Fángjiān yòu dà yòu liàng.','Căn phòng vừa rộng vừa sáng.','又')]}],
 replace:[],
 nonreplace:[
  {ctx:'Hai tính chất không dùng 一边',kind:'grammar',bad:c('这家店的菜一边好吃一边便宜。','Zhè jiā diàn de cài yìbiān hǎochī yìbiān piányi.','Món ăn quán này vừa ngon vừa rẻ (sai cấu trúc).','一边'),good:c('这家店的菜又好吃又便宜。','Zhè jiā diàn de cài yòu hǎochī yòu piányi.','Món ăn ở quán này vừa ngon vừa rẻ.','又'),why:'一边 chỉ hành động song song; tính chất cùng tồn tại dùng 又…又.'},
  {ctx:'Hai hành động song song',kind:'unnatural',bad:c('他又吃饭又看电视。','Tā yòu chīfàn yòu kàn diànshì.','Anh ấy vừa ăn cơm vừa xem ti vi (không tự nhiên).','又'),good:c('他一边吃饭，一边看电视。','Tā yìbiān chīfàn, yìbiān kàn diànshì.','Anh ấy vừa ăn cơm vừa xem ti vi.','一边'),why:'Hai hành động làm cùng lúc dùng 一边…一边; 又…又 thường dành cho tính chất.'}],
 notes:['Hai hành động song song: 一边…一边…. Hai tính chất, trạng thái: 又…又….']},
{id:'cmp-wenrou-wenhe-titie-qinqie-xixin',type:'vocab',updated:'2026-12-08',summary:'Tính cách và cách đối xử: dịu dàng, ôn hòa, chu đáo, thân thiết, cẩn thận',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'温柔',p:'wēnróu',vi:'dịu dàng; nhu mì',hv:'ôn nhu',explain:'Tính từ. Nói về tính cách, giọng nói hoặc cách đối xử mềm mại, nhẹ nhàng. Thường dùng cho người, giọng nói, ánh mắt.'},
{w:'温和',p:'wēnhé',vi:'ôn hòa; điềm đạm',hv:'ôn hòa',explain:'Tính từ. Không gay gắt, không cực đoan. Dùng cho tính cách điềm tĩnh, cách nói ôn tồn, và cả thời tiết, khí hậu, thuốc hay biện pháp nhẹ nhàng.'},
{w:'体贴',p:'tǐtiē',vi:'chu đáo; biết quan tâm',hv:'thể thiếp',explain:'Tính từ hoặc động từ. Tinh ý nhận ra nhu cầu và cảm nhận của người khác rồi quan tâm, chăm sóc. Thường chỉ dùng cho người.'},
{w:'亲切',p:'qīnqiè',vi:'thân thiết; thân thiện',hv:'thân thiết',explain:'Tính từ. Gần gũi, dễ gần, khiến người khác thấy ấm áp. Dùng cho thái độ, nụ cười, giọng nói, cách tiếp đón.'},
{w:'细心',p:'xìxīn',vi:'cẩn thận; tỉ mỉ',hv:'tế tâm',explain:'Tính từ. Chú ý đến chi tiết, ít sơ suất. Dùng cho công việc, học tập, việc chăm sóc.'}
],
deep:[
{core:'Mềm mại, nhẹ nhàng trong tính cách hoặc cách đối xử.',pos:'Tính từ.',patterns:['人 + 很温柔','对…很温柔','温柔的 + 声音 / 眼神'],collocs:['温柔的声音','温柔地对待','温柔体贴'],style:'Dùng nhiều cho người, giọng nói, ánh mắt; mang sắc thái tình cảm.',errors:['Dùng 温柔 cho thời tiết là không tự nhiên; thời tiết dùng 温和.','Nhầm 温柔 với 温和: 温柔 nhấn vào sự mềm mại, 温和 nhấn vào sự không gay gắt.']},
{core:'Không gay gắt, điềm tĩnh, ôn tồn.',pos:'Tính từ.',patterns:['性格 / 态度很温和','天气很温和','温和的 + 方法 / 气候'],collocs:['温和的人','温和地说','温和的气候'],style:'Trung tính; dùng được cho người, khí hậu, biện pháp.',errors:['Dùng 温和 để nói về tình yêu thương sâu đậm là chưa đúng; dùng 温柔 hoặc 体贴.']},
{core:'Tinh ý nhận ra nhu cầu người khác và quan tâm đến họ.',pos:'Tính từ; cũng dùng như động từ (体贴别人).',patterns:['很体贴','体贴 + 人 / 照顾','对…很体贴'],collocs:['体贴入微','体贴的丈夫','体贴别人'],style:'Hay dùng trong quan hệ gia đình, tình cảm, chăm sóc.',errors:['Dùng 体贴 cho đồ vật (这把椅子很体贴) là sai; đồ vật thoải mái dùng 舒服.']},
{core:'Thân thiện, gần gũi, khiến người khác thấy dễ chịu.',pos:'Tính từ.',patterns:['对…很亲切','亲切的 + 微笑 / 态度','亲切地 + 问候'],collocs:['亲切的笑容','亲切感','亲切地问候'],style:'Trung tính; dùng nhiều trong giao tiếp, dịch vụ, khi tiếp xúc với người mới quen.',errors:['Dùng 亲切 để nói việc làm tỉ mỉ là chưa đúng; việc tỉ mỉ dùng 细心.']},
{core:'Cẩn thận, chú ý chi tiết, ít sơ suất.',pos:'Tính từ.',patterns:['做事很细心','细心 + 照顾 / 检查','细心的 + 人'],collocs:['细心观察','细心照顾','细心的人'],style:'Trung tính; dùng nhiều cho công việc, học tập và chăm sóc.',errors:['Nhầm 细心 với 体贴: 细心 nhấn vào chi tiết, 体贴 nhấn vào cảm nhận của người khác.']}
],
same:['Đều là tính từ chỉ phẩm chất tích cực về tính cách hoặc cách đối xử.','Đều có thể dùng để miêu tả một người trong quan hệ với người khác.'],
scenes:[
{sit:'Tính cách của một người',cells:[c('她说话很温柔。','Tā shuōhuà hěn wēnróu.','Cô ấy nói chuyện rất dịu dàng.','温柔'),c('他的性格很温和，从不生气。','Tā de xìnggé hěn wēnhé, cóng bù shēngqì.','Tính cách anh ấy rất ôn hòa, không bao giờ nổi giận.','温和'),c('他很体贴，总是想着别人的感受。','Tā hěn tǐtiē, zǒngshì xiǎngzhe biérén de gǎnshòu.','Anh ấy rất chu đáo, luôn nghĩ đến cảm nhận của người khác.','体贴'),c('老师对学生很亲切。','Lǎoshī duì xuésheng hěn qīnqiè.','Giáo viên rất thân thiết với học sinh.','亲切'),c('她做事很细心。','Tā zuòshì hěn xìxīn.','Cô ấy làm việc rất cẩn thận.','细心')]},
{sit:'Thời tiết, khí hậu',cells:[null,c('今天天气很温和，适合散步。','Jīntiān tiānqì hěn wēnhé, shìhé sànbù.','Hôm nay thời tiết ôn hòa, thích hợp đi dạo.','温和'),null,null,null]},
{sit:'Cách đối xử, chăm sóc người khác',cells:[c('妈妈温柔地抱着孩子。','Māma wēnróu de bàozhe háizi.','Mẹ dịu dàng ôm đứa bé.','温柔'),null,c('他很体贴，每天都帮妻子做饭。','Tā hěn tǐtiē, měitiān dōu bāng qīzi zuòfàn.','Anh ấy rất chu đáo, ngày nào cũng giúp vợ nấu cơm.','体贴'),null,c('他做事很细心，每个步骤都检查。','Tā zuòshì hěn xìxīn, měi ge bùzhòu dōu jiǎnchá.','Anh ấy làm việc rất cẩn thận, kiểm tra từng bước.','细心')]},
{sit:'Thái độ tiếp đón, giao tiếp',cells:[null,null,null,c('店员的态度很亲切。','Diànyuán de tàidu hěn qīnqiè.','Thái độ của nhân viên rất thân thiện.','亲切'),null]}
],
replace:[{ctx:'Miêu tả tính cách hoặc cách đối xử nhẹ nhàng của một người',words:'温柔 / 温和',level:'partial',explain:'Hai từ đổi được cho nhau khi nói về người nhẹ nhàng, nhưng sắc thái khác: 温柔 mềm mại, tình cảm; 温和 điềm đạm, không gay gắt.',before:c('他说话很温柔。','Tā shuōhuà hěn wēnróu.','Anh ấy nói chuyện rất dịu dàng.','温柔'),after:c('他说话很温和。','Tā shuōhuà hěn wēnhé.','Anh ấy nói chuyện rất ôn hòa.','温和')}],
nonreplace:[
{ctx:'Miêu tả đồ vật',kind:'unnatural',bad:c('这把椅子很体贴。','Zhè bǎ yǐzi hěn tǐtiē.','Cái ghế này rất chu đáo.','体贴'),good:c('这把椅子很舒服。','Zhè bǎ yǐzi hěn shūfu.','Cái ghế này rất thoải mái.','舒服'),why:'体贴 chỉ dùng cho người. Đồ vật thoải mái dùng 舒服.'},
{ctx:'Thời tiết và khí hậu',kind:'unnatural',bad:c('今天天气很温柔。','Jīntiān tiānqì hěn wēnróu.','Hôm nay thời tiết rất dịu dàng.','温柔'),good:c('今天天气很温和。','Jīntiān tiānqì hěn wēnhé.','Hôm nay thời tiết rất ôn hòa.','温和'),why:'温柔 không dùng cho khí hậu. Thời tiết không gắt, không lạnh quá dùng 温和.'},
{ctx:'Làm việc cẩn thận hay thân thiện',kind:'nuance',bad:c('他做事很亲切。','Tā zuòshì hěn qīnqiè.','Anh ấy làm việc rất thân thiết.','亲切'),good:c('他做事很细心。','Tā zuòshì hěn xìxīn.','Anh ấy làm việc rất cẩn thận.','细心'),why:'亲切 nói về thái độ thân thiện với người khác, không nói về sự tỉ mỉ trong công việc. Muốn nói làm việc cẩn thận dùng 细心.'}
],
notes:['Nhớ nhanh: 温柔 mềm mại; 温和 ôn hòa; 体贴 tinh ý quan tâm; 亲切 thân thiện; 细心 cẩn thận tỉ mỉ.','温和 dùng được cho thời tiết, thuốc, cách làm; 温柔 và 体贴 thường chỉ dùng cho người.']},
{id:'cmp-mingxian-qingchu-qingxi-xianran-xianzhu',type:'vocab',updated:'2026-12-08',summary:'Mức độ rõ ràng: rõ rệt, rõ ràng, rõ nét, hiển nhiên, đáng kể',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'明显',p:'míngxiǎn',vi:'rõ rệt; dễ nhận thấy',hv:'minh hiển',explain:'Tính từ. Dễ nhận ra bằng quan sát hoặc so sánh. Thường nói về thay đổi, khác biệt, xu hướng.'},
{w:'清楚',p:'qīngchu',vi:'rõ ràng; hiểu rõ',hv:'thanh sở',explain:'Tính từ hoặc động từ (弄清楚). Rõ, không mơ hồ; dùng cho việc nghe, nhìn, hiểu, trình bày thông tin.'},
{w:'清晰',p:'qīngxī',vi:'rõ nét; mạch lạc',hv:'thanh tích',explain:'Tính từ. Rõ về hình ảnh, âm thanh, đường nét, hoặc tư duy, lập luận có trình tự.'},
{w:'显然',p:'xiǎnrán',vi:'hiển nhiên; rõ ràng',hv:'hiển nhiên',explain:'Phó từ. Đưa ra kết luận rõ ràng dựa trên căn cứ, thường đứng trước 是 / 不 / 有 hoặc một nhận định.'},
{w:'显著',p:'xiǎnzhù',vi:'đáng kể; nổi bật',hv:'hiển trứ',explain:'Tính từ, thường dùng trong văn viết để nói về mức độ, kết quả hay hiệu quả đáng chú ý.'}
],
deep:[
{core:'Dễ thấy rõ bằng mắt hoặc qua so sánh.',pos:'Tính từ.',patterns:['很明显','…明显 + 提高 / 下降 / 不同','明显的 + 变化 / 差别'],collocs:['明显的进步','明显的变化','差别很明显'],style:'Trung tính, dùng rất phổ biến.',errors:['Nhầm 明显 với 显然: 明显 nói về điều dễ thấy; 显然 nói về kết luận suy ra từ căn cứ.']},
{core:'Rõ ràng, không mơ hồ; nghe hoặc hiểu rõ.',pos:'Tính từ; động từ (弄清楚, 说清楚).',patterns:['听 / 看得清楚','说清楚 / 讲清楚','弄清楚 / 搞清楚'],collocs:['说清楚','讲清楚','看得清楚'],style:'Khẩu ngữ, tự nhiên cho việc hiểu, nghe, nhìn, trình bày.',errors:['Khi nói về độ mạch lạc của lập luận, 清晰 chính xác hơn 清楚.']},
{core:'Rõ nét về hình ảnh, âm thanh, hoặc mạch lạc về tư duy.',pos:'Tính từ.',patterns:['很清晰','画面 / 声音 / 思路很清晰','清晰的 + 图像 / 表达'],collocs:['清晰的图像','思路清晰','声音清晰'],style:'Thiên về miêu tả hình ảnh, kỹ thuật, tư duy, văn viết.',errors:['Nói 我清晰了这件事 để chỉ việc hiểu rõ là không tự nhiên; dùng 清楚.']},
{core:'Rõ ràng theo suy luận; không cần chứng minh thêm.',pos:'Phó từ.',patterns:['显然 + 是 / 不 / 有…','…，显然…'],collocs:['显然不是','显然有问题'],style:'Trung tính đến hơi trang trọng; dùng để đưa ra kết luận.',errors:['Dùng 显然 để mô tả mức độ (进步很显然) là sai; phải nói 进步很明显.']},
{core:'Đáng kể, khác biệt rõ về mức độ hoặc kết quả.',pos:'Tính từ.',patterns:['效果显著','显著的 + 提高 / 差异','显著提高 / 增加'],collocs:['效果显著','作用显著','显著差异'],style:'Trang trọng, hay gặp trong báo cáo, nghiên cứu, văn viết.',errors:['Dùng 显著 trong khẩu ngữ (他的进步很显著) nghe quá trang trọng; nói 明显 tự nhiên hơn.']}
],
same:['Đều chỉ mức độ rõ ràng, dễ nhận thấy.','明显 và 显著 đều dùng cho thay đổi hoặc kết quả; khác ở mức độ trang trọng.'],
scenes:[
{sit:'Tiến bộ, thay đổi, hiệu quả',cells:[c('他的进步很明显。','Tā de jìnbù hěn míngxiǎn.','Tiến bộ của anh ấy rất rõ rệt.','明显'),null,null,null,c('这次改革效果显著。','Zhè cì gǎigé xiàoguǒ xiǎnzhù.','Đợt cải cách lần này có hiệu quả rõ rệt.','显著')]},
{sit:'Nghe, nhìn, hiểu',cells:[null,c('我听得很清楚，你说吧。','Wǒ tīng de hěn qīngchu, nǐ shuō ba.','Tôi nghe rất rõ, bạn cứ nói đi.','清楚'),c('这张照片很清晰。','Zhè zhāng zhàopiàn hěn qīngxī.','Bức ảnh này rất rõ nét.','清晰'),null,null]},
{sit:'Suy luận, kết luận',cells:[null,null,null,c('他显然没有听懂我的问题。','Tā xiǎnrán méiyǒu tīng dǒng wǒ de wèntí.','Rõ ràng là anh ấy không hiểu câu hỏi của tôi.','显然'),null]},
{sit:'Trình bày, lập luận',cells:[null,c('请把问题讲清楚。','Qǐng bǎ wèntí jiǎng qīngchu.','Xin hãy trình bày rõ vấn đề.','清楚'),c('他的思路很清晰。','Tā de sīlù hěn qīngxī.','Mạch suy nghĩ của anh ấy rất rõ ràng.','清晰'),null,null]}
],
replace:[{ctx:'Miêu tả một thay đổi hoặc khác biệt dễ nhận thấy',words:'明显 / 显著',level:'partial',explain:'Đều dùng được cho thay đổi, nhưng 明显 phổ biến trong giao tiếp; 显著 trang trọng và thường nói về mức độ hoặc hiệu quả.',before:c('价格有明显的变化。','Jiàgé yǒu míngxiǎn de biànhuà.','Giá cả có thay đổi rõ rệt.','明显'),after:c('价格有显著的变化。','Jiàgé yǒu xiǎnzhù de biànhuà.','Giá cả có thay đổi đáng kể.','显著')}],
nonreplace:[
{ctx:'Mô tả mức độ của tiến bộ',kind:'unnatural',bad:c('他的进步很显然。','Tā de jìnbù hěn xiǎnrán.','Tiến bộ của anh ấy rất hiển nhiên.','显然'),good:c('他的进步很明显。','Tā de jìnbù hěn míngxiǎn.','Tiến bộ của anh ấy rất rõ rệt.','明显'),why:'显然 dùng để đưa ra kết luận, không mô tả mức độ như 很明显.'},
{ctx:'Nghe rõ lời nói',kind:'unnatural',bad:c('我听得很清晰。','Wǒ tīng de hěn qīngxī.','Tôi nghe rất rõ nét.','清晰'),good:c('我听得很清楚。','Wǒ tīng de hěn qīngchu.','Tôi nghe rất rõ.','清楚'),why:'清晰 thường dùng cho hình ảnh, âm thanh về chất lượng. Nghe hiểu lời nói dùng 清楚.'},
{ctx:'Giải thích một vấn đề',kind:'context',bad:c('请把问题讲清晰。','Qǐng bǎ wèntí jiǎng qīngxī.','Xin hãy trình bày rõ vấn đề.','清晰'),good:c('请把问题讲清楚。','Qǐng bǎ wèntí jiǎng qīngchu.','Xin hãy trình bày rõ vấn đề.','清楚'),why:'讲清楚 là cụm thông dụng khi giải thích. 讲清晰 nghe không tự nhiên.'}
],
notes:['明显 và 显然 đều nói về điều hiển nhiên, nhưng 明显 nhấn vào điều dễ thấy, 显然 nhấn vào suy luận.']},
{id:'cmp-renxing-xingge-gexing-benxing-renpin',type:'vocab',updated:'2026-12-08',summary:'Bản tính con người, tính cách, cá tính, bản chất và phẩm chất',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'人性',p:'rénxìng',vi:'nhân tính; bản tính con người',hv:'nhân tính',explain:'Danh từ. Nói chung về bản tính con người, không dùng để đánh giá một cá nhân cụ thể.'},
{w:'性格',p:'xìnggé',vi:'tính cách',hv:'tính cách',explain:'Danh từ. Đặc điểm tâm lý tương đối ổn định của một người.'},
{w:'个性',p:'gèxìng',vi:'cá tính; nét riêng',hv:'cá tính',explain:'Danh từ. Nét riêng nổi bật, khác với người khác; có thể dùng như tính cách độc đáo.'},
{w:'本性',p:'běnxìng',vi:'bản tính vốn có; bản chất',hv:'bổn tính',explain:'Danh từ. Bản chất tự nhiên vốn có của một người hay sự vật.'},
{w:'人品',p:'rénpǐn',vi:'phẩm chất; nhân cách',hv:'nhân phẩm',explain:'Danh từ. Phẩm chất đạo đức, tư cách của một cá nhân.'}
],
deep:[
{core:'Bản tính chung của con người, như lòng thương, ích kỷ, tham lam.',pos:'Danh từ.',patterns:['研究 / 探讨人性','反映人性','人性的 + 弱点 / 复杂'],collocs:['人性的弱点','人性的复杂','人性光辉'],style:'Dùng trong văn học, triết học, bình luận xã hội.',errors:['Nói 他的人性很好 để khen một người là không đúng; khen phẩm chất cá nhân dùng 人品.']},
{core:'Tính cách của một người được hình thành và tương đối ổn định.',pos:'Danh từ.',patterns:['性格 + 很 + 形容词','性格 + 外向 / 内向','性格 + 开朗 / 安静'],collocs:['性格开朗','性格内向','性格特点'],style:'Trung tính; dùng rất phổ biến trong đời sống.',errors:['Nhầm 性格 với 人品: 性格 là đặc điểm tính cách, không đánh giá đạo đức.']},
{core:'Nét riêng nổi bật, làm người này khác người kia.',pos:'Danh từ.',patterns:['有个性','个性 + 鲜明 / 独特','尊重个性'],collocs:['有个性','个性鲜明','个性化'],style:'Hay dùng khi khen người có phong cách riêng, cá tính mạnh.',errors:['Nói 他个性很好 khi muốn khen phẩm chất đạo đức là không đúng; dùng 人品.']},
{core:'Bản chất tự nhiên, vốn có từ trước.',pos:'Danh từ.',patterns:['…是他的本性','本性 + 难移','露出本性'],collocs:['本性难移','露出本性','善良的本性'],style:'Hơi trang trọng, dùng khi nói về bản chất sâu bên trong.',errors:['Dùng 本性 cho cả nhóm người đông (人类的本性) được, nhưng với một người thì nhấn mạnh bản chất vốn có.']},
{core:'Phẩm chất đạo đức, nhân cách, tư cách làm người.',pos:'Danh từ.',patterns:['人品 + 好 / 差','相信 / 看重 + 人品','人品 + 端正'],collocs:['人品端正','人品好','看重人品'],style:'Trung tính; dùng khi đánh giá phẩm chất, nhân cách.',errors:['Dùng 人品 để nói về tính cách vui vẻ hay trầm lặng là không đúng; đó là 性格.']}
],
same:['Đều là danh từ nói về phẩm chất, đặc điểm của con người.','Trừ 人性 (nói chung), các từ còn lại đều có thể dùng cho một người cụ thể.'],
scenes:[
{sit:'Bản tính con người nói chung',cells:[c('这部电影探讨了人性的复杂。','Zhè bù diànyǐng tàntǎo le rénxìng de fùzá.','Bộ phim này khám phá sự phức tạp của nhân tính.','人性'),null,null,null,null]},
{sit:'Tính cách của một người',cells:[null,c('他的性格比较安静。','Tā de xìnggé bǐjiào ānjìng.','Tính cách anh ấy khá trầm lặng.','性格'),null,null,null]},
{sit:'Cá tính, nét riêng',cells:[null,null,c('她很有个性，穿衣风格很独特。','Tā hěn yǒu gèxìng, chuān yī fēnggé hěn dútè.','Cô ấy rất có cá tính, phong cách ăn mặc độc đáo.','个性'),null,null]},
{sit:'Bản chất vốn có',cells:[null,null,null,c('善良是他的本性。','Shànliáng shì tā de běnxìng.','Lương thiện là bản tính vốn có của anh ấy.','本性'),null]},
{sit:'Đánh giá đạo đức cá nhân',cells:[null,null,null,null,c('我相信他的人品。','Wǒ xiāngxìn tā de rénpǐn.','Tôi tin vào phẩm chất con người anh ấy.','人品')]}
],
replace:[{ctx:'Nói về nét nổi bật của một người',words:'性格 / 个性',level:'partial',explain:'Trong một số câu hai từ đổi được. 个性 nhấn vào nét riêng nổi bật; 性格 là tính cách ổn định nói chung. 有个性 tự nhiên hơn 有性格.',before:c('他很有个性。','Tā hěn yǒu gèxìng.','Anh ấy rất có cá tính.','个性'),after:c('他很有性格。','Tā hěn yǒu xìnggé.','Anh ấy rất có tính cách.','性格')}],
nonreplace:[
{ctx:'Đánh giá phẩm chất của một cá nhân',kind:'unnatural',bad:c('他的人性很好。','Tā de rénxìng hěn hǎo.','Nhân tính của anh ấy rất tốt.','人性'),good:c('他的人品很好。','Tā de rénpǐn hěn hǎo.','Phẩm chất của anh ấy rất tốt.','人品'),why:'人性 nói về bản tính chung của con người, không dùng để khen một cá nhân. Khen phẩm chất cá nhân dùng 人品.'},
{ctx:'Bản chất vốn có của một người',kind:'nuance',bad:c('善良是他的人性。','Shànliáng shì tā de rénxìng.','Lương thiện là nhân tính của anh ấy.','人性'),good:c('善良是他的本性。','Shànliáng shì tā de běnxìng.','Lương thiện là bản tính vốn có của anh ấy.','本性'),why:'人性 chỉ bản tính chung của loài người; để nói bản tính của một người dùng 本性.'}
],
notes:['Nhớ nhanh: 人性 nói chung; 人品 đánh giá đạo đức; 性格 và 个性 nói về một người; 本性 là bản chất vốn có.']},
{id:'cmp-jiating-jiaren-jiazu-qinren-jia',type:'vocab',updated:'2026-12-08',summary:'Gia đình, người nhà, dòng họ, người thân, nhà',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'家庭',p:'jiātíng',vi:'gia đình (đơn vị sinh hoạt)',hv:'gia đình',explain:'Danh từ. Gia đình như một đơn vị sinh hoạt hoặc xã hội; nói về cấu trúc, mô hình, bối cảnh của gia đình.'},
{w:'家人',p:'jiārén',vi:'người nhà',hv:'gia nhân',explain:'Danh từ. Những người trong nhà, thành viên cùng sống hoặc rất thân thiết.'},
{w:'家族',p:'jiāzú',vi:'gia tộc; dòng họ',hv:'gia tộc',explain:'Danh từ. Dòng họ, gia tộc, gồm nhiều thế hệ và nhiều nhánh.'},
{w:'亲人',p:'qīnrén',vi:'người thân',hv:'thân nhân',explain:'Danh từ. Người thân, nhấn vào quan hệ huyết thống hoặc tình cảm gần gũi; có thể gồm người không sống chung.'},
{w:'家',p:'jiā',vi:'nhà; gia đình',hv:'gia',explain:'Danh từ. Nhà, nơi ở, cũng chỉ mái ấm hoặc gia đình. Dùng linh hoạt trong nhiều cụm từ.'}
],
deep:[
{core:'Gia đình như một đơn vị.',pos:'Danh từ.',patterns:['每个家庭 + 都…','组成家庭','家庭 + 成员 / 背景'],collocs:['家庭成员','家庭背景','幸福的家庭'],style:'Trung tính, dùng trong văn bản xã hội và đời sống.',errors:['Nói 家庭 để chỉ nhà ở (我想回家庭) là sai; dùng 家.']},
{core:'Những người cùng sinh hoạt trong nhà.',pos:'Danh từ.',patterns:['和 + 家人 + 一起…','家人 + 的 + 关心'],collocs:['家人朋友','全家人','家人团聚'],style:'Thân mật, dùng nhiều trong giao tiếp.',errors:['Dùng 家人 cho cả một dòng họ rộng (这个家人有很长的历史) là sai; dùng 家族.']},
{core:'Dòng họ, gia tộc, nhiều thế hệ.',pos:'Danh từ.',patterns:['家族 + 历史 / 企业 / 成员','家族 + 传统'],collocs:['家族史','家族企业','大家族'],style:'Trung tính đến hơi trang trọng; hay dùng khi nói về lịch sử, truyền thống.',errors:['Nói 家族 cho người trong nhà đơn lẻ là không tự nhiên; dùng 家人.']},
{core:'Người thân, có thể không sống chung nhưng gần gũi.',pos:'Danh từ.',patterns:['想念 / 思念 + 亲人','见 / 找 + 亲人'],collocs:['亲人团聚','失去亲人','思念亲人'],style:'Giàu tình cảm, dùng khi nói về nỗi nhớ, sự đoàn tụ.',errors:['Dùng 亲人 cho người sống cùng nhà hằng ngày thì nghe xa cách; dùng 家人.']},
{core:'Nhà, nơi ở, mái ấm.',pos:'Danh từ; trong một số cụm còn là lượng từ hoặc hậu tố (专家, 作家).',patterns:['回家','在家','家 + 里'],collocs:['回家','在家','家里'],style:'Rất thông dụng trong khẩu ngữ.',errors:['Dùng 家 để nói về cấu trúc gia đình (家的结构) là không tự nhiên; dùng 家庭.']}
],
same:['Đều liên quan đến gia đình, nhưng phạm vi và góc nhìn khác nhau.','家人 và 亲人 đều chỉ người thân; khác ở việc có sống chung hay không.'],
scenes:[
{sit:'Một đơn vị gia đình',cells:[c('每个家庭都有自己的生活方式。','Měi ge jiātíng dōu yǒu zìjǐ de shēnghuó fāngshì.','Mỗi gia đình đều có cách sống riêng.','家庭'),null,null,null,null]},
{sit:'Sinh hoạt cùng người thân trong nhà',cells:[null,c('我想和家人一起吃饭。','Wǒ xiǎng hé jiārén yìqǐ chīfàn.','Tôi muốn ăn cơm cùng người nhà.','家人'),null,null,null]},
{sit:'Lịch sử dòng họ',cells:[null,null,c('这个家族有很长的历史。','Zhège jiāzú yǒu hěn cháng de lìshǐ.','Gia tộc này có lịch sử lâu đời.','家族'),null,null]},
{sit:'Nhớ người thân ở xa',cells:[null,null,null,c('她很想念自己的亲人。','Tā hěn xiǎngniàn zìjǐ de qīnrén.','Cô ấy rất nhớ người thân.','亲人'),null]},
{sit:'Về nhà',cells:[null,null,null,null,c('我想回家。','Wǒ xiǎng huí jiā.','Tôi muốn về nhà.','家')]}
],
replace:[{ctx:'Nói về người thân trong gia đình',words:'家人 / 亲人',level:'partial',explain:'Người thân ở xa đổi được cho nhau. Với người sống cùng nhà, 家人 tự nhiên hơn.',before:c('我想念我的家人。','Wǒ xiǎngniàn wǒ de jiārén.','Tôi nhớ người nhà của mình.','家人'),after:c('我想念我的亲人。','Wǒ xiǎngniàn wǒ de qīnrén.','Tôi nhớ người thân của mình.','亲人')}],
nonreplace:[
{ctx:'Lịch sử dòng họ',kind:'unnatural',bad:c('这个家人有很长的历史。','Zhège jiārén yǒu hěn cháng de lìshǐ.','Gia tộc này có lịch sử lâu đời.','家人'),good:c('这个家族有很长的历史。','Zhège jiāzú yǒu hěn cháng de lìshǐ.','Gia tộc này có lịch sử lâu đời.','家族'),why:'家人 chỉ các thành viên trong nhà. Lịch sử dòng họ dùng 家族.'},
{ctx:'Chỉ nơi ở',kind:'unnatural',bad:c('我想回家庭。','Wǒ xiǎng huí jiātíng.','Tôi muốn về gia đình.','家庭'),good:c('我想回家。','Wǒ xiǎng huí jiā.','Tôi muốn về nhà.','家'),why:'家庭 là đơn vị gia đình, không dùng để chỉ nơi ở. Về nhà dùng 回家.'}
],
notes:['Nhớ nhanh: 家 là nhà; 家庭 là đơn vị gia đình; 家人 là người trong nhà; 家族 là dòng họ; 亲人 là người thân.']},
{id:'cmp-yi-ye',type:'struct',updated:'2026-12-08',summary:'亦 và 也: cùng nghĩa “cũng”; 亦 văn viết, 也 trung tính',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'亦',p:'yì',vi:'cũng (văn viết)',hv:'diệc',form:'亦 + 动词 / 亦 + 可 / 亦 + 是',explain:'Phó từ, trang trọng, văn viết, nghĩa “cũng”. Thường gặp trong văn bản, thành ngữ.'},
{w:'也',p:'yě',vi:'cũng',hv:'dã',form:'也 + 动词 / 也 + 是…',explain:'Phó từ thông dụng trong khẩu ngữ và văn viết hiện đại, nghĩa “cũng”.'}
],
deep:[
{core:'Chỉ sự tương tự “cũng” với trang trọng.',pos:'Phó từ.',patterns:['亦 + 动词','亦 + 可 + 动词','亦 + 是'],collocs:['亦可','亦是','亦然'],style:'Văn viết, văn bản trang trọng.',errors:['Dùng 亦 trong câu hội thoại thường ngày nghe cứng.']},
{core:'Chỉ sự tương tự “cũng”, dùng rộng.',pos:'Phó từ.',patterns:['也 + 动词','也 + 是…','也 + 可以'],collocs:['也是','也可以','也就是说'],style:'Trung tính, thông dụng nhất.',errors:['Nhầm 也 với 还 khi nói “thêm nữa”: 也 là “cũng”, 还 là “vẫn/còn”.']}
],
same:['Cả hai đều mang nghĩa “cũng”.','Trong câu thông thường, 亦 và 也 đổi được cho nhau mà nghĩa không đổi.'],
scenes:[
{sit:'Đồng ý với ý kiến',cells:[c('他亦同意这个决定。','Tā yì tóngyì zhège juédìng.','Anh ấy cũng đồng ý với quyết định này.','亦'),c('他也同意这个决定。','Tā yě tóngyì zhège juédìng.','Anh ấy cũng đồng ý với quyết định này.','也')]},
{sit:'Cụm cố định',cells:[null,c('也就是说，我们要早点出发。','Yě jiùshì shuō, wǒmen yào zǎo diǎn chūfā.','Tức là, chúng ta phải xuất phát sớm.','也')]},
{sit:'Văn viết gợi ý',cells:[c('亦可参考附录。','Yì kě cānkǎo fùlù.','Cũng có thể tham khảo phụ lục.','亦'),c('也可以参考附录。','Yě kěyǐ cānkǎo fùlù.','Cũng có thể tham khảo phụ lục.','也')]}
],
replace:[{ctx:'Nói “cũng” trong câu khẳng định thông thường',words:'亦 / 也',level:'full',explain:'Trong câu thông thường, 亦 và 也 đổi được cho nhau mà nghĩa không đổi. Khác biệt chỉ ở sắc thái: 亦 văn viết, 也 trung tính.',before:c('他亦同意这个决定。','Tā yì tóngyì zhège juédìng.','Anh ấy cũng đồng ý với quyết định này.','亦'),after:c('他也同意这个决定。','Tā yě tóngyì zhège juédìng.','Anh ấy cũng đồng ý với quyết định này.','也')}],
nonreplace:[
{ctx:'Cụm cố định 也就是说 (tức là)',kind:'grammar',bad:c('亦就是说，我们要早点出发。','Yì jiùshì shuō, wǒmen yào zǎo diǎn chūfā.','Tức là, chúng ta phải xuất phát sớm.','亦'),good:c('也就是说，我们要早点出发。','Yě jiùshì shuō, wǒmen yào zǎo diǎn chūfā.','Tức là, chúng ta phải xuất phát sớm.','也'),why:'也就是说 là cụm cố định; 亦就是说 không dùng.'},
{ctx:'Lời nói thường ngày',kind:'unnatural',bad:c('我亦不知道。','Wǒ yì bù zhīdào.','Tôi cũng không biết.','亦'),good:c('我也不知道。','Wǒ yě bù zhīdào.','Tôi cũng không biết.','也'),why:'亦 nghe trang trọng trong câu hội thoại thường ngày; dùng 也 tự nhiên hơn.'}
],
notes:['Khác biệt là sắc thái, không phải nghĩa: 亦 văn viết, 也 dùng khắp nơi.']},
{id:'cmp-zhi-de-dinh-ngu',type:'struct',updated:'2026-12-08',summary:'之 và 的: đánh dấu định ngữ; 之 trang trọng, và một số cụm cố định chỉ dùng 之',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'之',p:'zhī',vi:'của (văn viết)',hv:'chi',form:'A 之 B',explain:'Trợ từ kết cấu, trang trọng, văn viết. Cũng xuất hiện trong các cụm cố định như 之前, 之后, 之一.'},
{w:'的',p:'de',vi:'của',hv:'đích',form:'A 的 B',explain:'Trợ từ kết cấu thông dụng nhất trong tiếng Trung hiện đại.'}
],
deep:[
{core:'Nối định ngữ với danh từ trong văn viết trang trọng.',pos:'Trợ từ kết cấu.',patterns:['…之 + 名词','…之一','…之前 / 之后'],collocs:['成功之路','三天之后','之一'],style:'Văn viết, văn chương, thành ngữ, tiêu đề.',errors:['Dùng 之 trong văn nói thường ngày nghe gượng; nên dùng 的.']},
{core:'Nối định ngữ với danh từ trong mọi phong cách.',pos:'Trợ từ kết cấu.',patterns:['…的 + 名词','我的 + 名词','…的 + 时候'],collocs:['我的书','成功的道路'],style:'Thông dụng nhất, dùng được trong mọi ngữ cảnh.',errors:['Dùng 的 trong cụm cố định 之后 (三天的后) là sai; cụm này phải dùng 之.']}
],
same:['Cả hai đều đánh dấu quan hệ định ngữ giữa hai thành phần.','Trong câu văn viết, 之 và 的 đổi được cho nhau.'],
scenes:[
{sit:'Tiêu đề, văn viết',cells:[c('成功之路并不平坦。','Chénggōng zhī lù bìng bù píngtǎn.','Con đường thành công không bằng phẳng.','之'),c('成功的道路并不平坦。','Chénggōng de dàolù bìng bù píngtǎn.','Con đường thành công không bằng phẳng.','的')]},
{sit:'Cụm cố định chỉ thời gian',cells:[c('三天之后我会回来。','Sān tiān zhī hòu wǒ huì huílái.','Ba ngày sau tôi sẽ quay lại.','之'),null]},
{sit:'Khẩu ngữ',cells:[null,c('这是我的书。','Zhè shì wǒ de shū.','Đây là sách của tôi.','的')]}
],
replace:[{ctx:'Định ngữ trước danh từ trong văn viết',words:'之 / 的',level:'partial',explain:'Trong câu văn viết, hai từ đổi được. 之 mang sắc thái văn viết; 的 là cách thông dụng. Trong thành ngữ và cụm cố định thì không đổi.',before:c('成功之路并不平坦。','Chénggōng zhī lù bìng bù píngtǎn.','Con đường thành công không bằng phẳng.','之'),after:c('成功的道路并不平坦。','Chénggōng de dàolù bìng bù píngtǎn.','Con đường thành công không bằng phẳng.','的')}],
nonreplace:[
{ctx:'Cụm cố định 之后 chỉ thời gian',kind:'grammar',bad:c('三天的后我会回来。','Sān tiān de hòu wǒ huì huílái.','Ba ngày sau tôi sẽ quay lại.','的'),good:c('三天之后我会回来。','Sān tiān zhī hòu wǒ huì huílái.','Ba ngày sau tôi sẽ quay lại.','之'),why:'之后 là cụm cố định. 的后 không dùng được.'},
{ctx:'Đại từ nhân xưng',kind:'unnatural',bad:c('我之书在桌子上。','Wǒ zhī shū zài zhuōzi shàng.','Sách của tôi ở trên bàn.','之'),good:c('我的书在桌子上。','Wǒ de shū zài zhuōzi shàng.','Sách của tôi ở trên bàn.','的'),why:'之 sau đại từ nhân xưng trong câu thường ngày nghe rất gượng; dùng 的.'}
],
notes:['之 đứng trong 之前, 之后, 之一, 之所以 là cụm cố định, không thay bằng 的.']},
{id:'cmp-wei-meiyou',type:'struct',updated:'2026-12-08',summary:'未 và 没有: phủ định chưa xảy ra; 未 trang trọng, có các cụm cố định riêng',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'未',p:'wèi',vi:'chưa (văn viết)',hv:'vị',form:'未 + 动词 / 尚未 + 动词',explain:'Phó từ phủ định, trang trọng, văn viết. Thường gặp trong thành ngữ và cụm như 未来, 未必, 未经.'},
{w:'没有',p:'méiyǒu',vi:'chưa; không có',hv:'một hữu',form:'没(有) + 动词 / 没(有) + 名词',explain:'Phủ định khẩu ngữ, dùng phổ biến cho việc chưa xảy ra và cho sự không có, không sở hữu.'}
],
deep:[
{core:'Phủ định việc chưa xảy ra, trang trọng.',pos:'Phó từ phủ định.',patterns:['尚未 + 动词','未 + 动词','未 + 能 / 必 / 经'],collocs:['尚未完成','未来','未必'],style:'Trang trọng, văn viết, thông báo.',errors:['Dùng 未 để nói về việc sở hữu (我未钱) là sai; sở hữu dùng 没有.']},
{core:'Phủ định việc chưa xảy ra hoặc không có.',pos:'Phó từ phủ định; động từ (没有 + 名词).',patterns:['还没有 + 动词','没有 + 名词','没有 + 动词 + 过'],collocs:['还没有吃','没有钱','没有时间'],style:'Khẩu ngữ, thông dụng.',errors:['Dùng 没有 trong cụm 未必 (没有必会) là không tự nhiên.']}
],
same:['Đều phủ định việc chưa xảy ra trong một số câu.','Với câu “chưa hoàn thành”, 未 và 没有 đổi được cho nhau.'],
scenes:[
{sit:'Việc chưa hoàn thành',cells:[c('任务尚未完成。','Rènwu shàng wèi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','未'),c('任务还没有完成。','Rènwu hái méiyǒu wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','没有')]},
{sit:'Từ ghép cố định',cells:[c('未来的生活充满希望。','Wèilái de shēnghuó chōngmǎn xīwàng.','Cuộc sống tương lai tràn đầy hy vọng.','未'),null]},
{sit:'Khẩu ngữ hằng ngày',cells:[null,c('我还没有吃饭。','Wǒ hái méiyǒu chīfàn.','Tôi vẫn chưa ăn cơm.','没有')]}
],
replace:[{ctx:'Việc chưa hoàn thành, nói trong câu thông thường',words:'未 / 没有',level:'partial',explain:'Trong câu “chưa hoàn thành”, 未 có thể đổi thành 没有. Không đổi được trong các cụm cố định như 未来, 未必.',before:c('任务尚未完成。','Rènwu shàng wèi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','未'),after:c('任务还没有完成。','Rènwu hái méiyǒu wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','没有')}],
nonreplace:[
{ctx:'Cụm 未必 (chưa chắc)',kind:'grammar',bad:c('他没有必会来。','Tā méiyǒu bì huì lái.','Anh ấy không chắc sẽ đến.','没有'),good:c('他未必会来。','Tā wèibì huì lái.','Anh ấy chưa chắc sẽ đến.','未'),why:'未必 là cụm cố định (chưa chắc). 没有必 không phải cách nói tự nhiên.'},
{ctx:'Sở hữu hoặc có / không có',kind:'grammar',bad:c('我未钱。','Wǒ wèi qián.','Tôi chưa tiền.','未'),good:c('我没有钱。','Wǒ méiyǒu qián.','Tôi không có tiền.','没有'),why:'未 không dùng cho việc “không có”. Dùng 没有.'}
],
notes:['Nhớ nhanh: 未 văn viết và cụm cố định (未来, 未必); 没有 khẩu ngữ và dùng cho sở hữu.']},
{id:'cmp-jin-zhi',type:'struct',updated:'2026-12-08',summary:'仅 và 只: “chỉ”; 仅 trang trọng, 只 dùng rộng hơn trong khẩu ngữ',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'仅',p:'jǐn',vi:'chỉ (trang trọng)',hv:'cận',form:'仅 + 限 / 有 / 是 + …',explain:'Phó từ, trang trọng, văn viết. Thường đi với 限, 有, 是 để nói phạm vi hẹp.'},
{w:'只',p:'zhǐ',vi:'chỉ',hv:'chỉ',form:'只 + 有 / 是 / 要…就…',explain:'Phó từ thông dụng trong khẩu ngữ và văn viết. Dùng rộng hơn 仅, gồm cả 只是 và 只要…就….'}
],
deep:[
{core:'Giới hạn phạm vi trong văn trang trọng.',pos:'Phó từ.',patterns:['仅限 + 对象','仅有 + 名词','仅是 + …'],collocs:['仅限会员','仅有','仅供参考'],style:'Trang trọng, thông báo, quy định.',errors:['Dùng 仅 trong cấu trúc 只要…就… (仅要努力) là sai.']},
{core:'Giới hạn phạm vi, dùng được cả khẩu ngữ.',pos:'Phó từ.',patterns:['只是 + …','只要…就…','只有…才…'],collocs:['只是','只要','只有'],style:'Thông dụng; dùng được trong mọi phong cách.',errors:['Dùng 只 trong văn bản quy định vẫn đúng, nhưng sắc thái ít trang trọng hơn 仅.']}
],
same:['Đều có nghĩa “chỉ”, giới hạn phạm vi.','Trong câu quy định, 仅 và 只 đổi được cho nhau.'],
scenes:[
{sit:'Thông báo, quy định',cells:[c('本次活动仅限会员参加。','Běn cì huódòng jǐn xiàn huìyuán cānjiā.','Hoạt động lần này chỉ dành cho hội viên.','仅'),c('这次活动只允许会员参加。','Zhè cì huódòng zhǐ yǔnxǔ huìyuán cānjiā.','Hoạt động lần này chỉ cho phép hội viên tham gia.','只')]},
{sit:'Khẩu ngữ thường ngày',cells:[null,c('我只是随便看看。','Wǒ zhǐshì suíbiàn kànkan.','Tôi chỉ xem qua thôi.','只')]},
{sit:'Điều kiện',cells:[null,c('只要努力，就能进步。','Zhǐyào nǔlì, jiù néng jìnbù.','Chỉ cần cố gắng là có thể tiến bộ.','只')]}
],
replace:[{ctx:'Giới hạn phạm vi trong câu quy định',words:'仅 / 只',level:'partial',explain:'Trong câu quy định, hai từ đổi được. 只 dùng được rộng hơn (只是, 只要…就…); 仅 chủ yếu đi với 限, 有, 是 và trong văn trang trọng.',before:c('本次活动仅限会员参加。','Běn cì huódòng jǐn xiàn huìyuán cānjiā.','Hoạt động lần này chỉ dành cho hội viên.','仅'),after:c('本次活动只限会员参加。','Běn cì huódòng zhǐ xiàn huìyuán cānjiā.','Hoạt động lần này chỉ dành cho hội viên.','只')}],
nonreplace:[
{ctx:'Cấu trúc 只要…就…',kind:'grammar',bad:c('仅要努力，就能进步。','Jǐn yào nǔlì, jiù néng jìnbù.','Chỉ cần cố gắng là có thể tiến bộ.','仅'),good:c('只要努力，就能进步。','Zhǐyào nǔlì, jiù néng jìnbù.','Chỉ cần cố gắng là có thể tiến bộ.','只'),why:'只要…就… là cấu trúc cố định; 仅要 không dùng.'},
{ctx:'Khẩu ngữ hội thoại',kind:'unnatural',bad:c('我仅是随便看看。','Wǒ jǐn shì suíbiàn kànkan.','Tôi chỉ xem qua thôi.','仅'),good:c('我只是随便看看。','Wǒ zhǐshì suíbiàn kànkan.','Tôi chỉ xem qua thôi.','只'),why:'仅是 nghe trang trọng, không hợp với lời nói thường ngày. 只是 tự nhiên hơn.'}
],
notes:['Nhớ nhanh: 只 dùng được trong mọi ngữ cảnh; 仅 trang trọng, hay đi với 限.']},
{id:'cmp-yu-he-ji-yiji',type:'struct',updated:'2026-12-08',summary:'与, 和, 及, 以及: liên từ nối danh từ, khác mức độ trang trọng và vị trí',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'与',p:'yǔ',vi:'và; với (trang trọng)',hv:'dữ',form:'A 与 B',explain:'Liên từ nối danh từ, trang trọng, văn viết. Có cách dùng riêng như 与此同时, 参与.'},
{w:'和',p:'hé',vi:'và; với',hv:'hòa',form:'A 和 B',explain:'Liên từ nối danh từ thông dụng nhất trong khẩu ngữ và văn viết.'},
{w:'及',p:'jí',vi:'và; cùng với (văn viết)',hv:'cập',form:'A 及 B',explain:'Liên từ nối danh từ, trang trọng, thường dùng trong danh sách và văn bản chính thức.'},
{w:'以及',p:'yǐjí',vi:'cùng với; và cả',hv:'dĩ cập',form:'A、B 以及 C',explain:'Thường dùng ở cuối danh sách để thêm thành phần cuối. Không thay được 与 trong mọi câu.'}
],
deep:[
{core:'Nối hai danh từ theo kiểu trang trọng.',pos:'Liên từ; động từ (参与); cụm 与此同时.',patterns:['A 与 B','与此同时','参与 + 活动'],collocs:['与会','与此同时','参与'],style:'Trang trọng; văn viết, báo cáo.',errors:['Dùng 与 trong khẩu ngữ đời thường nghe gượng.']},
{core:'Nối hai danh từ, dùng rộng nhất.',pos:'Liên từ.',patterns:['A 和 B','A 和 B 都…'],collocs:['我和你','爸爸和妈妈','和平'],style:'Trung tính, thông dụng.',errors:['Dùng 和 trong cụm cố định 与此同时 (和此同时) là sai.']},
{core:'Nối danh từ trong văn bản chính thức hoặc danh sách.',pos:'Liên từ.',patterns:['A 及 B','学生及老师','…及其…'],collocs:['学生及老师','及时','及其'],style:'Trang trọng, ngắn gọn; thường gặp trong văn bản hành chính.',errors:['Dùng 及 trong câu thường ngày như 我及他是朋友 nghe gượng; dùng 和.']},
{core:'Nối thành phần cuối trong danh sách.',pos:'Liên từ.',patterns:['A、B 以及 C','…以及其他…'],collocs:['以及其他','以及'],style:'Trung tính đến trang trọng; hay dùng để kết thúc danh sách.',errors:['Dùng 以及 cho hai thành phần đơn giản (我以及你) nghe thừa; dùng 和.']}
],
same:['Cả bốn đều nối danh từ hoặc cụm danh từ với nghĩa “và”.','Trong câu đơn giản, 与, 和, 及 có thể đổi cho nhau.'],
scenes:[
{sit:'Nối hai người hoặc sự vật',cells:[c('我与他是多年的朋友。','Wǒ yǔ tā shì duōnián de péngyou.','Tôi và anh ấy là bạn nhiều năm.','与'),c('我和他是多年的朋友。','Wǒ hé tā shì duōnián de péngyou.','Tôi và anh ấy là bạn nhiều năm.','和'),null,null]},
{sit:'Liệt kê trong văn bản',cells:[null,null,c('学生及老师都参加了。','Xuésheng jí lǎoshī dōu cānjiā le.','Học sinh và giáo viên đều tham gia.','及'),null]},
{sit:'Thêm thành phần cuối danh sách',cells:[null,null,null,c('书籍、文具以及其他用品。','Shūjí, wénjù yǐjí qítā yòngpǐn.','Sách vở, văn phòng phẩm và các đồ dùng khác.','以及')]}
],
replace:[{ctx:'Nối hai danh từ trong câu đơn giản',words:'与 / 和',level:'partial',explain:'Trong câu đơn giản hai từ đổi được. 与 trang trọng; 和 tự nhiên trong khẩu ngữ. 与此同时 và 参与 không đổi được.',before:c('我与他是多年的朋友。','Wǒ yǔ tā shì duōnián de péngyou.','Tôi và anh ấy là bạn nhiều năm.','与'),after:c('我和他是多年的朋友。','Wǒ hé tā shì duōnián de péngyou.','Tôi và anh ấy là bạn nhiều năm.','和')}],
nonreplace:[
{ctx:'Cụm cố định 与此同时',kind:'grammar',bad:c('和此同时，我们开始行动。','Hé cǐ tóngshí, wǒmen kāishǐ xíngdòng.','Cùng lúc đó, chúng tôi bắt đầu hành động.','和'),good:c('与此同时，我们开始行动。','Yǔ cǐ tóngshí, wǒmen kāishǐ xíngdòng.','Đồng thời với đó, chúng tôi bắt đầu hành động.','与'),why:'与此同时 là cụm cố định; 和 không dùng ở vị trí này.'},
{ctx:'Câu thường ngày',kind:'unnatural',bad:c('我及他是朋友。','Wǒ jí tā shì péngyou.','Tôi và anh ấy là bạn.','及'),good:c('我和他是朋友。','Wǒ hé tā shì péngyou.','Tôi và anh ấy là bạn.','和'),why:'及 mang sắc thái văn viết; trong câu thường ngày nghe gượng. Dùng 和 tự nhiên hơn.'}
],
notes:['Mức trang trọng: 与 cao nhất, rồi đến 及; 和 là dạng thông dụng; 以及 dùng để kết thúc danh sách.']},
{id:'cmp-ci-zhe',type:'struct',updated:'2026-12-08',summary:'此 và 这: chỉ định; 此 trang trọng và có các cụm cố định như 此时, 因此',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'此',p:'cǐ',vi:'này (văn viết)',hv:'thử',form:'此 + 名词 / 此 + 时 / 外 / 次',explain:'Đại từ chỉ định, trang trọng, văn viết. Thường gặp trong 此时, 此外, 此次, 因此.'},
{w:'这',p:'zhè',vi:'này; đây',hv:'giá',form:'这 + 量词 + 名词',explain:'Đại từ chỉ định thông dụng trong khẩu ngữ và văn viết.'}
],
deep:[
{core:'Chỉ định trong văn viết trang trọng.',pos:'Đại từ chỉ định.',patterns:['此 + 名词','此时 / 此外 / 此次','因此'],collocs:['此时','此外','因此'],style:'Trang trọng; văn bản, thông báo, luận văn.',errors:['Dùng 此 trong khẩu ngữ (此个东西) là sai; khẩu ngữ dùng 这个.']},
{core:'Chỉ định thông dụng cho mọi phong cách.',pos:'Đại từ chỉ định.',patterns:['这 + 个 / 位 / 种 + 名词','这时候','这样'],collocs:['这个','这样','这时候'],style:'Trung tính, dùng nhiều nhất.',errors:['Dùng 这 trong cụm cố định 因此 (因这) là sai.']}
],
same:['Đều dùng để chỉ đối tượng đang nói đến.','Trước danh từ đơn giản trong văn viết, 此 và 这 đổi được cho nhau.'],
scenes:[
{sit:'Văn bản hướng dẫn',cells:[c('请仔细阅读此说明。','Qǐng zǐxì yuèdú cǐ shuōmíng.','Xin hãy đọc kỹ hướng dẫn này.','此'),c('请仔细阅读这个说明。','Qǐng zǐxì yuèdú zhège shuōmíng.','Xin hãy đọc kỹ hướng dẫn này.','这')]},
{sit:'Cụm cố định',cells:[c('此时，大家都安静下来了。','Cǐ shí, dàjiā dōu ānjìng xiàlái le.','Lúc này, mọi người đều im lặng.','此'),null]},
{sit:'Khẩu ngữ, chỉ vật gần',cells:[null,c('这个东西多少钱？','Zhège dōngxi duōshǎo qián?','Cái này bao nhiêu tiền?','这')]}
],
replace:[{ctx:'Chỉ một đối tượng trong văn viết',words:'此 / 这',level:'partial',explain:'Trước danh từ đơn giản, 此 có thể đổi thành 这 nhưng sắc thái kém trang trọng hơn. 此 không đổi được trong 此时, 此外, 因此.',before:c('请仔细阅读此说明。','Qǐng zǐxì yuèdú cǐ shuōmíng.','Xin hãy đọc kỹ hướng dẫn này.','此'),after:c('请仔细阅读这个说明。','Qǐng zǐxì yuèdú zhège shuōmíng.','Xin hãy đọc kỹ hướng dẫn này.','这')}],
nonreplace:[
{ctx:'Cụm 因此 (vì vậy)',kind:'grammar',bad:c('因这，我们决定延期。','Yīn zhè, wǒmen juédìng yánqī.','Vì vậy, chúng tôi quyết định hoãn.','这'),good:c('因此，我们决定延期。','Yīncǐ, wǒmen juédìng yánqī.','Vì vậy, chúng tôi quyết định hoãn.','此'),why:'因此 là cụm cố định; 因这 không dùng.'},
{ctx:'Khẩu ngữ, chỉ đồ vật',kind:'unnatural',bad:c('此个东西多少钱？','Cǐ ge dōngxi duōshǎo qián?','Cái này bao nhiêu tiền?','此'),good:c('这个东西多少钱？','Zhège dōngxi duōshǎo qián?','Cái này bao nhiêu tiền?','这'),why:'此 không đi với 个 trong khẩu ngữ; dùng 这个.'}
],
notes:['Nhớ nhanh: 此 đi với 时, 外, 次, 因 là cụm cố định; ngoài ra khẩu ngữ dùng 这.']},
{id:'cmp-shizhong-yizhi',type:'vocab',updated:'2026-12-08',summary:'始终 và 一直: đều chỉ liên tục; 始终 nhấn kiên định, 一直 nhấn thời gian kéo dài',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'始终',p:'shǐzhōng',vi:'luôn luôn; từ đầu đến cuối',hv:'thủy chung',explain:'Phó từ. Nhấn sự nhất quán từ đầu đến cuối, không thay đổi. Hay đi với 都, 也, 没有 và các động từ thái độ như 坚持, 相信.'},
{w:'一直',p:'yīzhí',vi:'luôn; suốt; cứ',hv:'nhất trực',explain:'Phó từ. Nói về hành động hoặc trạng thái kéo dài liên tục theo thời gian. Hay đi với 在, 到现在, 以来.'}
],
deep:[
{core:'Từ đầu đến cuối không đổi; thái độ kiên định.',pos:'Phó từ.',patterns:['始终 + 都 / 没 / 不 + 动词','始终 + 相信 / 坚持','始终如一'],collocs:['始终如一','始终支持','始终没有'],style:'Trang trọng; văn viết, lời phát biểu.',errors:['Dùng 始终 để nói sự kéo dài thuần túy (我始终在学习) nghe gượng; dùng 一直.']},
{core:'Liên tục trong một quãng thời gian.',pos:'Phó từ.',patterns:['一直 + 动词 / 形容词','一直 + 到 / 以来 / 还 / 在','一直 + 没有'],collocs:['一直以来','一直在','一直很忙'],style:'Khẩu ngữ và văn viết, thông dụng.',errors:['Dùng 一直 để nhấn sự kiên định (一直如一) là không tự nhiên; dùng 始终如一.']}
],
same:['Đều nói về sự tiếp diễn không gián đoạn.','Khác ở sắc thái: 始终 nhấn sự kiên định; 一直 nhấn sự liên tục theo thời gian.'],
scenes:[
{sit:'Thái độ, lập trường kiên định',cells:[c('他始终支持我们的计划。','Tā shǐzhōng zhīchí wǒmen de jìhuà.','Anh ấy luôn ủng hộ kế hoạch của chúng tôi.','始终'),c('他一直支持我们的计划。','Tā yīzhí zhīchí wǒmen de jìhuà.','Anh ấy luôn ủng hộ kế hoạch của chúng tôi.','一直')]},
{sit:'Quãng thời gian kéo dài',cells:[null,c('我一直在这里工作。','Wǒ yīzhí zài zhèlǐ gōngzuò.','Tôi vẫn làm việc ở đây suốt.','一直')]},
{sit:'Phủ định kiên định',cells:[c('他始终没有放弃。','Tā shǐzhōng méiyǒu fàngqì.','Anh ấy từ đầu đến cuối không bỏ cuộc.','始终'),null]}
],
replace:[{ctx:'Sự tiếp diễn trong câu thông thường',words:'始终 / 一直',level:'partial',explain:'Trong một số câu hai từ đổi được. 始终 nhấn vào sự kiên định không đổi; 一直 nhấn vào sự liên tục theo thời gian, hay đi với 在, 到现在.',before:c('他始终支持我们的计划。','Tā shǐzhōng zhīchí wǒmen de jìhuà.','Anh ấy luôn ủng hộ kế hoạch của chúng tôi.','始终'),after:c('他一直支持我们的计划。','Tā yīzhí zhīchí wǒmen de jìhuà.','Anh ấy luôn ủng hộ kế hoạch của chúng tôi.','一直')}],
nonreplace:[{ctx:'Kể quãng thời gian đã kéo dài tới nay',kind:'nuance',bad:c('我始终在这里工作到现在。','Wǒ shǐzhōng zài zhèlǐ gōngzuò dào xiànzài.','Tôi vẫn làm việc ở đây đến giờ.','始终'),good:c('我一直在这里工作到现在。','Wǒ yīzhí zài zhèlǐ gōngzuò dào xiànzài.','Tôi vẫn làm việc ở đây đến giờ.','一直'),why:'始终 nhấn thái độ không đổi; kể quãng thời gian kéo dài đến nay thì dùng 一直.'}],
notes:['始终 là “từ đầu đến cuối”; 一直 là “suốt từ trước đến nay”.']},
{id:'cmp-yuanyin-yuanyou',type:'vocab',updated:'2026-12-08',summary:'原因 và 缘由: lý do; 缘由 văn viết, hay nói về căn nguyên sâu xa',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'原因',p:'yuányīn',vi:'nguyên nhân; lý do',hv:'nguyên nhân',explain:'Danh từ. Điều gây ra một kết quả cụ thể. Dùng rộng trong đời sống và văn bản.'},
{w:'缘由',p:'yuányóu',vi:'duyên cớ; căn nguyên',hv:'duyên do',explain:'Danh từ, văn viết. Lý do hoặc căn nguyên sâu xa, thường khi giải thích một sự việc còn ẩn ý.'}
],
deep:[
{core:'Điều gây ra một kết quả cụ thể.',pos:'Danh từ.',patterns:['…的原因','原因是…','找出原因'],collocs:['原因不明','查找原因','主要原因'],style:'Trung tính, dùng nhiều nhất.',errors:['Nhầm 原因 với 理由: 原因 là nguyên nhân, 理由 là lý lẽ dùng để biện minh.']},
{core:'Lý do, căn nguyên sâu xa hoặc ẩn ý.',pos:'Danh từ.',patterns:['…的缘由','缘由不明','问明缘由'],collocs:['问明缘由','事情的缘由','缘由不明'],style:'Văn viết, hơi trang trọng.',errors:['Dùng 缘由 trong khẩu ngữ đời thường nghe cứng; dùng 原因.']}
],
same:['Đều chỉ lý do làm nên một sự việc.','Trong nhiều câu, 原因 và 缘由 đổi được cho nhau.'],
scenes:[
{sit:'Nguyên nhân tai nạn',cells:[c('事故的原因还在调查。','Shìgù de yuányīn hái zài diàochá.','Nguyên nhân tai nạn vẫn đang điều tra.','原因'),c('事故的缘由还在调查。','Shìgù de yuányóu hái zài diàochá.','Căn nguyên tai nạn vẫn đang điều tra.','缘由')]},
{sit:'Hỏi lý do sâu xa, văn viết',cells:[null,c('他终于问明了事情的缘由。','Tā zhōngyú wènmíng le shìqíng de yuányóu.','Cuối cùng anh ấy đã hỏi rõ căn nguyên sự việc.','缘由')]},
{sit:'Tìm nguyên nhân vấn đề',cells:[c('我们要找出问题的原因。','Wǒmen yào zhǎochū wèntí de yuányīn.','Chúng ta phải tìm ra nguyên nhân của vấn đề.','原因'),null]}
],
replace:[{ctx:'Lý do của một sự việc trong văn bản',words:'原因 / 缘由',level:'partial',explain:'Trong nhiều câu đổi được. 原因 dùng phổ biến; 缘由 văn viết, hay đi với 问明, 事情的缘由.',before:c('事故的原因还在调查。','Shìgù de yuányīn hái zài diàochá.','Nguyên nhân tai nạn vẫn đang điều tra.','原因'),after:c('事故的缘由还在调查。','Shìgù de yuányóu hái zài diàochá.','Căn nguyên tai nạn vẫn đang điều tra.','缘由')}],
nonreplace:[{ctx:'Hội thoại thường ngày, hỏi vì sao',kind:'unnatural',bad:c('你知道他辞职的缘由吗？','Nǐ zhīdào tā cízhí de yuányóu ma?','Bạn có biết lý do anh ấy nghỉ việc không?','缘由'),good:c('你知道他辞职的原因吗？','Nǐ zhīdào tā cízhí de yuányīn ma?','Bạn có biết lý do anh ấy nghỉ việc không?','原因'),why:'缘由 nghe cứng trong hội thoại; nói thường ngày dùng 原因.'}],
notes:['Nhớ: 原因 là nguyên nhân; 理由 là lý lẽ biện minh; 缘由 văn viết, sâu xa.']},
{id:'cmp-qi-ta',type:'vocab',updated:'2026-12-08',summary:'其 và 它: thay cho danh từ đã nhắc; 其 văn viết, 它 chỉ vật hoặc con vật',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'其',p:'qí',vi:'của nó; của họ; trong đó (văn viết)',hv:'kỳ',explain:'Đại từ chỉ định hoặc sở hữu, văn viết. Hay gặp trong 其中, 其他, 其实, 其次.'},
{w:'它',p:'tā',vi:'nó (chỉ vật, con vật)',hv:'tha',explain:'Đại từ ngôi thứ ba chỉ vật hoặc con vật, thông dụng trong khẩu ngữ và văn viết. Không dùng để chỉ người.'}
],
deep:[
{core:'Đại từ sở hữu hoặc chỉ định trong văn viết.',pos:'Đại từ.',patterns:['其 + 名词','其中','其他 / 其实'],collocs:['其中','其他','其实','其次'],style:'Văn viết trang trọng.',errors:['Dùng 其 để chỉ con vật trong hội thoại (我的狗其很可爱) nghe gượng; dùng 它.']},
{core:'Đại từ chỉ vật hoặc con vật.',pos:'Đại từ.',patterns:['它 + 动词','它的 + 名词','它 + 是 + …'],collocs:['它的','它们','它是'],style:'Khẩu ngữ và văn viết đều dùng; không dùng cho người.',errors:['Dùng 它 để nói về người (他的朋友它很好) là sai; dùng 他 hoặc 她.']}
],
same:['Cả hai đều dùng để thay cho danh từ đã nhắc trước đó.','Khi nói về vật trong văn viết, 其 có thể đổi thành 它.'],
scenes:[
{sit:'Văn viết, nói về vật',cells:[c('这些产品及其说明书都已附上。','Zhèxiē chǎnpǐn jí qí shuōmíngshū dōu yǐ fù shàng.','Các sản phẩm này và hướng dẫn sử dụng của chúng đều đã được đính kèm.','其'),c('这些产品及它的说明书都已附上。','Zhèxiē chǎnpǐn jí tā de shuōmíngshū dōu yǐ fù shàng.','Các sản phẩm này và hướng dẫn sử dụng của chúng đều đã được đính kèm.','它')]},
{sit:'Cụm cố định',cells:[c('其中有三个人是老师。','Qízhōng yǒu sān ge rén shì lǎoshī.','Trong đó có ba người là giáo viên.','其'),null]},
{sit:'Nói về con vật',cells:[null,c('我的猫很可爱，它每天都在睡觉。','Wǒ de māo hěn kě’ài, tā měitiān dōu zài shuìjiào.','Con mèo của tôi rất dễ thương, nó ngày nào cũng ngủ.','它')]}
],
replace:[{ctx:'Thay cho danh từ chỉ vật trong văn viết',words:'其 / 它',level:'partial',explain:'Khi thay cho danh từ chỉ vật, hai từ đổi được trong văn viết. 其 trang trọng; 它 thông dụng hơn. 其中, 其实 không đổi được.',before:c('这些产品及其说明书都已附上。','Zhèxiē chǎnpǐn jí qí shuōmíngshū dōu yǐ fù shàng.','Các sản phẩm này và hướng dẫn sử dụng của chúng đều đã được đính kèm.','其'),after:c('这些产品及它的说明书都已附上。','Zhèxiē chǎnpǐn jí tā de shuōmíngshū dōu yǐ fù shàng.','Các sản phẩm này và hướng dẫn sử dụng của chúng đều đã được đính kèm.','它')}],
nonreplace:[{ctx:'Cụm 其中 (trong đó)',kind:'grammar',bad:c('它中有三个人是老师。','Tā zhōng yǒu sān ge rén shì lǎoshī.','Trong đó có ba người là giáo viên.','它'),good:c('其中有三个人是老师。','Qízhōng yǒu sān ge rén shì lǎoshī.','Trong đó có ba người là giáo viên.','其'),why:'其中 là cụm cố định; 它中 không dùng được.'},{ctx:'Chỉ người',kind:'unnatural',bad:c('他的朋友它很好。','Tā de péngyou tā hěn hǎo.','Bạn của anh ấy rất tốt.','它'),good:c('他的朋友很好。','Tā de péngyou hěn hǎo.','Bạn của anh ấy rất tốt.','朋友'),why:'它 chỉ vật hoặc con vật, không chỉ người.'}],
notes:['其 là văn viết; 它 là đại từ thông dụng cho vật.']},
{id:'cmp-bi-na',type:'vocab',updated:'2026-12-08',summary:'彼 và 那: kia, đó; 彼 văn viết, 那 khẩu ngữ',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'彼',p:'bǐ',vi:'kia; đó (văn viết)',hv:'bỉ',explain:'Đại từ chỉ định, văn viết, đối lập với 此. Hay gặp trong 彼此, 彼时, 此一时彼一时.'},
{w:'那',p:'nà',vi:'kia; đó (khẩu ngữ)',hv:'na',explain:'Đại từ chỉ định thông dụng, chỉ đối tượng ở xa hơn so với 这.'}
],
deep:[
{core:'Chỉ đối tượng ở xa, văn viết, đối lập với 此.',pos:'Đại từ chỉ định.',patterns:['彼 + 时 / 地 / 人','彼此','此一时彼一时'],collocs:['彼此','彼时','彼岸'],style:'Trang trọng, văn chương; ít gặp trong khẩu ngữ.',errors:['Dùng 彼 trong hội thoại (彼个人) nghe gượng; dùng 那.']},
{core:'Chỉ đối tượng ở xa người nói, khẩu ngữ.',pos:'Đại từ chỉ định.',patterns:['那 + 个 / 位 / 本 + 名词','那时候','那样'],collocs:['那个','那时','那样'],style:'Thông dụng, khẩu ngữ và văn viết.',errors:['Dùng 那 trong cụm cố định 彼此 (那此) là sai.']}
],
same:['Đều chỉ đối tượng ở xa hoặc đã nhắc đến.','彼 và 那 đổi được trong một số cụm văn viết (彼时 ~ 那时).'],
scenes:[
{sit:'Văn viết, thời gian đã qua',cells:[c('彼时的情况与今天大不相同。','Bǐ shí de qíngkuàng yǔ jīntiān dà bù xiāngtóng.','Tình hình thời đó khác hẳn hôm nay.','彼'),c('那时的情况与今天大不相同。','Nà shí de qíngkuàng yǔ jīntiān dà bù xiāngtóng.','Tình hình hồi đó khác hẳn hôm nay.','那')]},
{sit:'Cụm cố định',cells:[c('我们彼此很了解。','Wǒmen bǐcǐ hěn liǎojiě.','Chúng tôi hiểu nhau rất rõ.','彼'),null]},
{sit:'Khẩu ngữ, nơi xa',cells:[null,c('那个地方我从来没去过。','Nàge dìfang wǒ cónglái méi qù guò.','Chỗ đó tôi chưa từng đi.','那')]}
],
replace:[{ctx:'Thời gian đã qua trong văn viết',words:'彼时 / 那时',level:'partial',explain:'Trong văn viết, 彼时 và 那时 đổi được; 彼时 trang trọng hơn. 彼此 không đổi được.',before:c('彼时的情况与今天大不相同。','Bǐ shí de qíngkuàng yǔ jīntiān dà bù xiāngtóng.','Tình hình thời đó khác hẳn hôm nay.','彼'),after:c('那时的情况与今天大不相同。','Nà shí de qíngkuàng yǔ jīntiān dà bù xiāngtóng.','Tình hình hồi đó khác hẳn hôm nay.','那')}],
nonreplace:[{ctx:'Khẩu ngữ hằng ngày',kind:'unnatural',bad:c('彼个地方我从来没去过。','Bǐ ge dìfang wǒ cónglái méi qù guò.','Chỗ đó tôi chưa từng đi.','彼'),good:c('那个地方我从来没去过。','Nàge dìfang wǒ cónglái méi qù guò.','Chỗ đó tôi chưa từng đi.','那'),why:'彼 + 个 nghe gượng trong khẩu ngữ; dùng 那个.'}],
notes:['彼 đối lập với 此 trong văn viết; 那 là dạng thông dụng.']},
{id:'cmp-ba-jiang',type:'struct',updated:'2026-12-08',summary:'把 và 将: đưa tân ngữ lên trước động từ; 把 khẩu ngữ, 将 văn viết',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'把',p:'bǎ',vi:'đem; cầm; để (khẩu ngữ)',hv:'bả',form:'主语 + 把 + 宾语 + 动词 + 其他成分',explain:'Giới từ khẩu ngữ đưa tân ngữ lên trước động từ để nhấn việc xử lý, vị trí, kết quả. Rất phổ biến.'},
{w:'将',p:'jiāng',vi:'đem; sẽ (văn viết)',hv:'tương',form:'主语 + 将 + 宾语 + 动词 + 其他成分',explain:'Giới từ văn viết có cấu trúc giống 把, trang trọng hơn. Cũng là phó từ tương lai (将要).'}
],
deep:[
{core:'Đưa tân ngữ lên trước động từ để nhấn việc xử lý.',pos:'Giới từ.',patterns:['把 + 宾语 + 动词 + 了 / 在 / 到','把 + 宾语 + 动词 + 一下'],collocs:['把书放在桌子上','把门关上','把事情做完'],style:'Khẩu ngữ và văn viết đều dùng, rất thông dụng.',errors:['Dùng 把 với động từ không có kết quả hoặc vị trí (把书看) nghe gượng; cần thêm 了, 在 hoặc 完.']},
{core:'Đưa tân ngữ lên trước động từ, trang trọng.',pos:'Giới từ; phó từ tương lai.',patterns:['将 + 宾语 + 动词','请将 + 宾语 + 动词'],collocs:['请将门关上','将资料交给','将计划付诸实施'],style:'Văn viết, thông báo, mệnh lệnh trang trọng.',errors:['Dùng 将 trong khẩu ngữ thân mật nghe quá trang trọng; dùng 把.']}
],
same:['Đều đưa tân ngữ lên trước động từ để nói việc xử lý.','Trong câu mệnh lệnh, 把 và 将 đổi được cho nhau.'],
scenes:[
{sit:'Đóng, đặt đồ',cells:[c('请把门关上。','Qǐng bǎ mén guānshàng.','Xin hãy đóng cửa lại.','把'),c('请将门关上。','Qǐng jiāng mén guānshàng.','Xin hãy đóng cửa lại.','将')]},
{sit:'Khẩu ngữ hằng ngày',cells:[c('我把书放在桌子上了。','Wǒ bǎ shū fàng zài zhuōzi shàng le.','Tôi đã để sách lên bàn rồi.','把'),null]},
{sit:'Văn bản chính thức',cells:[null,c('将资料交给相关部门。','Jiāng zīliào jiāogěi xiāngguān bùmén.','Chuyển tài liệu cho các bộ phận liên quan.','将')]}
],
replace:[{ctx:'Mệnh lệnh hoặc yêu cầu đơn giản',words:'把 / 将',level:'partial',explain:'Trong câu mệnh lệnh đơn giản hai từ đổi được. 将 trang trọng, hợp văn bản; 把 thông dụng trong khẩu ngữ.',before:c('请把门关上。','Qǐng bǎ mén guānshàng.','Xin hãy đóng cửa lại.','把'),after:c('请将门关上。','Qǐng jiāng mén guānshàng.','Xin hãy đóng cửa lại.','将')}],
nonreplace:[{ctx:'Khẩu ngữ thân mật',kind:'unnatural',bad:c('我将书放在桌子上了。','Wǒ jiāng shū fàng zài zhuōzi shàng le.','Tôi đã để sách lên bàn rồi.','将'),good:c('我把书放在桌子上了。','Wǒ bǎ shū fàng zài zhuōzi shàng le.','Tôi đã để sách lên bàn rồi.','把'),why:'将 trong hội thoại thân mật nghe quá trang trọng; dùng 把.'}],
notes:['Nhớ: 把 khẩu ngữ, 将 văn viết; cả hai đều đưa tân ngữ lên trước động từ.']},
{id:'cmp-shang-hai',type:'struct',updated:'2026-12-08',summary:'尚 và 还: vẫn, còn; 尚 văn viết, 还 khẩu ngữ và dùng rộng hơn',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'尚',p:'shàng',vi:'còn; vẫn (văn viết)',hv:'thượng',form:'尚 + 未 / 尚 + 有 / 尚 + 需 + 动词',explain:'Phó từ văn viết, nghĩa “vẫn, còn”. Hay gặp trong 尚未, 尚有, 尚需.'},
{w:'还',p:'hái',vi:'vẫn; còn; thêm',hv:'hoàn',form:'还 + 动词 / 还 + 没 / 还 + 有',explain:'Phó từ khẩu ngữ và văn viết, nghĩa “vẫn, còn, thêm nữa”, dùng rất rộng.'}
],
deep:[
{core:'Vẫn còn, văn viết.',pos:'Phó từ.',patterns:['尚未 + 动词','尚有 + 名词','尚需 + 动词'],collocs:['尚未完成','尚有问题','尚需努力'],style:'Trang trọng; văn bản, báo cáo.',errors:['Dùng 尚 trong hội thoại nghe cứng; dùng 还.']},
{core:'Vẫn còn; thêm nữa.',pos:'Phó từ.',patterns:['还 + 没 + 动词','还 + 有 + 名词','还 + 要 + 动词'],collocs:['还没','还有','还要'],style:'Khẩu ngữ, thông dụng.',errors:['Nhầm 还 (vẫn) với 又 (lại): 还 chỉ việc chưa thay đổi, 又 chỉ việc lặp lại.']}
],
same:['Cả hai đều chỉ “vẫn còn” trong câu chưa hoàn thành hoặc chưa thay đổi.','尚未 và 还没 đổi được cho nhau.'],
scenes:[
{sit:'Việc chưa hoàn thành',cells:[c('任务尚未完成。','Rènwu shàng wèi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','尚'),c('任务还没完成。','Rènwu hái méi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','还')]},
{sit:'Còn có',cells:[c('尚有许多问题需要解决。','Shàng yǒu xǔduō wèntí xūyào jiějué.','Vẫn còn nhiều vấn đề cần giải quyết.','尚'),c('还有许多问题需要解决。','Hái yǒu xǔduō wèntí xūyào jiějué.','Vẫn còn nhiều vấn đề cần giải quyết.','还')]},
{sit:'Khẩu ngữ',cells:[null,c('我还要再想想。','Wǒ hái yào zài xiǎngxiang.','Tôi còn phải nghĩ thêm.','还')]}
],
replace:[{ctx:'Việc chưa hoàn thành hoặc còn tồn tại',words:'尚 / 还',level:'partial',explain:'Trong câu văn viết, 尚 và 还 đổi được cho nhau. 尚 trang trọng; khẩu ngữ dùng 还. 尚未 có thể đổi thành 还没.',before:c('任务尚未完成。','Rènwu shàng wèi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','尚'),after:c('任务还没完成。','Rènwu hái méi wánchéng.','Nhiệm vụ vẫn chưa hoàn thành.','还')}],
nonreplace:[{ctx:'Nghĩa “lại, lần nữa”',kind:'grammar',bad:c('他尚迟到了。','Tā shàng chídào le.','Anh ấy lại đến muộn.','尚'),good:c('他又迟到了。','Tā yòu chídào le.','Anh ấy lại đến muộn.','又'),why:'尚 không mang nghĩa “lại”. Nghĩa này dùng 又.'}],
notes:['Nhớ: 尚 văn viết; 还 khẩu ngữ, nghĩa “vẫn” hoặc “thêm”; 又 là “lại”.']},
{id:'cmp-kongtiao-lengqi-nuanqi',type:'vocab',updated:'2026-12-08',summary:'Điều hòa, hơi lạnh và sưởi ấm',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'空调',p:'kōngtiáo',vi:'điều hòa',hv:'không điều',explain:'Danh từ. Thiết bị điều hòa không khí nói chung, có thể làm mát hoặc sưởi tùy máy.'},
  {w:'冷气',p:'lěngqì',vi:'hơi lạnh; máy lạnh (khẩu ngữ)',hv:'lãnh khí',explain:'Danh từ. Chỉ không khí lạnh hoặc việc làm mát; thường đi với 开, 关 khi nói về bật máy làm mát.'},
  {w:'暖气',p:'nuǎnqì',vi:'hệ thống sưởi; hơi ấm',hv:'noãn khí',explain:'Danh từ. Chỉ thiết bị hoặc hệ thống sưởi ấm, thường là hệ thống sưởi trung tâm hoặc lò sưởi.'}],
 deep:[
  {core:'Thiết bị điều hòa không khí, có thể làm mát và làm ấm.',pos:'Danh từ.',patterns:['开空调 / 关空调','空调 + 温度','空调 + 取暖'],collocs:['开空调','空调房','空调机'],style:'Trung tính, dùng rộng rãi trong mọi tình huống.',errors:['Nói "空调" khi chỉ muốn nói làm mát bằng quạt, không đúng cho quạt.']},
  {core:'Không khí lạnh hoặc việc làm mát, nghiêng về khẩu ngữ.',pos:'Danh từ.',patterns:['开冷气 / 关冷气','冷气很足','有冷气'],collocs:['开冷气','有冷气的房间','冷气很强'],style:'Thân mật, khẩu ngữ, thường gặp ở miền Nam Trung Quốc và các cửa hàng.',errors:['Dùng 冷气 khi muốn sưởi ấm, câu sai nghĩa.']},
  {core:'Hệ thống hoặc thiết bị làm ấm, thường cố định trong nhà.',pos:'Danh từ.',patterns:['开暖气','暖气片','供暖'],collocs:['开暖气','暖气片','暖气费'],style:'Trung tính; hay gặp ở miền Bắc Trung Quốc trong mùa lạnh.',errors:['Dùng 暖气 để nói về máy lạnh, nghe ngược.']}],
 same:['Đều liên quan đến việc điều chỉnh nhiệt độ trong phòng.','空调 có thể dùng để làm mát lẫn sưởi ấm.'],
 scenes:[
  {sit:'Bật máy để làm mát vào mùa hè',cells:[c('天太热了，我们开空调吧。','Tiān tài rè le, wǒmen kāi kōngtiáo ba.','Trời nóng quá, mình bật điều hòa đi.','空调'),c('天太热了，我们开冷气吧。','Tiān tài rè le, wǒmen kāi lěngqì ba.','Trời nóng quá, mình bật máy lạnh đi.','冷气'),null]},
  {sit:'Sưởi ấm vào mùa đông',cells:[c('冬天晚上开空调取暖也可以。','Dōngtiān wǎnshang kāi kōngtiáo qǔnuǎn yě kěyǐ.','Mùa đông buổi tối bật điều hòa để sưởi cũng được.','空调'),null,c('冬天家里要开暖气。','Dōngtiān jiālǐ yào kāi nuǎnqì.','Mùa đông trong nhà phải bật hệ thống sưởi.','暖气')]},
  {sit:'Phòng có hệ thống sưởi trung tâm',cells:[null,null,c('这栋楼有集中供暖，还有暖气片。','Zhè dòng lóu yǒu jízhōng gōngnuǎn, hái yǒu nuǎnqìpiàn.','Tòa nhà này có sưởi trung tâm và có cả lò sưởi.','暖气')]},
  {sit:'Cửa hàng, quán ăn quảng cáo',cells:[null,c('店里有冷气，很舒服。','Diàn lǐ yǒu lěngqì, hěn shūfu.','Trong quán có máy lạnh, rất dễ chịu.','冷气'),null]}],
 replace:[
  {ctx:'Làm mát mùa hè',words:'空调 / 冷气',level:'full',explain:'Trong khẩu ngữ, khi nói về làm mát, hai từ thường thay được cho nhau. 冷气 thân mật hơn; 空调 là tên thiết bị đầy đủ.',before:c('房间里开空调很凉快。','Fángjiān lǐ kāi kōngtiáo hěn liángkuai.','Bật điều hòa trong phòng rất mát.','空调'),after:c('房间里开冷气很凉快。','Fángjiān lǐ kāi lěngqì hěn liángkuai.','Bật máy lạnh trong phòng rất mát.','冷气')}],
 nonreplace:[
  {ctx:'Sưởi ấm mùa đông',kind:'grammar',bad:c('冬天要开冷气取暖。','Dōngtiān yào kāi lěngqì qǔnuǎn.','Mùa đông phải bật hơi lạnh để sưởi. (sai)','冷气'),good:c('冬天要开暖气取暖。','Dōngtiān yào kāi nuǎnqì qǔnuǎn.','Mùa đông phải bật hệ thống sưởi.','暖气'),why:'冷气 chỉ làm mát; sưởi ấm không dùng 冷气.'},
  {ctx:'Máy điều hòa có cả chức năng sưởi',kind:'nuance',bad:c('这台暖气可以用来降温。','Zhè tái nuǎnqì kěyǐ yòng lái jiàngwēn.','Chiếc hệ thống sưởi này có thể dùng để hạ nhiệt.','暖气'),good:c('这台空调可以用来降温，也可以取暖。','Zhè tái kōngtiáo kěyǐ yòng lái jiàngwēn, yě kěyǐ qǔnuǎn.','Chiếc điều hòa này dùng để hạ nhiệt, cũng dùng để sưởi.','空调'),why:'暖气 chỉ hệ thống sưởi; máy điều hòa đa chức năng dùng 空调 mới đúng nghĩa.'}],
 notes:['Thiết bị chung hai chiều: 空调. Làm mát, khẩu ngữ: 冷气. Sưởi ấm: 暖气.']},
{id:'cmp-rengran-yiran-haishi',type:'struct',updated:'2026-12-08',summary:'仍然, 依然 và 还是: vẫn',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'仍然',p:'réngrán',vi:'vẫn (trung tính)',hv:'nhưng nhiên',form:'仍然 + động từ / tính từ',explain:'Phó từ chỉ trạng thái không đổi so với trước. Dùng được trong khẩu ngữ và văn viết.'},
  {w:'依然',p:'yīrán',vi:'vẫn (văn chương, trang trọng)',hv:'y nhiên',form:'依然 + tính từ / động từ / 如故',explain:'Phó từ cùng nghĩa với 仍然, sắc thái văn chương hơn; hay dùng với 美丽, 如故, 如旧.'},
  {w:'还是',p:'háishi',vi:'vẫn; hay là; vẫn cứ',hv:'hoàn thị',form:'还是 + động từ / tính từ；或 还是…吧（khuyên）',explain:'Phó từ chỉ sự không đổi, hoặc liên từ chọn lựa, hoặc "tốt hơn là" trong câu khuyên.'}],
 deep:[
  {core:'Vẫn như trước, trạng thái không thay đổi.',pos:'Phó từ.',patterns:['仍然 + 动词 / 形容词','仍然是…'],collocs:['仍然存在','仍然很好'],style:'Trung tính, phổ biến.',errors:['Dùng 仍然 cho việc vừa mới xảy ra: khi đó nên dùng 刚 hoặc 才.']},
  {core:'Vẫn như xưa, sắc thái văn chương; hay đi với 如故/如旧.',pos:'Phó từ.',patterns:['依然 + 形容词','依然如故','依然如旧'],collocs:['依然美丽','依然如故','依然存在'],style:'Văn chương, miêu tả.',errors:['Dùng 依然 trong khẩu ngữ đời thường, nghe văn vẻ.']},
  {core:'Vẫn (tiếp tục làm), hoặc chọn lựa, hoặc "nên là" trong lời khuyên.',pos:'Phó từ / liên từ.',patterns:['还是 + động từ','还是…吧','…还是…？'],collocs:['还是去吧','还是你来吧','还是老样子'],style:'Khẩu ngữ, rất phổ biến; nghĩa đa dạng.',errors:['Thay 还是 bằng 仍然 khi là lời khuyên "nên là": câu sai nghĩa.']}],
 same:['仍然 và 依然 gần như giống nhau về nghĩa.','还是 cũng có nghĩa "vẫn" trong một số câu.'],
 scenes:[
  {sit:'Tình trạng không đổi',cells:[c('这个问题仍然存在。','Zhège wèntí réngrán cúnzài.','Vấn đề này vẫn còn tồn tại.','仍然'),c('这个问题依然存在。','Zhège wèntí yīrán cúnzài.','Vấn đề này vẫn còn tồn tại (văn viết).','依然'),c('这个问题还是存在。','Zhège wèntí háishi cúnzài.','Vấn đề này vẫn còn (khẩu ngữ).','还是')]},
  {sit:'Miêu tả vẻ đẹp vẫn còn',cells:[null,c('老城依然美丽。','Lǎo chéng yīrán měilì.','Thành cổ vẫn đẹp.','依然'),null]},
  {sit:'Lời khuyên: nên làm gì',cells:[null,null,c('这么晚了，还是明天再去吧。','Zhème wǎn le, háishi míngtiān zài qù ba.','Muộn thế này, hay là mai hãy đi.','还是')]},
  {sit:'Vẫn tiếp tục làm việc cũ',cells:[c('他仍然在努力工作。','Tā réngrán zài nǔlì gōngzuò.','Anh ấy vẫn đang nỗ lực làm việc.','仍然'),null,c('他还是每天去跑步。','Tā háishi měitiān qù pǎobù.','Anh ấy vẫn ngày nào cũng đi chạy bộ.','还是')]}],
 replace:[
  {ctx:'Trạng thái không đổi trong văn bản trung tính',words:'仍然 / 依然',level:'full',explain:'Trong nhiều câu, 仍然 và 依然 đổi được cho nhau. 依然 văn chương hơn, hợp với miêu tả.',before:c('这里仍然很安静。','Zhèlǐ réngrán hěn ānjìng.','Nơi này vẫn rất yên tĩnh.','仍然'),after:c('这里依然很安静。','Zhèlǐ yīrán hěn ānjìng.','Nơi này vẫn rất yên tĩnh (văn chương hơn).','依然')}],
 nonreplace:[
  {ctx:'Lời khuyên "nên là"',kind:'grammar',bad:c('这么晚了，仍然明天再去吧。','Zhème wǎn le, réngrán míngtiān zài qù ba.','Muộn thế này, vẫn mai hãy đi (không tự nhiên, sai cấu trúc).','仍然'),good:c('这么晚了，还是明天再去吧。','Zhème wǎn le, háishi míngtiān zài qù ba.','Muộn thế này, hay là mai hãy đi.','还是'),why:'还是…吧 là cấu trúc khuyên; 仍然 không dùng cho nghĩa này.'},
  {ctx:'Miêu tả văn chương',kind:'nuance',bad:c('他依然在努力工作。','Tā yīrán zài nǔlì gōngzuò.','Anh ấy vẫn đang nỗ lực làm việc (nghe văn chương hơn bình thường).','依然'),good:c('他仍然在努力工作。','Tā réngrán zài nǔlì gōngzuò.','Anh ấy vẫn đang nỗ lực làm việc.','仍然'),why:'Trong khẩu ngữ, 仍然 tự nhiên hơn; 依然 dùng khi muốn sắc thái văn chương.'}],
 notes:['Vẫn trung tính: 仍然. Văn chương, miêu tả: 依然. Lời khuyên "nên là", hoặc chọn lựa: 还是.']},
{id:'cmp-ruo-ruguo',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt giả thiết "nếu"',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'如果',p:'rúguǒ',hv:'như quả',vi:'nếu',explain:'Liên từ giả thiết, dùng trong mọi phong cách. Hay đi với 就, 那么, 或 如果…的话.'},
  {w:'若',p:'ruò',hv:'nhược',vi:'nếu',explain:'Liên từ giả thiết, thiên về văn viết, trang trọng (thông báo, văn bản). Hay đi với 则, 便, 就.'}],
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
{id:'cmp-wujin-wuxian-wuqiong',type:'vocab',updated:'2026-12-08',summary:'Vô tận, vô hạn và vô cùng',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'无尽',p:'wújìn',vi:'vô tận',hv:'vô tận',explain:'Tính từ. Chỉ thứ kéo dài không dứt, thường dùng với cảm xúc, nỗi đau, sự nhớ nhung, khó khăn.'},
  {w:'无限',p:'wúxiàn',vi:'vô hạn; không giới hạn',hv:'vô hạn',explain:'Tính từ. Chỉ thứ không có giới hạn về số lượng, khả năng, phạm vi, thường dùng với 可能, 空间, 资源.'},
  {w:'无穷',p:'wúqióng',vi:'vô cùng; vô tận',hv:'vô cùng',explain:'Tính từ. Mang sắc thái văn viết, trang trọng, dùng cho không gian, thời gian, số lượng trừu tượng hoặc toán học.'}],
 deep:[
  {core:'Không có điểm dừng, tiếp diễn mãi; thường gắn với cảm xúc và trải nghiệm.',pos:'Tính từ.',patterns:['无尽的 + danh từ','无尽地 + động từ'],collocs:['无尽的思念','无尽的痛苦','无尽的烦恼'],style:'Văn chương, giàu cảm xúc.',errors:['Dùng 无尽 với 可能 hoặc tài nguyên, nghe không tự nhiên.']},
  {core:'Không có giới hạn về lượng, mức độ hoặc khả năng.',pos:'Tính từ.',patterns:['无限的 + danh từ','无限制','无限期'],collocs:['无限的可能','无限量','无限制地'],style:'Trung tính, dùng được trong đời sống và công nghệ.',errors:['Dùng 无限 để nói về cảm xúc kéo dài, nên dùng 无尽.']},
  {core:'Vô cùng, không có điểm cuối, thường dùng cho không gian, thời gian hay số học.',pos:'Tính từ.',patterns:['无穷的 + danh từ','无穷无尽','无穷大'],collocs:['无穷无尽','无穷大','无穷的宇宙'],style:'Văn viết, trang trọng, hay gặp trong thơ văn và toán học.',errors:['Dùng 无穷 cho đời sống thường ngày, câu nghe cầu kỳ.']}],
 same:['Cả ba đều mang nghĩa không có giới hạn.','Đều có thể đi cùng 的 làm định ngữ.'],
 scenes:[
  {sit:'Cảm xúc, nỗi nhớ kéo dài',cells:[c('她对家乡有无尽的思念。','Tā duì jiāxiāng yǒu wújìn de sīniàn.','Cô ấy nhớ quê hương vô tận.','无尽'),null,null]},
  {sit:'Khả năng, cơ hội',cells:[null,c('年轻人有无限的可能。','Niánqīng rén yǒu wúxiàn de kěnéng.','Người trẻ có vô hạn khả năng.','无限'),null]},
  {sit:'Không gian, vũ trụ',cells:[null,null,c('宇宙是无穷的。','Yǔzhòu shì wúqióng de.','Vũ trụ là vô cùng.','无穷')]},
  {sit:'Số lượng, nguồn lực',cells:[null,c('我们的资源并不是无限的。','Wǒmen de zīyuán bìng bú shì wúxiàn de.','Tài nguyên của chúng ta không phải là vô hạn.','无限'),c('数字是无穷的。','Shùzì shì wúqióng de.','Các con số là vô tận.','无穷')]}],
 replace:[
  {ctx:'Nói về khả năng hay tài nguyên',words:'无限 / 无穷',level:'partial',explain:'Trong văn viết có thể đổi qua lại. Trong đời sống thường ngày, 无限 phổ biến hơn; 无穷 nghe văn chương hoặc chuyên môn.',before:c('他对未来有无限的希望。','Tā duì wèilái yǒu wúxiàn de xīwàng.','Anh ấy có hy vọng vô hạn về tương lai.','无限'),after:c('他对未来有无穷的希望。','Tā duì wèilái yǒu wúqióng de xīwàng.','Anh ấy có hy vọng vô cùng về tương lai (nghe văn chương hơn).','无穷')}],
 nonreplace:[
  {ctx:'Cảm xúc và trải nghiệm buồn',kind:'unnatural',bad:c('他承受着无限的痛苦。','Tā chéngshòu zhe wúxiàn de tòngkǔ.','Anh ấy chịu đựng nỗi đau vô hạn.','无限'),good:c('他承受着无尽的痛苦。','Tā chéngshòu zhe wújìn de tòngkǔ.','Anh ấy chịu đựng nỗi đau không dứt.','无尽'),why:'无限 dùng cho khả năng và giới hạn; nỗi đau kéo dài thì 无尽 tự nhiên hơn.'},
  {ctx:'Vũ trụ, toán học',kind:'nuance',bad:c('这个数列可以无尽地增加下去。','Zhège shùliè kěyǐ wújìn de zēngjiā xiàqu.','Dãy số này có thể tăng vô tận.','无尽'),good:c('这个数列可以无穷地增加下去。','Zhège shùliè kěyǐ wúqióng de zēngjiā xiàqu.','Dãy số này có thể tăng mãi không có điểm cuối.','无穷'),why:'Trong toán học, 无穷 là cách nói chuẩn; 无尽 nghe như cảm xúc hoặc trải nghiệm hơn là khái niệm toán.'}],
 notes:['Cảm xúc, khổ đau kéo dài: 无尽. Khả năng, giới hạn, tài nguyên: 无限. Không gian, số học, văn chương: 无穷.']},
{id:'cmp-mudi-xianzai',type:'vocab',updated:'2026-12-08',summary:'Hiện nay và thời điểm hiện tại',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'目前',p:'mùqián',vi:'hiện nay; trước mắt',hv:'mục tiền',explain:'Trạng từ hoặc danh từ. Chỉ tình hình, trạng thái đang diễn ra trong một giai đoạn. Trang trọng, hay dùng trong báo cáo, thông báo.'},
  {w:'现在',p:'xiànzài',vi:'bây giờ; hiện nay',hv:'hiện tại',explain:'Danh từ hoặc trạng từ. Chỉ thời điểm hiện tại hoặc thời gian nói chung; dùng trong mọi phong cách.'}],
 deep:[
  {core:'Tình hình đang có trong giai đoạn hiện tại, thường nhấn trạng thái.',pos:'Trạng từ, danh từ.',patterns:['目前 + 的 + danh từ','目前为止','目前来看'],collocs:['目前的情况','目前为止','目前阶段'],style:'Trang trọng, văn bản và báo cáo.',errors:['Dùng 目前 để hỏi giờ, như "目前几点", câu sai.']},
  {core:'Thời điểm đang nói, hoặc thời gian gần hiện tại.',pos:'Danh từ, trạng từ.',patterns:['现在 + 动词 / 形容词','现在是…','从现在起'],collocs:['现在几点','现在就','现在开始'],style:'Trung tính, dùng trong mọi tình huống.',errors:['Dùng 现在 trong văn bản trang trọng để nói về tình hình lâu dài, nghe đời thường hơn.']}],
 same:['Đều chỉ thời gian đang diễn ra.','Đều có thể dùng ở đầu câu.'],
 scenes:[
  {sit:'Hỏi giờ, thời điểm',cells:[null,c('你现在在哪儿？','Nǐ xiànzài zài nǎr?','Bây giờ bạn đang ở đâu?','现在')]},
  {sit:'Tình hình công việc',cells:[c('目前项目进展顺利。','Mùqián xiàngmù jìnzhǎn shùnlì.','Hiện nay dự án tiến triển thuận lợi.','目前'),c('现在项目进展顺利。','Xiànzài xiàngmù jìnzhǎn shùnlì.','Bây giờ dự án tiến triển thuận lợi.','现在')]},
  {sit:'Thông báo chính thức',cells:[c('目前暂时不开放预约。','Mùqián zànshí bù kāifàng yùyuē.','Hiện tại tạm thời chưa mở đặt chỗ.','目前'),null]}],
 replace:[
  {ctx:'Nói về tình hình trong một giai đoạn',words:'目前 / 现在',level:'partial',explain:'Khi nói về tình hình chung, dùng 目前 hoặc 现在 đều được; 目前 trang trọng hơn và thường gợi giai đoạn nhất định.',before:c('现在情况还不太清楚。','Xiànzài qíngkuàng hái bú tài qīngchu.','Bây giờ tình hình vẫn chưa rõ lắm.','现在'),after:c('目前情况还不太清楚。','Mùqián qíngkuàng hái bú tài qīngchu.','Hiện nay tình hình vẫn chưa rõ lắm.','目前')}],
 nonreplace:[
  {ctx:'Hỏi thời điểm cụ thể',kind:'grammar',bad:c('目前几点了？','Mùqián jǐ diǎn le?','Hiện nay mấy giờ rồi?','目前'),good:c('现在几点了？','Xiànzài jǐ diǎn le?','Bây giờ mấy giờ rồi?','现在'),why:'目前 không dùng để chỉ một thời điểm cụ thể trong ngày.'},
  {ctx:'Chỉ thời điểm nói ngay lúc này',kind:'unnatural',bad:c('我目前要出门了。','Wǒ mùqián yào chūmén le.','Tôi hiện nay sắp ra ngoài rồi.','目前'),good:c('我现在要出门了。','Wǒ xiànzài yào chūmén le.','Bây giờ tôi sắp ra ngoài.','现在'),why:'Hành động ngay lúc nói dùng 现在; 目前 nghe như tình hình kéo dài.'}],
 notes:['Thời điểm cụ thể, hỏi giờ: 现在. Tình hình trong một giai đoạn, văn bản: 目前.']},
{id:'cmp-zouxiaqu-jianchixiaqu-jixu',type:'vocab',updated:'2026-12-08',summary:'Tiếp tục đi tiếp, kiên trì và tiếp nối',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'走下去',p:'zǒu xiàqu',vi:'cứ đi tiếp; giữ con đường đã chọn',hv:'tẩu hạ khứ',explain:'Cụm động từ. Nghĩa đen là đi tiếp; nghĩa bóng là tiếp tục theo con đường, công việc hay cuộc sống đã chọn.'},
  {w:'坚持下去',p:'jiānchí xiàqu',vi:'kiên trì đến cùng',hv:'kiên trì hạ khứ',explain:'Cụm động từ. Nhấn mạnh sự kiên trì vượt qua khó khăn, mệt mỏi.'},
  {w:'继续',p:'jìxù',vi:'tiếp tục',hv:'kế tục',explain:'Động từ. Tiếp tục làm việc gì, trung tính, không nhất thiết có khó khăn.'}],
 deep:[
  {core:'Đi tiếp theo con đường đã chọn, cả nghĩa đen và nghĩa bóng.',pos:'Cụm động từ.',patterns:['主语 + 走下去','这样走下去'],collocs:['一直走下去','把路走下去','这样走下去不行'],style:'Trung tính đến văn chương; hay dùng trong lời động viên.',errors:['Dùng 走下去 cho việc đứt quãng, không tự nhiên.']},
  {core:'Kiên trì đến cùng khi gặp khó khăn.',pos:'Cụm động từ.',patterns:['坚持下去','坚持…下去'],collocs:['坚持下去','再坚持一下','撑下去'],style:'Mạnh, có sắc thái khích lệ hoặc gian khổ.',errors:['Dùng 坚持下去 khi không có khó khăn, nghe thừa.']},
  {core:'Tiếp tục làm việc đang làm, trung tính.',pos:'Động từ.',patterns:['继续 + động từ','继续下去','继续 + 说 / 学 / 做'],collocs:['继续学习','继续努力','继续下去'],style:'Trung tính, dùng được trong mọi tình huống.',errors:['Dùng 继续 khi muốn nhấn khó khăn, cần 坚持.']}],
 same:['Đều có nghĩa là tiếp tục làm một việc.','继续下去 và 坚持下去 đôi khi đều dùng được.'],
 scenes:[
  {sit:'Lời động viên trong khó khăn',cells:[null,c('再难也要坚持下去。','Zài nán yě yào jiānchí xiàqu.','Dù khó đến đâu cũng phải kiên trì đến cùng.','坚持下去'),null]},
  {sit:'Tiếp tục con đường, sự nghiệp',cells:[c('只要你走下去，总会看到希望。','Zhǐyào nǐ zǒu xiàqu, zǒng huì kàndào xīwàng.','Chỉ cần anh đi tiếp, chắc chắn sẽ thấy hy vọng.','走下去'),null,c('你继续学习，会有进步的。','Nǐ jìxù xuéxí, huì yǒu jìnbù de.','Bạn tiếp tục học, sẽ tiến bộ.','继续')]},
  {sit:'Lời khuyên tiếp tục việc đang làm',cells:[null,null,c('你可以继续写下去。','Nǐ kěyǐ jìxù xiě xiàqu.','Bạn có thể tiếp tục viết.','继续')]},
  {sit:'Tình huống đã mệt mà vẫn làm',cells:[null,c('他每天跑步，坚持下去，身体变好了。','Tā měitiān pǎobù, jiānchí xiàqu, shēntǐ biàn hǎo le.','Mỗi ngày anh ấy chạy bộ, kiên trì, sức khỏe tốt lên.','坚持下去'),null]}],
 replace:[
  {ctx:'Việc có khó khăn nhưng vẫn làm tiếp',words:'坚持下去 / 继续',level:'partial',explain:'Có thể thay khi việc không quá khó. Khi câu có khó khăn hoặc mệt mỏi, 坚持下去 tự nhiên hơn.',before:c('这件事很难，但我要坚持下去。','Zhè jiàn shì hěn nán, dàn wǒ yào jiānchí xiàqu.','Việc này rất khó, nhưng tôi phải kiên trì đến cùng.','坚持下去'),after:c('这件事很难，但我要继续下去。','Zhè jiàn shì hěn nán, dàn wǒ yào jìxù xiàqu.','Việc này rất khó, nhưng tôi phải tiếp tục đến cùng (nghe nhẹ hơn về sự gian khổ).','继续下去')}],
 nonreplace:[
  {ctx:'Nói về con đường sống, lý tưởng',kind:'unnatural',bad:c('我要继续走下去，走我想走的路。','Wǒ yào jìxù zǒu xiàqu, zǒu wǒ xiǎng zǒu de lù.','Tôi sẽ tiếp tục đi, đi con đường tôi muốn đi.','继续'),good:c('我要一直走下去，走我想走的路。','Wǒ yào yìzhí zǒu xiàqu, zǒu wǒ xiǎng zǒu de lù.','Tôi sẽ cứ đi mãi, đi con đường tôi muốn.','走下去'),why:'走下去 gợi hình ảnh con đường dài và sự bền bỉ; 继续 trung tính, ít gợi hình ảnh đó.'},
  {ctx:'Khi không có khó khăn, chỉ là tiếp tục',kind:'nuance',bad:c('今天的会议很顺利，我们坚持下去吧。','Jīntiān de huìyì hěn shùnlì, wǒmen jiānchí xiàqu ba.','Cuộc họp hôm nay rất suôn sẻ, chúng ta kiên trì đi tiếp nhé.','坚持下去'),good:c('今天的会议很顺利，我们继续吧。','Jīntiān de huìyì hěn shùnlì, wǒmen jìxù ba.','Cuộc họp hôm nay rất suôn sẻ, chúng ta tiếp tục nhé.','继续'),why:'坚持 gợi khó khăn; trong bối cảnh thuận lợi, câu nghe lạc nghĩa.'}],
 notes:['Có khó khăn cần vượt qua: 坚持下去. Trung tính: 继续. Đường đi, cuộc đời theo hướng nhất định: 走下去.']},
{id:'cmp-cong-dao-zi-dao',type:'struct',updated:'2026-12-08',summary:'从……到…… và 自……到……: điểm đầu và điểm cuối',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'从……到……',p:'cóng…dào…',vi:'từ … đến …',hv:'tòng · đáo',form:'从 + điểm bắt đầu + 到 + điểm kết thúc',explain:'Cấu trúc hai đầu, chỉ phạm vi từ điểm này đến điểm kia: không gian, thời gian, số lượng, mức độ. Dùng phổ biến trong khẩu ngữ và văn viết.'},
  {w:'自……到……',p:'zì…dào…',vi:'từ … đến … (văn viết, trang trọng)',hv:'tự · đáo',form:'自 + điểm bắt đầu + 到 + điểm kết thúc',explain:'Cùng cấu trúc với 从, nhưng 自 mang sắc thái văn viết, trang trọng. Thường gặp trong báo chí, văn bản, diễn văn.'}],
 deep:[
  {core:'Nêu điểm bắt đầu và điểm kết thúc. 从 là giới từ phổ biến nhất để nêu điểm xuất phát.',pos:'Giới từ (从) và cấu trúc hai đầu với 到.',patterns:['从 + địa điểm + 到 + địa điểm','从 + thời điểm + 到 + thời điểm','从 + 小 / 古 / 头 + 到 + 大 / 今 / 尾'],collocs:['从北京到上海','从早到晚','从小到大','从头到尾','从古到今'],style:'Khẩu ngữ dùng 从 rất tự nhiên. Văn viết có thể dùng 自 để đổi không khí trang trọng.',errors:['Thấy 从 là dùng 自 được ở mọi chỗ: nhiều cụm cố định không đổi được.','Dùng 从 để nói về "chuyện xảy ra từ đâu đó" nhưng không có điểm kết thúc, trường hợp này dùng 从…起 hoặc 从…开始 thì tự nhiên hơn.']},
  {core:'Cùng nghĩa với 从…到…, nhưng văn phong trang trọng hơn; hay gặp trong văn bản, báo chí, diễn văn.',pos:'Giới từ (自) và cấu trúc hai đầu với 到 hoặc 至.',patterns:['自 + địa điểm + 到 + địa điểm','自 + thời điểm + 至 + thời điểm','自 + 古 + 至 + 今'],collocs:['自古至今','自北京到上海（书面）','自始至终（不是 自…到…）'],style:'Văn viết, trang trọng. Khẩu ngữ hiếm dùng 自 trong câu này.',errors:['Dùng 自 trong câu nói thân mật, nghe cứng.','Dùng 到 hay 至 lẫn lộn: "自古到今" ít gặp hơn "自古至今".']}],
 same:['Cả hai đều nêu điểm bắt đầu và điểm kết thúc.','Cả hai có thể dùng cho không gian và thời gian.'],
 scenes:[
  {sit:'Địa điểm: đi từ thành phố này đến thành phố khác',cells:[c('从北京到上海坐高铁要四个小时。','Cóng Běijīng dào Shànghǎi zuò gāotiě yào sì ge xiǎoshí.','Từ Bắc Kinh đến Thượng Hải đi tàu cao tốc mất bốn tiếng.','从'),c('自北京到上海坐高铁要四个小时。','Zì Běijīng dào Shànghǎi zuò gāotiě yào sì ge xiǎoshí.','Từ Bắc Kinh đến Thượng Hải đi tàu cao tốc mất bốn tiếng (văn viết).','自')]},
  {sit:'Thời gian: một ngày làm việc',cells:[c('从早上到晚上，他都在工作。','Cóng zǎoshang dào wǎnshang, tā dōu zài gōngzuò.','Từ sáng đến tối, anh ấy đều làm việc.','从'),c('自早上到晚上，他都在工作。','Zì zǎoshang dào wǎnshang, tā dōu zài gōngzuò.','Từ sáng đến tối, anh ấy đều làm việc (văn viết).','自')]},
  {sit:'Phạm vi, mức độ: từ nhỏ đến lớn',cells:[c('从小到大，我都很喜欢画画。','Cóng xiǎo dào dà, wǒ dōu hěn xǐhuan huàhuà.','Từ nhỏ đến lớn, tôi luôn thích vẽ.','从'),null]},
  {sit:'Cụm cố định: từ đầu đến cuối',cells:[c('从头到尾，他都很认真。','Cóng tóu dào wěi, tā dōu hěn rènzhēn.','Từ đầu đến cuối, anh ấy đều rất nghiêm túc.','从'),null]}],
 replace:[
  {ctx:'Điểm đầu và điểm cuối của một khoảng không gian hoặc thời gian trong văn viết',words:'从 / 自',level:'partial',explain:'Khi chỉ khoảng cách hoặc khoảng thời gian rõ ràng, hai bên đổi được cho nhau. 从 tự nhiên trong khẩu ngữ; 自 hợp với văn bản trang trọng.',before:c('从北京到上海坐高铁要四个小时。','Cóng Běijīng dào Shànghǎi zuò gāotiě yào sì ge xiǎoshí.','Từ Bắc Kinh đến Thượng Hải đi tàu cao tốc mất bốn tiếng.','从'),after:c('自北京到上海坐高铁要四个小时。','Zì Běijīng dào Shànghǎi zuò gāotiě yào sì ge xiǎoshí.','Từ Bắc Kinh đến Thượng Hải đi tàu cao tốc mất bốn tiếng (văn viết).','自')}],
 nonreplace:[
  {ctx:'Cụm cố định không đổi được',kind:'unnatural',bad:c('他自头到尾都没有说话。','Tā zì tóu dào wěi dōu méiyǒu shuōhuà.','Anh ấy từ đầu đến cuối không nói gì.','自'),good:c('他从头到尾都没有说话。','Tā cóng tóu dào wěi dōu méiyǒu shuōhuà.','Anh ấy từ đầu đến cuối không nói gì.','从'),why:'从头到尾 là cụm cố định; 自头到尾 không tồn tại trong cách dùng này. Lưu ý 自始至终 là một cụm khác.'},
  {ctx:'Nguồn tin, nguồn kiến thức',kind:'nuance',bad:c('我自朋友那儿听说了这件事。','Wǒ zì péngyou nàr tīngshuō le zhè jiàn shì.','Tôi nghe chuyện này từ bạn (nghe gượng).','自'),good:c('我从朋友那儿听说了这件事。','Wǒ cóng péngyou nàr tīngshuō le zhè jiàn shì.','Tôi nghe chuyện này từ bạn.','从'),why:'从 dùng được để nêu nguồn (从…那儿听说, 从书上学). Câu với 自 không tự nhiên trong khẩu ngữ.'}],
 notes:['Khẩu ngữ, cụm cố định: 从. Văn viết, khoảng không gian hay thời gian trang trọng: 自 cũng được. Cụm 从头到尾, 从来, 从小到大 giữ nguyên 从.','Khi đối chiếu, đặt 从 và 自 cạnh nhau: 从北京到上海 (đời thường) / 自北京到上海 (văn bản).','Văn viết trang trọng: 自……至…… (từ … đến …, cô đọng) và 由……至…… (phạm vi, thời gian, tuyến đường). 至 đã mang nghĩa “đến”, nên không ghép 至……到…… như một cặp.']},
{id:'cmp-cong-yilai-zi-yilai',type:'struct',updated:'2026-12-08',summary:'从……以来 và 自……以来: kể từ khi',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'从……以来',p:'cóng…yǐlái',vi:'kể từ khi … đến nay',hv:'tòng · dĩ lai',form:'从 + mốc thời gian quá khứ + 以来',explain:'Nêu mốc thời gian trong quá khứ và kéo dài đến hiện tại. Dùng phổ biến trong khẩu ngữ lẫn văn viết.'},
  {w:'自……以来',p:'zì…yǐlái',vi:'kể từ khi … (trang trọng)',hv:'tự · dĩ lai',form:'自 + mốc thời gian quá khứ + 以来',explain:'Cùng nghĩa với 从…以来 nhưng trang trọng hơn; hay gặp trong báo chí, diễn văn, tài liệu chính sách.'}],
 deep:[
  {core:'Mốc thời gian quá khứ đến hiện tại; câu thường mô tả tình trạng kéo dài tới nay.',pos:'Giới từ (从) kết hợp với 以来 (hậu tố thời gian).',patterns:['从 + mốc thời gian + 以来，…','…以来，一直…','从…以来 + 就 / 一直 / 没有'],collocs:['从去年以来','从上次见面以来','从那以后以来'],style:'Khẩu ngữ và văn viết đều dùng được.',errors:['Dùng với mốc tương lai, ví dụ "从明天以来", không hợp lý.','Thêm 以后 thừa sau 以来 khi nói "kể từ đó trở đi".']},
  {core:'Cùng nghĩa, trang trọng hơn. Hay đi với các mốc lớn như cải cách, sự kiện lịch sử.',pos:'Giới từ (自) kết hợp với 以来.',patterns:['自 + sự kiện lớn + 以来','自…以来，…'],collocs:['自改革开放以来','自成立以来','自那时以来'],style:'Văn bản, báo chí, diễn văn.',errors:['Dùng 自…以来 trong khẩu ngữ hằng ngày, câu nghe như đọc văn bản.']}],
 same:['Đều nêu mốc thời gian quá khứ và tình trạng kéo dài đến nay.'],
 scenes:[
  {sit:'Mốc thời gian cá nhân',cells:[c('从去年以来，我一直在学习汉语。','Cóng qùnián yǐlái, wǒ yìzhí zài xuéxí Hànyǔ.','Kể từ năm ngoái, tôi vẫn luôn học tiếng Trung.','从'),null]},
  {sit:'Sự kiện lớn của đất nước, tổ chức',cells:[c('从改革开放以来，经济发展很快。','Cóng gǎigé kāifàng yǐlái, jīngjì fāzhǎn hěn kuài.','Kể từ khi cải cách mở cửa, kinh tế phát triển rất nhanh.','从'),c('自改革开放以来，经济发展很快。','Zì gǎigé kāifàng yǐlái, jīngjì fāzhǎn hěn kuài.','Kể từ khi cải cách mở cửa, kinh tế phát triển rất nhanh (văn bản).','自')]},
  {sit:'Mốc gặp nhau gần đây',cells:[c('从上次见面以来，他瘦了很多。','Cóng shàng cì jiànmiàn yǐlái, tā shòu le hěn duō.','Kể từ lần gặp trước, anh ấy gầy đi nhiều.','从'),null]},
  ],
 replace:[
  {ctx:'Nói về mốc thời gian quá khứ, văn phong trung tính',words:'从…以来 / 自…以来',level:'partial',explain:'Có thể đổi nhau khi mốc thời gian là một sự kiện lớn. Trong khẩu ngữ hay mốc cá nhân, chỉ 从 tự nhiên.',before:c('从改革开放以来，我们取得了很大进步。','Cóng gǎigé kāifàng yǐlái, wǒmen qǔdé le hěn dà jìnbù.','Kể từ khi cải cách mở cửa, chúng ta đã đạt nhiều tiến bộ lớn.','从'),after:c('自改革开放以来，我们取得了很大进步。','Zì gǎigé kāifàng yǐlái, wǒmen qǔdé le hěn dà jìnbù.','Kể từ khi cải cách mở cửa, chúng ta đã đạt nhiều tiến bộ lớn (trang trọng).','自')}],
 nonreplace:[
  {ctx:'Mốc thời gian tương lai',kind:'grammar',bad:c('从明天以来，我每天都早起。','Cóng míngtiān yǐlái, wǒ měitiān dōu zǎoqǐ.','Từ ngày mai trở đi (sai)','从'),good:c('从明天开始，我每天都早起。','Cóng míngtiān kāishǐ, wǒ měitiān dōu zǎoqǐ.','Từ ngày mai, tôi mỗi ngày đều dậy sớm.','从'),why:'以来 chỉ quá khứ đến hiện tại; tương lai dùng 从…开始.'},
  {ctx:'Khẩu ngữ đời thường',kind:'unnatural',bad:c('自上次见面以来，他瘦了很多。','Zì shàng cì jiànmiàn yǐlái, tā shòu le hěn duō.','Kể từ lần gặp trước anh ấy gầy đi nhiều (nghe như văn bản).','自'),good:c('从上次见面以来，他瘦了很多。','Cóng shàng cì jiànmiàn yǐlái, tā shòu le hěn duō.','Kể từ lần gặp trước anh ấy gầy đi nhiều.','从'),why:'Mốc cá nhân trong khẩu ngữ dùng 从 tự nhiên hơn.'}],
 notes:['Mốc cá nhân, khẩu ngữ: 从…以来. Sự kiện lớn, văn bản trang trọng: 自…以来 cũng được. Không dùng với mốc tương lai.']},
{id:'cmp-yinwei-youyu',type:'struct',updated:'2026-12-08',summary:'因为……和由于……: nguyên nhân',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'因为……',p:'yīnwèi…',vi:'vì … (nguyên nhân)',hv:'nhân vi',form:'因为 + nguyên nhân，(所以/就/才) + kết quả',explain:'Liên từ nêu nguyên nhân. Dùng được trong mọi tình huống, kể cả trả lời câu hỏi "为什么".'},
  {w:'由于……',p:'yóuyú…',vi:'do … (nguyên nhân, trang trọng)',hv:'do vu',form:'由于 + nguyên nhân，(因此/于是) + kết quả',explain:'Liên từ nêu nguyên nhân khách quan, trang trọng; thường gặp trong văn bản, báo cáo, thông báo.'}],
 deep:[
  {core:'Nêu nguyên nhân, dùng được cho cả lý do chủ quan và khách quan.',pos:'Liên từ, đứng đầu vế nguyên nhân.',patterns:['因为…，所以…','因为…，才…','是因为…'],collocs:['因为下雨','因为工作','是因为…'],style:'Khẩu ngữ và văn viết đều dùng được.',errors:['Thiếu 所以 khi dùng cặp 因为…所以: câu vẫn đúng nhưng thiếu liên kết.']},
  {core:'Nêu nguyên nhân khách quan, thường là sự việc, điều kiện, hoàn cảnh; trang trọng.',pos:'Liên từ, đứng đầu vế nguyên nhân.',patterns:['由于…，因此…','由于…，…'],collocs:['由于天气原因','由于政策调整','由于条件限制'],style:'Trang trọng, văn bản, báo cáo.',errors:['Dùng 由于 để trả lời "为什么", nghe cụt; chỉ nói "由于下雨" không đủ.','Dùng 由于 với cảm xúc riêng như "由于我很喜欢", không tự nhiên.']}],
 same:['Đều nêu nguyên nhân của một kết quả.','Đều có thể đi cùng cặp kết quả (所以, 因此).'],
 scenes:[
  {sit:'Lý do đời thường',cells:[c('因为下雨，我没去公园。','Yīnwèi xià yǔ, wǒ méi qù gōngyuán.','Vì trời mưa, tôi không đi công viên.','因为'),c('由于下雨，我没去公园。','Yóuyú xià yǔ, wǒ méi qù gōngyuán.','Do trời mưa, tôi không đi công viên (nghe trang trọng).','由于')]},
  {sit:'Trả lời câu hỏi "为什么"',cells:[c('为什么迟到？因为堵车。','Wèishénme chídào? Yīnwèi dǔchē.','Tại sao đến muộn? Vì kẹt xe.','因为'),null]},
  {sit:'Thông báo, báo cáo',cells:[c('因为天气原因，航班推迟了。','Yīnwèi tiānqì yuányīn, hángbān tuīchí le.','Vì lý do thời tiết, chuyến bay bị hoãn.','因为'),c('由于天气原因，航班推迟了。','Yóuyú tiānqì yuányīn, hángbān tuīchí le.','Do lý do thời tiết, chuyến bay bị hoãn.','由于')]},
  {sit:'Cảm xúc, ý muốn cá nhân',cells:[c('我因为很喜欢这本书，所以读了三遍。','Wǒ yīnwèi hěn xǐhuan zhè běn shū, suǒyǐ dú le sān biàn.','Vì tôi rất thích cuốn sách này nên đọc ba lần.','因为'),null]}],
 replace:[
  {ctx:'Nêu nguyên nhân trong câu văn trang trọng, khách quan',words:'因为 / 由于',level:'partial',explain:'Có thể đổi trong văn bản. 由于 trang trọng và khách quan hơn; 因为 linh hoạt hơn trong khẩu ngữ.',before:c('因为资金不足，项目暂停了。','Yīnwèi zījīn bùzú, xiàngmù zàntíng le.','Vì thiếu vốn, dự án tạm dừng.','因为'),after:c('由于资金不足，项目暂停了。','Yóuyú zījīn bùzú, xiàngmù zàntíng le.','Do thiếu vốn, dự án tạm dừng.','由于')}],
 nonreplace:[
  {ctx:'Trả lời câu hỏi "为什么"',kind:'grammar',bad:c('为什么迟到？由于堵车。','Wèishénme chídào? Yóuyú dǔchē.','Tại sao đến muộn? Do kẹt xe. (cụt, không tự nhiên)','由于'),good:c('为什么迟到？因为堵车。','Wèishénme chídào? Yīnwèi dǔchē.','Tại sao đến muộn? Vì kẹt xe.','因为'),why:'由于 thường cần vế kết quả đi kèm; khi trả lời ngắn, dùng 因为.'},
  {ctx:'Lý do chủ quan, cảm xúc cá nhân',kind:'unnatural',bad:c('由于我很喜欢这本书，所以读了三遍。','Yóuyú wǒ hěn xǐhuan zhè běn shū, suǒyǐ dú le sān biàn.','Do tôi rất thích cuốn sách này nên đọc ba lần (nghe gượng).','由于'),good:c('因为我很喜欢这本书，所以读了三遍。','Yīnwèi wǒ hěn xǐhuan zhè běn shū, suǒyǐ dú le sān biàn.','Vì tôi rất thích cuốn sách này nên đọc ba lần.','因为'),why:'由于 hợp với nguyên nhân khách quan; cảm xúc cá nhân dùng 因为 tự nhiên hơn.'}],
 notes:['Khẩu ngữ, trả lời "为什么", cảm xúc: 因为. Văn bản, báo cáo, nguyên nhân khách quan: 由于. Cặp kết quả: 因为…所以…, 由于…因此….']},
{id:'cmp-suiran-jinguan',type:'struct',updated:'2026-12-08',summary:'虽然……但是…… và 尽管……还是……: nhượng bộ',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'虽然……但是……',p:'suīrán…dànshì…',vi:'tuy … nhưng …',hv:'tuy nhiên · đãn thị',form:'虽然 + vế nhượng bộ，但是 + vế chính',explain:'Nêu điều đúng hoặc có thật ở vế trước rồi đối lập ở vế sau. Thường dùng khi sự việc đã rõ, khách quan.'},
  {w:'尽管……还是……',p:'jǐnguǎn…háishi…',vi:'dù … vẫn … (nhấn khó khăn)',hv:'tận quản · hoàn thị',form:'尽管 + điều kiện khó khăn，还是/仍然 + kết quả',explain:'Nêu khó khăn hoặc trở ngại rồi nhấn mạnh việc vẫn làm. Vế sau thường có 还是, 仍然, 依然.'}],
 deep:[
  {core:'Nhượng bộ: thừa nhận một điều rồi đối lập với điều khác. Thường dùng cho sự việc đã biết.',pos:'Liên từ hai vế.',patterns:['虽然…，但是…','虽然…，可是…','虽然…，不过…'],collocs:['虽然累，但是…','虽然小，但是…'],style:'Khẩu ngữ và văn viết đều dùng được.',errors:['Dùng 虽然 và 但是 cả hai lần trong một câu ngắn, nghe rườm.']},
  {core:'Nhượng bộ có nhấn mạnh: khó khăn lớn nhưng người nói vẫn làm, thường đi với 还是 hoặc 仍然 ở vế sau.',pos:'Liên từ hai vế.',patterns:['尽管…，还是…','尽管…，仍然…','尽管…，依然…'],collocs:['尽管困难，还是…','尽管如此，还是…'],style:'Văn viết và khẩu ngữ trang trọng; hay dùng trong nói về quyết tâm.',errors:['Dùng 尽管 cho sự việc hiển nhiên không có khó khăn, nghe lạc.']}],
 same:['Đều là liên từ nhượng bộ, đứng đầu vế nhượng bộ.','Đều có thể dùng trước vế "还是" hoặc "但是".'],
 scenes:[
  {sit:'Mệt nhưng vẫn làm xong',cells:[c('虽然很累，但是他还是完成了任务。','Suīrán hěn lèi, dànshì tā háishi wánchéng le rènwu.','Tuy rất mệt, nhưng anh ấy vẫn hoàn thành nhiệm vụ.','虽然'),c('尽管很累，他还是完成了任务。','Jǐnguǎn hěn lèi, tā háishi wánchéng le rènwu.','Dù rất mệt, anh ấy vẫn hoàn thành nhiệm vụ.','尽管')]},
  {sit:'Thời tiết xấu vẫn đi',cells:[c('虽然天气不好，但我们还是去了。','Suīrán tiānqì bù hǎo, dàn wǒmen háishi qù le.','Tuy thời tiết không tốt, nhưng chúng tôi vẫn đi.','虽然'),c('尽管天气不好，我们仍然去了。','Jǐnguǎn tiānqì bù hǎo, wǒmen réngrán qù le.','Dù thời tiết không tốt, chúng tôi vẫn đi.','尽管')]},
  {sit:'Sự việc hiển nhiên, nhẹ nhàng',cells:[c('虽然是夏天，早上还是挺凉快的。','Suīrán shì xiàtiān, zǎoshang háishi tǐng liángkuai de.','Tuy là mùa hè, buổi sáng vẫn khá mát.','虽然'),null]},
  {sit:'Trở ngại lớn, quyết tâm cao',cells:[null,c('尽管困难重重，他依然坚持下来了。','Jǐnguǎn kùnnan chóngchóng, tā yīrán jiānchí xiàlái le.','Dù khó khăn chồng chất, anh ấy vẫn kiên trì đến cùng.','尽管')]}],
 replace:[
  {ctx:'Nhượng bộ với khó khăn vừa phải',words:'虽然…但是… / 尽管…还是…',level:'partial',explain:'Khi khó khăn ở mức vừa phải, hai cấu trúc đổi được cho nhau. 尽管 nhấn khó khăn hơn và hay đi với 还是, 仍然.',before:c('虽然天气不好，但是我们还是去了。','Suīrán tiānqì bù hǎo, dànshì wǒmen háishi qù le.','Tuy thời tiết không tốt, nhưng chúng tôi vẫn đi.','虽然'),after:c('尽管天气不好，我们还是去了。','Jǐnguǎn tiānqì bù hǎo, wǒmen háishi qù le.','Dù thời tiết không tốt, chúng tôi vẫn đi.','尽管')}],
 nonreplace:[
  {ctx:'Sự việc hiển nhiên, không có khó khăn',kind:'nuance',bad:c('尽管是夏天，早上还是挺凉快的。','Jǐnguǎn shì xiàtiān, zǎoshang háishi tǐng liángkuai de.','Dù là mùa hè, buổi sáng vẫn khá mát (nghe như có khó khăn lớn).','尽管'),good:c('虽然是夏天，早上还是挺凉快的。','Suīrán shì xiàtiān, zǎoshang háishi tǐng liángkuai de.','Tuy là mùa hè, buổi sáng vẫn khá mát.','虽然'),why:'尽管 nhấn trở ngại lớn; mô tả điều hiển nhiên nhẹ nhàng thì 虽然 tự nhiên hơn.'},
  {ctx:'Vế sau không có 还是 hay 仍然',kind:'unnatural',bad:c('尽管很累，他完成了任务，但是很开心。','Jǐnguǎn hěn lèi, tā wánchéng le rènwu, dànshì hěn kāixīn.','Dù mệt, anh ấy hoàn thành nhiệm vụ nhưng rất vui (cấu trúc lạ).','尽管'),good:c('虽然很累，但是他完成了任务，还很开心。','Suīrán hěn lèi, dànshì tā wánchéng le rènwu, hái hěn kāixīn.','Tuy mệt, nhưng anh ấy hoàn thành nhiệm vụ và còn rất vui.','虽然'),why:'尽管 thường đi với 还是/仍然/依然 ở vế sau; khi không có các từ này, 虽然 hợp hơn.'}],
 notes:['Điều hiển nhiên, nhẹ nhàng: 虽然…，但是…. Khó khăn đáng kể và quyết tâm: 尽管…，还是…. Cả hai đều không dùng để nêu nguyên nhân.']},
{id:'cmp-jishi-napa',type:'struct',updated:'2026-12-08',summary:'即使……也…… và 哪怕……也……: giả định nhượng bộ',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'即使……也……',p:'jíshǐ…yě…',vi:'dù cho … cũng …',hv:'tức sử · dã',form:'即使 + điều kiện，也/都/还是 + kết quả',explain:'Giả định nhượng bộ: dù điều kiện có xảy ra thì kết quả vẫn không đổi. Dùng trong cả khẩu ngữ và văn viết.'},
  {w:'哪怕……也……',p:'nǎpà…yě…',vi:'dù chỉ … cũng …',hv:'(哪 chưa đối chiếu được) phạ · dã',form:'哪怕 + một ví dụ nhỏ / điều kiện，也/都 + kết quả',explain:'Giả định nhượng bộ có sắc thái mạnh hơn: nêu một điều tối thiểu hoặc khắc nghiệt để nhấn mạnh quyết tâm.'}],
 deep:[
  {core:'Giả định dù điều kiện thế nào, kết quả vẫn không thay đổi.',pos:'Liên từ, đứng đầu vế điều kiện.',patterns:['即使…也…','即使…都…','即使…还是…'],collocs:['即使下雨，也…','即使失败，也…'],style:'Trung tính, dùng trong mọi phong cách.',errors:['Nhầm với 如果, dùng 即使 khi điều kiện chưa chắc xảy ra mà không nhấn mạnh.']},
  {core:'Nêu điều kiện nhỏ nhất, hoặc khắc nghiệt nhất, để nhấn mạnh người nói vẫn làm.',pos:'Liên từ, đứng đầu vế điều kiện.',patterns:['哪怕…也…','哪怕…都…','哪怕只有…'],collocs:['哪怕只有一个人','哪怕一分钟','哪怕是…也…'],style:'Khẩu ngữ, cảm xúc, nhấn mạnh.',errors:['Dùng 哪怕 cho điều kiện trung tính, nghe như đang cố nhấn quá mức.']}],
 same:['Đều nêu điều kiện giả định và kết quả không đổi.','Đều đi với 也 hoặc 都 ở vế sau.'],
 scenes:[
  {sit:'Điều kiện thời tiết',cells:[c('即使下雨，我也要去。','Jíshǐ xià yǔ, wǒ yě yào qù.','Dù trời mưa, tôi vẫn phải đi.','即使'),c('哪怕下雨，我也要去。','Nǎpà xià yǔ, wǒ yě yào qù.','Dù chỉ mưa một chút, tôi cũng phải đi.','哪怕')]},
  {sit:'Điều kiện rất nhỏ, nhấn quyết tâm',cells:[null,c('哪怕只有一个人来，我也会开门。','Nǎpà zhǐ yǒu yí ge rén lái, wǒ yě huì kāimén.','Dù chỉ có một người đến, tôi cũng sẽ mở cửa.','哪怕')]},
  {sit:'Giả định khó tin',cells:[c('即使你不同意，我也会坚持。','Jíshǐ nǐ bù tóngyì, wǒ yě huì jiānchí.','Dù anh không đồng ý, tôi cũng sẽ kiên trì.','即使'),null]},
  {sit:'Kết quả không đổi trong mọi hoàn cảnh',cells:[c('即使失败了，我们也不会放弃。','Jíshǐ shībài le, wǒmen yě bú huì fàngqì.','Dù thất bại, chúng tôi cũng sẽ không từ bỏ.','即使'),c('哪怕失败了，我们也不会放弃。','Nǎpà shībài le, wǒmen yě bú huì fàngqì.','Dù chỉ thất bại một chút, chúng tôi cũng không từ bỏ.','哪怕')]}],
 replace:[
  {ctx:'Điều kiện giả định thông thường',words:'即使 / 哪怕',level:'partial',explain:'Khi điều kiện đơn giản, hai từ đổi được. 哪怕 nghe mạnh và cảm xúc hơn; 即使 trung tính hơn.',before:c('即使天气不好，我们也要出发。','Jíshǐ tiānqì bù hǎo, wǒmen yě yào chūfā.','Dù thời tiết không tốt, chúng tôi cũng phải xuất phát.','即使'),after:c('哪怕天气不好，我们也要出发。','Nǎpà tiānqì bù hǎo, wǒmen yě yào chūfā.','Dù thời tiết không tốt (có chút cũng vậy), chúng tôi cũng phải xuất phát.','哪怕')}],
 nonreplace:[
  {ctx:'Điều kiện là một ví dụ nhỏ, số lượng tối thiểu',kind:'nuance',bad:c('即使只有一个人来，我也会开门。','Jíshǐ zhǐ yǒu yí ge rén lái, wǒ yě huì kāimén.','Dù chỉ có một người đến, tôi cũng sẽ mở cửa (nghe ít nhấn mạnh hơn).','即使'),good:c('哪怕只有一个人来，我也会开门。','Nǎpà zhǐ yǒu yí ge rén lái, wǒ yě huì kāimén.','Dù chỉ có một người đến, tôi cũng sẽ mở cửa.','哪怕'),why:'哪怕 nhấn mạnh điều kiện tối thiểu; 即使 không làm nổi bật được sự tối thiểu này.'},
  {ctx:'Điều kiện chưa biết, giả định chung',kind:'unnatural',bad:c('哪怕明天天气好，我们也去不了。','Nǎpà míngtiān tiānqì hǎo, wǒmen yě qù bù liǎo.','Dù ngày mai trời đẹp, chúng ta cũng không đi được (nghe gượng).','哪怕'),good:c('即使明天天气好，我们也去不了。','Jíshǐ míngtiān tiānqì hǎo, wǒmen yě qù bù liǎo.','Dù ngày mai trời đẹp, chúng ta cũng không đi được.','即使'),why:'Giả định trung tính, không nhấn mạnh gì, dùng 即使 tự nhiên hơn.'}],
 notes:['Giả định thông thường, trung tính: 即使. Nhấn một điều nhỏ hoặc tối thiểu để thể hiện quyết tâm: 哪怕.']},
{id:'cmp-anzhao-genju',type:'struct',updated:'2026-12-08',summary:'按照 và 根据: theo, dựa vào',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'按照',p:'ànzhào',vi:'theo (quy định, kế hoạch, thói quen)',hv:'án chiếu',form:'按照 + quy định / kế hoạch / thói quen',explain:'Giới từ nêu chuẩn mực phải theo đúng. Đi với quy định, kế hoạch, lịch trình, cách làm đã định.'},
  {w:'根据',p:'gēnjù',vi:'dựa vào (thông tin, tình hình, căn cứ)',hv:'căn cứ',form:'根据 + thông tin / tình hình / căn cứ',explain:'Giới từ nêu căn cứ để đưa ra kết luận hoặc quyết định. Đi với thông tin, số liệu, tình hình thực tế.'}],
 deep:[
  {core:'Làm đúng theo một chuẩn đã có sẵn.',pos:'Giới từ.',patterns:['按照…规定 / 计划 / 时间','按照…的方法'],collocs:['按照规定','按照计划','按照习惯'],style:'Trung tính, hay gặp trong quy định, hướng dẫn.',errors:['Dùng 按照 khi chỉ muốn nêu căn cứ thông tin, nghe không đúng.']},
  {core:'Dựa vào thông tin, tình hình để kết luận hoặc quyết định.',pos:'Giới từ.',patterns:['根据…情况 / 数据 / 调查','根据…，…','根据…来看'],collocs:['根据情况','根据调查','根据天气'],style:'Trung tính, dùng nhiều trong báo cáo và đời sống.',errors:['Dùng 根据 cho việc phải làm đúng theo luật, nên dùng 按照.']}],
 same:['Cả hai đều là giới từ nêu căn cứ, có thể đứng đầu câu.','Đều dùng được với "规定", "情况".'],
 scenes:[
  {sit:'Làm đúng quy định',cells:[c('我们按照规定办事。','Wǒmen ànzhào guīdìng bànshì.','Chúng tôi làm việc theo đúng quy định.','按照'),c('我们根据规定办事。','Wǒmen gēnjù guīdìng bànshì.','Chúng tôi làm việc dựa vào quy định (nghe gượng).','根据')]},
  {sit:'Căn cứ vào số liệu',cells:[null,c('根据调查，大多数人支持这个方案。','Gēnjù diàochá, dàduōshù rén zhīchí zhège fāng\'àn.','Dựa vào khảo sát, phần lớn người ủng hộ phương án này.','根据')]},
  {sit:'Theo lịch trình',cells:[c('请按照时间表准备。','Qǐng ànzhào shíjiānbiǎo zhǔnbèi.','Xin chuẩn bị theo lịch trình.','按照'),null]},
  {sit:'Đưa ra quyết định theo tình hình',cells:[null,c('我们根据天气情况调整计划。','Wǒmen gēnjù tiānqì qíngkuàng tiáozhěng jìhuà.','Chúng tôi điều chỉnh kế hoạch dựa vào tình hình thời tiết.','根据')]}],
 replace:[
  {ctx:'Căn cứ chung, không rõ là quy định hay thông tin',words:'按照 / 根据',level:'context',explain:'Chỉ đổi được khi câu nói về việc làm có căn cứ rõ. Khi căn cứ là quy định hoặc kế hoạch cụ thể, dùng 按照; khi căn cứ là thông tin, tình hình, dùng 根据.',before:c('按照这个标准，他的成绩合格。','Ànzhào zhège biāozhǔn, tā de chéngjì hégé.','Theo tiêu chuẩn này, thành tích của anh ấy đạt.','按照'),after:c('根据这个标准，他的成绩合格。','Gēnjù zhège biāozhǔn, tā de chéngjì hégé.','Dựa vào tiêu chuẩn này, thành tích của anh ấy đạt.','根据')}],
 nonreplace:[
  {ctx:'Căn cứ là thông tin, số liệu',kind:'unnatural',bad:c('按照调查，大多数人支持这个方案。','Ànzhào diàochá, dàduōshù rén zhīchí zhège fāng\'àn.','Theo khảo sát, phần lớn người ủng hộ phương án này (không tự nhiên).','按照'),good:c('根据调查，大多数人支持这个方案。','Gēnjù diàochá, dàduōshù rén zhīchí zhège fāng\'àn.','Dựa vào khảo sát, phần lớn người ủng hộ phương án này.','根据'),why:'按照 chỉ chuẩn mực để làm theo; số liệu, khảo sát là căn cứ để suy ra, dùng 根据.'},
  {ctx:'Việc phải làm theo đúng quy tắc',kind:'nuance',bad:c('根据时间表准备，不能迟到。','Gēnjù shíjiānbiǎo zhǔnbèi, bùnéng chídào.','Dựa vào lịch trình chuẩn bị, không được đến muộn.','根据'),good:c('按照时间表准备，不能迟到。','Ànzhào shíjiānbiǎo zhǔnbèi, bùnéng chídào.','Theo đúng lịch trình chuẩn bị, không được đến muộn.','按照'),why:'Lịch trình phải làm đúng theo, nên dùng 按照; 根据 nghe như chỉ tham khảo.'}],
 notes:['Làm đúng quy định, kế hoạch, thói quen: 按照. Căn cứ vào thông tin, số liệu, tình hình: 根据.']},
{id:'cmp-tongguo-jingguo',type:'struct',updated:'2026-12-08',summary:'通过 và 经过: thông qua, trải qua',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'通过',p:'tōngguò',vi:'thông qua; bằng cách; được duyệt',hv:'thông quá',form:'通过 + phương tiện / cách thức / quy trình',explain:'Động từ hoặc giới từ. Chỉ phương tiện, cách thức, hoặc việc được duyệt, đậu qua một quy trình.'},
  {w:'经过',p:'jīngguò',vi:'trải qua; đi qua; sau khi',hv:'kinh quá',form:'经过 + quá trình / thời gian / sự việc',explain:'Động từ hoặc danh từ. Chỉ quá trình, thời gian hoặc sự việc đã xảy ra; cũng là "đi ngang qua".'}],
 deep:[
  {core:'Qua một phương tiện, cách thức, hoặc một khâu kiểm tra, sự phê duyệt.',pos:'Giới từ / động từ.',patterns:['通过 + phương tiện / cách làm','通过 + 考试 / 审核 / 投票'],collocs:['通过网络','通过考试','通过审核','通过努力'],style:'Trung tính, dùng nhiều trong công việc và thi cử.',errors:['Dùng 通过 để nói quãng thời gian, như "通过三个小时", không đúng.']},
  {core:'Trải qua một quá trình hoặc khoảng thời gian; cũng là đi ngang qua một nơi.',pos:'Động từ / giới từ.',patterns:['经过 + thời gian / quá trình','经过…的努力'],collocs:['经过三小时','经过这件事','经过一番努力'],style:'Trung tính; hay dùng để kể lại việc đã xảy ra.',errors:['Dùng 经过 để nói phương tiện, như "经过网络买票", không tự nhiên.']}],
 same:['Đều là động từ / giới từ, có thể đứng sau chủ ngữ.','Đều có thể đi với "努力".'],
 scenes:[
  {sit:'Phương tiện, cách thức',cells:[c('我通过网络买到了票。','Wǒ tōngguò wǎngluò mǎi dào le piào.','Tôi mua được vé qua mạng.','通过'),c('我经过网络买到了票。','Wǒ jīngguò wǎngluò mǎi dào le piào.','(không tự nhiên)','经过')]},
  {sit:'Khoảng thời gian trôi qua',cells:[c('经过三个小时，我们才到达。','Jīngguò sān ge xiǎoshí, wǒmen cái dàodá.','Sau ba tiếng, chúng tôi mới đến.','经过'),null]},
  {sit:'Vượt qua khâu kiểm tra',cells:[c('他通过了面试。','Tā tōngguò le miànshì.','Anh ấy đã vượt qua buổi phỏng vấn.','通过'),null]},
  {sit:'Quá trình trải qua',cells:[null,c('经过多年努力，他终于成功了。','Jīngguò duō nián nǔlì, tā zhōngyú chénggōng le.','Trải qua nhiều năm nỗ lực, cuối cùng anh ấy đã thành công.','经过')]}],
 replace:[
  {ctx:'Nói về việc đạt được điều gì sau quá trình',words:'通过 / 经过',level:'context',explain:'Khi nói "qua một quá trình", hai từ đôi khi đổi được. 通过 nhấn phương thức và sự duyệt; 经过 nhấn quá trình trải qua.',before:c('经过大家的努力，项目完成了。','Jīngguò dàjiā de nǔlì, xiàngmù wánchéng le.','Qua nỗ lực của mọi người, dự án đã hoàn thành.','经过'),after:c('通过大家的努力，项目完成了。','Tōngguò dàjiā de nǔlì, xiàngmù wánchéng le.','Thông qua nỗ lực của mọi người, dự án đã hoàn thành.','通过')}],
 nonreplace:[
  {ctx:'Khoảng thời gian',kind:'unnatural',bad:c('通过三个小时，我们才到达。','Tōngguò sān ge xiǎoshí, wǒmen cái dàodá.','Thông qua ba tiếng, chúng tôi mới đến (không tự nhiên).','通过'),good:c('经过三个小时，我们才到达。','Jīngguò sān ge xiǎoshí, wǒmen cái dàodá.','Sau ba tiếng, chúng tôi mới đến.','经过'),why:'Thời gian trôi qua dùng 经过; 通过 không chỉ thời gian.'},
  {ctx:'Phương tiện, cách làm',kind:'nuance',bad:c('我经过网络买到了票。','Wǒ jīngguò wǎngluò mǎi dào le piào.','Tôi trải qua mạng mua được vé (lạc nghĩa).','经过'),good:c('我通过网络买到了票。','Wǒ tōngguò wǎngluò mǎi dào le piào.','Tôi mua được vé qua mạng.','通过'),why:'Phương tiện, cách thức dùng 通过; 经过 nhấn quá trình, không nói phương tiện.'}],
 notes:['Phương tiện, cách thức, vượt qua kiểm tra: 通过. Quá trình, thời gian đã trải qua: 经过.','经由 cũng nghĩa là “thông qua”, trang trọng hơn; thường đi với nơi chốn, lộ trình (经由香港转机): dùng 经由 khi nói về tuyến đi qua.']},
{id:'cmp-ranran-keshi-danshi',type:'struct',updated:'2026-12-08',summary:'然而, 但是, 可是: ba liên từ đối lập và sắc thái khác nhau',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'然而',p:'rán’ér',vi:'tuy nhiên',hv:'nhiên nhi',form:'…，然而…',explain:'Liên từ đối lập, trang trọng. Thường gặp trong văn viết, báo cáo, bài luận.'},
{w:'但是',p:'dànshì',vi:'nhưng',hv:'đãn thị',form:'…，但是…',explain:'Liên từ đối lập, trung tính. Dùng rộng trong cả khẩu ngữ và văn viết.'},
{w:'可是',p:'kěshì',vi:'nhưng; thế mà',hv:'khả thị',form:'…，可是…',explain:'Liên từ đối lập, tự nhiên trong hội thoại. Có thể dùng để nhấn mạnh ý “thật ra, đúng là”.'}
],
deep:[
{core:'Chuyển ý đối lập với kết quả không như mong đợi.',pos:'Liên từ.',patterns:['…，然而…','虽然…，然而…','然而 + 结果 / 事实'],collocs:['然而事实是','然而结果','然而，…'],style:'Trang trọng; hay gặp trong văn viết, báo cáo, bài luận.',errors:['Dùng 然而 trong hội thoại đời thường nghe cứng; nên dùng 但是 hoặc 可是.']},
{core:'Nối hai vế đối lập, dùng được ở mọi phong cách.',pos:'Liên từ.',patterns:['…，但是…','不是…，但是…','但是 + 主语 + …'],collocs:['但是没有','但是我觉得'],style:'Trung tính, dùng nhiều nhất trong đời sống và văn viết.',errors:['Dùng 但是 để nhấn mạnh (你但是个好人) là sai; để nhấn mạnh dùng 可是.']},
{core:'Chuyển ý đối lập trong khẩu ngữ; có thể nhấn mạnh “thật ra”.',pos:'Liên từ; phó từ nhấn mạnh khi đứng trước danh từ.',patterns:['…，可是…','你可是 + 名词 (nhấn mạnh)','本来…，可是…'],collocs:['可是呢','可是啊','本来…可是…'],style:'Khẩu ngữ, thân mật.',errors:['Dùng 可是 trong báo cáo trang trọng nghe thiếu chỉnh chu; nên dùng 然而 hoặc 但是.']}
],
same:['Cả ba đều nối hai vế có ý đối lập.','Trong nhiều câu thông thường, 然而 và 但是 đổi được cho nhau.'],
scenes:[
{sit:'Đối lập trong câu văn bản',cells:[c('他很努力，然而结果并不理想。','Tā hěn nǔlì, rán’ér jiéguǒ bìng bù lǐxiǎng.','Anh ấy rất cố gắng, tuy nhiên kết quả chưa như mong đợi.','然而'),c('他很努力，但是结果并不理想。','Tā hěn nǔlì, dànshì jiéguǒ bìng bù lǐxiǎng.','Anh ấy rất cố gắng, nhưng kết quả chưa như mong đợi.','但是'),null]},
{sit:'Đối lập trong hội thoại',cells:[null,c('我本来想去，但是下雨了。','Wǒ běnlái xiǎng qù, dànshì xià yǔ le.','Tôi vốn định đi, nhưng trời mưa rồi.','但是'),c('我本来想去，可是下雨了。','Wǒ běnlái xiǎng qù, kěshì xià yǔ le.','Tôi vốn định đi, nhưng trời mưa rồi.','可是')]},
{sit:'Nhấn mạnh ý “thật ra”',cells:[null,null,c('你可是个好人啊！','Nǐ kěshì ge hǎorén a!','Bạn đúng là người tốt đấy!','可是')]}
],
replace:[{ctx:'Nối hai vế đối lập trong câu văn bản',words:'然而 / 但是',level:'partial',explain:'Trong nhiều câu hai từ đổi được cho nhau. 然而 trang trọng hơn, hợp với văn viết và báo cáo; 但是 trung tính.',before:c('他很努力，然而结果并不理想。','Tā hěn nǔlì, rán’ér jiéguǒ bìng bù lǐxiǎng.','Anh ấy rất cố gắng, tuy nhiên kết quả chưa như mong đợi.','然而'),after:c('他很努力，但是结果并不理想。','Tā hěn nǔlì, dànshì jiéguǒ bìng bù lǐxiǎng.','Anh ấy rất cố gắng, nhưng kết quả chưa như mong đợi.','但是')}],
nonreplace:[
{ctx:'Nhấn mạnh ý “thật ra, đúng là”',kind:'nuance',bad:c('你但是个好人。','Nǐ dànshì ge hǎorén.','Bạn nhưng là người tốt.','但是'),good:c('你可是个好人。','Nǐ kěshì ge hǎorén.','Bạn đúng là người tốt đấy.','可是'),why:'可是 có thể dùng để nhấn mạnh. 但是 chỉ nối hai vế đối lập, không mang nghĩa nhấn mạnh này.'},
{ctx:'Mở đầu lời nói thường ngày',kind:'unnatural',bad:c('然而，我们走吧。','Rán’ér, wǒmen zǒu ba.','Tuy nhiên, chúng ta đi thôi.','然而'),good:c('不过，我们走吧。','Búguò, wǒmen zǒu ba.','Thôi, chúng ta đi thôi.','不过'),why:'然而 mang sắc thái văn viết, nói trong hội thoại nghe cứng. 不过 hoặc 可是 tự nhiên hơn.'}
],
notes:['Nhớ nhanh: 可是 khẩu ngữ và có thể nhấn mạnh; 但是 trung tính; 然而 văn viết trang trọng.']},
{id:'cmp-jiang-hui-tuonglai',type:'struct',updated:'2026-12-08',summary:'将 và 会: cùng nói tương lai nhưng 将 trang trọng, 会 đa nghĩa trong khẩu ngữ',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'将',p:'jiāng',vi:'sẽ (trang trọng)',hv:'tương',form:'将 + 动词 / 将于 + 时间 + 动词',explain:'Phó từ chỉ tương lai, trang trọng, dùng trong thông báo và tin tức. Khi đứng trước tân ngữ, 将 là giới từ nghĩa “đem, đưa”.'},
{w:'会',p:'huì',vi:'sẽ; biết; có thể',hv:'hội',form:'会 + 动词',explain:'Động từ năng nguyện, dự đoán tương lai hoặc chỉ khả năng. Trong khẩu ngữ dùng đa nghĩa (会游泳 = biết bơi).'}
],
deep:[
{core:'Diễn đạt việc sắp xảy ra một cách trang trọng.',pos:'Phó từ; giới từ (将…放…).',patterns:['将 + 动词','将于 + 时间 + 动词','将 + 宾语 + 动词'],collocs:['将于明天','将来','即将'],style:'Trang trọng; hay gặp trong thông báo, tin tức, văn bản chính thức.',errors:['Dùng 将 để nói về năng lực (他将游泳) là sai; năng lực dùng 会.']},
{core:'Dự đoán tương lai hoặc chỉ năng lực.',pos:'Động từ năng nguyện.',patterns:['会 + 动词','会 + 不 + 动词','会…吗？'],collocs:['会游泳','会不会','会来'],style:'Trung tính, thông dụng trong giao tiếp.',errors:['Dùng 会 trong thông báo trang trọng nghe kém chỉnh chu hơn 将.']}
],
same:['Đều có thể diễn đạt việc sẽ xảy ra trong tương lai.','Trong câu thông báo trung tính, hai từ đổi được cho nhau.'],
scenes:[
{sit:'Thông báo chính thức',cells:[c('会议将于明天举行。','Huìyì jiāng yú míngtiān jǔxíng.','Cuộc họp sẽ được tổ chức vào ngày mai.','将'),c('会议明天会举行。','Huìyì míngtiān huì jǔxíng.','Cuộc họp ngày mai sẽ được tổ chức.','会')]},
{sit:'Dự đoán trong hội thoại',cells:[null,c('明天会下雨吗？','Míngtiān huì xià yǔ ma?','Ngày mai có mưa không?','会')]},
{sit:'Năng lực',cells:[null,c('他会游泳。','Tā huì yóuyǒng.','Anh ấy biết bơi.','会')]}
],
replace:[{ctx:'Nói về sự việc sắp xảy ra, giọng trung tính',words:'将 / 会',level:'partial',explain:'Khi nói về một sự việc sắp xảy ra trong thông báo, hai từ đổi được. 将 trang trọng; 会 thân thuộc hơn trong giao tiếp.',before:c('会议将于明天举行。','Huìyì jiāng yú míngtiān jǔxíng.','Cuộc họp sẽ được tổ chức vào ngày mai.','将'),after:c('会议明天会举行。','Huìyì míngtiān huì jǔxíng.','Cuộc họp ngày mai sẽ được tổ chức.','会')}],
nonreplace:[
{ctx:'Chỉ năng lực',kind:'grammar',bad:c('他将游泳。','Tā jiāng yóuyǒng.','Anh ấy sẽ bơi.','将'),good:c('他会游泳。','Tā huì yóuyǒng.','Anh ấy biết bơi.','会'),why:'将 chỉ tương lai, không chỉ năng lực. 会 có nghĩa “biết làm” khi nói về kỹ năng.'},
{ctx:'Câu có 将 là giới từ “đem, đưa”',kind:'grammar',bad:c('请会门关上。','Qǐng huì mén guānshàng.','Xin hãy đóng cửa lại.','会'),good:c('请将门关上。','Qǐng jiāng mén guānshàng.','Xin hãy đóng cửa lại.','将'),why:'将 ở đây là giới từ (đem, đưa). 会 không thể thay vào vị trí này.'}
],
notes:['将 đứng trước tân ngữ rồi mới đến động từ (将门关上) là giới từ, không phải phó từ tương lai.']}
];
window.HSK_SYN=[
{id:'cmp-budan-bujin',type:'struct',updated:'2026-12-08',summary:'不但……而且…… và 不仅……还……: không những … mà còn …',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'不但……而且……',p:'bùdàn…érqiě…',vi:'không những … mà còn …',hv:'bất đãn · nhi thả',form:'不但 + A，而且 + B',explain:'Liên từ nối hai ý tăng tiến. Dùng phổ biến trong khẩu ngữ và văn viết.'},
  {w:'不仅……还……',p:'bùjǐn…hái…',vi:'không chỉ … mà còn …',hv:'bất cận · hoàn',form:'不仅 + A，还/也 + B',explain:'Liên từ nối hai ý tăng tiến, văn phong trang trọng hơn. Vế sau thường dùng 还 hoặc 也.'}],
 deep:[
  {core:'Nối hai ý theo mức độ tăng dần, ý sau mạnh hơn ý trước.',pos:'Liên từ nối hai vế.',patterns:['不但…而且…','不但…还…','不但…也…'],collocs:['不但好看，而且便宜','不但会说，而且会写'],style:'Trung tính, dùng rất phổ biến.',errors:['Đặt 不但 sau chủ ngữ thứ hai, làm vế sau lệch.']},
  {core:'Cùng chức năng, văn phong trang trọng hơn; hay gặp trong văn viết, báo chí.',pos:'Liên từ nối hai vế.',patterns:['不仅…还…','不仅…也…','不仅…而且…'],collocs:['不仅如此','不仅是…还是…'],style:'Trang trọng, văn viết.',errors:['Dùng 不仅 trong câu thân mật thì nghe hơi cứng, không sai.']}],
 same:['Cùng nghĩa, cùng cấu trúc hai vế.','Cả hai đều đi được với 还, 也, 而且.'],
 scenes:[
  {sit:'Đánh giá sản phẩm',cells:[c('这个手机不但好看，而且便宜。','Zhège shǒujī bùdàn hǎokàn, érqiě piányi.','Chiếc điện thoại này không những đẹp mà còn rẻ.','不但'),c('这个手机不仅好看，还很耐用。','Zhège shǒujī bùjǐn hǎokàn, hái hěn nàiyòng.','Chiếc điện thoại này không chỉ đẹp mà còn bền.','不仅')]},
  {sit:'Năng lực của người',cells:[c('她不但会说英语，而且会说法语。','Tā bùdàn huì shuō Yīngyǔ, érqiě huì shuō Fǎyǔ.','Cô ấy không những nói tiếng Anh mà còn nói tiếng Pháp.','不但'),c('她不仅会说英语，还会说法语。','Tā bùjǐn huì shuō Yīngyǔ, hái huì shuō Fǎyǔ.','Cô ấy không chỉ nói tiếng Anh mà còn nói tiếng Pháp.','不仅')]},
  {sit:'Báo cáo, thông tin khách quan',cells:[null,c('该公司不仅扩大了规模，还提高了效率。','Gāi gōngsī bùjǐn kuòdà le guīmó, hái tígāo le xiàolǜ.','Công ty này không chỉ mở rộng quy mô mà còn nâng cao hiệu suất.','不仅')]},
  {sit:'Khẩu ngữ thân mật',cells:[c('你不但要学，还要练。','Nǐ bùdàn yào xué, hái yào liàn.','Bạn không những phải học mà còn phải luyện.','不但'),null]}],
 replace:[
  {ctx:'Nối hai ý tăng tiến trong câu thông thường',words:'不但 / 不仅',level:'full',explain:'Trong phần lớn câu thông thường, hai cặp có thể đổi cho nhau mà nghĩa không đổi. 不仅 hợp văn viết hơn.',before:c('他不但聪明，而且很努力。','Tā bùdàn cōngming, érqiě hěn nǔlì.','Anh ấy không những thông minh mà còn chăm chỉ.','不但'),after:c('他不仅聪明，还很努力。','Tā bùjǐn cōngming, hái hěn nǔlì.','Anh ấy không chỉ thông minh mà còn chăm chỉ.','不仅')}],
 nonreplace:[
  {ctx:'Vế sau phải là ý tăng tiến, không phải đối lập',kind:'nuance',bad:c('不但很贵，而且质量很差，所以我买了。','Bùdàn hěn guì, érqiě zhìliàng hěn chà, suǒyǐ wǒ mǎi le.','Không những đắt mà còn chất lượng kém, nên tôi mua (lạc ý).','不但'),good:c('虽然很贵，但是质量很好，所以我买了。','Suīrán hěn guì, dànshì zhìliàng hěn hǎo, suǒyǐ wǒ mǎi le.','Tuy đắt, nhưng chất lượng tốt nên tôi mua.','虽然'),why:'不但…而且 nối hai ý cùng chiều; ý đối lập dùng 虽然…但是. Câu gốc đổi ý nên không hợp.'},
  {ctx:'Chủ ngữ ở hai vế khác nhau',kind:'grammar',bad:c('他不但我会说汉语。','Tā bùdàn wǒ huì shuō Hànyǔ.','Anh ấy không những tôi biết nói tiếng Trung. (sai)','不但'),good:c('不但他会说汉语，我也会。','Bùdàn tā huì shuō Hànyǔ, wǒ yě huì.','Không những anh ấy biết tiếng Trung, tôi cũng biết.','不但'),why:'不但 đứng ngay trước vế có chủ ngữ hoặc đứng trước chủ ngữ; đặt sai vị trí làm câu lỗi.'}],
 notes:['Hai cặp gần như đổi cho nhau được. 不仅 trang trọng hơn; 不但 thân mật hơn. Chú ý vị trí đặt của 不但/不仅 ở trước chủ ngữ hoặc trước động từ.']},
{id:'cmp-chule-zhiwai',type:'struct',updated:'2026-12-08',summary:'除了……以外…… và 除……之外……: ngoài … ra',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'除了……以外……',p:'chúle…yǐwài…',vi:'ngoài … ra …',hv:'trừ liễu · dĩ ngoại',form:'除了 + A (以外)，B 都/还/也 …',explain:'Nêu một trường hợp được tách ra; vế sau nói về phần còn lại hoặc thêm vào.'},
  {w:'除……之外……',p:'chú…zhī wài…',vi:'ngoài … ra (văn viết)',hv:'trừ · chi ngoại',form:'除 + A + 之外，B 都/还/也 …',explain:'Cùng nghĩa, văn phong trang trọng; 之外 thường bỏ 了 và đi với 除.'}],
 deep:[
  {core:'Loại trừ hoặc bổ sung: ngoài A ra thì còn gì khác.',pos:'Giới từ / cụm giới từ.',patterns:['除了…以外，都…','除了…以外，还…','除了…，也…'],collocs:['除了他以外','除了英语以外'],style:'Khẩu ngữ và văn viết đều dùng.',errors:['Dùng sai với 都 khi ý là bổ sung: nên dùng 还 hoặc 也.']},
  {core:'Văn viết của 除了…以外.',pos:'Giới từ.',patterns:['除…之外，都…','除…之外，还…'],collocs:['除此之外','除…之外别无他法'],style:'Trang trọng.',errors:['Dùng 除…之外 trong khẩu ngữ hằng ngày, nghe cứng.']}],
 same:['Cùng nghĩa, cùng cấu trúc hai vế.'],
 scenes:[
  {sit:'Loại trừ: ai đó không đến',cells:[c('除了他以外，大家都来了。','Chúle tā yǐwài, dàjiā dōu lái le.','Ngoài anh ấy ra, mọi người đều đến.','除了'),c('除他之外，大家都来了。','Chú tā zhī wài, dàjiā dōu lái le.','Ngoài anh ấy ra, mọi người đều đến (văn viết).','之外')]},
  {sit:'Bổ sung: biết thêm một ngôn ngữ',cells:[c('除了英语以外，他还会法语。','Chúle Yīngyǔ yǐwài, tā hái huì Fǎyǔ.','Ngoài tiếng Anh, anh ấy còn biết tiếng Pháp.','除了'),c('除英语之外，他还会法语。','Chú Yīngyǔ zhī wài, tā hái huì Fǎyǔ.','Ngoài tiếng Anh ra, anh ấy còn biết tiếng Pháp.','之外')]},
  {sit:'Phương án khác',cells:[c('除了这个办法以外，没有别的选择。','Chúle zhège bànfǎ yǐwài, méiyǒu bié de xuǎnzé.','Ngoài cách này ra không còn lựa chọn nào khác.','除了'),null]},
  {sit:'Văn bản trang trọng',cells:[null,c('除此之外，我们还需要准备其他材料。','Chú cǐ zhī wài, wǒmen hái xūyào zhǔnbèi qítā cáiliào.','Ngoài ra, chúng tôi còn cần chuẩn bị các tài liệu khác.','之外')]}],
 replace:[
  {ctx:'Loại trừ hoặc bổ sung trong câu thường',words:'除了……以外 / 除……之外',level:'full',explain:'Trong phần lớn câu, hai cấu trúc đổi được cho nhau. 以外 dùng nhiều hơn trong khẩu ngữ; 之外 trang trọng.',before:c('除了周末以外，我每天都上班。','Chúle zhōumò yǐwài, wǒ měitiān dōu shàngbān.','Ngoài cuối tuần ra, ngày nào tôi cũng đi làm.','除了'),after:c('除周末之外，我每天都上班。','Chú zhōumò zhī wài, wǒ měitiān dōu shàngbān.','Ngoài cuối tuần ra, ngày nào tôi cũng đi làm.','之外')}],
 nonreplace:[
  {ctx:'Bổ sung thì không dùng 都',kind:'grammar',bad:c('除了英语以外，他都会法语。','Chúle Yīngyǔ yǐwài, tā dōu huì Fǎyǔ.','Ngoài tiếng Anh, anh ấy đều biết tiếng Pháp (sai logic).','除了'),good:c('除了英语以外，他还会法语。','Chúle Yīngyǔ yǐwài, tā hái huì Fǎyǔ.','Ngoài tiếng Anh, anh ấy còn biết tiếng Pháp.','除了'),why:'Khi là bổ sung thêm, vế sau dùng 还 hoặc 也; 都 dùng khi nói phần còn lại đều như nhau.'},
],
 notes:['Khẩu ngữ: 除了…以外. Văn viết: 除…之外. Muốn nói phần còn lại đều như nhau, dùng 都; muốn nói thêm, dùng 还 hoặc 也.']},
{id:'cmp-yinci-suoyi',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt nguyên nhân – kết quả',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'所以',p:'suǒyǐ',hv:'sở dĩ',vi:'cho nên, vì vậy',explain:'Liên từ chỉ kết quả, dùng cả khẩu ngữ và văn viết. Thường đi cặp 因为…所以…. Đứng đầu vế kết quả. Có cấu trúc 之所以…是因为….'},
  {w:'因此',p:'yīncǐ',hv:'nhân thử',vi:'do đó, vì thế',explain:'Liên từ hoặc phó từ chỉ kết quả, thiên về văn viết. Thường đi với 由于. Có thể đứng trước hoặc sau chủ ngữ.'}],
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
{id:'cmp-chuxin-chuzhong',type:'vocab',updated:'2026-12-08',summary:'Lòng ban đầu và ý định ban đầu',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'初心',p:'chūxīn',vi:'tâm nguyện ban đầu; lòng ban đầu',hv:'sơ tâm',explain:'Danh từ. Chỉ tấm lòng, lý tưởng hoặc động lực ban đầu khi bắt đầu một việc. Thường dùng khi nói về sự giữ gìn lý tưởng.'},
  {w:'初衷',p:'chūzhōng',vi:'ý định ban đầu; mục đích ban đầu',hv:'sơ trung',explain:'Danh từ. Chỉ ý muốn hoặc mục đích đã có khi quyết định làm một việc cụ thể. Thường dùng với 当初, 本来.'}],
 deep:[
  {core:'Lòng ban đầu, lý tưởng và động lực gốc của một người.',pos:'Danh từ.',patterns:['保持初心','不忘初心','…的初心'],collocs:['不忘初心','保持初心','初心不改'],style:'Trang trọng, mang sắc thái tình cảm và lý tưởng.',errors:['Dùng 初心 cho một quyết định cụ thể trong lúc nhỏ, nên dùng 初衷.']},
  {core:'Ý định hoặc mục đích lúc đầu khi làm một việc.',pos:'Danh từ.',patterns:['当初的初衷','违背初衷','不改初衷'],collocs:['违背初衷','出于初衷','初衷是…'],style:'Trung tính đến trang trọng; hay dùng khi nói về kết quả khác với ý ban đầu.',errors:['Nói 初衷 như một lý tưởng dài hạn, nên dùng 初心.']}],
 same:['Đều chỉ điểm xuất phát tinh thần của một việc.','Đều dùng được trong cụm 不忘…, 保持….'],
 scenes:[
  {sit:'Giữ lý tưởng lâu dài trong nghề',cells:[c('他一直保持着当初的初心。','Tā yìzhí bǎochí zhe dāngchū de chūxīn.','Anh ấy luôn giữ tấm lòng ban đầu.','初心'),c('他一直没有改变当初的初衷。','Tā yìzhí méiyǒu gǎibiàn dāngchū de chūzhōng.','Anh ấy chưa bao giờ thay đổi ý định ban đầu.','初衷')]},
  {sit:'Lý do làm một việc cụ thể',cells:[c('做这件事的初心很简单，就是想帮助别人。','Zuò zhè jiàn shì de chūxīn hěn jiǎndān, jiù shì xiǎng bāngzhù biérén.','Tấm lòng ban đầu khi làm việc này rất đơn giản: muốn giúp người khác.','初心'),c('我们办这个活动的初衷是让孩子们快乐。','Wǒmen bàn zhè ge huódòng de chūzhōng shì ràng háizimen kuàilè.','Ý định ban đầu khi tổ chức hoạt động này là để trẻ em vui.','初衷')]},
  {sit:'Kết quả khác với mong muốn ban đầu',cells:[null,c('这样做违背了我们的初衷。','Zhèyàng zuò wéibèi le wǒmen de chūzhōng.','Làm như vậy đi ngược với ý định ban đầu của chúng tôi.','初衷')]}],
 replace:[
  {ctx:'Nói về mục đích ban đầu của một hành động',words:'初心 / 初衷',level:'partial',explain:'Trong nhiều câu hai từ đều hợp lý. 初衷 gắn với một việc cụ thể; 初心 nghiêng về lý tưởng và giá trị lâu dài. Không khẳng định hoàn toàn có thể đổi nếu câu mang ý lý tưởng sâu.',before:c('我们的初心是帮助贫困的孩子。','Wǒmen de chūxīn shì bāngzhù pínkùn de háizi.','Tấm lòng ban đầu của chúng tôi là giúp trẻ em nghèo.','初心'),after:c('我们的初衷是帮助贫困的孩子。','Wǒmen de chūzhōng shì bāngzhù pínkùn de háizi.','Ý định ban đầu của chúng tôi là giúp trẻ em nghèo.','初衷')}],
 nonreplace:[
  {ctx:'Mục đích của một quyết định cụ thể',kind:'nuance',bad:c('我当初的初心是去那家店买东西。','Wǒ dāngchū de chūxīn shì qù nà jiā diàn mǎi dōngxi.','Tấm lòng ban đầu của tôi là đến cửa hàng đó mua đồ.','初心'),good:c('我当初的初衷是去那家店买东西。','Wǒ dāngchū de chūzhōng shì qù nà jiā diàn mǎi dōngxi.','Ý định ban đầu của tôi là đến cửa hàng đó mua đồ.','初衷'),why:'Câu với 初心 nghe như lý tưởng lớn, không khớp với việc mua đồ đơn giản; đổi sắc thái.'},
  {ctx:'Lý tưởng sống lâu dài',kind:'unnatural',bad:c('他的初衷一直陪伴着他追求音乐的梦想。','Tā de chūzhōng yìzhí péibàn zhe tā zhuīqiú yīnyuè de mèngxiǎng.','Ý định ban đầu của anh ấy luôn đồng hành với ước mơ âm nhạc.','初衷'),good:c('他的初心一直陪伴着他追求音乐的梦想。','Tā de chūxīn yìzhí péibàn zhe tā zhuīqiú yīnyuè de mèngxiǎng.','Tấm lòng ban đầu của anh ấy luôn đồng hành với ước mơ âm nhạc.','初心'),why:'Ước mơ lâu dài gắn với lý tưởng, dùng 初心 tự nhiên hơn; 初衷 nghe như mục đích của một việc.'}],
 notes:['Khi nói về lý do của một việc cụ thể, dùng 初衷. Khi nói về lý tưởng, tấm lòng lâu dài, dùng 初心.']},
{id:'cmp-juezhao-jueji',type:'vocab',updated:'2026-12-08',summary:'Tuyệt chiêu và tuyệt kỹ',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'绝招',p:'juézhāo',vi:'tuyệt chiêu; đòn độc',hv:'tuyệt chiêu',explain:'Danh từ. Chiêu thức hoặc cách làm hiệu quả, bất ngờ mà người khác ít biết. Dùng cả nghĩa đen (thể thao, võ) và nghĩa bóng (công việc, thi đấu).'},
  {w:'绝技',p:'juéjì',vi:'tuyệt kỹ',hv:'tuyệt kỹ',explain:'Danh từ. Kỹ năng đặc biệt, đạt đến mức rất cao, thường gắn với nghề thủ công, biểu diễn hoặc võ thuật.'}],
 deep:[
  {core:'Một chiêu thức đặc biệt, hiệu quả, thường giữ làm đòn quyết định.',pos:'Danh từ.',patterns:['使出绝招','拿出绝招','绝招 + 是…'],collocs:['使出绝招','他的绝招','压箱底的绝招'],style:'Khẩu ngữ, sinh động; dùng được trong thể thao, trò chơi, công việc.',errors:['Dùng 绝招 cho kỹ năng nghề nghiệp kéo dài nhiều năm, nên dùng 绝技.']},
  {core:'Kỹ năng đạt đến trình độ rất cao, mang tính nghề nghiệp hoặc nghệ thuật.',pos:'Danh từ.',patterns:['身怀绝技','绝技 + 在身','练就绝技'],collocs:['身怀绝技','绝技表演','传授绝技'],style:'Trang trọng hơn một chút, gợi hình ảnh nghề truyền thống.',errors:['Dùng 绝技 cho một mẹo vặt nhỏ, nghe quá lớn.']}],
 same:['Đều chỉ điều đặc biệt, vượt trội so với người thường.','Trong võ thuật, hai từ có thể đi cùng nhau.'],
 scenes:[
  {sit:'Thi đấu, trò chơi',cells:[c('他在最后关头使出了绝招。','Tā zài zuìhòu guāntóu shǐchū le juézhāo.','Vào phút cuối, anh ấy tung ra tuyệt chiêu.','绝招'),c('他在比赛中展示了绝技。','Tā zài bǐsài zhōng zhǎnshì le juéjì.','Anh ấy trình diễn tuyệt kỹ trong trận đấu.','绝技')]},
  {sit:'Nghề thủ công truyền thống',cells:[null,c('这位老师傅身怀绝技。','Zhè wèi lǎo shīfu shēn huái juéjì.','Vị thợ già này có tuyệt kỹ trong người.','绝技')]},
  {sit:'Mẹo làm việc của một người',cells:[c('这是我的绝招，每次都能成功。','Zhè shì wǒ de juézhāo, měi cì dōu néng chénggōng.','Đây là tuyệt chiêu của tôi, lần nào cũng thành công.','绝招'),null]}],
 replace:[
  {ctx:'Võ thuật, trình diễn',words:'绝招 / 绝技',level:'context',explain:'Trong võ thuật hoặc biểu diễn, hai từ có thể thay nhau. Tuy vậy 绝招 nhấn chiêu cụ thể, 绝技 nhấn năng lực nghề nghiệp.',before:c('他练成了一套绝招。','Tā liànchéng le yí tào juézhāo.','Anh ấy luyện được một bộ tuyệt chiêu.','绝招'),after:c('他练成了一套绝技。','Tā liànchéng le yí tào juéjì.','Anh ấy luyện được một bộ tuyệt kỹ.','绝技')}],
 nonreplace:[
  {ctx:'Kỹ năng nghề nghiệp lâu năm',kind:'nuance',bad:c('这位木匠有一手绝招，能做出精美的家具。','Zhè wèi mùjiàng yǒu yì shǒu juézhāo, néng zuò chū jīngměi de jiāju.','Người thợ mộc này có một tuyệt chiêu, làm được đồ gỗ đẹp.','绝招'),good:c('这位木匠有一手绝技，能做出精美的家具。','Zhè wèi mùjiàng yǒu yì shǒu juéjì, néng zuò chū jīngměi de jiāju.','Người thợ mộc này có tuyệt kỹ, làm được đồ gỗ đẹp.','绝技'),why:'绝招 nghe như một mẹo đặc biệt; tay nghề lâu năm cần 绝技 để đúng nghĩa.'},
  {ctx:'Mẹo nhỏ trong trò chơi',kind:'unnatural',bad:c('他身怀绝技，在游戏里一直赢。','Tā shēn huái juéjì, zài yóuxì lǐ yìzhí yíng.','Anh ấy có tuyệt kỹ trong người, trong game luôn thắng.','绝技'),good:c('他有一个绝招，在游戏里一直赢。','Tā yǒu yí ge juézhāo, zài yóuxì lǐ yìzhí yíng.','Anh ấy có một tuyệt chiêu, trong game luôn thắng.','绝招'),why:'身怀绝技 gợi kỹ năng lớn; mẹo trong trò chơi thường dùng 绝招.'}],
 notes:['Chiêu thức, mẹo quyết định: 绝招. Tay nghề, năng lực đạt đỉnh: 绝技.']},
{id:'cmp-wulun-bulun',type:'vocab',updated:'2026-12-08',summary:'Bất kể thế nào',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'无论如何',p:'wúlùn rúhé',vi:'dù thế nào; bằng mọi giá',hv:'vô luận như hà',explain:'Phó từ, thường kết hợp với 都, 也, 要. Nhấn mạnh kết quả không đổi bất kể điều kiện.'},
  {w:'不论如何',p:'bùlùn rúhé',vi:'dù thế nào',hv:'bất luận như hà',explain:'Phó từ, nghĩa gần như 无论如何. Dùng được trong cùng loại câu, có phần ít phổ biến hơn trong khẩu ngữ.'}],
 deep:[
  {core:'Dù điều kiện thế nào, kết quả vẫn như vậy hoặc người nói vẫn làm.',pos:'Phó từ (cụm).',patterns:['无论如何 + 都 / 也 + 要 / 不','无论如何，…'],collocs:['无论如何都要','无论如何也不','无论如何一定'],style:'Trung tính đến hơi trang trọng; hay dùng trong cam kết.',errors:['Dùng 无论如何 với câu hỏi, không tự nhiên.']},
  {core:'Giống 无论如何, nhấn mạnh sự không thay đổi.',pos:'Phó từ (cụm).',patterns:['不论如何 + 都 / 也','不论…都…'],collocs:['不论如何都','不论如何也'],style:'Trung tính, ít gặp hơn 无论 trong khẩu ngữ.',errors:['Nhầm 不论 với 不 + 论 (không bàn luận); đây là một cụm từ.']}],
 same:['Nghĩa gần như giống nhau: dù thế nào thì vẫn...','Đều kết hợp tốt với 都, 也.'],
 scenes:[
  {sit:'Cam kết làm việc',cells:[c('无论如何，我都会把这件事做好。','Wúlùn rúhé, wǒ dōu huì bǎ zhè jiàn shì zuò hǎo.','Dù thế nào, tôi cũng sẽ làm tốt việc này.','无论如何'),c('不论如何，我都会把这件事做好。','Bùlùn rúhé, wǒ dōu huì bǎ zhè jiàn shì zuò hǎo.','Dù thế nào, tôi cũng sẽ làm tốt việc này.','不论如何')]},
  {sit:'Phủ nhận, từ chối mạnh',cells:[c('无论如何，我也不会同意。','Wúlùn rúhé, wǒ yě bú huì tóngyì.','Dù thế nào tôi cũng không đồng ý.','无论如何'),null]},
  {sit:'Điều kiện khác nhau vẫn có kết quả',cells:[null,c('不论如何，结果都一样。','Bùlùn rúhé, jiéguǒ dōu yíyàng.','Dù thế nào, kết quả vẫn như nhau.','不论如何')]}],
 replace:[
  {ctx:'Cam kết, khẳng định',words:'无论如何 / 不论如何',level:'partial',explain:'Trong văn viết và khẩu ngữ, 无论如何 phổ biến hơn. Câu có sắc thái trang trọng vẫn có thể dùng 不论如何. Không có khác biệt nghĩa đáng kể trong phần lớn trường hợp.',before:c('无论如何，我们都要完成任务。','Wúlùn rúhé, wǒmen dōu yào wánchéng rènwu.','Dù thế nào chúng ta cũng phải hoàn thành nhiệm vụ.','无论如何'),after:c('不论如何，我们都要完成任务。','Bùlùn rúhé, wǒmen dōu yào wánchéng rènwu.','Dù thế nào chúng ta cũng phải hoàn thành nhiệm vụ.','不论如何')}],
 nonreplace:[
  {ctx:'Đặt cùng 无论 / 不论 trong câu hỏi',kind:'grammar',bad:c('无论如何你要去吗？','Wúlùn rúhé nǐ yào qù ma?','Dù thế nào bạn có đi không? (không tự nhiên)','无论如何'),good:c('无论你去不去，我都会去。','Wúlùn nǐ qù bú qù, wǒ dōu huì qù.','Dù bạn đi hay không, tôi cũng sẽ đi.','无论'),why:'无论如何 là phó từ nhấn mạnh kết quả; để nêu điều kiện, dùng 无论 + câu điều kiện.'},
],
 notes:['Phần lớn trường hợp có thể đổi. 无论 thường gặp hơn trong khẩu ngữ hiện đại. Không dùng để nêu điều kiện trong câu hỏi.']},
{id:'cmp-yushi-yiner',type:'struct',updated:'2026-12-08',summary:'于是 và 因而: nên đó, do đó',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'于是',p:'yúshì',vi:'thế là; rồi thì; bèn',hv:'vu thị',form:'…，于是 + hành động / sự việc tiếp theo',explain:'Liên từ chỉ trình tự: một việc xảy ra, rồi sau đó xuất hiện hành động hay sự việc kế tiếp. Thường dùng trong kể chuyện.'},
  {w:'因而',p:'yīn\'ér',vi:'do đó; vì vậy (nguyên nhân dẫn đến kết quả)',hv:'nhân nhi',form:'…，因而 + kết quả',explain:'Liên từ chỉ nguyên nhân dẫn đến kết quả, trang trọng; ít dùng hơn 因此.'}],
 deep:[
  {core:'Chỉ trình tự: một việc xong thì có việc kế tiếp; mang tính kể chuyện.',pos:'Liên từ.',patterns:['…，于是…','听了…，于是…','…，于是就…'],collocs:['于是他走了','于是大家都笑了','于是就…'],style:'Văn kể chuyện, khẩu ngữ đều dùng được.',errors:['Dùng 于是 để nêu nguyên nhân khách quan, nghe không đúng nghĩa.']},
  {core:'Chỉ kết quả do nguyên nhân trước đó; trang trọng.',pos:'Liên từ.',patterns:['…，因而…','由于…，因而…'],collocs:['因而得到','因而受到','因而产生'],style:'Văn viết, báo cáo, phân tích.',errors:['Dùng 因而 cho hành động kế tiếp trong câu chuyện, câu nghe cứng.']}],
 same:['Đều dùng ở vế sau để nối kết quả.','Đều dùng được trong câu văn viết.'],
 scenes:[
  {sit:'Kể chuyện: hành động kế tiếp',cells:[c('他听了这个消息，于是马上出发了。','Tā tīng le zhège xiāoxi, yúshì mǎshàng chūfā le.','Anh ấy nghe tin, thế là lập tức xuất phát.','于是'),null]},
  {sit:'Kết quả do nguyên nhân khách quan',cells:[null,c('由于政策调整，市场因而发生了变化。','Yóuyú zhèngcè tiáozhěng, shìchǎng yīn\'ér fāshēng le biànhuà.','Do điều chỉnh chính sách, thị trường vì thế có biến đổi.','因而')]},
  {sit:'Hành động nối tiếp trong đời thường',cells:[c('天黑了，于是我们回家了。','Tiān hēi le, yúshì wǒmen huíjiā le.','Trời tối, thế là chúng tôi về nhà.','于是'),null]},
  {sit:'Báo cáo kết quả nghiên cứu',cells:[null,c('他努力学习，因而取得了好成绩。','Tā nǔlì xuéxí, yīn\'ér qǔdé le hǎo chéngjì.','Anh ấy học tập chăm chỉ, nhờ vậy đạt thành tích tốt.','因而')]}],
 replace:[
  {ctx:'Nối hai việc có quan hệ nhân quả đơn giản',words:'于是 / 因而',level:'partial',explain:'Trong câu có quan hệ nguyên nhân rõ, 因而 có thể thay 于是 nhưng nghe trang trọng hơn và nhấn kết quả.',before:c('他听了劝告，于是改变了计划。','Tā tīng le quàngào, yúshì gǎibiàn le jìhuà.','Anh ấy nghe lời khuyên, thế là thay đổi kế hoạch.','于是'),after:c('他听了劝告，因而改变了计划。','Tā tīng le quàngào, yīn\'ér gǎibiàn le jìhuà.','Anh ấy nghe lời khuyên, vì thế đã thay đổi kế hoạch.','因而')}],
 nonreplace:[
  {ctx:'Kể chuyện, hành động kế tiếp',kind:'nuance',bad:c('他听到了敲门声，因而去开门了。','Tā tīngdào le qiāomén shēng, yīn\'ér qù kāimén le.','Anh ấy nghe tiếng gõ cửa, do đó đi mở cửa (nghe văn viết).','因而'),good:c('他听到了敲门声，于是去开门了。','Tā tīngdào le qiāomén shēng, yúshì qù kāimén le.','Anh ấy nghe tiếng gõ cửa, thế là đi mở cửa.','于是'),why:'Kể chuyện nhỏ với hành động kế tiếp dùng 于是 tự nhiên; 因而 nghe như báo cáo nguyên nhân.'},
  {ctx:'Nguyên nhân khách quan, văn bản',kind:'unnatural',bad:c('由于政策调整，市场于是发生了变化。','Yóuyú zhèngcè tiáozhěng, shìchǎng yúshì fāshēng le biànhuà.','Do điều chỉnh chính sách, thị trường thế là có biến đổi (lạ, không tự nhiên).','于是'),good:c('由于政策调整，市场因而发生了变化。','Yóuyú zhèngcè tiáozhěng, shìchǎng yīn\'ér fāshēng le biànhuà.','Do điều chỉnh chính sách, thị trường vì thế có biến đổi.','因而'),why:'Quan hệ nguyên nhân – kết quả trong văn bản thường dùng 因而 hoặc 因此; 于是 thiên về trình tự.'}],
 notes:['Trình tự kể chuyện: 于是. Kết quả từ nguyên nhân, văn viết: 因而.']},
{id:'cmp-yueyue-yuefa',type:'struct',updated:'2026-12-08',summary:'越来越 và 越发: ngày càng … hơn',source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'越来越',p:'yuèláiyuè',vi:'ngày càng',hv:'việt lai việt',form:'越来越 + tính từ / động từ (xu hướng theo thời gian)',explain:'Phó từ chỉ xu hướng tăng dần theo thời gian. Dùng rất phổ biến trong khẩu ngữ.'},
  {w:'越发',p:'yuèfā',vi:'càng thêm; càng … hơn',hv:'việt phát',form:'越发 + tính từ / động từ (nhấn mạnh mức độ)',explain:'Phó từ, văn viết, nhấn mạnh mức độ càng thêm do hoàn cảnh; thường gắn với cảm xúc.'}],
 deep:[
  {core:'Tăng dần theo thời gian, mô tả xu hướng.',pos:'Phó từ.',patterns:['越来越 + 形容词','越来越 + 动词','越来越…了'],collocs:['越来越好','越来越多','越来越忙'],style:'Khẩu ngữ, rất phổ biến.',errors:['Dùng 越来越 với mốc hay một lần, không phải xu hướng.']},
  {core:'Càng thêm, nhấn mạnh mức độ do một hoàn cảnh hoặc cảm xúc; văn viết.',pos:'Phó từ.',patterns:['越发 + 形容词','越发 + 动词'],collocs:['越发动人','越发明显','越发想念'],style:'Văn viết, cảm xúc.',errors:['Dùng 越发 trong câu hỏi về xu hướng đời thường, nghe văn chương.']}],
 same:['Đều chỉ mức độ tăng dần.','Đều đi với tính từ hoặc động từ chỉ trạng thái.'],
 scenes:[
  {sit:'Xu hướng thời tiết',cells:[c('天气越来越冷了。','Tiānqì yuèláiyuè lěng le.','Thời tiết ngày càng lạnh.','越来越'),null]},
  {sit:'Cảm xúc tăng dần trong văn viết',cells:[null,c('月色下，她的容颜越发动人。','Yuè sè xià, tā de róngyán yuèfā dòngrén.','Dưới ánh trăng, dung nhan cô ấy càng thêm xúc động.','越发')]},
  {sit:'Khả năng tăng dần',cells:[c('他的汉语越来越好。','Tā de Hànyǔ yuèláiyuè hǎo.','Tiếng Trung của anh ấy ngày càng tốt.','越来越'),null]},
  {sit:'Nhớ nhung càng nhiều hơn',cells:[null,c('离家越久，我越发想念家乡。','Lí jiā yuè jiǔ, wǒ yuèfā xiǎngniàn jiāxiāng.','Càng xa nhà lâu, tôi càng nhớ quê hương hơn.','越发')]}],
 replace:[
  {ctx:'Mức độ tăng, có sắc thái cảm xúc',words:'越来越 / 越发',level:'partial',explain:'Khi nói về cảm xúc, hai từ có thể thay nhau; 越发 nghe văn chương và nhấn mức độ hơn. Với xu hướng thời gian, dùng 越来越.',before:c('她越来越想家了。','Tā yuèláiyuè xiǎng jiā le.','Cô ấy ngày càng nhớ nhà.','越来越'),after:c('她越发想家了。','Tā yuèfā xiǎng jiā le.','Cô ấy càng thêm nhớ nhà.','越发')}],
 nonreplace:[
  {ctx:'Xu hướng theo thời gian trong khẩu ngữ',kind:'unnatural',bad:c('天气越发冷了。','Tiānqì yuèfā lěng le.','Thời tiết càng thêm lạnh (nghe văn chương, không tự nhiên trong khẩu ngữ).','越发'),good:c('天气越来越冷了。','Tiānqì yuèláiyuè lěng le.','Thời tiết ngày càng lạnh.','越来越'),why:'Xu hướng thời gian đời thường dùng 越来越; 越发 nghe như miêu tả cảm xúc.'},
  {ctx:'Cấu trúc 越…越…',kind:'grammar',bad:c('越发努力，越发进步。','Yuèfā nǔlì, yuèfā jìnbù.','Càng cố gắng, càng tiến bộ (sai cấu trúc ở đây).','越发'),good:c('越努力，越进步。','Yuè nǔlì, yuè jìnbù.','Càng cố gắng càng tiến bộ.','越'),why:'Cấu trúc 越…越… dùng riêng, không dùng 越发 trong vế đầu.'}],
 notes:['Xu hướng theo thời gian, khẩu ngữ: 越来越. Mức độ tăng, văn viết, cảm xúc: 越发.']},
{id:'cmp-jun-dou',type:'vocab',updated:'2026-12-08',summary:'均 và 都: đều, tất cả; 均 trang trọng, hay đi với số liệu',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'均',p:'jūn',vi:'đều; bình quân (văn viết)',hv:'quân',explain:'Phó từ trang trọng, chỉ sự đều nhau. Hay đi với số liệu, phân chia, thông báo.'},
{w:'都',p:'dōu',vi:'đều; cũng; đã',hv:'đô',explain:'Phó từ thông dụng trong khẩu ngữ và văn viết, chỉ tất cả đều như nhau.'}
],
deep:[
{core:'Đều như nhau, thường khi chia phần hoặc nêu số liệu.',pos:'Phó từ.',patterns:['…均 + 已 / 为 / 可 + 动词','均 + 按 / 以 + 数字'],collocs:['均已到位','均匀','平均'],style:'Văn viết, thông báo, số liệu.',errors:['Dùng 均 trong hội thoại (我均喜欢) nghe gượng; dùng 都.']},
{core:'Tất cả đều; cũng; đã.',pos:'Phó từ.',patterns:['主语 + 都 + 动词','都 + 是 / 已经'],collocs:['大家都','我们都','都是'],style:'Dùng khắp nơi, cả khẩu ngữ lẫn văn viết.',errors:['Dùng 都 cho số liệu bình quân (平均每人都五本) nghe thừa; số liệu bình quân dùng 均 hoặc 平均.']}
],
same:['Đều chỉ sự tất cả cùng như nhau.','Trong câu “các…đều…”, 均 và 都 đổi được cho nhau.'],
scenes:[
{sit:'Thông báo, số liệu',cells:[c('各部门的经费均已到位。','Gè bùmén de jīngfèi jūn yǐ dàowèi.','Kinh phí của các phòng ban đều đã được cấp.','均'),c('各部门的经费都已经到位了。','Gè bùmén de jīngfèi dōu yǐjīng dàowèi le.','Kinh phí của các phòng ban đều đã được cấp.','都')]},
{sit:'Hội thoại',cells:[null,c('我们都喜欢这部电影。','Wǒmen dōu xǐhuan zhè bù diànyǐng.','Chúng tôi đều thích bộ phim này.','都')]},
{sit:'Phân chia',cells:[c('每人均分得五本书。','Měi rén jūn fēn de wǔ běn shū.','Mỗi người đều được chia năm cuốn sách.','均'),null]}
],
replace:[{ctx:'Nói “tất cả đều” trong thông báo hoặc phân chia',words:'均 / 都',level:'partial',explain:'Trong câu thông báo, hai từ đổi được. 均 trang trọng, hay đi với số liệu và phân chia; 都 dùng được trong khẩu ngữ.',before:c('各部门的经费均已到位。','Gè bùmén de jīngfèi jūn yǐ dàowèi.','Kinh phí của các phòng ban đều đã được cấp.','均'),after:c('各部门的经费都已经到位了。','Gè bùmén de jīngfèi dōu yǐjīng dàowèi le.','Kinh phí của các phòng ban đều đã được cấp.','都')}],
nonreplace:[{ctx:'Hội thoại thường ngày',kind:'unnatural',bad:c('我们均喜欢这部电影。','Wǒmen jūn xǐhuan zhè bù diànyǐng.','Chúng tôi đều thích bộ phim này.','均'),good:c('我们都喜欢这部电影。','Wǒmen dōu xǐhuan zhè bù diànyǐng.','Chúng tôi đều thích bộ phim này.','都'),why:'均 mang sắc thái trang trọng, nghe gượng trong hội thoại.'}],
notes:['均 hay đi với số liệu và phân chia; 都 là lựa chọn an toàn trong đời thường.']},
{id:'cmp-zhujian-jianjian',type:'vocab',updated:'2026-12-08',summary:'逐渐 và 渐渐: dần dần; 逐渐 trang trọng, nhấn quá trình có hướng',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'逐渐',p:'zhújiàn',vi:'dần dần; từng bước',hv:'trục tiệm',explain:'Phó từ. Nhấn quá trình tiến dần từng bước, thường có hướng thay đổi rõ. Trang trọng hơn 渐渐.'},
{w:'渐渐',p:'jiànjiàn',vi:'dần dần; từ từ',hv:'tiệm tiệm',explain:'Phó từ. Nhấn sự thay đổi từ từ, thường về cảm nhận hoặc trạng thái. Thân mật, dùng nhiều trong khẩu ngữ.'}
],
deep:[
{core:'Từng bước tiến dần, có hướng rõ.',pos:'Phó từ.',patterns:['逐渐 + 动词 / 形容词','逐渐 + 变得 / 发展 / 减少'],collocs:['逐渐发展','逐渐减少','逐渐明白'],style:'Văn viết, báo cáo, mô tả quá trình.',errors:['Dùng 逐渐 cho hành động xảy ra ngay (逐渐关上门) là không tự nhiên.']},
{core:'Từ từ, dần dần, thường về cảm nhận hoặc thói quen.',pos:'Phó từ.',patterns:['渐渐 + 动词 / 形容词','渐渐地 + 动词'],collocs:['渐渐地','渐渐习惯','渐渐变凉'],style:'Khẩu ngữ và văn viết, thân mật.',errors:['Dùng 渐渐 trong báo cáo kỹ thuật nghe chưa trang trọng; dùng 逐渐.']}
],
same:['Đều chỉ quá trình thay đổi dần dần.','Trong nhiều câu, hai từ đổi được cho nhau.'],
scenes:[
{sit:'Quá trình phát triển trong báo cáo',cells:[c('经济正在逐渐恢复。','Jīngjì zhèngzài zhújiàn huīfù.','Nền kinh tế đang dần hồi phục.','逐渐'),c('经济正在渐渐恢复。','Jīngjì zhèngzài jiànjiàn huīfù.','Nền kinh tế đang dần hồi phục.','渐渐')]},
{sit:'Thói quen trong đời sống',cells:[c('我逐渐习惯了这里的生活。','Wǒ zhújiàn xíguàn le zhèlǐ de shēnghuó.','Tôi dần quen với cuộc sống ở đây.','逐渐'),c('我渐渐习惯了这里的生活。','Wǒ jiànjiàn xíguàn le zhèlǐ de shēnghuó.','Tôi dần quen với cuộc sống ở đây.','渐渐')]}
],
replace:[{ctx:'Mô tả thay đổi dần dần',words:'逐渐 / 渐渐',level:'full',explain:'Trong nhiều câu hai từ đổi được cho nhau, khác ở sắc thái: 逐渐 trang trọng, nhấn quá trình có hướng; 渐渐 thân mật hơn.',before:c('经济正在逐渐恢复。','Jīngjì zhèngzài zhújiàn huīfù.','Nền kinh tế đang dần hồi phục.','逐渐'),after:c('经济正在渐渐恢复。','Jīngjì zhèngzài jiànjiàn huīfù.','Nền kinh tế đang dần hồi phục.','渐渐')}],
nonreplace:[{ctx:'Hành động xảy ra ngay lập tức',kind:'unnatural',bad:c('他逐渐关上了门。','Tā zhújiàn guānshàng le mén.','Anh ấy dần dần đóng cửa lại.','逐渐'),good:c('他马上关上了门。','Tā mǎshàng guānshàng le mén.','Anh ấy lập tức đóng cửa lại.','马上'),why:'逐渐 nói về quá trình kéo dài từng bước; hành động một lần xong thì dùng 马上 hoặc 立刻.'}],
notes:['逐渐 và 渐渐 đều chỉ sự dần dần; 渐渐 dùng nhiều hơn trong giao tiếp.']},
{id:'cmp-like-mashang',type:'vocab',updated:'2026-12-08',summary:'立刻 và 马上: ngay lập tức; 马上 còn có nghĩa “sắp”',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'立刻',p:'lìkè',vi:'ngay lập tức',hv:'lập khắc',explain:'Phó từ. Hành động xảy ra ngay, không chờ đợi. Trang trọng hơn 马上, hợp với thông báo và yêu cầu.'},
{w:'马上',p:'mǎshàng',vi:'ngay; lập tức; sắp',hv:'mã thượng',explain:'Phó từ. Ngay lập tức, hoặc sắp xảy ra trong thời gian rất gần. Thông dụng trong khẩu ngữ.'}
],
deep:[
{core:'Ngay lập tức, không trì hoãn.',pos:'Phó từ.',patterns:['立刻 + 动词','立刻 + 去 / 回 / 停止'],collocs:['立刻出发','立刻回复','立刻停止'],style:'Trung tính, hay dùng trong thông báo, mệnh lệnh.',errors:['Dùng 立刻 để nói việc sắp tới (明年立刻) là không tự nhiên.']},
{core:'Ngay lập tức, hoặc không lâu nữa sẽ xảy ra.',pos:'Phó từ.',patterns:['马上 + 动词','马上 + 就 + 动词','马上要 + 动词'],collocs:['马上来','马上就好','马上要到了'],style:'Khẩu ngữ thông dụng.',errors:['Dùng 马上 trong văn bản trang trọng nghe thân mật; văn bản nên dùng 立刻.']}
],
same:['Đều chỉ hành động xảy ra ngay, không chờ đợi.','马上 có thể chỉ thời gian rất gần sắp tới; 立刻 thường gắn với hành động ngay.'],
scenes:[
{sit:'Mệnh lệnh, thông báo',cells:[c('请立刻停止施工。','Qǐng lìkè tíngzhǐ shīgōng.','Xin lập tức dừng thi công.','立刻'),c('请马上停止施工。','Qǐng mǎshàng tíngzhǐ shīgōng.','Xin dừng thi công ngay.','马上')]},
{sit:'Hội thoại thường ngày',cells:[null,c('我马上就来！','Wǒ mǎshàng jiù lái!','Tôi đến ngay đây!','马上')]},
{sit:'Sắp xảy ra',cells:[null,c('火车马上要到了。','Huǒchē mǎshàng yào dào le.','Tàu sắp tới rồi.','马上')]}
],
replace:[{ctx:'Hành động ngay lập tức, trong thông báo hoặc yêu cầu',words:'立刻 / 马上',level:'partial',explain:'Khi nói về hành động ngay, hai từ đổi được. 立刻 trang trọng, hợp thông báo; 马上 thông dụng trong giao tiếp và còn có nghĩa “sắp”.',before:c('请立刻停止施工。','Qǐng lìkè tíngzhǐ shīgōng.','Xin lập tức dừng thi công.','立刻'),after:c('请马上停止施工。','Qǐng mǎshàng tíngzhǐ shīgōng.','Xin dừng thi công ngay.','马上')}],
nonreplace:[{ctx:'Sự việc sắp xảy ra trong tương lai gần',kind:'grammar',bad:c('火车立刻要到了。','Huǒchē lìkè yào dào le.','Tàu sắp tới rồi.','立刻'),good:c('火车马上要到了。','Huǒchē mǎshàng yào dào le.','Tàu sắp tới rồi.','马上'),why:'立刻 không dùng cho “sắp xảy ra”; 马上 mới có nghĩa này.'}],
notes:['Nhớ: 立刻 = ngay lập tức, văn bản; 马上 = ngay, cũng chỉ “sắp”.']},
{id:'cmp-ciwai-lingwai',type:'vocab',updated:'2026-12-08',summary:'此外 và 另外: ngoài ra; 另外 còn nghĩa “khác, riêng”',source:'Sổ tay phân biệt của người dùng, bổ sung và kiểm tra bởi Claude – chưa xác minh bởi giáo viên',
items:[
{w:'此外',p:'cǐwài',vi:'ngoài ra; thêm nữa',hv:'thử ngoại',explain:'Liên từ trang trọng, mở đầu một ý bổ sung trong văn viết.'},
{w:'另外',p:'lìngwài',vi:'ngoài ra; khác; riêng',hv:'lánh ngoại',explain:'Đại từ/liên từ khẩu ngữ thông dụng. Có thể mang nghĩa “ngoài ra” hoặc “cái khác, riêng”.'}
],
deep:[
{core:'Thêm vào đó, bổ sung một ý.',pos:'Liên từ.',patterns:['此外，主语 + …','此外，还有…'],collocs:['此外还有','除此之外'],style:'Trang trọng; văn viết, báo cáo.',errors:['Dùng 此外 để chỉ “cái khác” (我要此外的办法) nghe gượng; dùng 另外.']},
{core:'Ngoài ra; hoặc riêng, khác.',pos:'Đại từ / liên từ / tính từ (另外的).',patterns:['另外 + 名词 / 的 + 名词','另外，…','另外再说'],collocs:['另外一个','另外的办法','另外，我想说…'],style:'Khẩu ngữ, thân mật.',errors:['Dùng 另外 làm câu mở đầu văn bản trang trọng nghe chưa chuẩn; dùng 此外.']}
],
same:['Đều mở đầu một ý bổ sung “ngoài ra”.','另外 còn có nghĩa “cái khác, riêng”, 此外 thì không.'],
scenes:[
{sit:'Văn bản báo cáo',cells:[c('此外，我们还需要补充一份说明。','Cǐwài, wǒmen hái xūyào bǔchōng yí fèn shuōmíng.','Ngoài ra, chúng tôi còn cần bổ sung một bản thuyết minh.','此外'),c('另外，我们还需要补充一份说明。','Lìngwài, wǒmen hái xūyào bǔchōng yí fèn shuōmíng.','Ngoài ra, chúng tôi còn cần bổ sung một bản thuyết minh.','另外')]},
{sit:'Nghĩa “khác, riêng”',cells:[null,c('这个问题我们另外再说。','Zhège wèntí wǒmen lìngwài zài shuō.','Vấn đề này chúng ta nói riêng sau.','另外')]},
{sit:'Liệt kê văn viết',cells:[c('此外，没有其他问题。','Cǐwài, méiyǒu qítā wèntí.','Ngoài ra, không có vấn đề nào khác.','此外'),null]}
],
replace:[{ctx:'Thêm một ý bổ sung trong văn bản',words:'此外 / 另外',level:'full',explain:'Khi nêu thêm một ý “ngoài ra”, hai từ đổi được mà nghĩa không đổi. Khác: 另外 còn có nghĩa “riêng, khác”; 此外 trang trọng hơn.',before:c('此外，我们还需要补充一份说明。','Cǐwài, wǒmen hái xūyào bǔchōng yí fèn shuōmíng.','Ngoài ra, chúng tôi còn cần bổ sung một bản thuyết minh.','此外'),after:c('另外，我们还需要补充一份说明。','Lìngwài, wǒmen hái xūyào bǔchōng yí fèn shuōmíng.','Ngoài ra, chúng tôi còn cần bổ sung một bản thuyết minh.','另外')}],
nonreplace:[{ctx:'Nghĩa “cái khác, riêng”',kind:'grammar',bad:c('我要此外的办法。','Wǒ yào cǐwài de bànfǎ.','Tôi muốn cách khác.','此外'),good:c('我要另外的办法。','Wǒ yào lìngwài de bànfǎ.','Tôi muốn cách khác.','另外'),why:'此外 không có nghĩa “khác” như 另外的. Nói “cái khác” dùng 另外.'}],
notes:['Nhớ: 此外 trang trọng, chỉ bổ sung; 另外 khẩu ngữ hơn và còn nghĩa “riêng, khác”.']}
];
})();
