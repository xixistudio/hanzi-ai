# Ngân hàng bài tập ngữ pháp Hanzi AI (Giai đoạn 2, đợt 1)

Chỉ là dữ liệu. Chưa nối vào giao diện, chưa có logic tạo đề hay chấm điểm. Không sửa file ngữ pháp gốc.

## Cấu trúc thư mục
```
qbank/
  manifest.json                 Mục lục: điểm ngữ pháp → file, số câu, số câu theo dạng
  hsk-grammar/L3/3-0.json       Mỗi điểm ngữ pháp một file (nạp theo nhu cầu)
  hsk-grammar/L3/3-2.json
  hsk-grammar/L3/3-13.json
  hsk-grammar/L3/3-31.json
  hsk-grammar/L4/4-0.json
  _tools/validate_qbank.py      Kiểm định tự động
  REPORT.md                     Báo cáo đợt 1
```
Quy ước: `hsk-grammar/L<cấp theo HSK_G>/<grammar_id>.json`. Nguồn khác sẽ thêm thư mục song song (`compare/`, `synonym/`, `own/`) và một mục tương ứng trong `manifest.json`.

## grammar_id
Dùng lại khóa gốc `"cấp-chỉ số"` của `HSK_G` trong `hsk-grammar.js` (ví dụ `3-0` = 把字句). Mỗi file còn ghi `official_ids` (mã `o-…` trong `hsk-grammar-official.js`) để nối với danh mục HSK 3.0 chính thức. Khi thêm điểm mới vào `HSK_G`, chỉ thêm ở cuối mỗi cấp như hiện nay thì khóa cũ vẫn đúng.

## Một câu hỏi
| Trường | Ý nghĩa |
|---|---|
| `id` | `qb-<grammar_id>-<số>` duy nhất |
| `grammar_id`, `grammar_source`, `official_ids` | liên kết điểm ngữ pháp |
| `hsk_level` | cấp HSK 3.0 của điểm ngữ pháp (theo `hsk30_level`), `hsk20_level` là cấp trong danh sách HSK 2.0 |
| `question_type` | `choose_answer`, `fill_blank`, `reorder`, `fix_error`, `choose_sentence` |
| `difficulty` | 1 dễ, 2 vừa, 3 khó |
| `question` | đề (chỗ trống là `___`) |
| `options[]` | `{key, text}` cho dạng chọn; `correct_key` và `correct_answer` là đáp án |
| `words[]` | từ đã xáo trộn (dạng `reorder`) |
| `wrong_sentence` | câu sai (dạng `fix_error`) |
| `correct_answer` | đáp án; dạng điền nhiều chỗ trống là mảng |
| `accepted_answers` | đáp án chấp nhận thêm, cùng dạng với `correct_answer` |
| `answer_sentence` | câu hoàn chỉnh đúng |
| `pinyin`, `translation_vi` | pinyin và bản dịch của `answer_sentence` |
| `explanation_vi`, `explanation_zh` | giải thích (trắc nghiệm có nói vì sao các phương án khác sai) |
| `tags` | nhãn bổ sung |
| `review` | `auto_checked: true`, `human_verified: false` |

Khi so khớp đáp án điền hoặc sắp xếp, bỏ dấu câu và khoảng trắng trước khi so.

## Kiểm định
```
python3 _tools/validate_qbank.py <thư mục có hsk-grammar.js>
```
Script kiểm cấu trúc, ID, khớp `grammar_id`/`official_ids` với dữ liệu gốc, đáp án, trùng lặp, thứ tự từ, số âm tiết pinyin, chữ phồn thể thường gặp. Nó không thay thế người đọc lại nội dung.
