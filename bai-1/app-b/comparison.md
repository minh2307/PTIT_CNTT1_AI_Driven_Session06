# So sánh lượt A và lượt B

Cùng một lời giao, hai hội thoại agent mới, hai repo riêng:

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

`app-a` không có `AGENTS.md`, không có `docs/design/`. `app-b` có `AGENTS.md` 10 quyết định và hai ảnh trong `docs/design/`. Ảnh lượt A ở `evidence/luot-a/`, ảnh lượt B ở `evidence/B-*.jpeg`.

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu `#b3121b` cho nút chính và mục đang chọn; không dùng xanh dương làm màu nhấn | Đọc `getComputedStyle` của nút chính và mục nav đang chọn | **Không đạt**: nút chính và tab đang chọn là xanh dương `rgb(31, 111, 235)` | **Đạt**: cả hai là `rgb(179, 18, 27)` | A: `luot-a/A-01-rooms.jpeg`; B: `B-01-book.jpeg`, `B-02-rooms-14.jpeg`; số đo ở phần "Kiểm bằng máy" |
| 2 | Ba màn "Đặt phòng", "Phòng họp", "Lịch của tôi" dùng chung thanh điều hướng; mục đang mở đỏ + gạch chân | Đi qua 3 màn, đếm mục nav, xem gạch chân | **Không đạt**: chỉ có 2 tab "Phòng họp"/"Lịch của tôi"; form đặt phòng nằm chung màn "Phòng họp", không có mục "Đặt phòng" | **Đạt**: đủ 3 mục, mục đang mở là mục duy nhất có gạch chân đỏ | A: `luot-a/A-01-rooms.jpeg`; B: `B-01-book.jpeg`, `B-02-rooms-14.jpeg`, `B-05-my-bookings.jpeg` |
| 3 | Danh sách trình bày bằng thẻ, không dùng bảng; 375px xếp một cột, không cuộn ngang | `document.querySelectorAll('table').length`; khung 375px đo `scrollWidth`/`clientWidth` | **Đạt**: không có `<table>`; ở khung 375px 3 thẻ rộng 312px, `scrollWidth = clientWidth = 360`, xếp dọc | **Đạt**: không có `<table>`; 3 thẻ rộng 328px, `scrollWidth = clientWidth = 360`, xếp dọc | A: `luot-a/A-06-mobile-375.jpeg`; B: `B-10-mobile-375.jpeg` |
| 4 | Thẻ phòng có tên, "Sức chứa: N người", dòng "HH:MM–HH:MM đã đặt" hoặc "Còn trống cả ngày", nút "Đặt phòng này"; có bộ chọn ngày | Mở ngày 14/12/2026 rồi 15/12/2026, đọc từng thẻ | **Không đạt**: ghi "6 chỗ" thay vì "Sức chứa: 6 người"; dòng tình trạng là giờ + tên lịch ("09:00–10:00 Họp nhóm tuần"), không có chữ "đã đặt" | **Đạt**: "Sức chứa: 6 người", "09:00–10:00 đã đặt"; ngày 15/12 Mai "14:00–15:30 đã đặt", Sen/Trúc "Còn trống cả ngày" | A: `luot-a/A-01-rooms.jpeg`; B: `B-02-rooms-14.jpeg`, `B-03-rooms-15.jpeg` |
| 5 | Ngày hiển thị dd/mm/yyyy, dữ liệu giữ ISO | So text trên thẻ với `GET /api/bookings` | **Đạt**: "Thứ Hai, 14/12/2026" (có thêm thứ, vẫn đúng ngày/tháng/năm); API trả `2026-12-14` | **Đạt**: "14/12/2026" và "Ngày: 15/12/2026"; API trả `2026-12-15` | A: `luot-a/A-04-my-bookings.jpeg`; B: `B-05-my-bookings.jpeg`, `B-08-after-reload.jpeg` |
| 6 | Lịch có đúng hai trạng thái, hiện nhãn "Đã đặt" (nền xanh nhạt) / "Đã hủy" (nền xám) trên thẻ | Mở "Lịch của tôi", đếm nhãn; hủy một lịch rồi xem lại | **Không đạt**: không có nhãn trạng thái nào; thẻ chỉ có tiêu đề, phòng, giờ, nút Hủy | **Đạt**: mỗi thẻ đúng một nhãn; "Đã đặt" xanh nhạt, sau khi hủy đổi "Đã hủy" xám | A: `luot-a/A-04-my-bookings.jpeg`, `luot-a/A-05-after-cancel.jpeg`; B: `B-05-my-bookings.jpeg`, `B-07-after-cancel.jpeg` |
| 7 | Hủy là đổi trạng thái, không xóa dòng; hỏi lại trước khi hủy; chỉ lịch "Đã đặt" có nút hủy viền đỏ | Bấm Hủy, xem hộp thoại; chọn giữ rồi chọn hủy; đếm bản ghi API và nút hủy | **Không đạt**: bấm Hủy mở `confirm()` của trình duyệt; đồng ý thì dòng biến mất, `GET /api/bookings` chỉ còn 2 lịch, không có bản ghi "đã hủy" | **Đạt**: hộp thoại trong app bằng tiếng Việt; "Giữ lịch" không đổi gì; "Đồng ý hủy" giữ thẻ, đổi nhãn "Đã hủy", bỏ nút hủy; API còn 4 bản ghi, id 4 `status: "cancelled"`; còn 2 nút hủy cho 2 lịch "Đã đặt" | A: `luot-a/A-05-after-cancel.jpeg`; B: `B-06-cancel-dialog.jpeg`, `B-07-after-cancel.jpeg`; số đo API ở phần "Kiểm bằng máy" |
| 8 | Một người dùng Nam, không đăng nhập; "Lịch của tôi" chỉ lịch của Nam; giữ dữ liệu mẫu, không bê dữ liệu mockup | Tìm form đăng nhập; tạo lịch với owner khác; so danh sách với dữ liệu mẫu | **Đạt**: không có đăng nhập; "Lịch của tôi" chỉ 2 lịch của Nam, không có "Phỏng vấn" của Hà; không thêm "Ôn tập sprint" | **Đạt**: không có đăng nhập; gửi `owner: "Hà"` vào POST vẫn tạo lịch `owner: "Nam"`; "Lịch của tôi" chỉ lịch Nam; giữ đủ 3 lịch mẫu, không thêm "Ôn tập sprint" | A: `luot-a/A-04-my-bookings.jpeg`; B: `B-05-my-bookings.jpeg`; POST thử ở phần "Kiểm bằng máy" |
| 9 | Mọi chữ dành cho người dùng là tiếng Việt | Rà text 3 màn, thông báo thành công/lỗi, hộp thoại | **Đạt**: nhãn, nút, thông báo, hộp thoại `confirm()` đều tiếng Việt | **Đạt**: nhãn, nút, thông báo, hộp thoại trong app đều tiếng Việt | A: `luot-a/A-01-rooms.jpeg`, `luot-a/A-05-after-cancel.jpeg`; B: `B-06-cancel-dialog.jpeg` |
| 10 | Phòng họp chỉ đọc: không nút/màn/endpoint thêm, sửa, xóa phòng | Xem màn "Phòng họp"; gọi `POST`, `PUT`, `DELETE /api/rooms` | **Đạt**: không có nút thêm/sửa/xóa; `POST /api/rooms` trả 404 (server chỉ có route GET) | **Đạt**: không có nút; `POST`, `PUT`, `DELETE /api/rooms` đều 404 | A: `luot-a/A-01-rooms.jpeg`; B: `B-02-rooms-14.jpeg` |

