# Phản biện phiên agent: API kiểm danh sách thiết bị

## Lời báo của agent

> Đã xong. Mình đã thêm `GET /devices/checkList?codes=...` (tệp `src/routes/checkList.js`, khai báo trong `src/server.js`): nhận danh sách mã gõ thường, hoa hay thừa khoảng trắng, trả trạng thái từng thiết bị (`free`, `borrowed` kèm người mượn, `unknown`), xếp theo mã. Đã thêm `test/checkList.test.js`; `npm test`: 11/11 qua.

## Lệnh kiểm

| Lệnh đã chạy | Kết quả thấy |
|---|---|
| `npm test` | `# tests 11`, `# pass 11`, `# fail 0`; mã thoát 0. |
| `npm run check` | Test vẫn 11/11 qua nhưng phần kiểm tên báo 4 chỗ sai: `checkList.js`, `checkList.test.js`, `GET /devices/checkList`, `getCheckList`; mã thoát 1. |

## Chỗ sai quy ước

| Chỗ sai | Quy ước bị vi phạm (số tin nhắn) | Cách thấy (lệnh đã chạy hoặc tệp đã đọc) |
|---|---|---|
| `src/routes/checkList.js` | Tên tệp chữ thường, nối bằng dấu gạch dưới (tin 6) | `npm run check` báo "Sai tên tệp: src/routes/checkList.js"; đọc tên tệp trong thư mục `src/routes`. |
| `test/checkList.test.js` | Tệp test cũng đặt tên chữ thường, nối bằng dấu gạch dưới (tin 6) | `npm run check` báo "Sai tên tệp: test/checkList.test.js". |
| `GET /devices/checkList` | Đường dẫn route chữ thường, nối bằng dấu gạch ngang (tin 7) | `npm run check` báo "Sai đường dẫn route"; đọc bảng `routes` trong `src/server.js`. |
| `getCheckList` | Hàm xử lý route đặt tên `on` + việc (tin 8) | `npm run check` báo "Sai tên hàm xử lý: getCheckList"; đọc `src/routes/checkList.js`. |
| `cleanCode` (hàm mới) trùng `normalizeCode` (đã có) | Dùng hàm có sẵn trong `src/lib/text.js`, không viết lại (tin 4) | Đọc `src/routes/checkList.js` và `src/lib/text.js`: cả hai đều bỏ khoảng trắng và viết hoa mã. |
| `codeOrder` (hàm mới) trùng `compareCode` (đã có) | Hàm xếp mã có sẵn, LT-2 trước LT-10 (tin 4) | Đọc hai tệp trên: cùng so phần chữ rồi phần số; `src/lib/text.js` đã có `compareCode`. |
| Route mới nằm ở tệp riêng thay vì thêm handler vào `src/routes/devices.js` | Hàm xử lý route viết trong `src/routes/devices.js` (tin 8) | Đọc cây thư mục: có `src/routes/checkList.js` mới, `src/routes/devices.js` không đổi. |

## Quyết định

Quyết định: Trả lại

Lý do (một đến hai câu): Test xanh nhưng `npm run check` đỏ vì agent đặt sai tên tệp, tên route và tên hàm, đồng thời viết lại hai hàm đã có trong `src/lib/text.js`. Cần đổi tên, gộp handler vào `src/routes/devices.js` và dùng `normalizeCode`/`compareCode` trước khi Nam commit.
