# Hanzi AI – Báo cáo bàn giao: liên kết quan hệ COW/Kaikki theo Sense

Ngày: 2026-12-18. Không commit, không push, không deploy. Không sửa dữ liệu thô (cow-dict.js, kaikki-dict.js, cedict-zh.js, hsk-detail.js, data-sources/ raw). Không đổi các kết quả đã chấp nhận (rvSrc, rdPrevSrc, psBasis, nhãn, ưu tiên uv, so sánh pinyin).

## 1. Khóa liên kết COW
- Mỗi Sense COW trong syn có `id` đúng bằng `id` của entry COW gốc (ví dụ cow-08058098-n-w13474). Không có trùng id trong syn. Đây là khóa chính xác, không dựa vào vị trí bản ghi.
- Quan hệ của một entry COW chỉ gắn vào Sense có cùng id đó. Không gắn theo synset, POS, Hanzi hay gloss.
- Quan hệ được gắn khi entry có định nghĩa tiếng Trung (điều kiện build-syn đã có). Entry không có định nghĩa không tạo Sense, nên quan hệ của chúng giữ ở cấp từ.
- Loại quan hệ: eq_synonym → Đồng nghĩa; antonym → Trái nghĩa; các loại khác (similar, also, hypernym, hyponym, ...) → Từ liên quan (tên gốc lưu trong `ty`).
- Lemma đích trùng chính từ đang tra bị bỏ khỏi danh sách đích (856 trên 11.502 đích); dữ liệu gốc vẫn còn.

## 2. Khóa ổn định Kaikki
- Trường mới `kid` = "kk1:" + 16 ký tự đầu của SHA-256 trên [từ, POS nguồn, cách đọc, các nghĩa gốc]. Chỉ phụ thuộc nội dung, không phụ thuộc #s<k> hay thứ tự. Kiểm chứng: đảo thứ tự entry và nghĩa cho 8 từ mẫu, khóa không đổi (D3 pass).
- Trường `id` cũ (`…#s<k>`) GIỮ NGUYÊN. Lý do: khóa người dùng (uv, sv, lịch sử sửa) đang gắn với `id`; đổi id sẽ làm mất sửa đổi của người dùng. Việc chuyển khóa chính sang `kid` cần một kế hoạch chuyển đổi riêng có kiểm tra trước/sau.
- Hash nguồn (6 ký tự) không dùng để khẳng định hai nghĩa giống nhau.
- Trùng nội dung: 8 nghĩa thuộc 4 nhóm có cùng `kid` (cờ `kamb:1`), không tự gộp:
  - 鲜: kaikki-zh:尟:unknown:1#s0 và kaikki-zh:尠:unknown:1#s0
  - 小学生: kaikki-zh:小學生:noun:1#s1 và …:noun:2#s2
  - 单: kaikki-zh:單:unknown:1#s5 và #s6
  - 费: kaikki-zh:費:unknown:1#s7 và kaikki-zh:費:unknown:2#s1

## 3. Quan hệ theo nghĩa (schema)
- `cr`: mảng quan hệ gắn vào đúng một Sense. Mỗi phần tử: `{t: 'syn'|'ant'|'rel', ty: loại gốc, w: [lemma đích], src: 'cow'|'kk'}`.
- Kaikki: quan hệ sense-level `rt` (Wiktionary) → `cr` của chính nghĩa đó, `src:'kk'`, `ty:'rt'`.
- Quan hệ cấp entry của Kaikki (`rel`, 3.448 entry) KHÔNG gắn vào nghĩa, vì không rõ nghĩa nào; hiển thị ở cấp từ.

## 4. Số liệu
| Hạng mục | Số lượng |
|---|---|
| Sense COW có quan hệ gắn đúng | 3.043 |
| Lemma đích COW gắn đúng | 14.345 |
| Sense Kaikki có quan hệ rt gắn đúng | 624 |
| Lemma đích Kaikki (rt) gắn đúng | 658 |
| Entry COW có quan hệ nhưng không có Sense (cấp từ) | 3.808 (5.690 quan hệ) |
| Entry Kaikki có quan hệ cấp entry (cấp từ) | 3.448 |

Nguyên nhân entry COW ở cấp từ: không có định nghĩa tiếng Trung nên build không tạo Sense (không tạo Sense mới để tránh gộp/suy đoán).

