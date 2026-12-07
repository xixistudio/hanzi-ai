# tools/ — sinh dữ liệu Chiết tự

Hai script này giúp bổ sung chữ mới mà không phải viết lại dữ liệu từ đầu. Không cần mạng; chỉ cần Node.js.

## 1. Chỉ mục gói chủ đề — `build_hz_vocab_index.js`

```
node tools/build_hz_vocab_index.js
```

Đọc mọi `topic-*.js` và tạo `hz-vocab-index.js` (chữ Hán, danh sách từ, pinyin, mã gói). Chỉ mục không chứa nội dung bài học, nên tab Chiết tự nhận diện được chữ trong mọi gói mà không cần tải từng gói. Chạy lại mỗi khi thêm hoặc sửa gói chủ đề.

## 2. Dữ liệu chữ thiếu — `build_hz_extra.js`

```
node tools/build_hz_extra.js --dict <thư mục kho từ điển>
node tools/build_hz_extra.js --dict <thư mục kho từ điển> --chars 撸韭   # trích lại chữ chỉ định
```

- Tự tìm chữ còn thiếu (HSK + chỉ mục gói chủ đề, không có dữ liệu ở nguồn nào trong repo).
- Trích pinyin, nghĩa tiếng Anh, cây cấu tạo cấp một, Hán Việt và nghĩa Thiều Chửu từ kho từ điển cục bộ.
- Giữ nguyên các mục đã có trong `hz-extra.js`, trừ khi dùng `--chars`.
- In báo cáo: chữ xử lý, chữ có dữ liệu mới, chữ vẫn thiếu.

Kho từ điển (`Char-Component-Dict.tab`, `TudienThienChuu.tab`) **không** nằm trong repo. Đặt đường dẫn qua `--dict` hoặc biến môi trường `HZ_DICT_DIR`.

## Nguồn và giấy phép

| Nguồn | Dùng cho | Giấy phép | Có trong repo |
|---|---|---|---|
| `topic-*.js` của repo | chỉ mục chữ/từ | theo repo | Có |
| Char-Component-Dict (kho catusphan/dictionary) | pinyin, nghĩa tiếng Anh, cây cấu tạo | file LICENSE của kho: CC0 1.0. Nguồn gốc từng mục không được ghi trong file. | Không. Chỉ đưa vào các trường đã trích trong `hz-extra.js`. |
| TudienThienChuu (Thiều Chửu, bản số hóa, kho catusf/tudien) | Hán Việt, nghĩa cổ | CC0 1.0 | Không. Chỉ đưa vào các trường đã trích trong `hz-extra.js`. |

**Quyết định:** không đưa file từ điển thô vào repo. Lý do: kích thước lớn và nguồn gốc của một số mục chưa được ghi rõ. Các trường đã trích (vài KB, có ghi nguồn trong phần đầu file) được giữ trong repo.

## Ghi chú chất lượng

- `ids`: cây thành phần cấp một từ nguồn. Nếu chuỗi gốc đầy đủ khác cây, lưu ở `idsRaw` và giao diện hiện cả hai.
- `en`: nghĩa tiếng Anh, luôn hiển thị có nhãn; không dùng làm nghĩa tiếng Việt.
- `tc.s`: nghĩa ngắn do script rút từ nghĩa đầu của Thiều Chửu, có thể là nghĩa cổ.
- Chưa có số nét hoặc bộ thủ từ các nguồn này; không tự suy đoán.

## Thứ tự cập nhật khi thêm từ hoặc gói chủ đề

1. Sửa hoặc thêm file `topic-*.js` (và `topics-index.js` nếu là gói mới).
2. `node tools/build_hz_vocab_index.js` — tạo lại `hz-vocab-index.js`. **Bắt buộc chạy trước bước 3**, vì bước 3 đọc chỉ mục này.
3. `node tools/build_hz_extra.js --dict <thư mục kho từ điển>` — chỉ cần khi báo cáo cho biết còn chữ thiếu. Báo cáo cuối lệnh liệt kê chữ vẫn thiếu. Nếu không có kho từ điển trên máy, bỏ qua bước này: chữ mới sẽ hiện "Chưa có dữ liệu" và nằm trong danh sách chờ.
4. Kiểm tra `git status`: phải thấy `hz-vocab-index.js` (và `hz-extra.js` nếu có thay đổi) cùng với các `topic-*.js` tương ứng.

Không cần chạy lại khi chỉ sửa giao diện `index.html`.

## Khi thiếu file

Tab Chiết tự vẫn mở được nếu thiếu `hz-extra.js` hoặc `hz-vocab-index.js`: chữ đó hiện "Chưa có dữ liệu" và (với `hz-extra.js`) được ghi vào danh sách chờ. Nếu thiếu `hz-data.js`, ứng dụng hiện thông báo, không ghi danh sách chờ sai.
