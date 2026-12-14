import {useEffect, useState} from 'react';
import {formatDate, isoToday} from './format.js';

const statusLine = (bookings, roomId) => {
  const booked = bookings.filter((booking) => String(booking.roomId) === String(roomId));
  if (booked.length === 0) return 'Còn trống cả ngày';
  return `${booked.map((booking) => `${booking.startTime}–${booking.endTime}`).join(', ')} đã đặt`;
};

export default function Rooms({onBook}) {
  const [date, setDate] = useState(isoToday());
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => setError('Không tải được danh sách phòng'));
  }, []);

  useEffect(() => {
    setError('');
    fetch(`/api/bookings?date=${date}&status=booked`)
      .then((response) => response.json())
      .then(setBookings)
      .catch(() => setError('Không tải được tình trạng phòng'));
  }, [date]);

  return (
    <>
      <h1>Phòng họp</h1>
      <div className="date-picker">
        <button type="button" className="date-button" tabIndex={-1}>
          Ngày: {formatDate(date)}
        </button>
        <input
          type="date"
          aria-label="Chọn ngày"
          value={date}
          onChange={(event) => setDate(event.target.value || isoToday())}
        />
      </div>

      {error && (
        <p className="notice notice-error" role="alert">
          {error}
        </p>
      )}

      <div className="card-grid">
        {rooms.map((room) => (
          <article className="card room-card" key={room.id}>
            <h2>{room.name}</h2>
            <p>Sức chứa: {room.capacity} người</p>
            <p className="room-status">{statusLine(bookings, room.id)}</p>
            <button type="button" className="btn btn-primary" onClick={() => onBook(room.id, date)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
