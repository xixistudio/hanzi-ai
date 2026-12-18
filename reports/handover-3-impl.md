# Hanzi AI – Báo cáo bàn giao: tích hợp COW/Kaikki và chuẩn hóa nguồn gốc dữ liệu

Ngày: 2026-12-18. Không commit, không push, không deploy. Không sửa dữ liệu thô (cedict-zh.js, hsk-detail.js, cow-dict.js, hsk-gloss-vi.js, kaikki-dict.js, data-sources/ raw).

## 1. Đã làm
- Nhãn nguồn âm đọc (Mục II): rv:'fix' theo rvSrc. `rd57` → "Hiệu chỉnh biên tập · Chưa xác minh"; audit → "Đề xuất đối chiếu tự động · Chưa xác minh". Cụm "đã sửa theo đối chiếu nội dung" đã bỏ. Hiển thị âm COW gốc (rdCow). `rv:'wn'` → "Đối chiếu tự động · Chưa xác minh". Hiển thị nhãn này cả ở đường tra cứu chính (synPlainHTML) và ở thẻ xem trước (synSense).
- Nhãn từ loại (Mục III): g/w/n → "Suy từ quy tắc · Chưa xác minh" (giải thích vẫn ở tooltip). AI giữ "AI tạo · Chưa xác minh". Từ loại người dùng sửa (uv.pos) nay ghi đè mọi từ loại, kể cả từ loại suy từ quy tắc (trước đây chỉ áp dụng khi từ loại là unk).
- Gộp nhóm âm đọc không phân biệt hoa/thường (readingOf dùng lowercase NFC khi nhóm; không ghi lại dữ liệu).
- build-syn.js: thêm metadata cộng dồn rvSrc, rdPrevSrc, psBasis. Không đổi giá trị cũ.
- Lỗi phát hiện và sửa trong phiên này: (a) từ loại người dùng bị bỏ qua khi bản ghi đã có từ loại quy tắc; (b) nhãn âm đọc chỉ hiện ở thẻ xem trước, không hiện ở tra cứu chính.

## 2. Schema (Mục IV)
| Trường | Nơi | Ý nghĩa | Trạng thái |
|---|---|---|---|
| rvSrc | Sense | 'audit' hoặc 'rd57' khi rv='fix' | Thêm: 24 Sense |
| rdPrevSrc | Sense | Nguồn trước khi đổi âm đọc ('cow', hoặc src) | Thêm: 121 Sense |
| psBasis | Sense | Căn cứ suy từ loại, ví dụ 'g:gloss-to', 'w:single-hsk-pos:…' | Thêm: 29.585 Sense (11.172 g + 2.154 n + 16.259 w) |
| vs | — | Trạng thái xác minh | KHÔNG thêm: nhãn đã được suy từ rv/ps/rvSrc; thêm trường mới sẽ trùng |

## 3. Bảo toàn dữ liệu (Mục VI)
So sánh trước/sau regenerate syn/ (backup: backups/dot16/syn.before-3-impl/):
- Trường thêm mới: rvSrc 24, rdPrevSrc 121, psBasis 29.585.
- Trường bị xóa: 0. Giá trị đổi: 0.
- Số từ 11.085; số Sense 53.292 (không đổi).
- Không gộp Sense giống nhau. Không xóa rdKk (vẫn giữ cho 76 CEDICT và 8 COW rv:'rr' – xem mục 7).
- Backup index.html: backups/dot16/index.before-3-impl.html, index.before-3-impl-ui.html, index.before-3-impl-ui2.html.

