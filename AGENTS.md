# AGENTS.md

App đặt phòng họp nội bộ, một người dùng thử. File này chỉ ghi các quyết định của nhóm mà code chưa thể hiện rõ; những gì code đã làm rõ (bộ trường của form, kiểm tra trùng giờ, ba phòng mẫu) không lặp lại.

## Quyết định

**1. Màu thương hiệu là #b3121b.** Nút chính (nền đỏ, chữ trắng) và mục đang chọn trên thanh điều hướng dùng đúng mã này; không dùng xanh dương làm màu nhấn.
*Kiểm:* mở app, đọc `getComputedStyle` của nút chính và mục nav đang chọn → `rgb(179, 18, 27)`.

**2. Ba màn hình dùng chung một thanh điều hướng.** "Đặt phòng", "Phòng họp", "Lịch của tôi"; thanh này có mặt ở cả ba màn, tên app "Đặt phòng họp" màu thương hiệu ở bên trái, mục hiện tại được tô màu thương hiệu và gạch chân, hai mục còn lại để màu chữ thường.
*Kiểm:* đi qua 3 màn, luôn thấy đủ 3 mục; mục đang mở là mục duy nhất có gạch chân đỏ.

**3. Mọi danh sách trình bày bằng thẻ, không dùng bảng.** Danh sách phòng và danh sách lịch đều là card; ở màn hình điện thoại 375px các thẻ xếp thành một cột, không cuộn ngang.
*Kiểm:* `document.querySelectorAll('table').length === 0`; đặt cửa sổ 375px, `document.documentElement.scrollWidth === document.documentElement.clientWidth`; các thẻ xếp dọc.

**4. Thẻ phòng cho biết sức chứa và tình trạng theo ngày đang chọn.** Màn "Phòng họp" có bộ chọn ngày; mỗi thẻ có tên phòng, "Sức chứa: N người", một dòng tình trạng ("HH:MM–HH:MM đã đặt" hoặc "Còn trống cả ngày") và nút "Đặt phòng này".
*Kiểm:* với dữ liệu mẫu, ngày 14/12/2026 → Sen "09:00–10:00 đã đặt", Trúc "13:30–14:30 đã đặt", Mai "Còn trống cả ngày"; đổi sang 15/12/2026 → Mai "14:00–15:30 đã đặt", Sen "Còn trống cả ngày".

**5. Ngày hiển thị dd/mm/yyyy, dữ liệu giữ ISO.** Mọi chỗ người dùng thấy ngày dưới dạng chữ (tiêu đề thẻ lịch, dòng tình trạng) đều là `14/12/2026`; API và dữ liệu lưu vẫn là `2026-12-14`.
*Kiểm:* so text trên thẻ với JSON API/DB — UI dùng dấu `/` theo thứ tự ngày/tháng/năm, dữ liệu dùng `-` theo thứ tự năm-tháng-ngày.

**6. Lịch có đúng hai trạng thái, hiện thành nhãn trên thẻ.** Chỉ "Đã đặt" và "Đã hủy"; nhãn "Đã đặt" nền xanh nhạt, nhãn "Đã hủy" nền xám.
*Kiểm:* mở "Lịch của tôi", mỗi thẻ có đúng một nhãn; hủy một lịch → nhãn đổi sang "Đã hủy" và nền khác nhãn "Đã đặt".

**7. Hủy lịch là đổi trạng thái, không xóa dòng; phải hỏi lại trước khi hủy.** Bản ghi vẫn nằm trong dữ liệu và vẫn xuất hiện khi truy vấn, để cuối tháng đếm được số lịch bị hủy. Bấm "Hủy lịch" mở hộp thoại xác nhận tiếng Việt nêu rõ hành động; chỉ khi đồng ý mới đổi trạng thái. Chỉ lịch "Đã đặt" mới có nút này; nút là nút viền màu #b3121b, không phải nút chính nền đỏ.
*Kiểm:* ghi lại tổng số lịch, bấm "Hủy lịch" → hộp thoại hiện; chọn ở lại/đóng → lịch vẫn "Đã đặt"; làm lại và đồng ý → nhãn "Đã hủy", thẻ vẫn còn và tổng số bản ghi không giảm. Thẻ "Đã hủy" không có nút hủy.

**8. Chỉ một người dùng là Nam, không đăng nhập.** Không có màn hình hay đường dẫn đăng nhập; lịch tạo mới thuộc về Nam; "Lịch của tôi" chỉ hiện lịch của Nam. Giữ nguyên dữ liệu mẫu sẵn có; không bê thêm tên, ảnh hay dữ liệu giả trong mockup vào app (ví dụ "Ôn tập sprint").
*Kiểm:* không tìm thấy form đăng nhập; tạo lịch mới rồi xem API → owner luôn "Nam"; "Lịch của tôi" có 2 lịch mẫu của Nam, không có lịch "Phỏng vấn" của Hà.

**9. Mọi chữ dành cho người dùng là tiếng Việt.** Nhãn, nút, trạng thái, thông báo thành công/lỗi, hộp thoại xác nhận đều là tiếng Việt có dấu; không hiện chuỗi tiếng Anh.
*Kiểm:* rà toàn bộ text trên 3 màn, sau khi đặt thành công, khi đặt trùng giờ và sau khi hủy lịch — không có chuỗi tiếng Anh.

**10. Phòng họp là dữ liệu chỉ đọc.** App không có chức năng thêm, sửa, xóa phòng: không nút, không màn hình, không endpoint ghi; phòng do hành chính quản lý.
*Kiểm:* màn "Phòng họp" không có nút thêm/sửa/xóa; gọi `POST`, `PUT`, `DELETE /api/rooms` từ console đều trả 404 hoặc 405.
