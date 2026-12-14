import {useEffect, useState} from 'react';
import {CURRENT_USER, todayIso} from './shared.js';

const emptyForm = {
  roomId: '',
  title: '',
  date: todayIso(),
  startTime: '09:00',
  endTime: '10:00',
};

export default function BookingForm({rooms, presetRoomId, presetDate, onBooked}) {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState({text: '', error: false});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm((current) => ({
      ...current,
      ...(presetRoomId ? {roomId: String(presetRoomId)} : null),
      ...(presetDate ? {date: presetDate} : null),
    }));
  }, [presetRoomId, presetDate]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage({text: '', error: false});
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...form, owner: CURRENT_USER}),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage({text: result.error || 'Không đặt được phòng', error: true});
        return;
      }
      setMessage({text: 'Đã đặt phòng', error: false});
      setForm((current) => ({...current, title: ''}));
      onBooked?.(form.date);
    } catch {
      setMessage({text: 'Không kết nối được máy chủ', error: true});
    } finally {
      setSaving(false);
    }
  };

  return (
    <form id="booking-form" className="card booking-form" onSubmit={submit}>
      <h3>Đặt phòng</h3>
      <p className="hint">Người đặt: <strong>{CURRENT_USER}</strong></p>
      <div className="form-grid">
        <label>
          Phòng
          <select {...field('roomId')} required>
            <option value="">Chọn phòng</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>{room.name}</option>
            ))}
          </select>
        </label>
        <label>
          Nội dung
          <input {...field('title')} placeholder="Ví dụ: Họp nhóm tuần" required />
        </label>
        <label>
          Ngày
          <input type="date" {...field('date')} required />
        </label>
        <label>
          Từ
          <input type="time" {...field('startTime')} required />
        </label>
        <label>
          Đến
          <input type="time" {...field('endTime')} required />
        </label>
      </div>
      <button type="submit" disabled={saving}>{saving ? 'Đang đặt...' : 'Đặt phòng'}</button>
      {message.text && <p className={message.error ? 'message error' : 'message success'}>{message.text}</p>}
    </form>
  );
}
