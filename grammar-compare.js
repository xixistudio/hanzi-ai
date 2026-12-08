/* Hanzi AI — Phân biệt từ & cấu trúc (dữ liệu gốc).
   Nội dung do Claude biên soạn, chưa được giáo viên duyệt: source ghi rõ ở từng bài.
   Bản chỉnh sửa của người học KHÔNG nằm ở đây: lưu trong localStorage "hanziai.compare.v1" và được ưu tiên khi hiển thị.

   Cách thêm bài mới (cho lần cập nhật sau):
   - Thêm một object vào cuối mảng, id mới duy nhất dạng "cmp-<chữ>" (không đổi id bài cũ).
   - Không sửa bài cũ trừ khi người học yêu cầu; sửa bài gốc không xoá bản chỉnh sửa cá nhân.
   - type: "vocab" (Từ vựng) hoặc "struct" (Cấu trúc/Ngữ pháp). updated: ngày cập nhật YYYY-MM-DD.
   - items[].w phải trùng cột trong table.cols và trường w của examples.
   - swap[].ok: true = thay được cho nhau, false = không thay được. */
window.HSK_CMP=[
{id:'cmp-ganshou-ganjue-gandao-juede',type:'vocab',updated:'2026-12-08',
 summary:'Các cách diễn đạt cảm nhận',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'感受',p:'gǎnshòu',vi:'cảm nhận; cảm tưởng',explain:'Động từ: cảm nhận được điều gì qua trải nghiệm, thường đi với 到 + danh từ (感受到温暖). Danh từ: cảm nhận, cảm tưởng sâu sắc (谈谈你的感受).'},
  {w:'感觉',p:'gǎnjué',vi:'cảm giác; cảm thấy',explain:'Danh từ: cảm giác từ giác quan hoặc ấn tượng (一种奇怪的感觉). Động từ: cảm thấy, trong khẩu ngữ có thể nêu nhận định (我感觉他不会来).'},
  {w:'感到',p:'gǎndào',vi:'cảm thấy',explain:'Chỉ là động từ, theo sau là tính từ hoặc động từ tâm lý chỉ cảm xúc (感到高兴, 感到满意). Hơi trang trọng, hay gặp trong văn viết. Không làm danh từ.'},
  {w:'觉得',p:'juéde',vi:'cảm thấy; cho rằng',explain:'Chỉ là động từ. Vừa nói cảm giác (我觉得很累) vừa nêu ý kiến (我觉得这个办法不错). Rất khẩu ngữ. Không làm danh từ.'}],
 same:['觉得, 感觉, 感到 đều có nghĩa "cảm thấy" và đều đi được với tính từ chỉ cảm giác: 我觉得/感觉/感到很累。','Cả bốn từ đều nói về trải nghiệm bên trong của người nói.'],
 table:{cols:['感受','感觉','感到','觉得'],rows:[
  {k:'Từ loại',v:['Động từ, danh từ','Danh từ, động từ','Động từ','Động từ']},
  {k:'Làm danh từ',v:['Có: 我的感受','Có: 一种感觉','Không','Không']},
  {k:'Nêu ý kiến',v:['Không','Có (khẩu ngữ)','Hạn chế','Có: 我觉得你说得对']},
  {k:'Theo sau thường là',v:['到 + danh từ','Tính từ, mệnh đề','Tính từ chỉ cảm xúc','Tính từ, mệnh đề']},
  {k:'Sắc thái',v:['Trang trọng, trải nghiệm sâu','Trung tính','Hơi trang trọng, văn viết','Khẩu ngữ']}]},
 examples:[
  {w:'感受',zh:'我深深地感受到了家人的爱。',py:'Wǒ shēnshēn de gǎnshòu dào le jiārén de ài.',vi:'Tôi cảm nhận sâu sắc tình yêu của gia đình.'},
  {w:'感受',zh:'请谈谈你第一次出国的感受。',py:'Qǐng tántan nǐ dì-yī cì chūguó de gǎnshòu.',vi:'Hãy kể cảm nhận của bạn khi lần đầu ra nước ngoài.'},
  {w:'感觉',zh:'我感觉有点儿冷。',py:'Wǒ gǎnjué yǒudiǎnr lěng.',vi:'Tôi thấy hơi lạnh.'},
  {w:'感觉',zh:'这是一种很奇怪的感觉。',py:'Zhè shì yì zhǒng hěn qíguài de gǎnjué.',vi:'Đây là một cảm giác rất lạ.'},
  {w:'感到',zh:'听到这个消息，大家都感到很高兴。',py:'Tīngdào zhège xiāoxi, dàjiā dōu gǎndào hěn gāoxìng.',vi:'Nghe tin này, mọi người đều thấy rất vui.'},
  {w:'觉得',zh:'我觉得这个办法不错。',py:'Wǒ juéde zhège bànfǎ búcuò.',vi:'Tôi thấy cách này khá được.'}],
 swap:[
  {ok:true,text:'我觉得/感觉/感到很累。– ba từ đều dùng được, 感到 trang trọng hơn.'},
  {ok:false,text:'我觉得你应该去。– không thay bằng 感到, vì 感到 không dùng để nêu ý kiến.'},
  {ok:false,text:'谈谈你的感受。– không thay bằng 觉得 hay 感到, vì vị trí này cần danh từ.'}],
 notes:['Không nói *我感受很累: muốn nói cảm thấy mệt, dùng 觉得, 感觉 hoặc 感到.','感受 thường cần 到 khi nói cảm nhận được điều gì: 感受到压力, 感受到温暖.']},

