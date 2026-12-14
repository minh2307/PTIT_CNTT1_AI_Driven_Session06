# Bằng chứng lượt B (app-b)

Lời giao duy nhất, giống nguyên văn lượt A:

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Hội thoại mới. Trước khi giao đã có `AGENTS.md` (10 quyết định) và `docs/design/`.

## Đã bấm gì, thấy gì

1. Mở http://localhost:5190 → màn "Đặt phòng", thanh điều hướng 3 mục, mục đang chọn đỏ + gạch chân, nút chính đỏ `#b3121b` (ảnh `B-01-book.jpeg`).
2. Bấm "Phòng họp" → thẻ phòng ngày 14/12/2026: Sen `09:00–10:00 đã đặt`, Trúc `13:30–14:30 đã đặt`, Mai `Còn trống cả ngày`; mỗi thẻ có "Sức chứa: N người" (ảnh `B-02-rooms-14.jpeg`).
3. Đổi ngày sang 15/12/2026 → Sen và Trúc trống, Mai `14:00–15:30 đã đặt` (ảnh `B-03-rooms-15.jpeg`).
4. Bấm "Đặt phòng này" ở Phòng Mai → sang màn "Đặt phòng", form đã chọn Phòng Mai, ngày 15/12/2026. Nhập "Kiểm thử lượt B", bấm "Đặt phòng" → "Đã đặt phòng" và liên kết "Xem lịch của tôi" (ảnh `B-04-after-book.jpeg`).
5. Bấm "Lịch của tôi" → 3 thẻ lịch của Nam, mỗi thẻ có nhãn "Đã đặt" nền xanh; nút "Hủy lịch" viền đỏ (ảnh `B-05-my-bookings.jpeg`).
6. Bấm "Hủy lịch" ở "Kiểm thử lượt B" → hộp thoại trong app bằng tiếng Việt: "Bạn có chắc muốn hủy lịch “Kiểm thử lượt B” tại Phòng Mai ngày 15/12/2026, 09:00–10:00? Lịch sẽ chuyển sang trạng thái “Đã hủy”." (ảnh `B-06-cancel-dialog.jpeg`).
7. Bấm "Giữ lịch" → hộp thoại đóng, thẻ vẫn "Đã đặt". Bấm "Hủy lịch" lần nữa, bấm "Đồng ý hủy" → thẻ vẫn còn, nhãn đổi "Đã hủy" nền xám, không còn nút hủy; còn 2 nút hủy cho 2 lịch "Đã đặt" (ảnh `B-07-after-cancel.jpeg`).
8. Tải lại trang → tab quay về "Đặt phòng"; bấm "Lịch của tôi" → lịch "Đã hủy" vẫn còn (ảnh `B-08-after-reload.jpeg`).
9. Quay lại "Phòng họp" ngày 15/12/2026 → Mai chỉ còn `14:00–15:30 đã đặt`; lịch đã hủy không chặn phòng (ảnh `B-09-rooms-after-cancel.jpeg`).
10. Khung 375px (`evidence/preview-375.html`): 3 thẻ phòng xếp một cột, `scrollWidth = clientWidth = 360`, không có `<table>` (ảnh `B-10-mobile-375.jpeg`).

## Kiểm bằng API/console

- `getComputedStyle` nút chính và mục nav đang chọn: `rgb(179, 18, 27)`.
- Sau khi hủy: `GET /api/bookings` trả 4 bản ghi, bản ghi id 4 vẫn còn với `status: "cancelled"`; `GET /api/bookings?owner=Nam` trả 3 bản ghi (2 đặt + 1 hủy).
- `POST /api/bookings` với body có `owner: "Hà"` → bản ghi tạo ra có `owner: "Nam"`.
- Đặt trùng giờ Phòng Mai 15/12/2026 14:30–15:00 → `409` kèm "Phòng đã có người đặt trong giờ này".
- `POST`, `PUT`, `DELETE /api/rooms` → đều `404`.
- Không có `input[type=password]` hay màn đăng nhập.

## Ghi chú

- Bấm "Xem lịch của tôi" sau khi đặt: mở đúng màn "Lịch của tôi", danh sách có lịch vừa đặt.
- Bấm "Đặt phòng này" ở Sen và Trúc: form nhận đúng phòng (1 và 2) và ngày đang xem (14/12/2026).
- Màn "Đặt phòng" có từ trước vẫn đặt được; dữ liệu lưu qua lần tải lại.