## 4. Kết quả kiểm thử (Mục VII)
Tất cả bộ chạy trên index.html mới và syn/ mới:
- s14 (mới, 11 kiểm tra): 11/11. Gồm nhãn fix theo rvSrc (行, 狮子), không còn "đã sửa theo", nhãn quy tắc (坏), ưu tiên sửa từ loại của người dùng (开 #7), gộp không phân biệt hoa/thường (都), nhãn AI (几), metadata (rvSrc/psBasis), không có lỗi JS.
- s13 14/14; s12 13/13; s5 5/5; s6 7/7; s9 12/12; s10 5/5; s2 32/32; s3 13/13; s4 12/12; rd 21/21; bcd 23/23; ux3 9/9; drop 5/5; aon ERRS_UI []; disp 9/9; l2c test.py 31 PASS, 0 FAIL.
- Chưa kiểm thử: thêm/sửa/xóa/khôi phục đầy đủ với dữ liệu người dùng thật (chỉ thử trên trình duyệt thử, không đụng dữ liệu thật); ChatGPT import restore (không có snapshot, đã biết).
- Lỗi đã gặp trong phiên: test ban đầu đọc sai DOM (đã sửa test); lỗi thật F6 và F1–F3 (đã sửa app).

## 5. Danh sách rà soát POS (Mục III)
File: reports/pos-sample-seed20261218.json (seed 20261218, lấy mẫu từ pool 16.259 w và 2.154 n).
Đánh giá thủ công dựa trên gloss trong bản ghi. KHÔNG kiểm chứng với từ điển.

Mẫu w (40/16.259):
- Rõ ràng đáng ngờ (POS không khớp gloss): 铺 (verb, gloss "shop"); 一 (num, gloss "entire; whole; all") — 2.
- Ranh giới: 扩张 (verb, gloss "dilation"); 超标 (verb, gloss "excessive") — 2.
- Gloss/nghĩa Việt có vấn đề nhưng POS có thể đúng: 党 (gloss "club", vi "dùi cui" – sai nghĩa); 眼神 (gloss "eyesight (dialect)") — 2.
- Không đủ căn cứ để đánh giá: 翘 (không gloss); 优异 (không vi); — 2.
- Còn lại: hợp lý (32).
Ước lượng thô trên mẫu 40: 2 rõ ràng (5%), 2 ranh giới, 2 gloss sai. Mẫu nhỏ, không phải tỷ lệ lỗi chính thức.

Mẫu n (40/2.154):
- Rõ ràng đáng ngờ: 晕 (adj, gloss "halo"); 当 (prep, gloss "equal"); 制约 (noun, gloss "condition"; thường là động từ); 顶 (noun, gloss "most"; thường là phó từ); 冲 (prep, gloss "pungent") — 5.
- Ranh giới: 向 (prep, gloss "direction"); 流动 (noun, gloss "liquid" cho tài sản); 投机 (adj, gloss "agreeable" không khớp nghĩa "cơ hội"); 供奉 (noun, gloss "offering") — 4.
- Hợp lý: 31.
Ước lượng thô: 5 rõ ràng (12,5%), 4 ranh giới. Mẫu nhỏ.

Đáng ngờ đã được yêu cầu nêu riêng (không tự sửa):
- 开 "carat (gold)" và "abbr. for Kelvin" → verb (w). Đáng ngờ, chưa xác minh.
- 招 "a move (chess)" → verb (w). Đáng ngờ, chưa xác minh.
- 着 "(chess) move" → particle (n). Đáng ngờ, chưa xác minh.

Giới hạn: đánh giá do người/AI đọc gloss, không đối chiếu từ điển; mẫu 40 mỗi loại chưa đủ để kết luận tỷ lệ; POS của một số Sense rất phụ thuộc ngữ cảnh.

## 6. Chưa xác minh
- Mọi nhãn "Suy từ quy tắc · Chưa xác minh" và "Đề xuất đối chiếu tự động · Chưa xác minh" (không coi là đã xác minh).
- 24 Sense rv:'fix': 18 audit (几 要 挡 行×3 恶心 都 尽 广 角 弄 汤 说 卷 还 合×2); 6 rd-57 (狮子, 妻子, 起来, 打×3). CC-CEDICT đã kiểm: 狮子, 妻子, 打, 行, 都, 还 khớp; 起来 chưa kiểm.
- Danh sách POS đáng ngờ ở mục 5.

## 7. Vấn đề chưa giải quyết (kèm lý do)
1. COW: gắn quan hệ đồng nghĩa/trái nghĩa theo synset đúng Sense — CHƯA LÀM. Lý do: dữ liệu COW không có Sense ID ổn định khớp đủ đáng tin để gắn từng nghĩa; nếu gắn sai sẽ tạo quan hệ sai. Hiện quan hệ gộp ở mức từ.
2. Kaikki: dùng ID/hash ổn định thay vì thứ tự #s<k> — CHƯA LÀM. Lý do: cần thiết kế lại khóa Sense và chuyển đổi dữ liệu có rủi ro mất liên kết; chưa có kế hoạch chuyển đổi và kiểm tra trước/sau được duyệt.
3. Phạm vi quan hệ (Sense/Reading/word) — CHƯA LÀM đầy đủ. Lý do: cùng lý do mục 1.
4. rdKk đặt sai nguồn ở 76 CEDICT và 8 COW rv:'rr' — đã giữ nguyên dữ liệu, đã có rdPrevSrc làm metadata; chưa đổi tên trường. Lý do: không xóa dữ liệu cũ.
5. Chuẩn hóa chữ hoa trong âm đọc gốc (373 từ trong hsk-detail.js) — chỉ gộp nhóm khi hiển thị; không ghi lại dữ liệu.
6. Script audit-cow-readings.js KHÔNG chạy lại vì ghi đè reading-audit.json.
7. Nhãn rv:'ai' và ps:'u' chưa kiểm thử riêng.
8. Từ "乐": có CEDICT nhưng không có bản ghi syn (ngoài phạm vi).
9. Đánh giá POS không kiểm chứng với nguồn ngôn ngữ học.

## 8. File thay đổi
- index.html (đầy đủ, gửi kèm).
- tools/build-syn.js (gửi kèm).
- syn/*: tái tạo; 18 file khác bản cũ (chỉ thêm trường); đường dẫn: xixistudio/hanzi-ai/syn/.
- reports/handover-3-impl.md, reports/pos-sample-seed20261218.json (báo cáo này).