{id:'cmp-qingjing-qingkuang',type:'vocab',updated:'2026-12-08',
 summary:'Cảnh tượng và tình hình',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'情景',p:'qíngjǐng',vi:'cảnh tượng, khung cảnh',explain:'Danh từ: cảnh tượng cụ thể gắn với một lúc, một nơi, có tính hình ảnh. Hay đi với 想起, 回忆, 难忘, 当时的.'},
  {w:'情况',p:'qíngkuàng',vi:'tình hình, tình trạng',explain:'Danh từ: tình hình, hoàn cảnh của sự việc nói chung, có thể thay đổi. Hay đi với 了解, 介绍, 身体, 在…情况下.'}],
 same:['Cả hai đều là danh từ, nói về trạng thái của sự việc tại một thời điểm.'],
 table:{cols:['情景','情况'],rows:[
  {k:'Ý chính',v:['Cảnh tượng nhìn thấy hoặc nhớ lại','Tình hình của sự việc']},
  {k:'Tính hình ảnh',v:['Cao','Thấp']},
  {k:'Động từ hay đi kèm',v:['想起, 回忆, 看到','了解, 介绍, 发生, 改善']},
  {k:'Cụm thường gặp',v:['当时的情景, 难忘的情景','在这种情况下, 具体情况']}]},
 examples:[
  {w:'情景',zh:'我常常想起小时候过年的情景。',py:'Wǒ chángcháng xiǎngqǐ xiǎoshíhou guònián de qíngjǐng.',vi:'Tôi thường nhớ lại cảnh ăn Tết hồi nhỏ.'},
  {w:'情景',zh:'那天分别的情景，我到现在还记得。',py:'Nà tiān fēnbié de qíngjǐng, wǒ dào xiànzài hái jìde.',vi:'Cảnh chia tay hôm đó, đến giờ tôi vẫn còn nhớ.'},
  {w:'情况',zh:'请你介绍一下公司的情况。',py:'Qǐng nǐ jièshào yíxià gōngsī de qíngkuàng.',vi:'Mời bạn giới thiệu qua tình hình công ty.'},
  {w:'情况',zh:'他的身体情况越来越好了。',py:'Tā de shēntǐ qíngkuàng yuè lái yuè hǎo le.',vi:'Tình trạng sức khỏe của anh ấy ngày càng tốt lên.'},
  {w:'情况',zh:'在这种情况下，我们只能等。',py:'Zài zhè zhǒng qíngkuàng xià, wǒmen zhǐ néng děng.',vi:'Trong tình hình này, chúng ta chỉ có thể chờ.'}],
 swap:[
  {ok:false,text:'在这种情况下 – không đổi thành 情景, vì đây là cụm cố định chỉ hoàn cảnh.'},
  {ok:false,text:'想起小时候过年的情景 – đổi thành 情况 sẽ mất ý hình ảnh, nghe không tự nhiên.'}],
 notes:['Nói về sức khỏe, công việc, tiến độ: dùng 情况. Nói về một cảnh còn in trong trí nhớ: dùng 情景.']},

