# Bài 2 — Phản biện phiên agent (device-api)

Nội dung nộp:

- `review.md` — bảng kiểm phiên agent, quyết định **Trả lại**.
- `device-api/` — repo `device-api` dựng bằng `setup-repo.js`, giữ nguyên bản agent để lại, thêm `AGENTS.md`.
- `device-api/GIT-LOG.txt` — bản chụp lịch sử và trạng thái lúc nộp.

## Trạng thái gốc và trạng thái trong bài nộp

Khi nộp, repo `device-api` trên máy có:

- 2 commit của Nam (`60851ea`, `671b810`);
- thay đổi **chưa commit** của agent (`src/server.js` sửa, `src/routes/checkList.js` và `test/checkList.test.js` mới);
- `AGENTS.md` chưa được theo dõi.

Trong bài nộp này, lịch sử 2 commit của Nam vẫn nằm trong lịch sử Git của repo (nhờ `git subtree`), còn thay đổi của agent và `AGENTS.md` được commit thành một commit chụp lại, để thư mục tự đứng được khi clone. Muốn kiểm đúng trạng thái "agent còn nguyên, chưa commit" thì dựng lại repo sạch rồi so với `GIT-LOG.txt`:

```text
node starter/setup-repo.js
python3 check.py <đường-dẫn-tới-bai-2>
```

## Kết quả kiểm

`check.py` lần cuối: **22/22 mục đạt** (chạy với Node.js 20 để `npm test` in đúng `# tests 11 / # pass 11`).

Điểm chính của phiên agent: `npm test` xanh (11/11) nhưng `npm run check` đỏ vì 4 chỗ sai tên — `src/routes/checkList.js`, `test/checkList.test.js`, `GET /devices/checkList`, `getCheckList` — và agent viết lại hai hàm đã có (`cleanCode` trùng `normalizeCode`, `codeOrder` trùng `compareCode`).
