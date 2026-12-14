import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const listBookings = (owner, date) => {
  const filters = [];
  const params = [];
  if (owner) {
    filters.push('b.owner = ?');
    params.push(owner);
  }
  if (date) {
    filters.push('b.date = ?');
    params.push(date);
  }
  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : '';
  return db
    .prepare(
      `SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title,
              b.date, b.start_time AS startTime, b.end_time AS endTime
       FROM bookings b JOIN rooms r ON r.id = b.room_id${where}
       ORDER BY b.date, b.start_time, b.end_time`,
    )
    .all(...params);
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    return send(
      response,
      200,
      listBookings(url.searchParams.get('owner'), url.searchParams.get('date')),
    );
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return send(response, 400, {error: 'Dữ liệu không hợp lệ'});
    }
    const {roomId, owner, title, date, startTime, endTime} = payload;
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    if (!db.prepare('SELECT id FROM rooms WHERE id = ?').get(roomId)) {
      return send(response, 400, {error: 'Phòng không tồn tại'});
    }
    const clash = db
      .prepare('SELECT id FROM bookings WHERE room_id = ? AND date = ? AND start_time < ? AND end_time > ?')
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  const bookingPath = url.pathname.match(/^\/api\/bookings\/(\d+)$/);
  if (request.method === 'DELETE' && bookingPath) {
    const owner = url.searchParams.get('owner');
    if (!owner) return send(response, 400, {error: 'Thiếu người đặt'});
    const result = db.prepare('DELETE FROM bookings WHERE id = ? AND owner = ?').run(
      Number(bookingPath[1]), owner,
    );
    if (!result.changes) return send(response, 404, {error: 'Không tìm thấy lịch'});
    return send(response, 200, {ok: true});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
