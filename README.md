# Session 06 — AI-Driven Development

Bài nộp gồm hai bài, mỗi bài một thư mục.

## `bai-1/` — Cùng một lời giao, hai lượt

So sánh một agent làm app đặt phòng họp khi **không** có file quy ước (`app-a`) và khi **có** `AGENTS.md` + ảnh thiết kế (`app-b`). Hai lượt dùng đúng nguyên một câu giao, mỗi lượt một hội thoại mới.

- `bai-1/app-a/` — lượt A: không có `AGENTS.md`, không có `docs/design/`.
- `bai-1/app-b/` — lượt B: có `AGENTS.md` (10 quyết định) và `docs/design/`; đây là bản nộp chính, có `comparison.md` so sánh 10 quyết định giữa hai lượt và ảnh chụp cả hai lượt.
- `bai-1/team-notes.md` — tin nhắn nhóm, để ngoài cả hai app.

Ảnh hai lượt đặt cạnh nhau: `bai-1/app-b/evidence/side-by-side.jpeg` (hoặc mở `side-by-side.html`).

Chạy từng app (cần Node.js 22.13 trở lên vì server dùng `node:sqlite`):

```text
npm install
npm run server   # API ở http://localhost:5191
npm run dev      # web ở http://localhost:5190
```

## `bai-2/` — Phản biện phiên agent (làm tại lớp)

- `bai-2/review.md` — bảng kiểm phiên agent thêm `GET /devices/checkList`: `npm test` xanh nhưng `npm run check` đỏ (4 chỗ sai tên), cộng hai hàm viết lại trùng `src/lib/text.js`; quyết định **Trả lại**.
- `bai-2/device-api/` — repo `device-api` dựng bằng `setup-repo.js` (2 commit của Nam, giữ nguyên thay đổi của agent, thêm `AGENTS.md` 4 mục ≤ 40 dòng). Lịch sử hai commit của Nam nằm trong lịch sử Git của repo này.
- `bai-2/device-api/GIT-LOG.txt` — bản chụp `git log`/`git status` lúc nộp.

Kiểm lại bài 2 (chạy trong thư mục `classroom/in-class` của gói bài tập, trỏ vào `bai-2`):

```text
node starter/setup-repo.js            # dựng lại device-api sạch
python3 check.py <đường-dẫn-tới-bai-2>
```

Kết quả lần kiểm cuối: **22/22 mục đạt**.

Không có khóa API, mật khẩu hay tệp cấu hình MCP trong repo này.
