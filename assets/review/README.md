# Hanzi AI – Review Asset Pack

Bộ asset minh họa cho tab Ôn tập, phong cách pastel cartoon / panda.

## Cấu trúc
- `pandas/`: sticker gấu trúc PNG nền trong suốt (đã tách tự động; cần xem nhanh viền trước khi dùng).
- `icons/`: icon và thẻ minh họa WEBP crop từ bảng asset tổng hợp. Một số ảnh giữ nền pastel gốc, không phải icon trong suốt.
- `decor/`: chi tiết trang trí WEBP crop.
- `reference/`: ảnh tổng hợp gốc độ phân giải đầy đủ để Claude tham chiếu.

## Gợi ý tích hợp
1. Giải nén vào `assets/review/` trong dự án.
2. Dùng ảnh trong `pandas/` làm mascot; ưu tiên `panda-reading`, `panda-cheering`, `panda-headphones`, `panda-thinking`, `panda-hug-heart`.
3. Dùng `icons/` cho các thẻ chế độ, trạng thái và thống kê. Vì một số icon có nền pastel, đặt chúng trong thẻ có cùng tông màu, không ép thành icon đơn sắc.
4. Dùng `decor/` tiết chế ở góc thẻ / nền, tránh phủ lên chữ.
5. Không dùng nguyên ảnh tổng hợp làm background.

## Lưu ý kỹ thuật
- Các file PNG gấu trúc được tách nền tự động bằng GrabCut; do ảnh nguồn là tranh có nền chuyển sắc, một số viền có thể cần tinh chỉnh thủ công nếu thấy quầng hoặc mất chi tiết.
- Đây là ảnh raster, không phải SVG/vector. Giữ tỷ lệ bằng `object-fit: contain`.
- Tất cả ảnh do AI tạo cho dự án này; không chứa mã nguồn hoặc font.
