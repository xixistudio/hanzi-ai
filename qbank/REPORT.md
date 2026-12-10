# Báo cáo đợt 1 – ngân hàng bài tập ngữ pháp

## 1. Điểm ngữ pháp đã làm
Chọn 5 điểm đại diện cho các loại cấu trúc khác nhau, đều lấy từ danh sách `HSK_G` và nối với mã chính thức HSK 3.0.

| grammar_id | Điểm ngữ pháp | Cấp | Số câu | Chọn đáp án / Điền / Sắp xếp / Sửa lỗi / Chọn câu đúng |
|---|---|---|---:|---|
| 3-0 | 把字句 | HSK 3.0 cấp 3 (HSK 2.0 cấp 3) | 15 | 5 / 3 / 2 / 2 / 3 |
| 3-2 | 虽然……但是…… | HSK 3.0 cấp 2 (HSK 2.0 cấp 3) | 15 | 5 / 3 / 2 / 2 / 3 |
| 3-13 | 一边……一边…… | HSK 3.0 cấp 3 (HSK 2.0 cấp 3) | 15 | 5 / 3 / 2 / 2 / 3 |
| 3-31 | Bổ ngữ khả năng: V得了 / V不了 | HSK 3.0 cấp 4 (HSK 2.0 cấp 3) | 15 | 5 / 3 / 2 / 2 / 3 |
| 4-0 | 只要……就…… / 只有……才…… | HSK 3.0 cấp 4 (HSK 2.0 cấp 4) | 15 | 5 / 3 / 2 / 2 / 3 |
| | **Tổng** | | **75** | 25 / 15 / 10 / 10 / 15 |

Loại cấu trúc: câu đặc biệt (把), liên từ nhượng bộ (虽然……但是……), phó từ song hành (一边……一边……), bổ ngữ khả năng (得了/不了), cặp điều kiện (只要……就…… / 只有……才……). Mỗi điểm theo đúng phân bổ 5/3/2/2/3 của đề bài.

## 2. Kết quả kiểm định
- Kiểm định tự động (`_tools/validate_qbank.py`): **75/75 câu đạt**, 0 lỗi. Gồm cấu trúc đủ trường, ID duy nhất, `grammar_id` và `official_ids` khớp dữ liệu gốc, đáp án nằm trong lựa chọn, câu điền ghép lại đúng `answer_sentence`, từ sắp xếp đủ và đã xáo trộn, số âm tiết pinyin bằng số chữ Hán, không có chữ phồn thể thường gặp, không trùng câu.
- Tự đọc lại toàn bộ 75 câu một lượt (đáp án, độ tự nhiên, có hai đáp án đúng hay không, khớp giải thích, cấp độ từ vựng).
- Chưa có người bản ngữ hoặc giáo viên duyệt, nên **không câu nào được đánh dấu verified** (`human_verified: false`).
- 5 cảnh báo còn lại của script đều là dương tính giả: 3 câu hỏi về nghĩa hoặc cách đọc có phương án bằng tiếng Việt hoặc pinyin, 1 câu có hai chữ 我 giống nhau trong dạng sắp xếp, 1 giải thích đã nhắc các phương án sai bằng cách khác.

## 3. Vấn đề phát hiện và đã xử lý trong lúc soạn
- Phương án gây nhầm hai đáp án đúng: đã đổi các phương án nhiễu như 如果, 因为, 又, 也, 却 ở các câu trắc nghiệm 只要/只有, 一边, 虽然 vì chúng vẫn ghép được thành câu đúng. Các phương án còn lại đều sai về ngữ pháp hoặc vô nghĩa trong ngữ cảnh.
- Câu trùng khung: đợt đầu có nhiều câu 一边 cùng cảnh ăn cơm, xem tivi, nghe nhạc. Đã đổi sang các cảnh khác nhau.
- Từ vựng vượt cấp: đã thay các từ như 打碎, 搬, 危险, 辣, 广播, 笔记, 锻炼 bằng từ dễ hơn ở các điểm HSK 3. Còn 翻译 (câu 3-0-004), 出差 và 聚会 (điểm 3-31 thuộc HSK 3.0 cấp 4) hơi cao nhưng là từ rất thường gặp trong ví dụ.
- Pinyin: tự sinh bằng pypinyin rồi sửa theo quy tắc, vì thư viện đọc sai 得了/不了 (liǎo), 得 trong “住得很远”, đổi điệu 一/不, thanh nhẹ của 妈妈, 喜欢, 衣服, 告诉, 对不起…. Đã đọc lại toàn bộ 75 dòng, nhưng vẫn nên để người bản ngữ xem.
- Điểm 3-2 (虽然……但是……) nằm trong danh sách cấp 3 của HSK 2.0 nhưng ánh xạ sang HSK 3.0 là cấp 2 (`o-2-029`), nên `hsk_level` ghi 2 và `hsk20_level` ghi 3.
- Điểm 4-0 gộp 只要……就…… và 只有……才…… trong một mục gốc nên mình soạn cả hai về một `grammar_id`. Mã chính thức liên kết của mục này (`o-4-013`) là nhóm phó từ 才/就, không phải một điểm riêng cho cặp điều kiện.
- Đề dạng sắp xếp với từ lặp (一边 hai lần, 我 hai lần) và đề có thể đổi chỗ hai vế: đã khai báo thêm `accepted_answers`.

