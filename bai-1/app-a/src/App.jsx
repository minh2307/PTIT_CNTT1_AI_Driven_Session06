import {useState} from 'react';
import RoomsScreen from './RoomsScreen.jsx';
import MySchedule from './MySchedule.jsx';
import {CURRENT_USER} from './shared.js';

export default function App() {
  const [screen, setScreen] = useState('rooms');

  return (
    <main>
      <div className="app-head">
        <h1>Đặt phòng họp</h1>
        <span className="user-chip">Người dùng: {CURRENT_USER}</span>
      </div>
      <nav className="tabs">
        <button type="button" className={screen === 'rooms' ? 'active' : ''} onClick={() => setScreen('rooms')}>
          Phòng họp
        </button>
        <button type="button" className={screen === 'schedule' ? 'active' : ''} onClick={() => setScreen('schedule')}>
          Lịch của tôi
        </button>
      </nav>
      {screen === 'rooms' ? <RoomsScreen /> : <MySchedule onBook={() => setScreen('rooms')} />}
    </main>
  );
}
