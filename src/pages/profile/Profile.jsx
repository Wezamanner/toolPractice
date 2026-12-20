import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  clearCurrentUser,
  getCurrentUser,
  getInitials,
  getUserOrders,
  updateStoredUser,
} from '../../data/users';
import './profile.css';

const EMPTY_ADDRESS = {
  label: '',
  recipient: '',
  street: '',
  city: '',
  region: '',
  postalCode: '',
  country: 'Ethiopia',
};

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getCurrentUser());
  const [activeTab, setActiveTab] = useState('personal');
  const [feedback, setFeedback] = useState(null);

  // Personal info form state
  const [profileForm, setProfileForm] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    newsletterOptIn: Boolean(user?.newsletterOptIn),
  }));
  const [profileErrors, setProfileErrors] = useState({});

  // Address management state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState(() => ({
    ...EMPTY_ADDRESS,
    recipient: user?.name || '',
  }));
  const [addressErrors, setAddressErrors] = useState({});

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  if (!user) {
    return <Navigate to="/login" state={{ from: '/profile' }} replace />;
  }

  const orders = getUserOrders(user.email);
  const addresses = Array.isArray(user.addresses) ? user.addresses : [];

  const handleSignOut = () => {
    clearCurrentUser();
    navigate('/login');
  };

  const handleProfileSave = (event) => {
    event.preventDefault();
    setFeedback(null);

    const nextErrors = {};
    if (!profileForm.name.trim()) {
      nextErrors.name = 'Full name cannot be empty.';
    }
    if (
      !profileForm.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileForm.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setProfileErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const updated = updateStoredUser({
      ...user,
      name: profileForm.name.trim(),
      email: profileForm.email.trim().toLowerCase(),
      phone: profileForm.phone.trim(),
      newsletterOptIn: profileForm.newsletterOptIn,
    });
    setUser(updated);
    setFeedback({
      type: 'success',
      text: 'Personal information updated successfully.',
    });
  };

  const handleProfileReset = () => {
    setProfileForm({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      newsletterOptIn: Boolean(user.newsletterOptIn),
    });
    setProfileErrors({});
    setFeedback(null);
  };

  const handleAddAddress = (event) => {
    event.preventDefault();
    setFeedback(null);

    const nextErrors = {};
    if (!addressForm.label.trim()) nextErrors.label = 'Label is required.';
    if (!addressForm.recipient.trim())
      nextErrors.recipient = 'Recipient name is required.';
    if (!addressForm.street.trim())
      nextErrors.street = 'Street address is required.';
    if (!addressForm.city.trim()) nextErrors.city = 'City is required.';

    setAddressErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const newAddress = {
      id: `ADDR-${Date.now()}`,
      label: addressForm.label.trim(),
      recipient: addressForm.recipient.trim(),
      street: addressForm.street.trim(),
      city: addressForm.city.trim(),
      region: addressForm.region.trim() || addressForm.city.trim(),
      postalCode: addressForm.postalCode.trim() || '1000',
      country: addressForm.country.trim() || 'Ethiopia',
      isDefault: addresses.length === 0,
    };

    const updated = updateStoredUser({
      ...user,
      addresses: [...addresses, newAddress],
    });
    setUser(updated);
    setAddressForm({ ...EMPTY_ADDRESS, recipient: updated.name || '' });
    setAddressErrors({});
    setShowAddressForm(false);
    setFeedback({
      type: 'success',
      text: `Added "${newAddress.label}" to your saved addresses.`,
    });
  };

  const handleSetDefaultAddress = (addressId) => {
    const nextAddresses = addresses.map((addr) => ({
      ...addr,
      isDefault: addr.id === addressId,
    }));
    const updated = updateStoredUser({ ...user, addresses: nextAddresses });
    setUser(updated);
    setFeedback({
      type: 'success',
      text: 'Default shipping address updated.',
    });
  };

  const handleDeleteAddress = (addressId) => {
    const filtered = addresses.filter((addr) => addr.id !== addressId);
    if (filtered.length > 0 && !filtered.some((addr) => addr.isDefault)) {
      filtered[0] = { ...filtered[0], isDefault: true };
    }
    const updated = updateStoredUser({ ...user, addresses: filtered });
    setUser(updated);
    setFeedback({
      type: 'info',
      text: 'Shipping address removed.',
    });
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    setFeedback(null);

    const nextErrors = {};
    if (!passwordForm.currentPassword) {
      nextErrors.currentPassword = 'Enter your current password.';
    } else if (
      user.password &&
      passwordForm.currentPassword !== user.password
    ) {
      nextErrors.currentPassword = 'Current password does not match.';
    }
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 8) {
      nextErrors.newPassword = 'New password must be at least 8 characters.';
    }
    if (passwordForm.confirmPassword !== passwordForm.newPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const updated = updateStoredUser({
      ...user,
      password: passwordForm.newPassword,
    });
    setUser(updated);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setFeedback({
      type: 'success',
      text: 'Password updated for your local session.',
    });
  };

  return (
    <section className="volt-profile-page" aria-labelledby="profile-heading">
      <nav className="volt-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>My Profile</span>
      </nav>

      {/* Account Hero */}
      <header className="volt-profile-hero">
        <div className="volt-profile-hero__identity">
          <div className="volt-avatar" aria-hidden="true">
            {getInitials(user.name)}
          </div>
          <div className="volt-profile-hero__meta">
            <h1 id="profile-heading">
              {user.name}
              <span className="volt-tier-pill">
                {user.membershipTier || 'Volt Member'}
              </span>
            </h1>
            <p className="volt-profile-hero__sub">
              {user.email} • Member since {user.joinedAt || '2026-11-30'}
            </p>
          </div>
        </div>

        <div className="volt-profile-hero__actions">
          <Link
            to="/orders"
            className="volt-profile-btn volt-profile-btn--primary"
          >
            Order History ({orders.length})
          </Link>
          <button
            type="button"
            className="volt-profile-btn volt-profile-btn--secondary"
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Quick Account Stats */}
      <div className="volt-stats-strip">
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">Orders Placed</span>
          <span className="volt-stat-card__value">{orders.length}</span>
        </article>
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">Saved Addresses</span>
          <span className="volt-stat-card__value">{addresses.length}</span>
        </article>
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">Account Status</span>
          <span className="volt-stat-card__value">
            {user.status || 'Active'}
          </span>
        </article>
      </div>

      {feedback && (
        <div className={`volt-alert volt-alert--${feedback.type}`} role="status">
          <span>{feedback.text}</span>
          <button
            type="button"
            className="volt-text-link"
            onClick={() => setFeedback(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Layout */}
      <div className="volt-profile-layout">
        <aside className="volt-profile-nav" aria-label="Profile sections">
          <button
            type="button"
            className={`volt-profile-nav__btn ${
              activeTab === 'personal' ? 'volt-profile-nav__btn--active' : ''
            }`}
            onClick={() => {
              setActiveTab('personal');
              setFeedback(null);
            }}
          >
            <span>Personal Info</span>
            <span>→</span>
          </button>
          <button
            type="button"
            className={`volt-profile-nav__btn ${
              activeTab === 'addresses' ? 'volt-profile-nav__btn--active' : ''
            }`}
            onClick={() => {
              setActiveTab('addresses');
              setFeedback(null);
            }}
          >
            <span>Saved Addresses</span>
            <span>{addresses.length}</span>
          </button>
          <button
            type="button"
            className={`volt-profile-nav__btn ${
              activeTab === 'security' ? 'volt-profile-nav__btn--active' : ''
            }`}
            onClick={() => {
              setActiveTab('security');
              setFeedback(null);
            }}
          >
            <span>Security &amp; Password</span>
            <span>→</span>
          </button>
          <Link to="/orders" className="volt-profile-nav__btn">
            <span>Order History</span>
            <span>{orders.length}</span>
          </Link>
        </aside>

        <div>
          {activeTab === 'personal' && (
            <div className="volt-profile-card">
              <div className="volt-card-head">
                <div>
                  <h2>Personal Information</h2>
                  <p>
                    Keep your contact details up to date for delivery updates
                    and warranty notices.
                  </p>
                </div>
              </div>

              <form className="volt-form" onSubmit={handleProfileSave} noValidate>
                <div className="volt-form-grid-2">
                  <div className="volt-field">
                    <label htmlFor="profile-name">Full name</label>
                    <input
                      id="profile-name"
                      type="text"
                      className={`volt-input ${
                        profileErrors.name ? 'volt-input--error' : ''
                      }`}
                      value={profileForm.name}
                      onChange={(e) =>
                        setProfileForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                    {profileErrors.name && (
                      <span className="volt-field-error">
                        {profileErrors.name}
                      </span>
                    )}
                  </div>

                  <div className="volt-field">
                    <label htmlFor="profile-email">Email address</label>
                    <input
                      id="profile-email"
                      type="email"
                      className={`volt-input ${
                        profileErrors.email ? 'volt-input--error' : ''
                      }`}
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                    {profileErrors.email && (
                      <span className="volt-field-error">
                        {profileErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="volt-form-grid-2">
                  <div className="volt-field">
                    <label htmlFor="profile-phone">Phone number</label>
                    <input
                      id="profile-phone"
                      type="tel"
                      placeholder="+251 912 345 678"
                      className="volt-input"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="volt-field">
                    <label htmlFor="profile-role">Account Role</label>
                    <input
                      id="profile-role"
                      type="text"
                      className="volt-input"
                      value={user.role || 'Customer'}
                      disabled
                    />
                  </div>
                </div>

                <label className="volt-checkbox">
                  <input
                    type="checkbox"
                    checked={profileForm.newsletterOptIn}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        newsletterOptIn: e.target.checked,
                      }))
                    }
                  />
                  <span>
                    Send me Volt product drops, restock alerts, and member
                    offers
                  </span>
                </label>

                <div className="volt-form-actions">
                  <button
                    type="button"
                    className="volt-profile-btn volt-profile-btn--secondary"
                    onClick={handleProfileReset}
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="volt-profile-btn volt-profile-btn--primary"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="volt-profile-card">
              <div className="volt-card-head">
                <div>
                  <h2>Saved Shipping Addresses</h2>
                  <p>
                    Choose your default delivery destination for faster
                    checkout.
                  </p>
                </div>
                <button
                  type="button"
                  className="volt-profile-btn volt-profile-btn--dark volt-profile-btn--sm"
                  onClick={() => setShowAddressForm((prev) => !prev)}
                >
                  {showAddressForm ? 'Cancel' : '+ Add Address'}
                </button>
              </div>

              {showAddressForm && (
                <form
                  className="volt-form"
                  onSubmit={handleAddAddress}
                  noValidate
                  style={{
                    padding: '1.1rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--volt-subtle)',
                    border: '1px solid var(--volt-border)',
                  }}
                >
                  <div className="volt-form-grid-2">
                    <div className="volt-field">
                      <label htmlFor="addr-label">Address label</label>
                      <input
                        id="addr-label"
                        type="text"
                        placeholder="Home, Office, Studio"
                        className={`volt-input ${
                          addressErrors.label ? 'volt-input--error' : ''
                        }`}
                        value={addressForm.label}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            label: e.target.value,
                          }))
                        }
                      />
                      {addressErrors.label && (
                        <span className="volt-field-error">
                          {addressErrors.label}
                        </span>
                      )}
                    </div>

                    <div className="volt-field">
                      <label htmlFor="addr-recipient">Recipient name</label>
                      <input
                        id="addr-recipient"
                        type="text"
                        className={`volt-input ${
                          addressErrors.recipient ? 'volt-input--error' : ''
                        }`}
                        value={addressForm.recipient}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            recipient: e.target.value,
                          }))
                        }
                      />
                      {addressErrors.recipient && (
                        <span className="volt-field-error">
                          {addressErrors.recipient}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="volt-field">
                    <label htmlFor="addr-street">Street address</label>
                    <input
                      id="addr-street"
                      type="text"
                      placeholder="412 Bole Road, Apt 4B"
                      className={`volt-input ${
                        addressErrors.street ? 'volt-input--error' : ''
                      }`}
                      value={addressForm.street}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          street: e.target.value,
                        }))
                      }
                    />
                    {addressErrors.street && (
                      <span className="volt-field-error">
                        {addressErrors.street}
                      </span>
                    )}
                  </div>

                  <div className="volt-form-grid-2">
                    <div className="volt-field">
                      <label htmlFor="addr-city">City</label>
                      <input
                        id="addr-city"
                        type="text"
                        placeholder="Addis Ababa"
                        className={`volt-input ${
                          addressErrors.city ? 'volt-input--error' : ''
                        }`}
                        value={addressForm.city}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                      />
                      {addressErrors.city && (
                        <span className="volt-field-error">
                          {addressErrors.city}
                        </span>
                      )}
                    </div>

                    <div className="volt-field">
                      <label htmlFor="addr-country">Country</label>
                      <input
                        id="addr-country"
                        type="text"
                        className="volt-input"
                        value={addressForm.country}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            country: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="volt-form-actions">
                    <button
                      type="submit"
                      className="volt-profile-btn volt-profile-btn--primary"
                    >
                      Save Address
                    </button>
                  </div>
                </form>
              )}

              {addresses.length === 0 ? (
                <div className="volt-empty-state">
                  <h3>No saved addresses yet</h3>
                  <p>
                    Add a shipping address to speed up your future Volt orders.
                  </p>
                </div>
              ) : (
                <div className="volt-address-grid">
                  {addresses.map((address) => (
                    <article
                      key={address.id}
                      className={`volt-address-card ${
                        address.isDefault ? 'volt-address-card--default' : ''
                      }`}
                    >
                      <div className="volt-address-card__top">
                        <span className="volt-address-card__label">
                          {address.label}
                        </span>
                        {address.isDefault && (
                          <span className="volt-status-badge volt-status-badge--delivered">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="volt-address-card__body">
                        <div>
                          <strong>{address.recipient}</strong>
                        </div>
                        <div>{address.street}</div>
                        <div>
                          {address.city}, {address.country} {address.postalCode}
                        </div>
                      </div>
                      <div className="volt-address-card__actions">
                        {!address.isDefault && (
                          <button
                            type="button"
                            className="volt-profile-btn volt-profile-btn--secondary volt-profile-btn--sm"
                            onClick={() => handleSetDefaultAddress(address.id)}
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          type="button"
                          className="volt-profile-btn volt-profile-btn--danger volt-profile-btn--sm"
                          onClick={() => handleDeleteAddress(address.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="volt-profile-card">
              <div className="volt-card-head">
                <div>
                  <h2>Security &amp; Password</h2>
                  <p>
                    Update your password to keep your Volt account secure.
                  </p>
                </div>
              </div>

              <form
                className="volt-form"
                onSubmit={handlePasswordSubmit}
                noValidate
              >
                <div className="volt-field">
                  <label htmlFor="sec-current">Current password</label>
                  <input
                    id="sec-current"
                    type="password"
                    className={`volt-input ${
                      passwordErrors.currentPassword ? 'volt-input--error' : ''
                    }`}
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm((prev) => ({
                        ...prev,
                        currentPassword: e.target.value,
                      }))
                    }
                  />
                  {passwordErrors.currentPassword && (
                    <span className="volt-field-error">
                      {passwordErrors.currentPassword}
                    </span>
                  )}
                </div>

                <div className="volt-form-grid-2">
                  <div className="volt-field">
                    <label htmlFor="sec-new">New password</label>
                    <input
                      id="sec-new"
                      type="password"
                      placeholder="Minimum 8 characters"
                      className={`volt-input ${
                        passwordErrors.newPassword ? 'volt-input--error' : ''
                      }`}
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm((prev) => ({
                          ...prev,
                          newPassword: e.target.value,
                        }))
                      }
                    />
                    {passwordErrors.newPassword && (
                      <span className="volt-field-error">
                        {passwordErrors.newPassword}
                      </span>
                    )}
                  </div>

                  <div className="volt-field">
                    <label htmlFor="sec-confirm">Confirm new password</label>
                    <input
                      id="sec-confirm"
                      type="password"
                      className={`volt-input ${
                        passwordErrors.confirmPassword
                          ? 'volt-input--error'
                          : ''
                      }`}
                      value={passwordForm.confirmPassword}
                      onChange={(e) =>
                        setPasswordForm((prev) => ({
                          ...prev,
                          confirmPassword: e.target.value,
                        }))
                      }
                    />
                    {passwordErrors.confirmPassword && (
                      <span className="volt-field-error">
                        {passwordErrors.confirmPassword}
                      </span>
                    )}
                  </div>
                </div>

                <div className="volt-form-actions">
                  <button
                    type="submit"
                    className="volt-profile-btn volt-profile-btn--dark"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Profile;