## 4. Đề xuất điều chỉnh cấu trúc dữ liệu
1. Khi làm Phân biệt, Gần nghĩa, Tự chọn: dùng `grammar_source` = `compare` / `synonym` / `own` và `grammar_id` là id gốc của bài (`own-yi`, id trong `HSK_CMP`/`HSK_SYN`), để cùng schema.
2. Thêm `blank_count` hoặc để logic chấm suy ra từ số `___` (hiện đã nhất quán: mảng `correct_answer` bằng số chỗ trống).
3. Với đề hỏi nghĩa hoặc cách đọc (3 câu hiện có), cân nhắc thêm `question_kind: "meaning" | "pronunciation"` để UI không coi chúng là điền từ.
4. Giữ chung `accepted_answers` thay vì chấm bằng so khớp mờ; nên chuẩn hóa dấu câu và khoảng trắng trước khi so.
5. Khi ngân hàng lớn hơn, tách file theo cấp (`L3`, `L4`) như hiện nay và chỉ nạp file của điểm đang luyện; `manifest.json` đủ nhẹ để nạp một lần.

## 5. Điều kiện để mở rộng
Chỉ nên làm toàn bộ ngân hàng sau khi một giáo viên hoặc người bản ngữ đọc 75 câu mẫu này, đặc biệt các câu chọn câu đúng, sửa lỗi và đề dạng nghĩa, rồi chốt schema ở mục 4.

---
# Lô 2 (batch 2)

Thêm 5 điểm ngữ pháp HSK 3.0, mỗi điểm 15 câu (5 trắc nghiệm / 3 điền / 2 sắp xếp / 2 sửa lỗi / 3 chọn câu đúng), tổng 75 câu mới. Ngân hàng: 10 điểm, 150 câu.

| grammar_id | Điểm | Cấp HSK 3.0 | official_ids | File |
|---|---|---|---|---|
| 3-1 | 被字句 | 3 | o-3-070, o-3-071 | hsk-grammar/L3/3-1.json |
| 3-3 | 如果……就…… | 3 | o-3-017, o-3-022, o-3-030 | hsk-grammar/L3/3-3.json |
| 3-4 | 越来越…… | 3 | o-3-039 | hsk-grammar/L3/3-4.json |
| 3-5 | ……极了 | 3 | o-3-063 | hsk-grammar/L3/3-5.json |
| 3-7 | 一直 | 3 | o-3-018 | hsk-grammar/L3/3-7.json |

Ghi chú: grammar_id và official_ids lấy nguyên từ `HSK_G` / `HSK_GO.entries`. Với 3-3 và 3-7, liên kết sang mục chính thức trong dữ liệu gốc là liên kết tự động theo tên và cấp (`auto-name+level`), chưa được rà soát nội dung. Điểm 3-6 (lặp AA/AABB) được bỏ qua vì thiên về hình thái từ, khó ra đề trắc nghiệm rõ nghĩa.

Kiểm tra: `python3 _tools/validate_qbank.py <thư_mục>` → 10 file, 150 câu, 0 lỗi, 12 cảnh báo (đều là cảnh báo mềm: câu hỏi nghĩa tiếng Việt, hai câu cố ý gần giống). Tất cả câu mới giữ `human_verified: false`; chưa có giáo viên hoặc người bản ngữ duyệt.

---
# Lô 3 (batch 3)

Thêm 5 điểm HSK 3.0 cấp 3, mỗi điểm 15 câu (5/3/2/2/3), tổng 75 câu mới; ngân hàng 15 điểm, 225 câu.

| grammar_id | Điểm | official_ids |
|---|---|---|
| 3-8 | 总是 (luôn luôn) | o-3-019 |
| 3-9 | 终于 (cuối cùng cũng) | o-3-022 |
| 3-10 | 才 (mới, muộn) | o-3-018, o-3-022 |
| 3-11 | 只 (chỉ) | o-3-017 |
| 3-12 | 先……再…… | o-3-018 |

Kiểm tra: validator 0 lỗi; thử trên giao diện bằng cách làm cả 15 điểm (225 câu) đều chấm đúng. Câu mới giữ `human_verified: false`.

## Lô 4 (5 điểm × 15 câu = 75 câu mới; tổng 300 câu)
- 3-14 又……又……, 3-15 比较, 3-16 跟……一样, 3-17 没有 (so sánh), 3-18 还是 / 或者
- Validator: 0 lỗi. Giải bài tự động trên UI: 300 câu, lệch 0, không lỗi JS.
- Vẫn là bản nháp: review.human_verified = false, cần giáo viên duyệt.

## Lô 5 (5 điểm × 15 câu = 75 câu mới; tổng 375 câu)
- 3-19 刚才 và 刚, 3-20 后来, 3-21 关于, 3-22 直到, 3-23 向
- 3-20 và 3-22 là điểm bổ sung, chưa có mục chính thức tương ứng (official_ids rỗng).
- Validator: 0 lỗi. Giải bài tự động trên UI: 375 câu, lệch 0, không lỗi JS.
- Vẫn là bản nháp: human_verified = false, cần giáo viên duyệt.

## Lô 6 (5 điểm × 15 câu = 75 câu mới; tổng 450 câu)
- 3-24 看起来, 3-25 让/叫/使, 3-26 应该, 3-27 难/好 + động từ (điểm bổ sung, official_ids rỗng), 3-28 thời lượng với 了
- Validator: 0 lỗi. Giải bài tự động trên UI: 450 câu, lệch 0, không lỗi JS.
- Vẫn là bản nháp: human_verified = false.