## 5. Hiển thị
- Quan hệ theo nghĩa hiển thị ngay dưới dòng nghĩa Việt của chính nghĩa đó (cả tra cứu chính và thẻ xem trước). Mỗi dòng có nhãn nguồn: "COW 1.1 · chưa xác minh" hoặc "Wiktionary · chưa xác minh".
- Mục "Quan hệ cấp từ · Chưa xác định nghĩa" chỉ chứa quan hệ KHÔNG gắn được vào nghĩa nào. Quan hệ đã gắn không lặp lại ở đây.
- Khi gộp các nghĩa cùng bản dịch (merge), quan hệ của các nghĩa được gộp được hợp nhất và loại trùng.
- Tag `rt` đã hiện như quan hệ không lặp lại trong dòng tag.
- Lọc: quan hệ mà đích chỉ là chính từ đang tra không hiển thị (dữ liệu gốc vẫn giữ).
- Mã `cowSenseHTML` không còn chỗ gọi (đã kiểm tra); không ảnh hưởng hiển thị.

## 6. Bảo toàn dữ liệu
So sánh với backup syn.before-rel (chạy /tmp/rd/diffsyn.js):
- Từ: 11.085 → 11.085. Nghĩa: 53.292 → 53.292.
- Trường thêm mới: kid 13.537, cr 3.667 nghĩa, kamb 8.
- Trường bị xóa: 0. Giá trị cũ bị đổi: 0. Khóa cấp từ bị đổi: 0.
- Backup: backups/dot16/index.before-rel.html, index.before-rel-selffilter.html, build-syn.before-rel.js, syn.before-rel/.

## 7. Kiểm thử
- Dữ liệu (s15_data.js): 7/7 pass. Gồm: quan hệ gắn đúng entry gốc (D1), không mất quan hệ đã có Sense (D2), khóa Kaikki không đổi khi đảo thứ tự (D3), cờ kamb khớp các nhóm trùng (D4), mọi nghĩa Kaikki có kid (D5), quan hệ Kaikki chỉ từ rt (D6).
- Giao diện (s15.py): 15/15 pass. Gồm: quan hệ nằm dưới đúng nghĩa (行), không trùng dòng, mọi dòng có nhãn nguồn, 媒体 hai nghĩa rt, không lặp tag, các từ 重 长 姓 坏 好 乐 行 render không lỗi, không lỗi JS.
- Hồi quy: s14 11/11; s13 14/14; s12 13/13; s5 5/5; s6 7/7; s9 12/12; s10 5/5; s2 32/32; s3 13/13; s4 12/12; rd 21/21; bcd 23/23; ux3 9/9; drop 5/5; aon ERRS_UI []; disp 9/9; l2c 31 PASS, 0 FAIL.
- Chưa kiểm thử trong lượt này: thêm/sửa/xóa/khôi phục từ với dữ liệu người dùng (chỉ kiểm thử trên bản thử, không đụng dữ liệu thật). Không thấy thay đổi nào tác động đến luồng này vì khóa uv/id không đổi, nhưng chưa có kiểm thử trực tiếp.
- Lỗi trong phiên: một kiểm thử đầu tiên sai (D2 báo mất 14 quan hệ). Nguyên nhân: 14 quan hệ chỉ có đích là chính từ đang tra, bị lọc có chủ đích. Đã sửa điều kiện kiểm thử. Một kiểm thử giao diện (U3) cũng sai do đếm theo khối thay vì theo dòng; đã sửa. Hai kiểm thử yếu (U5, U6) được thay bằng kiểm tra thật.

## 8. Vấn đề còn lại
1. Chuyển khóa chính Kaikki từ `id` sang `kid`: chưa làm, vì ảnh hưởng khóa người dùng. Cần kế hoạch chuyển đổi và kiểm tra trước/sau.
2. Quan hệ entry COW không có Sense (3.808 entry, 5.690 quan hệ): giữ ở cấp từ. Không tạo Sense mới.
3. Quan hệ cấp entry Kaikki (3.448 entry): không xác định được nghĩa nào, giữ ở cấp từ.
4. Gộp dữ liệu COW và Kaikki: không gộp bản ghi nào. Mỗi quan hệ mang nguồn để truy ngược.
5. 8 nghĩa Kaikki trùng nội dung (4 nhóm): giữ riêng, cờ kamb, không tự khẳng định trùng.
6. Quan hệ chưa được kiểm chứng với từ điển: mọi nhãn đều ghi "chưa xác minh".
7. Thêm/sửa/xóa/khôi phục với dữ liệu thật: chưa kiểm thử trực tiếp (xem mục 7).
8. Chữ hoa/thường trong âm đọc gốc: không đổi dữ liệu (đã xử lý ở lượt trước khi hiển thị).

## 9. File thay đổi
- index.html (đầy đủ)
- tools/build-syn.js (đã thêm cr, kid, kamb)
- tools/kk-stable-key.js (mới)
- syn/*: tái tạo (chỉ thêm trường)
- reports/handover-relations.md (báo cáo này)
