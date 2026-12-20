import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, getStoredUsers, setCurrentUser } from '../../data/users';
import './profile.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/profile';
  const activeUser = getCurrentUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const users = getStoredUsers();
    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!matchedUser) {
      setStatusMessage({
        type: 'error',
        text: 'No account found with that email. Try the demo customer or create an account.',
      });
      return;
    }

    if (matchedUser.password && matchedUser.password !== password) {
      setStatusMessage({
        type: 'error',
        text: 'Incorrect password. Please try again.',
      });
      return;
    }

    setCurrentUser(matchedUser);
    setStatusMessage({
      type: 'success',
      text: `Welcome back, ${matchedUser.name}. Redirecting...`,
    });
    navigate(redirectTarget, { replace: true });
  };

  const handleDemoFill = () => {
    setEmail('amira.hassan@example.com');
    setPassword('Password123!');
    setErrors({});
    setStatusMessage({
      type: 'info',
      text: 'Demo customer credentials filled. Click Sign in to continue.',
    });
  };

  const handleForgotPassword = () => {
    setStatusMessage({
      type: 'info',
      text: 'Password reset links will be enabled in the next phase. Use "Fill Demo" to preview.',
    });
  };

  return (
    <section className="volt-auth-page" aria-labelledby="login-heading">
      <div className="volt-auth-shell">
        <aside className="volt-auth-brand">
          <div>
            <span className="volt-auth-brand__eyebrow">volt. account</span>
            <h2 className="volt-auth-brand__title">
              Tune back into your everyday gear.
            </h2>
            <p className="volt-auth-brand__subtitle">
              Sign in to manage your shipping addresses, track active deliveries,
              and access your Volt Plus warranty coverage.
            </p>
          </div>

          <ul className="volt-auth-perks">
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>Track orders from checkout to doorstep</span>
            </li>
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>Manage saved addresses &amp; faster checkout</span>
            </li>
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>2-year hardware warranty &amp; 30-day returns</span>
            </li>
          </ul>

          <div className="volt-auth-brand__foot">
            Frontend-only local session using sample Volt customer data.
          </div>
        </aside>

        <div className="volt-auth-form-panel">
          <div className="volt-auth-header">
            <h1 id="login-heading">Sign in</h1>
            <p>Enter your credentials to access your Volt profile.</p>
          </div>

          {activeUser && (
            <div
              className="volt-alert volt-alert--info"
              role="status"
              style={{ marginBottom: '1rem' }}
            >
              <span>
                Signed in as <strong>{activeUser.name}</strong>.
              </span>
              <Link to="/profile" className="volt-text-link">
                Go to Profile
              </Link>
            </div>
          )}

          {statusMessage && (
            <div
              className={`volt-alert volt-alert--${statusMessage.type}`}
              role="status"
              style={{ marginBottom: '1rem' }}
            >
              <span>{statusMessage.text}</span>
            </div>
          )}

          <form className="volt-form" onSubmit={handleSubmit} noValidate>
            <div className="volt-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`volt-input ${errors.email ? 'volt-input--error' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <span className="volt-field-error">{errors.email}</span>
              )}
            </div>

            <div className="volt-field">
              <div className="volt-field__row">
                <label htmlFor="login-password">Password</label>
                <button
                  type="button"
                  className="volt-text-link"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>
              </div>
              <div className="volt-input-group">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={`volt-input ${errors.password ? 'volt-input--error' : ''}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="volt-input-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && (
                <span className="volt-field-error">{errors.password}</span>
              )}
            </div>

            <label className="volt-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Keep me signed in on this device</span>
            </label>

            <button
              type="submit"
              className="volt-profile-btn volt-profile-btn--primary volt-profile-btn--full"
            >
              Sign in to volt.
            </button>
          </form>

          <div className="volt-demo-box">
            <div className="volt-demo-box__text">
              <strong>Sample Account:</strong> amira.hassan@example.com
            </div>
            <button
              type="button"
              className="volt-profile-btn volt-profile-btn--secondary volt-profile-btn--sm"
              onClick={handleDemoFill}
            >
              Fill Demo
            </button>
          </div>

          <div className="volt-auth-switch">
            New to volt.?
            <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