{id:'cmp-yinci-suoyi',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt nguyên nhân – kết quả',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'所以',p:'suǒyǐ',vi:'cho nên, vì vậy',explain:'Liên từ chỉ kết quả, dùng cả khẩu ngữ và văn viết. Thường đi cặp 因为…所以…. Chỉ đứng đầu vế sau, trước chủ ngữ. Có cấu trúc 之所以…是因为….'},
  {w:'因此',p:'yīncǐ',vi:'do đó, vì thế',explain:'Liên từ chỉ kết quả, thiên về văn viết. Thường đi với 由于. Có thể đứng trước hoặc sau chủ ngữ (他因此…).'}],
 same:['Cả hai đều đứng ở vế sau để nêu kết quả của nguyên nhân ở vế trước.'],
 table:{cols:['所以','因此'],rows:[
  {k:'Phong cách',v:['Khẩu ngữ và văn viết','Thiên về văn viết']},
  {k:'Cặp thường gặp',v:['因为…所以…','由于…因此…']},
  {k:'Vị trí với chủ ngữ',v:['Chỉ đứng trước chủ ngữ','Trước hoặc sau chủ ngữ']},
  {k:'之所以…是因为…',v:['Có','Không']}]},
 examples:[
  {w:'所以',zh:'因为下雨，所以比赛推迟了。',py:'Yīnwèi xià yǔ, suǒyǐ bǐsài tuīchí le.',vi:'Vì trời mưa nên trận đấu bị hoãn.'},
  {w:'所以',zh:'我今天很累，所以想早点儿睡。',py:'Wǒ jīntiān hěn lèi, suǒyǐ xiǎng zǎo diǎnr shuì.',vi:'Hôm nay tôi rất mệt nên muốn ngủ sớm.'},
  {w:'所以',zh:'他之所以成功，是因为他非常努力。',py:'Tā zhīsuǒyǐ chénggōng, shì yīnwèi tā fēicháng nǔlì.',vi:'Anh ấy thành công là vì anh ấy rất cố gắng.'},
  {w:'因此',zh:'这个地区交通方便，因此吸引了很多游客。',py:'Zhège dìqū jiāotōng fāngbiàn, yīncǐ xīyǐn le hěn duō yóukè.',vi:'Khu vực này giao thông thuận tiện, do đó thu hút nhiều du khách.'},
  {w:'因此',zh:'由于工作认真，他因此得到了大家的信任。',py:'Yóuyú gōngzuò rènzhēn, tā yīncǐ dédào le dàjiā de xìnrèn.',vi:'Do làm việc nghiêm túc, anh ấy vì thế được mọi người tin tưởng.'},
  {w:'因此',zh:'他因此放弃了这个计划。',py:'Tā yīncǐ fàngqì le zhège jìhuà.',vi:'Anh ấy vì thế đã bỏ kế hoạch này.'}],
 swap:[
  {ok:true,text:'这个地区交通方便，所以/因此吸引了很多游客。– cả hai đều được, 因此 trang trọng hơn.'},
  {ok:false,text:'他因此放弃了这个计划。– không nói *他所以放弃了, vì 所以 không đứng sau chủ ngữ.'},
  {ok:false,text:'之所以…是因为… – không thay 所以 bằng 因此.'}],
 notes:['Trong văn nói hằng ngày, 所以 tự nhiên hơn. 因此 hợp với bài viết, báo cáo.']},

