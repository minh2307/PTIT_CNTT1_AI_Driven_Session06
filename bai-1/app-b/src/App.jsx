import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';

const tabs = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'mine', label: 'Lịch của tôi'},
];

export default function App() {
  const [screen, setScreen] = useState('book');
  const [preset, setPreset] = useState(null);
  const [presetKey, setPresetKey] = useState(0);

  const openBooking = (roomId, date) => {
    setPreset({roomId, date});
    setPresetKey((key) => key + 1);
    setScreen('book');
  };

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="site-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-item${screen === tab.id ? ' is-active' : ''}`}
                aria-current={screen === tab.id ? 'page' : undefined}
                onClick={() => setScreen(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="page">
        {screen === 'book' && (
          <BookingForm key={presetKey} preset={preset} onOpenMine={() => setScreen('mine')} />
        )}
        {screen === 'rooms' && <Rooms onBook={openBooking} />}
        {screen === 'mine' && <MyBookings />}
      </main>
    </div>
  );
}
