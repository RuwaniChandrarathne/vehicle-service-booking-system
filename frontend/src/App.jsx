import { useState, useEffect } from 'react';
import BookingForm from './components/BookingForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('booking'); // 'booking', 'admin-login', 'admin-dashboard'
  const [adminToken, setAdminToken] = useState(null);

  useEffect(() => {
    // Check if admin is already logged in
    const token = localStorage.getItem('adminToken');
    if (token) {
      setAdminToken(token);
      setCurrentView('admin-dashboard');
    }
  }, []);

  const handleAdminLogin = (token) => {
    setAdminToken(token);
    setCurrentView('admin-dashboard');
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    setAdminToken(null);
    setCurrentView('booking');
  };

  const renderView = () => {
    switch (currentView) {
      case 'admin-login':
        return <AdminLogin onLogin={handleAdminLogin} />;
      case 'admin-dashboard':
        return <AdminDashboard token={adminToken} onLogout={handleAdminLogout} />;
      default:
        return <BookingForm />;
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Vehicle Service Booking System</h1>
        <nav>
          <button
            onClick={() => setCurrentView('booking')}
            className={currentView === 'booking' ? 'active' : ''}
          >
            Book Service
          </button>
          {currentView === 'admin-dashboard' ? (
            <button onClick={handleAdminLogout}>Logout</button>
          ) : (
            <button
              onClick={() => setCurrentView('admin-login')}
              className={currentView === 'admin-login' ? 'active' : ''}
            >
              Admin Login
            </button>
          )}
        </nav>
      </header>

      <main>
        {renderView()}
      </main>

      <footer>
        <p>&copy; 2024 Vehicle Service Booking System</p>
      </footer>
    </div>
  );
}

export default App;
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
