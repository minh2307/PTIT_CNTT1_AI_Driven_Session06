import {useEffect, useState} from 'react';
import {isoToday} from './format.js';

const initialForm = (preset) => ({
  roomId: preset?.roomId ? String(preset.roomId) : '1',
  owner: 'Nam',
  title: '',
  date: preset?.date || isoToday(),
  startTime: '09:00',
  endTime: '10:00',
});

export default function BookingForm({preset, onOpenMine}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => initialForm(preset));
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => setError('Không tải được danh sách phòng'));
  }, []);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
      const result = await response.json();
      if (response.ok) {
        setMessage('Đã đặt phòng');
        setForm((current) => ({...current, title: ''}));
      } else {
        setError(result.error || 'Không đặt được phòng');
      }
    } catch {
      setError('Không kết nối được máy chủ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1>Đặt phòng</h1>
      <form className="booking-form" onSubmit={submit}>
        <label>
          Phòng
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Nội dung
          <input {...field('title')} placeholder="Ví dụ: Họp nhóm tuần" />
        </label>
        <label>
          Ngày
          <input type="date" {...field('date')} />
        </label>
        <div className="time-row">
          <label>
            Từ
            <input type="time" {...field('startTime')} />
          </label>
          <label>
            Đến
            <input type="time" {...field('endTime')} />
          </label>
        </div>
        <button className="btn btn-primary" disabled={saving}>
          {saving ? 'Đang đặt…' : 'Đặt phòng'}
        </button>
        {message && (
          <p className="notice notice-success" role="status">
            {message}
            <button type="button" className="link-button" onClick={onOpenMine}>
              Xem lịch của tôi
            </button>
          </p>
        )}
        {error && (
          <p className="notice notice-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </>
  );
}
