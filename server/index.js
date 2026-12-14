import {createServer} from 'node:http';
import {db} from './db.js';

const statusLabel = (status) => (status === 'cancelled' ? 'Đã hủy' : 'Đã đặt');

const toBooking = (row) => ({
  id: row.id,
  roomId: row.room_id,
  roomName: row.room_name,
  owner: row.owner,
  title: row.title,
  date: row.date,
  startTime: row.start_time,
  endTime: row.end_time,
  status: row.status,
  statusLabel: statusLabel(row.status),
});

const readBooking = (id) => {
  const row = db
    .prepare('SELECT b.*, r.name AS room_name FROM bookings b JOIN rooms r ON r.id = b.room_id WHERE b.id = ?')
    .get(id);
  return row ? toBooking(row) : null;
};

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const readBody = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  return raw ? JSON.parse(raw) : {};
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const {pathname} = url;

  if (request.method === 'GET' && pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms ORDER BY id').all());
  }

  if (request.method === 'GET' && pathname === '/api/bookings') {
    const conditions = [];
    const values = [];
    const owner = url.searchParams.get('owner');
    const date = url.searchParams.get('date');
    const status = url.searchParams.get('status');
    if (owner) {
      conditions.push('b.owner = ?');
      values.push(owner);
    }
    if (date) {
      conditions.push('b.date = ?');
      values.push(date);
    }
    if (status) {
      conditions.push('b.status = ?');
      values.push(status);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = db
      .prepare(`SELECT b.*, r.name AS room_name FROM bookings b JOIN rooms r ON r.id = b.room_id ${where} ORDER BY b.date, b.start_time, b.id`)
      .all(...values);
    return send(response, 200, rows.map(toBooking));
  }

  if (request.method === 'POST' && pathname === '/api/bookings') {
    const {roomId, title, date, startTime, endTime} = await readBody(request);
    const owner = 'Nam';
    const room = roomId ? db.prepare('SELECT id FROM rooms WHERE id = ?').get(Number(roomId)) : null;
    if (!room || !title?.trim() || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE room_id = ? AND date = ? AND status = 'booked' AND start_time < ? AND end_time > ?")
      .get(Number(roomId), date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    const inserted = db
      .prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(Number(roomId), owner, title.trim(), date, startTime, endTime, 'booked');
    return send(response, 201, readBooking(inserted.lastInsertRowid));
  }

  const cancelMatch = pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  const bookingMatch = pathname.match(/^\/api\/bookings\/(\d+)$/);
  const cancelling =
    (request.method === 'POST' && cancelMatch) || (request.method === 'PATCH' && bookingMatch);
  if (cancelling) {
    const id = Number((cancelMatch || bookingMatch)[1]);
    const booking = readBooking(id);
    if (!booking) return send(response, 404, {error: 'Không tìm thấy lịch'});
    if (booking.status === 'cancelled') {
      return send(response, 409, {error: 'Lịch này đã được hủy'});
    }
    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id);
    return send(response, 200, readBooking(id));
  }

  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
