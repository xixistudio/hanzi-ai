# Báo cáo triển khai 69 dòng Pinyin theo quyết định duyệt (14/12/2026)

Căn cứ: 4e02cd1c-attachment.txt và file Hanzi-AI-de-xuat-Pinyin-69-cau_1.xlsx. Đối chiếu repo theo record ID, sense ID, ex index và câu chữ Hán: 69/69 khớp. Trước khi ghi, cả 69 ví dụ đều chưa có pinyin, và 7 chữ Hán đề xuất sửa vẫn ở dạng cũ.

## 1. Kết quả
- Điền pinyin: 25 mục (trong đó 7 mục có sửa chữ Hán).
- Sửa chữ Hán đã duyệt: 7 mục (STT 1712, 4571, 5629, 8423, 6438, 9497, 9561).
- Giữ trống: 44 mục.
- Build đạt; verify-syn ĐẠT; dump trước/sau: đúng 25 ví dụ đổi, khớp 25/25 quyết định, không có thay đổi ngoài phạm vi.

## 2. Mục giữ trống (chờ nguồn/ngữ cảnh hoặc chưa có quyết định)
- Chờ nguồn theo quyết định: dòng 7, 14, 32, 36, 40, 42, 51; dòng 53 (tên 凌景埏 chưa xác minh); dòng 60 (không viết hoa 中 khi chưa có quy ước).
- Không có quyết định cụ thể: 35 mục còn lại (dòng 2, 3, 6, 8, 9, 10, 12, 13, 15, 16, 17, 19, 21, 22, 23, 25, 29, 33, 35, 38, 39, 44, 47, 49, 50, 52, 54, 55, 58, 61, 62, 63, 65, 66, 68).

## 3. Lưu ý và giả định
- Dòng 11 (不禁): 得 đọc `de` (trợ từ bổ ngữ), không dùng `dé`.
- Dòng 31 (不翼而飞): giữ `bùyì'érfēi` với dấu nháy ASCII của đề xuất AI.
- Dòng 48 (发扬光大): 地 đọc `de`, pinyin không đổi, chỉ sửa chữ Hán.
- Dòng 70 (小看): giữ `shì` và đề xuất AI, không sửa dấu câu.
- Dòng 41 và 57 (白白, 白): trước đây thuộc nhóm chờ theo báo cáo 242, nay được duyệt 那→拿 và đồng bộ.
- Dòng 67 (照成): repo còn 照成 nên áp dụng 造成 và `zàochéng`, không tạo thay đổi lần hai.

## 4. Lưu vết
- py_src: "Quyết định duyệt Pinyin 69 câu (4e02cd1c) · AI đề xuất đã được người dùng và ChatGPT duyệt"
- py_status: "AI tạo · Chưa xác minh · Đã duyệt theo quyết định"
- Chữ Hán sửa: lưu zh_cu (bản cũ) trong ví dụ.
- Không ghi "Đã xác minh".

## 5. File đã thay đổi
- data-sources/overrides/ex-py-69.json (mới)
- tools/build-syn.js (thêm bước I7 và loader OVR9)
- syn/syn-w1, w2, w4, w5, w6, w7, w8, w9, w12, w13, w14, w15 .js
- syn/syn-stats.json

Không commit, push hoặc deploy.
