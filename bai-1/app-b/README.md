# Đặt phòng họp — app-b (lượt B)

Bài Session 06: cùng một lời giao, hai lượt. Đây là bản **app-b**, có `AGENTS.md` và `docs/design/`; bản **app-a** (không có quy ước) nằm cạnh thư mục này.

## Chạy

Cần **Node.js 22.13 trở lên** (server dùng `node:sqlite`).

```text
npm install
npm run server   # API ở http://localhost:5191
npm run dev      # web ở http://localhost:5190
```

Hai lệnh chạy ở hai cửa sổ terminal. Dữ liệu nằm trong `server/data.db` (đã bỏ qua khi commit). Muốn về dữ liệu mẫu: tắt server, xóa `server/data.db`, chạy lại `npm run server`.

## Nội dung

- `AGENTS.md`: 10 quyết định của nhóm, mỗi quyết định có một dòng kiểm trên web.
- `docs/design/`: hai ảnh thiết kế `rooms.png`, `my-bookings.png`.
- `docs/agents-md-review.md`: soát từng dòng bản nháp `AGENTS.md` của agent.
- `comparison.md`: bảng so sánh 10 quyết định giữa lượt A và lượt B, kèm bằng chứng.
- `evidence/`: ảnh lượt A (`luot-a/`), ảnh lượt B (`B-*.jpeg`), trang `side-by-side.html` đặt ảnh cạnh nhau, và khung kiểm 375px (`preview-375.html`).

## Ba màn

- **Đặt phòng**: form đặt phòng, người đặt luôn là Nam.
- **Phòng họp**: thẻ phòng theo ngày, sức chứa, tình trạng đã đặt/trống.
- **Lịch của tôi**: lịch của Nam, nhãn "Đã đặt"/"Đã hủy", hủy mềm sau khi xác nhận.

Không có khóa API, mật khẩu hay tệp cấu hình MCP trong repo.
