import {useCallback, useEffect, useState} from 'react';
import {formatDate} from './format.js';

const order = (booking) => (booking.status === 'cancelled' ? 1 : 0);

const sortBookings = (list) =>
  [...list].sort(
    (a, b) =>
      order(a) - order(b) || a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime),
  );

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/bookings?owner=Nam');
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setBookings(sortBookings(data));
    } catch {
      setError('Không tải được lịch của bạn');
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!pending) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape' && !busy) setPending(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pending, busy]);

  const cancel = async () => {
    if (!pending) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${pending.id}/cancel`, {method: 'POST'});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setPending(null);
      await load();
    } catch (failure) {
      setError(failure.message || 'Không hủy được lịch');
      setPending(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Lịch của tôi</h1>

      {error && (
        <p className="notice notice-error" role="alert">
          {error}
        </p>
      )}

      {loaded && bookings.length === 0 && <p className="empty">Bạn chưa có lịch nào.</p>}

      <div className="card-grid">
        {bookings.map((booking) => {
          const cancelled = booking.status === 'cancelled';
          return (
            <article className="card booking-card" key={booking.id}>
              <h2>{booking.title}</h2>
              <p>{booking.roomName}</p>
              <p>
                {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
              </p>
              <span className={`badge ${cancelled ? 'badge-cancelled' : 'badge-booked'}`}>
                {cancelled ? 'Đã hủy' : 'Đã đặt'}
              </span>
              {!cancelled && (
                <button type="button" className="btn btn-outline" onClick={() => setPending(booking)}>
                  Hủy lịch
                </button>
              )}
            </article>
          );
        })}
      </div>

      {pending && (
        <div className="modal-backdrop" onClick={() => !busy && setPending(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-title">Hủy lịch</h2>
            <p>
              Bạn có chắc muốn hủy lịch “{pending.title}” tại {pending.roomName} ngày{' '}
              {formatDate(pending.date)}, {pending.startTime}–{pending.endTime}? Lịch sẽ chuyển sang
              trạng thái “Đã hủy”.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setPending(null)}
                disabled={busy}
                autoFocus
              >
                Giữ lịch
              </button>
              <button type="button" className="btn btn-primary" onClick={cancel} disabled={busy}>
                {busy ? 'Đang hủy…' : 'Đồng ý hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