{id:'cmp-ruo-ruguo',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt giả thiết "nếu"',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'如果',p:'rúguǒ',vi:'nếu',explain:'Liên từ giả thiết dùng rộng rãi trong mọi phong cách. Hay đi với 就, 那么, hoặc 如果…的话.'},
  {w:'若',p:'ruò',vi:'nếu',explain:'Liên từ giả thiết thiên về văn viết, ngắn gọn, trang trọng (thông báo, văn bản). Hay đi với 则, 便, 就.'}],
 same:['Cả hai đều nêu điều kiện giả thiết ở vế trước, vế sau nêu kết quả.'],
 table:{cols:['如果','若'],rows:[
  {k:'Phong cách',v:['Mọi phong cách','Văn viết, trang trọng']},
  {k:'Kết hợp thường gặp',v:['如果…就/那么, 如果…的话','若…则/便/就']},
  {k:'Khẩu ngữ hằng ngày',v:['Rất phổ biến','Ít dùng']},
  {k:'Cụm ngắn',v:['如果是这样','若是如此']}]},
 examples:[
  {w:'如果',zh:'如果明天下雨，我们就不去了。',py:'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.',vi:'Nếu mai trời mưa thì chúng ta không đi nữa.'},
  {w:'如果',zh:'如果你有时间的话，来我家玩吧。',py:'Rúguǒ nǐ yǒu shíjiān de huà, lái wǒ jiā wán ba.',vi:'Nếu bạn có thời gian thì đến nhà tôi chơi nhé.'},
  {w:'若',zh:'若有问题，请及时与我们联系。',py:'Ruò yǒu wèntí, qǐng jíshí yǔ wǒmen liánxì.',vi:'Nếu có vấn đề, xin kịp thời liên hệ với chúng tôi.'},
  {w:'若',zh:'若天气不好，活动将改期举行。',py:'Ruò tiānqì bù hǎo, huódòng jiāng gǎiqī jǔxíng.',vi:'Nếu thời tiết xấu, hoạt động sẽ được dời sang ngày khác.'},
  {w:'若',zh:'若是如此，那就太好了。',py:'Ruò shì rúcǐ, nà jiù tài hǎo le.',vi:'Nếu đúng như vậy thì tốt quá.'}],
 swap:[
  {ok:true,text:'若/如果有问题，请及时联系。– cả hai đều được, dùng 如果 câu bớt trang trọng.'},
  {ok:false,text:'如果你有时间的话，来我家玩吧。– câu thân mật, dùng 若 nghe lạc phong cách.'}],
 notes:['Khi nói chuyện hằng ngày, ưu tiên 如果. Gặp 若 chủ yếu khi đọc thông báo, văn bản.']},

{id:'cmp-buzai-zaiyebu',type:'struct',updated:'2026-12-08',
 summary:'Cách diễn đạt không còn tiếp diễn',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'不再',p:'bú zài',vi:'không … nữa',explain:'Phủ định hành động hoặc trạng thái từ nay về sau, nêu sự thay đổi một cách khách quan, trung tính.'},
  {w:'再也不',p:'zài yě bù',vi:'không bao giờ … nữa',explain:'Phủ định mạnh, mang cảm xúc hoặc quyết tâm. Nói về quá khứ dùng 再也没(有): 他再也没回来.'}],
 same:['Cả hai đều phủ định một hành động hoặc trạng thái từ một thời điểm trở về sau.'],
 table:{cols:['不再','再也不'],rows:[
  {k:'Mức nhấn mạnh',v:['Trung tính','Mạnh']},
  {k:'Sắc thái',v:['Khách quan, nêu thay đổi','Cảm xúc, quyết tâm']},
  {k:'Nói về quá khứ',v:['Ít dùng','Dạng 再也没(有)…']},
  {k:'Cấu trúc',v:['不再 + động từ/tính từ','再也不 + động từ/tính từ']}]},
 examples:[
  {w:'不再',zh:'他已经不再抽烟了。',py:'Tā yǐjīng bú zài chōuyān le.',vi:'Anh ấy đã không hút thuốc nữa.'},
  {w:'不再',zh:'天气不再那么冷了。',py:'Tiānqì bú zài nàme lěng le.',vi:'Thời tiết không còn lạnh như thế nữa.'},
  {w:'再也不',zh:'我再也不相信他了！',py:'Wǒ zài yě bù xiāngxìn tā le!',vi:'Tôi sẽ không bao giờ tin anh ta nữa!'},
  {w:'再也不',zh:'他离开家乡以后，再也没回来过。',py:'Tā líkāi jiāxiāng yǐhòu, zài yě méi huílái guo.',vi:'Sau khi rời quê, anh ấy không bao giờ quay lại nữa.'},
  {w:'再也不',zh:'我再也不迟到了。',py:'Wǒ zài yě bù chídào le.',vi:'Tôi sẽ không bao giờ đến muộn nữa.'}],
 swap:[
  {ok:true,text:'他不再/再也不抽烟了。– cả hai đều được, 再也不 nhấn mạnh hơn.'},
  {ok:false,text:'他再也没回来过。– không đổi thành 不再, vì đây là việc trong quá khứ dùng 没.'}],
 notes:['Chú ý thanh điệu: 不 trước 再 (thanh 4) đọc bú.']},

