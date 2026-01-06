import { useState } from 'react';
import Home from './components/Home';
import BookingPage from './components/BookingPage';
import BookingList from './components/BookingList';

function App() {
  const [view, setView] = useState('home'); // 'home' | 'booking' | 'admin'

  return (
    <div className="app">
      <nav style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #818cf8, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          SK Travels
        </h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={() => setView('admin')}
            style={{ color: view === 'admin' ? 'var(--primary)' : 'var(--text-muted)', background: 'transparent', fontSize: '0.9rem' }}
          >
            Admin
          </button>
          {view !== 'home' && (
            <button
              onClick={() => setView('home')}
              style={{ color: 'var(--text-muted)', background: 'transparent', fontSize: '0.9rem' }}
            >
              Back to Home
            </button>
          )}
        </div>
      </nav>

      <main>
        {view === 'home' ? (
          <Home onNavigate={() => setView('booking')} />
        ) : view === 'booking' ? (
          <BookingPage />
        ) : (
          <BookingList />
        )}
      </main>
    </div>
  );
}

export default App;
