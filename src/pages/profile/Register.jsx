import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerStoredUser } from '../../data/users';
import './profile.css';

function getPasswordStrength(value) {
  if (!value) return { level: 0, label: 'Enter at least 8 characters' };
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  if (score <= 1) return { level: 1, label: 'Weak — add numbers or symbols' };
  if (score === 2) return { level: 2, label: 'Fair — almost there' };
  return { level: 3, label: 'Strong password' };
}

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const strength = getPasswordStrength(formData.password);

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === 'checkbox'
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.password || formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!formData.agreeTerms) {
      nextErrors.agreeTerms = 'Please accept the terms to create your account.';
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

    const result = registerStoredUser({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    if (result.error) {
      setStatusMessage({ type: 'error', text: result.error });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: `Account created for ${result.user.name}. Redirecting to your profile...`,
    });
    navigate('/profile');
  };

  return (
    <section className="volt-auth-page" aria-labelledby="register-heading">
      <div className="volt-auth-shell">
        <aside className="volt-auth-brand">
          <div>
            <span className="volt-auth-brand__eyebrow">join volt.</span>
            <h2 className="volt-auth-brand__title">
              Thoughtful tech, personalized for you.
            </h2>
            <p className="volt-auth-brand__subtitle">
              Create your Volt account to save shipping addresses, view order
              timelines, and manage your everyday tech essentials.
            </p>
          </div>

          <ul className="volt-auth-perks">
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>Instant order history &amp; receipt access</span>
            </li>
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>Early access to new audio &amp; wearable drops</span>
            </li>
            <li>
              <span className="volt-auth-perks__dot">✓</span>
              <span>Free shipping on orders over $75</span>
            </li>
          </ul>

          <div className="volt-auth-brand__foot">
            Your profile data is stored locally in your browser for this demo.
          </div>
        </aside>

        <div className="volt-auth-form-panel">
          <div className="volt-auth-header">
            <h1 id="register-heading">Create account</h1>
            <p>Set up your Volt profile in under a minute.</p>
          </div>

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
              <label htmlFor="register-name">Full name</label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Sudeys Kedir"
                className={`volt-input ${errors.name ? 'volt-input--error' : ''}`}
                value={formData.name}
                onChange={handleChange('name')}
              />
              {errors.name && (
                <span className="volt-field-error">{errors.name}</span>
              )}
            </div>

            <div className="volt-form-grid-2">
              <div className="volt-field">
                <label htmlFor="register-email">Email address</label>
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  placeholder="sudeys@example.com"
                  className={`volt-input ${errors.email ? 'volt-input--error' : ''}`}
                  value={formData.email}
                  onChange={handleChange('email')}
                />
                {errors.email && (
                  <span className="volt-field-error">{errors.email}</span>
                )}
              </div>

              <div className="volt-field">
                <label htmlFor="register-phone">Phone (optional)</label>
                <input
                  id="register-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+251 911 000 000"
                  className="volt-input"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                />
              </div>
            </div>

            <div className="volt-field">
              <label htmlFor="register-password">Password</label>
              <div className="volt-input-group">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  className={`volt-input ${errors.password ? 'volt-input--error' : ''}`}
                  value={formData.password}
                  onChange={handleChange('password')}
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
              <div className="volt-strength" aria-live="polite">
                <div className="volt-strength__bars">
                  {[1, 2, 3].map((step) => {
                    let modifier = '';
                    if (strength.level >= step) {
                      if (strength.level === 1) modifier = 'volt-strength__bar--weak';
                      else if (strength.level === 2) modifier = 'volt-strength__bar--fair';
                      else modifier = 'volt-strength__bar--strong';
                    }
                    return (
                      <span
                        key={step}
                        className={`volt-strength__bar ${modifier}`}
                      />
                    );
                  })}
                </div>
                <span className="volt-strength__label">{strength.label}</span>
              </div>
              {errors.password && (
                <span className="volt-field-error">{errors.password}</span>
              )}
            </div>

            <div className="volt-field">
              <label htmlFor="register-confirm">Confirm password</label>
              <input
                id="register-confirm"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                className={`volt-input ${errors.confirmPassword ? 'volt-input--error' : ''}`}
                value={formData.confirmPassword}
                onChange={handleChange('confirmPassword')}
              />
              {errors.confirmPassword && (
                <span className="volt-field-error">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            <div className="volt-field">
              <label className="volt-checkbox">
                <input
                  type="checkbox"
                  checked={formData.agreeTerms}
                  onChange={handleChange('agreeTerms')}
                />
                <span>
                  I agree to the Volt Terms of Service &amp; Privacy Policy
                </span>
              </label>
              {errors.agreeTerms && (
                <span className="volt-field-error">{errors.agreeTerms}</span>
              )}
            </div>

            <button
              type="submit"
              className="volt-profile-btn volt-profile-btn--primary volt-profile-btn--full"
            >
              Create Volt Account
            </button>
          </form>

          <div className="volt-auth-switch">
            Already have an account?
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