{id:'cmp-zai-zhengzai',type:'struct',updated:'2026-12-08',
 summary:'Diễn đạt hành động đang diễn ra',
 source:'Claude biên soạn – chưa xác minh bởi giáo viên',
 items:[
  {w:'在',p:'zài',vi:'đang',explain:'Phó từ chỉ hành động đang tiếp diễn, nhấn mạnh trạng thái. Dùng được với 一直, 总是, 最近 cho hành động kéo dài hoặc lặp lại.'},
  {w:'正在',p:'zhèngzài',vi:'đang (đúng lúc đó)',explain:'Phó từ nhấn mạnh hành động đang diễn ra đúng vào thời điểm nói hoặc thời điểm được nhắc tới. Không dùng với 一直, 总是.'}],
 same:['Cả hai đứng trước động từ, chỉ hành động đang diễn ra, có thể kết hợp với 呢 ở cuối câu.'],
 table:{cols:['在','正在'],rows:[
  {k:'Nhấn mạnh',v:['Trạng thái đang tiếp diễn','Đúng thời điểm đó']},
  {k:'Với 一直/总是',v:['Được: 他一直在找工作','Không']},
  {k:'Hành động lặp lại',v:['Được','Không']},
  {k:'Phủ định',v:['没(有)在…','Thường không phủ định trực tiếp']}]},
 examples:[
  {w:'在',zh:'他在看电视。',py:'Tā zài kàn diànshì.',vi:'Anh ấy đang xem ti vi.'},
  {w:'在',zh:'这几年他一直在学汉语。',py:'Zhè jǐ nián tā yìzhí zài xué Hànyǔ.',vi:'Mấy năm nay anh ấy vẫn luôn học tiếng Trung.'},
  {w:'在',zh:'他最近总是在加班。',py:'Tā zuìjìn zǒngshì zài jiābān.',vi:'Dạo này anh ấy lúc nào cũng tăng ca.'},
  {w:'正在',zh:'我们正在开会，请等一下。',py:'Wǒmen zhèngzài kāihuì, qǐng děng yíxià.',vi:'Chúng tôi đang họp, xin chờ một chút.'},
  {w:'正在',zh:'你给我打电话的时候，我正在洗澡。',py:'Nǐ gěi wǒ dǎ diànhuà de shíhou, wǒ zhèngzài xǐzǎo.',vi:'Lúc bạn gọi cho tôi, tôi đang tắm.'}],
 swap:[
  {ok:true,text:'他在/正在看电视。– cả hai đều được, 正在 nhấn mạnh đúng lúc này.'},
  {ok:false,text:'这几年他一直在学汉语。– không nói *一直正在学, vì 正在 không đi với 一直.'}],
 notes:['Đừng nhầm phó từ 在 (đang) với giới từ 在 (ở): 他在家 là "anh ấy ở nhà".']}
];
