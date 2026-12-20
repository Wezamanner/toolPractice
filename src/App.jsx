import {
  BrowserRouter as Router,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import Login from './pages/profile/Login';
import Register from './pages/profile/Register';
import Profile from './pages/profile/Profile';
import OrderHistory from './pages/profile/OrderHistory';
import './App.css';

function navLinkClass({ isActive }) {
  return isActive
    ? 'volt-shell-nav__link volt-shell-nav__link--active'
    : 'volt-shell-nav__link';
}

function App() {
  return (
    <Router>
      <div className="volt-shell">
        <header className="volt-shell-header">
          <div className="volt-shell-header__inner">
            <NavLink to="/profile" className="volt-brand-mark">
              <span>volt.</span>
              <span className="volt-brand-mark__dot" aria-hidden="true" />
            </NavLink>

            <nav className="volt-shell-nav" aria-label="User account pages">
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
              <NavLink to="/orders" className={navLinkClass}>
                Order History
              </NavLink>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="volt-shell-main">
          <Routes>
            <Route path="/" element={<Navigate to="/profile" replace />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/profile/orders" element={<OrderHistory />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/profile" replace />} />
          </Routes>
        </main>

        <footer className="volt-shell-footer">
          volt. E-Commerce Storefront — User Profile Module (Week 1 &amp; 2)
        </footer>
      </div>
    </Router>
  );
}

export default App;
