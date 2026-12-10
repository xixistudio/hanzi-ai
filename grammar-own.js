/* Hanzi AI — Ngữ pháp → tab Tự chọn.
   Bài do người học tự chọn, không xếp theo cấp HSK. Dùng chung giao diện với tab Phân biệt / Gần nghĩa.
   Cách thêm bài mới: thêm một object vào cuối mảng, id mới duy nhất dạng "own-…". Không đổi id bài cũ.
   Cấu trúc một bài:
   - items[0]: chữ / cấu trúc chính (w, p, hv, vi). deep[0].pos: từ loại hiện ở thẻ.
   - parts[]: các phần của bài. Mỗi phần có h (tiêu đề), intro (tuỳ chọn), uses[].
     uses[i]: ttl (tên cách dùng), mean (nghĩa), form (cấu trúc), ex[] (câu ví dụ), phr[] (cụm hay gặp), note (ghi chú ngắn).
   - words[]: bảng từ ghép [chữ, pinyin, Hán Việt, nghĩa].
   - contrast: bảng đối chiếu hai từ dễ nhầm. head[], rows[[nhãn, ô1, ô2…]], ex[].
   - table: bảng tổng hợp. head[], rows[[…]].
   - tips[]: mẹo nhớ. Mỗi câu ví dụ là c(zh, py, vi, hl); hl là chữ được làm nổi bật. */
