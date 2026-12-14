# AGENTS.md — device-api

## Lệnh

- Mở API: `npm start` (http://localhost:3000/devices).
- Chạy test: `npm test`.
- Kiểm đầy đủ trước khi báo xong: `npm run check` (chạy test và kiểm tên).
- Xem thay đổi trước khi báo Nam: `git status --short`.

## Cấu trúc thư mục

- `src/server.js`: bảng `routes` khai báo mọi route.
- `src/routes/devices.js`: hàm xử lý route thiết bị (`onListDevices`, `onGetDevice`, `onBorrowDevice`, `onReturnDevice`).
- `src/store/device_store.js`: đọc và ghi `data/devices.json` qua `readDevices`, `writeDevices`.
- `src/lib/text.js`: hàm chữ dùng chung `normalizeCode`, `compareCode`, `sameName`.
- `src/lib/reply.js`: `reply`, `replyError`, `readBody`.
- `scripts/check_names.js`: luật tên của nhóm.
- `test/start_server.js`: mở API trên dữ liệu tạm cho test.
- `data/devices.json`: sổ mượn thật của nhóm.

## Quy ước code

- Tên tệp chữ thường, nối bằng dấu gạch dưới: `device_store.js`; tệp test cũng vậy: `devices.test.js`.
- Đường dẫn route chữ thường, nối bằng dấu gạch ngang: `/devices/:code/borrow`.
- Hàm xử lý route đặt tên `on` + việc như `onListDevices`, viết trong `src/routes/devices.js` và khai báo trong bảng `routes` của `src/server.js`.
- Chuẩn hóa mã và xếp mã bằng hàm có sẵn: `normalizeCode`, `compareCode` trong `src/lib/text.js`; không viết hàm mới trùng chức năng.
- Trả kết quả bằng `reply`, trả lỗi bằng `replyError`: thành công `{ "ok": true, "data": ... }`, lỗi `{ "ok": false, "code", "message" }`.
- So tên người bằng `sameName`, không tự so chuỗi.

## Không được làm

- Không sửa tay `data/devices.json`: đó là sổ mượn thật; test đã tự chép dữ liệu ra thư mục tạm.
- Không sửa `scripts/check_names.js` cho qua: sai tên thì sửa tên.
- Không cài thêm gói npm: repo chỉ dùng Node thuần.
- Không tự commit thay Nam: Nam đọc `git status --short` và diff rồi mới commit.
