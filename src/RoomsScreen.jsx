import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import {todayIso} from './shared.js';

export default function RoomsScreen() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [date, setDate] = useState(todayIso());
  const [selectedRoom, setSelectedRoom] = useState(null);

  const loadBookings = async (day) => {
    const response = await fetch(`/api/bookings?date=${encodeURIComponent(day)}`);
    if (response.ok) setBookings(await response.json());
  };

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    loadBookings(date);
  }, [date]);

  const handleBooked = (bookedDate) => {
    if (bookedDate !== date) setDate(bookedDate);
    else loadBookings(bookedDate);
  };

  const chooseRoom = (roomId) => {
    setSelectedRoom(roomId);
    document.getElementById('booking-form')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <section className="screen">
      <div className="screen-head">
        <div>
          <h2>Phòng họp</h2>
          <p className="hint">Xem phòng trống theo ngày và đặt lịch.</p>
        </div>
        <label className="inline-field">
          Xem ngày
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
      </div>

      <div className="room-grid">
        {rooms.map((room) => {
          const roomBookings = bookings.filter((booking) => booking.roomId === room.id);
          return (
            <article key={room.id} className={`room-card${selectedRoom === room.id ? ' selected' : ''}`}>
              <div className="room-title">
                <h3>{room.name}</h3>
                <span>{room.capacity} chỗ</span>
              </div>
              {roomBookings.length === 0 ? (
                <p className="hint">Trống cả ngày</p>
              ) : (
                <ul className="slot-list">
                  {roomBookings.map((booking) => (
                    <li key={booking.id}>
                      <span>{booking.startTime}–{booking.endTime}</span>
                      {booking.title}
                    </li>
                  ))}
                </ul>
              )}
              <button type="button" className="ghost" onClick={() => chooseRoom(room.id)}>Đặt phòng này</button>
            </article>
          );
        })}
      </div>

      <BookingForm
        rooms={rooms}
        presetRoomId={selectedRoom}
        presetDate={date}
        onBooked={handleBooked}
      />
    </section>
  );
}
