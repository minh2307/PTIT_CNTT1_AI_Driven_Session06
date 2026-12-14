import {useEffect, useState} from 'react';
import {CURRENT_USER, formatDate} from './shared.js';

export default function MySchedule({onBook}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({text: '', error: false});

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`);
      if (!response.ok) throw new Error();
      setBookings(await response.json());
    } catch {
      setMessage({text: 'Không tải được lịch', error: true});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (booking) => {
    if (!window.confirm(`Hủy lịch "${booking.title}" tại ${booking.roomName}?`)) return;
    try {
      const response = await fetch(
        `/api/bookings/${booking.id}?owner=${encodeURIComponent(CURRENT_USER)}`,
        {method: 'DELETE'},
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage({text: result.error || 'Không hủy được lịch', error: true});
        return;
      }
      setMessage({text: `Đã hủy lịch "${booking.title}"`, error: false});
      setBookings((current) => current.filter((item) => item.id !== booking.id));
    } catch {
      setMessage({text: 'Không kết nối được máy chủ', error: true});
    }
  };

  const groups = bookings.reduce((accumulator, booking) => {
    (accumulator[booking.date] ||= []).push(booking);
    return accumulator;
  }, {});

  return (
    <section className="screen">
      <div className="screen-head">
        <div>
          <h2>Lịch của tôi</h2>
          <p className="hint">Các lịch bạn đã đặt. Hủy khi không cần nữa.</p>
        </div>
        <button type="button" className="ghost" onClick={load}>Tải lại</button>
      </div>

      {loading && <p className="hint">Đang tải...</p>}

      {!loading && bookings.length === 0 && (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button type="button" onClick={onBook}>Đặt phòng ngay</button>
        </div>
      )}

      {!loading && Object.entries(groups).map(([day, items]) => (
        <article key={day} className="card booking-group">
          <h3>{formatDate(day)}</h3>
          {items.map((booking) => (
            <div key={booking.id} className="booking-item">
              <div>
                <h4>{booking.title}</h4>
                <p className="hint">{booking.roomName} · {booking.startTime}–{booking.endTime}</p>
              </div>
              <button type="button" className="danger" onClick={() => cancel(booking)}>Hủy</button>
            </div>
          ))}
        </article>
      ))}

      {message.text && <p className={message.error ? 'message error' : 'message success'}>{message.text}</p>}
    </section>
  );
}
