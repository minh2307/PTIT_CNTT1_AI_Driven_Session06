# Soát AGENTS.md trước khi dùng

Bản nháp do agent soạn từ tin nhắn nhóm và hai ảnh trong `docs/design/`. Dưới đây là từng dòng của bản nháp, quyết định giữ/sửa/bỏ, và lý do. Sau khi soát còn 10 quyết định, mỗi quyết định có một dòng "Kiểm" thao tác được trên web.

| # | Dòng trong bản nháp | Xử lý | Lý do |
|---|---|---|---|
| 1 | Màu #b3121b cho nút chính và mục đang chọn; "không thêm màu nhấn khác" | Giữ, bỏ vế "không thêm màu nhấn khác" | Vế đó xung đột với quyết định 6 (nhãn "Đã đặt" nền xanh nhạt). Màu đỏ vẫn kiểm được bằng `getComputedStyle`. |
| 2 | Ba màn hình dùng chung thanh điều hướng, mục đang chọn đỏ + gạch chân | Giữ | Ảnh `rooms.png` và `my-bookings.png` đều có đủ ba mục; kiểm được bằng mắt và `getComputedStyle`. |
| 3 | Danh sách dùng thẻ, không bảng, 375px một cột | Giữ | Tin nhắn Nam 05/12; kiểm được bằng `table` count và `scrollWidth`. |
| 4 | Thẻ phòng có sức chứa, tình trạng theo ngày, nút "Đặt phòng này" | Giữ | Ảnh `rooms.png` thể hiện đúng; dữ liệu mẫu cho kết quả kiểm cụ thể. |
| 5 | Ngày hiển thị dd/mm/yyyy, dữ liệu ISO | Giữ, giới hạn ở "chỗ hiển thị dạng chữ" | `<input type="date">` do trình duyệt định dạng, không do app; tiêu đề thẻ lịch mới kiểm được chắc chắn. |
| 6 | Hai trạng thái "Đã đặt"/"Đã hủy" kèm nhãn màu | Giữ | Ảnh `my-bookings.png` có cả hai nhãn; tin nhắn chị Linh 08/12. |
| 7 | Hủy mềm, giữ dòng để đếm | Giữ, gộp với "hỏi lại trước khi hủy" và kiểu nút hủy | Ba dòng cùng nói về một hành động; gộp cho file ngắn, vẫn kiểm được từng vế. |
| 8 | Hỏi lại trước khi hủy | Gộp vào 7 | Như trên. Không thêm yêu cầu "cấm `window.confirm()`" vì tin nhắn nhóm không chốt, ảnh thiết kế không cho thấy hộp thoại. |
| 9 | Chỉ lịch "Đã đặt" có nút hủy; nút viền đỏ | Gộp vào 7 | Ảnh `my-bookings.png`: thẻ "Đã hủy" không có nút; nút hủy viền đỏ. |
| 10 | Một người dùng Nam, không đăng nhập, không bê dữ liệu mockup | Giữ, bỏ vế "dữ liệu mẫu chỉ có lịch của Nam" | `server/db.js` có sẵn lịch của Hà; bắt xóa dữ liệu mẫu là sửa ngoài phạm vi. Chỉ yêu cầu "Lịch của tôi" lọc theo Nam và không thêm "Ôn tập sprint". |
| 11 | Mọi chữ tiếng Việt | Giữ | Tin nhắn Bình 09/12; rà text 3 màn, thông báo lỗi/thành công, hộp thoại. |
| 12 | Phòng họp chỉ đọc, không endpoint ghi | Giữ | Tin nhắn Bình 09/12; kiểm bằng nút trên màn và `POST/PUT/DELETE /api/rooms` trả 404. |

## Điều bổ sung sau khi đọc code

- Ghi rõ "Đặt phòng" là màn thứ ba của thanh điều hướng, dùng lại form sẵn có, để agent không dựng thêm màn trùng.
- Ghi rõ dữ liệu mẫu phải giữ nguyên (3 phòng, 3 lịch, trong đó có lịch của Hà) để agent không "dọn" mất dữ liệu khi làm đúng quyết định một người dùng.
- Ghi rõ nhãn trạng thái nằm trên thẻ lịch và thẻ "Đã hủy" không có nút hủy, vì ảnh thiết kế thể hiện nhưng dễ bị bỏ qua.

## Dòng bị bỏ

- "Giao diện phải đẹp", "code gọn gàng, dễ đọc": không kiểm được trên web.
- "Cuối tháng còn phải đếm số lịch bị hủy": là lý do của quyết định hủy mềm, không phải tiêu chí kiểm.
- "Bước tiếp theo: kiểm đổi giờ với giờ bị trùng": việc riêng của một phiên, không phải quy ước.