(function(){
const c=(zh,py,vi,hl)=>({zh,py,vi,hl});
window.HSK_OWN=[
{id:'own-yi',type:'vocab',updated:'2026-12-10',
 summary:'Giới từ và liên từ: bằng, lấy làm, dựa vào, để, đến nỗi',
 source:'Ghi chú do bạn tự chọn, được sắp xếp lại',
 items:[{w:'以',p:'yǐ',hv:'dĩ',vi:'bằng, lấy, dùng, theo, dựa vào, để'}],
 deep:[{pos:'Giới từ / liên từ'}],
 parts:[
  {h:'Làm giới từ (介词)',
   intro:'Đứng trước danh từ hoặc cụm danh từ, tạo thành cụm giới từ chỉ phương tiện, căn cứ, tiêu chuẩn hoặc điều được lấy làm mục tiêu.',
   uses:[
    {ttl:'Chỉ phương tiện, cách thức',mean:'bằng, dùng, thông qua',form:'以 + phương tiện / cách thức + động từ',
     ex:[c('他以自己的努力取得了成功。','Tā yǐ zìjǐ de nǔlì qǔdé le chénggōng.','Anh ấy đạt được thành công bằng chính sự nỗ lực của mình.','以'),
         c('我们应该以实际行动帮助别人。','Wǒmen yīnggāi yǐ shíjì xíngdòng bāngzhù biérén.','Chúng ta nên dùng hành động thực tế để giúp đỡ người khác.','以'),
         c('我们应该以实际行动保护环境。','Wǒmen yīnggāi yǐ shíjì xíngdòng bǎohù huánjìng.','Chúng ta nên dùng hành động thực tế để bảo vệ môi trường.','以')],
     phr:[['以这种方式解决问题','yǐ zhè zhǒng fāngshì jiějué wèntí','Giải quyết vấn đề bằng cách này'],['以实际行动证明自己','yǐ shíjì xíngdòng zhèngmíng zìjǐ','Dùng hành động thực tế chứng minh bản thân']]},
    {ttl:'Chỉ căn cứ, tiêu chuẩn',mean:'dựa vào, căn cứ vào',form:'以 + căn cứ + động từ',
     ex:[c('不要以外表判断一个人。','Bú yào yǐ wàibiǎo pànduàn yí ge rén.','Đừng đánh giá một người dựa vào vẻ bề ngoài.','以'),
         c('我们不能以个人意见代替事实。','Wǒmen bù néng yǐ gèrén yìjiàn dàitì shìshí.','Chúng ta không thể lấy ý kiến cá nhân thay thế sự thật.','以')]},
    {ttl:'Lấy A làm B',mean:'lấy … làm …',form:'以 A 为 B',
     ex:[c('我们应该以学习为重点。','Wǒmen yīnggāi yǐ xuéxí wéi zhòngdiǎn.','Chúng ta nên lấy việc học làm trọng tâm.','以'),
         c('他以诚实为原则。','Tā yǐ chéngshí wéi yuánzé.','Anh ấy lấy sự trung thực làm nguyên tắc.','以'),
         c('这家公司以质量为第一。','Zhè jiā gōngsī yǐ zhìliàng wéi dì-yī.','Công ty này lấy chất lượng làm hàng đầu.','以')],
     phr:[['以学习为中心','yǐ xuéxí wéi zhōngxīn','Lấy việc học làm trung tâm'],['以安全为第一','yǐ ānquán wéi dì-yī','Lấy an toàn làm hàng đầu'],['以提高质量为目标','yǐ tígāo zhìliàng wéi mùbiāo','Lấy nâng cao chất lượng làm mục tiêu'],['以事实为依据','yǐ shìshí wéi yījù','Lấy sự thật làm căn cứ']]}]},
  {h:'Làm liên từ (连词)',
   intro:'Nối hai vế hoặc hai thành phần của câu, thể hiện quan hệ mục đích, kết quả hoặc phạm vi.',
   uses:[
    {ttl:'Chỉ mục đích',mean:'để, nhằm',form:'Vế trước + 以 + động từ / cụm động từ',
     ex:[c('我每天练习汉语，以提高自己的水平。','Wǒ měitiān liànxí Hànyǔ, yǐ tígāo zìjǐ de shuǐpíng.','Tôi luyện tiếng Trung mỗi ngày để nâng cao trình độ của mình.','以'),
         c('请提前准备，以免发生意外。','Qǐng tíqián zhǔnbèi, yǐmiǎn fāshēng yìwài.','Hãy chuẩn bị trước để tránh xảy ra sự cố.','以免'),
         c('请提前准备，以免耽误时间。','Qǐng tíqián zhǔnbèi, yǐmiǎn dānwu shíjiān.','Hãy chuẩn bị trước để tránh làm mất thời gian.','以免')],
     note:'Cách dùng này mang sắc thái văn viết.'},
    {ttl:'Chỉ kết quả, mức độ',mean:'đến nỗi, đến mức',form:'以至于 + kết quả',
     ex:[c('他太累了，以至于连话都不想说。','Tā tài lèi le, yǐzhìyú lián huà dōu bù xiǎng shuō.','Anh ấy quá mệt, đến nỗi ngay cả nói chuyện cũng không muốn.','以至于'),
         c('雨下得很大，以至于道路被淹了。','Yǔ xià de hěn dà, yǐzhìyú dàolù bèi yān le.','Mưa rất to, đến mức đường bị ngập.','以至于')]},
    {ttl:'Chỉ phạm vi',mean:'và, cũng như',form:'A、B 以及 C',
     ex:[c('我喜欢历史、文学以及艺术。','Wǒ xǐhuan lìshǐ, wénxué yǐjí yìshù.','Tôi thích lịch sử, văn học và nghệ thuật.','以及'),
         c('我们需要准备书本、笔以及其他学习用品。','Wǒmen xūyào zhǔnbèi shūběn, bǐ yǐjí qítā xuéxí yòngpǐn.','Chúng ta cần chuẩn bị sách, bút và những đồ dùng học tập khác.','以及')]}]}],
 words:[
  ['以为','yǐwéi','Dĩ vi','Cứ tưởng rằng; cho rằng'],
  ['以后','yǐhòu','Dĩ hậu','Sau này, sau đó'],
  ['以前','yǐqián','Dĩ tiền','Trước đây'],
  ['以外','yǐwài','Dĩ ngoại','Ngoài ra, ngoài phạm vi'],
  ['以及','yǐjí','Dĩ cập','Và, cũng như'],
  ['以便','yǐbiàn','Dĩ tiện','Để tiện, nhằm'],
  ['以免','yǐmiǎn','Dĩ miễn','Để tránh'],
  ['以至于','yǐzhìyú','Dĩ chí ư','Đến nỗi, đến mức']],
 contrast:{title:'Phân biệt 以 và 用',head:['以','用'],
  rows:[['Văn phong','Thường gặp trong văn viết, trang trọng','Thông dụng trong giao tiếp'],
        ['Nhấn mạnh','Phương thức, căn cứ, tiêu chuẩn','Việc sử dụng công cụ, phương tiện']],
  ex:[c('以实际行动证明自己的能力。','Yǐ shíjì xíngdòng zhèngmíng zìjǐ de nénglì.','Dùng hành động thực tế để chứng minh năng lực của mình.','以'),
      c('用手机查资料。','Yòng shǒujī chá zīliào.','Dùng điện thoại tra cứu tài liệu.','用')]},
 table:{head:['Chức năng','Cấu trúc','Nghĩa của 以','Ví dụ'],
  rows:[['Giới từ','以 + phương tiện','Bằng, dùng','以这种方式'],
        ['Giới từ','以 + căn cứ','Dựa vào','以事实为依据'],
        ['Giới từ','以 A 为 B','Lấy A làm B','以学习为中心'],
        ['Liên từ','Vế trước + 以 + mục đích','Để, nhằm','努力学习，以取得好成绩'],
        ['Liên từ','以至于','Đến nỗi','太累了，以至于睡着了'],
        ['Liên từ','以及','Và, cũng như','书籍以及杂志']]},
 tips:['以 A 为 B: lấy A làm B.','以……为基础: lấy … làm nền tảng.','以便: để tiện …','以免: để tránh …','Bốn cấu trúc này rất hay gặp trong văn viết và bài đọc.']}
];
})();