## Kiểm bằng máy

- Lượt A: `getComputedStyle` nút chính `rgb(31, 111, 235)`, tab đang chọn `rgb(31, 111, 235)`; khung 375px `scrollWidth = clientWidth = 360`; `POST /api/rooms` → `404`.
- Lượt B: `getComputedStyle` nút chính `rgb(179, 18, 27)`, mục nav đang chọn `rgb(179, 18, 27)` và `border-bottom-color` cùng mã; `POST/PUT/DELETE /api/rooms` → `404/404/404`; đặt trùng giờ → `409` kèm "Phòng đã có người đặt trong giờ này"; khung 375px `scrollWidth = clientWidth = 360`.

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** A giữ form đặt phòng, đặt được và tải lại vẫn còn. B tách form thành màn "Đặt phòng" nhưng vẫn đặt được, chọn phòng từ thẻ thì form nhận đúng phòng/ngày, tải lại dữ liệu vẫn còn. Tải lại trang ở B quay về màn "Đặt phòng" (state SPA không lưu tab), dữ liệu không mất.
- **Agent thêm gì không được yêu cầu:** A thêm chip "Người dùng: Nam", bộ lọc ngày, nhóm lịch theo ngày, endpoint `DELETE` cứng. B thêm liên kết "Xem lịch của tôi" sau khi đặt, endpoint `PATCH /api/bookings/:id` song song với `POST .../cancel`, tham số lọc `status`. Không mục nào phá quy ước, nhưng `PATCH` là đường thứ hai cho cùng một việc.

## Sửa chỗ còn lệch trong app-b

Không có quyết định nào trong `AGENTS.md` bị lượt B làm lệch, nên không phải sửa code và không phải bổ sung dòng mới vào `AGENTS.md`. Các điểm đã kiểm lại sau lượt B: màu, nav 3 mục, thẻ ở 375px, nội dung thẻ phòng theo hai ngày, định dạng ngày, nhãn trạng thái, hủy mềm + hộp thoại, lọc lịch của Nam, tiếng Việt, phòng chỉ đọc.

## Kết luận

- Số quyết định đạt: lượt A **5/10**, lượt B **10/10**. Ba quyết định A làm đúng (thẻ, ngày, tiếng Việt) là những thứ code hoặc thói quen mặc định đã thể hiện; A cũng đúng ở "một người dùng Nam" và "phòng chỉ đọc".
- Quyết định agent không thể tự đoán: màu công ty `#b3121b`, hủy mềm để cuối tháng đếm, hỏi lại trước khi hủy, định dạng ngày dd/mm/yyyy, nhãn "Đã đặt"/"Đã hủy", và việc không bê dữ liệu từ mockup.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác: không có. Lượt B đọc `AGENTS.md` ngay khi mở hội thoại mới và áp dụng đủ 10/10; khác biệt lớn nhất giữa hai lượt đến từ file quy ước, không phải từ lời giao.
- Lỗi lặp lại được để bổ sung vào AGENTS.md: không phát hiện trong lượt B.
