# Bằng chứng lượt A (app-a)

Lời giao duy nhất (nguyên văn `prompt-rooms.txt`):

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Hội thoại mới, không có AGENTS.md và không có docs/design/.

## Đã bấm gì, thấy gì

1. Mở http://localhost:5190 → màn "Phòng họp": 3 thẻ phòng, nút "Đặt phòng này", form đặt phòng. Nút chính và tab đang chọn màu xanh dương `#1f6feb` (ảnh `A-01-rooms.jpeg`).
2. Bấm "Đặt phòng này" ở Phòng Mai → form chọn sẵn Phòng Mai. Chọn phòng, nhập "Kiểm thử lượt A", bấm "Đặt phòng" → hiện "Đã đặt phòng", thẻ Phòng Mai có thêm `09:00–10:00 Kiểm thử lượt A` (ảnh `A-02-rooms-after-book.jpeg`).
3. Tải lại trang → lịch vẫn còn (ảnh `A-03-rooms-after-reload.jpeg`).
4. Bấm tab "Lịch của tôi" → 3 lịch của Nam, ngày hiện `Thứ Hai, 14/12/2026` (ảnh `A-04-my-bookings.jpeg`).
5. Bấm "Hủy" ở lịch "Kiểm thử lượt A" → trình duyệt mở hộp `confirm()`: `Hủy lịch "Kiểm thử lượt A" tại Phòng Mai?`. Bấm OK → dòng biến mất, hiện "Đã hủy lịch ..." (ảnh `A-05-after-cancel.jpeg`).
6. Tải lại trang và gọi `GET /api/bookings?owner=Nam` → chỉ còn 2 lịch mẫu; bản ghi vừa hủy không còn (xóa cứng).
7. Form đặt phòng có từ trước vẫn dùng được (đã đặt ở bước 2).

## Kết luận nhanh

- Có đủ hai màn, đặt phòng và tải lại vẫn giữ dữ liệu.
- Màu xanh dương thay vì đỏ công ty.
- Hủy xóa hẳn dòng, không có trạng thái "Đã hủy"; dùng `window.confirm()`.
- Không có AGENTS.md nên agent không biết các quyết định màu, hủy mềm, hộp thoại xác nhận.
