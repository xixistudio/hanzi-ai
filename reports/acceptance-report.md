# Hanzi AI – Báo cáo nghiệm thu: bảo toàn dữ liệu khi thêm, sửa, xóa, khôi phục

Ngày: 2026-12-18. Không commit, không push, không deploy. Kiểm thử chạy trên trình duyệt sạch (dữ liệu thử, không đụng dữ liệu người dùng thật).

## 1. Kết quả tổng hợp
- Nghiệm thu (s16.py): 32/32 pass.
- Từ có cả hai nguồn quan hệ và nghĩa trùng bản dịch (s17.py): 9/9 pass.
- Xóa tất cả từ vựng (W1–W2): pass.
- Hồi quy: s14 11/11; s15 15/15; s13 14/14; s12 13/13; s5 5/5; s6 7/7; s9 12/12; s10 5/5; s2 32/32; s3 13/13; s4 12/12; rd 21/21; bcd 23/23; ux3 9/9; drop 5/5; aon không lỗi; disp 9/9; l2c 31 PASS, 0 FAIL.
- Lỗi thật tìm được và đã sửa: 1 (mục 3).
- Không có lỗi JavaScript mới.

## 2. Thao tác đã kiểm thử
A. Thêm từ (TSV qua #l2tsv, nút analyze và save)
- 图谋 (không có trong HSK) → kind=new, lưu đầy đủ. PASS A1.
- 行 (hai âm đọc xíng/háng, hai từ loại, hai nghĩa) → PASS A2.
- Dữ liệu syn không đổi; quan hệ của 行 không đổi; không có dòng quan hệ trùng; metadata nguồn được ghi. PASS A3–A6.

B. Sửa thông tin
- Chỉnh sửa nghĩa Việt của người dùng (CW.uv) được hiển thị; id Sense không đổi; quan hệ không đổi. PASS B1–B3.
- Sửa nhóm meta (l2gSave) tạo lịch sử; không ảnh hưởng quan hệ. PASS B4–B5.
- Nhập lại TSV cho 行: giữ id từ, tạo ảnh chụp l2bk, nghĩa mới hiện, dữ liệu syn và quan hệ không đổi. PASS B6–B10.
- Chỉnh sửa người dùng (uv) được giữ lại sau nhập lại TSV. Xem mục 3.
- 地 (có cả COW và Kaikki) và 几 (có nghĩa trùng bản dịch): sửa nghĩa người dùng trên nghĩa có quan hệ COW không đổi quan hệ của mọi nghĩa; không trùng dòng; gỡ chỉnh sửa thì quan hệ trở lại như cũ. PASS G1–G8.

C. Xóa
- Xóa mục trong Sổ từ (S.words): không đụng CW, không đổi quan hệ. PASS C1–C2.
- Nút "Xóa tất cả từ vựng": không đổi CW (từ tự thêm, chỉnh sửa người dùng); xóa Sổ từ. PASS W1–W2.
- Hoàn tác lần nhập đầu của 图谋: từ tự thêm bị gỡ, 行 không ảnh hưởng. PASS C3–C4.

D. Khôi phục
- Khôi phục một nhóm (l2gRestore meta) không ghi đè nhóm khác (readings, pos còn nguyên). PASS D1–D2.
- Hoàn tác nhập lại (l2Undo 行): trả lại nghĩa cũ, id giữ nguyên, chỉnh sửa người dùng được khôi phục. PASS D3, D4, D7.
- Dữ liệu syn (id, kid, cr, kamb) không đổi sau khôi phục. PASS D5–D6.

E. Tải lại trang: dữ liệu người dùng và quan hệ 8 từ còn nguyên. PASS E1–E2.

Tám từ bắt buộc (行、重、乐、长、姓、坏、好、媒体) được đối chiếu quan hệ trước và sau mọi thao tác: không đổi (A4, B5, B10, D6, E2). 乐 không có bản ghi syn trong dữ liệu; kết quả ghi nhận là không có quan hệ, không phải lỗi.

## 3. Lỗi tìm được và cách sửa
Lỗi 1 (mất dữ liệu người dùng khi nhập lại TSV).
- Tái hiện: có chỉnh sửa nghĩa Việt của người dùng cho 行, nhập lại TSV → chỉnh sửa biến mất.
- Nguyên nhân: hàm l2Apply (index.html) xóa toàn bộ ov, uv, sx, exo, gsrc, sv của từ trước khi ghi TSV. Điều này trái yêu cầu đã nghiệm thu trước đó: TSV chỉ cập nhật trường có trong file, không tự xóa.
- Sửa (1 dòng): danh sách xóa còn ['sv'] (dữ liệu AI, vẫn được thay thế). ov, uv, sx, exo, gsrc được giữ. Ảnh chụp l2bk vẫn lưu đầy đủ để hoàn tác.
- Sao lưu trước sửa: backups/dot16/index.before-acceptance.html.
- Kiểm chứng: B11 (uv còn sau nhập lại), toàn bộ hồi quy vẫn pass.

Ghi chú (không phải lỗi, nhưng cần biết):
- Chỉnh sửa người dùng gắn với chữ ký nội dung của Sense (synInp: id, nghĩa Hán, nghĩa Anh). Nếu nội dung nguồn của nghĩa đó đổi, chỉnh sửa bị ẩn, không bị xóa. Đây là cơ chế có chủ đích; hiện chưa có giao diện để xem lại các chỉnh sửa đã bị ẩn.

## 4. Bảng đối chiếu trước/sau
| Mục | Trước | Sau | Ghi chú |
|---|---|---|---|
| Số từ syn | 11.085 | 11.085 | không đổi |
| Số Sense syn | 53.292 | 53.292 | không đổi |
| kid | 13.537 | 13.537 | không đổi |
| cr (Sense có quan hệ) | 3.667 | 3.667 | không đổi |
| kamb | 8 | 8 | không đổi |
| Trường syn bị xóa | 0 | 0 | |
| Giá trị syn bị đổi | 0 | 0 | so với backup syn.before-rel |
| Trạng thái CW (từ tự thêm, uv, ov) | — | khớp đúng theo từng bước | so sánh băm JSON trong s16 |

Số lượng bản ghi CW và chỉnh sửa người dùng được kiểm tra theo từng bước trong s16 (băm và số khóa), không lập bảng riêng.

## 5. Chưa kiểm thử hoặc không hỗ trợ
- Khôi phục từ đã xóa: không có chức năng. Không có nút xóa riêng từ tự thêm. Chỉ có hoàn tác lần nhập đầu (l2Undo) xóa từ đó; sau đó chỉ có thể nhập lại bằng TSV. Dữ liệu gốc không bị mất, nhưng không có đường khôi phục trực tiếp.
- Sổ từ và nút xóa mục đơn lẻ: đã kiểm thử ở mức dữ liệu (CW không đổi), không kiểm thử giao diện nút xóa từng mục với xác nhận.
- Nhập ChatGPT (xAiImport) và sao lưu/nhập file (cwMerge): không kiểm thử lần này.
- Sửa một nghĩa đã được merge (cùng bản dịch): chỉ kiểm tra hiển thị quan hệ; không kiểm tra chỉnh sửa trực tiếp nghĩa đã gộp.
- Quan hệ đã sửa trong giao diện: giao diện không có chức năng sửa quan hệ COW/Kaikki, nên không kiểm thử.
- Thêm từ bằng TSV cho các từ có COW/Kaikki mà không có trong HSK: chưa thử riêng.

## 6. File
- index.html (đã sửa 1 dòng, mục 3).
- reports/acceptance-report.md (báo cáo này).
- reports/s16.py, reports/s17.py (kiểm thử nghiệm thu).
