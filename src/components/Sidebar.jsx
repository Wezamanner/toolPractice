import { Link } from 'react-router-dom';
import { getInitials } from '../data/users';

function DashboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </svg>
  );
}

function ProductsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function Sidebar({
  activeTab,
  onSelectTab,
  productCount = 0,
  pendingOrderCount = 0,
  lowStockCount = 0,
  currentUser = null,
  isOpen = false,
  onClose,
}) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <DashboardIcon />,
      badge: null,
    },
    {
      id: 'products',
      label: 'Products',
      icon: <ProductsIcon />,
      badge: lowStockCount > 0 ? `${productCount} (${lowStockCount} low)` : productCount,
      highlightBadge: lowStockCount > 0,
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: <OrdersIcon />,
      badge: pendingOrderCount > 0 ? pendingOrderCount : null,
      highlightBadge: pendingOrderCount > 0,
    },
  ];

  const handleSelect = (id) => {
    onSelectTab(id);
    if (onClose) {
      onClose();
    }
  };

  const displayName = currentUser?.name || 'Sifen Tsegaye';
  const displayRole = currentUser
    ? `${currentUser.role || 'User'} Session`
    : 'Admin Preview';
  const initials = getInitials(displayName);

  return (
    <>
      {isOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`admin-sidebar ${isOpen ? 'admin-sidebar--open' : ''}`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar__header">
          <div className="admin-brand">
            <span className="admin-brand__logo">volt.</span>
            <span className="admin-brand__tag">ADMIN</span>
          </div>
          {onClose && (
            <button
              type="button"
              className="admin-sidebar__close"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <CloseIcon />
            </button>
          )}
        </div>

        <div className="admin-sidebar__section">
          <span className="admin-sidebar__label">Workspace</span>
          <nav className="admin-nav">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`admin-nav__item ${
                    isActive ? 'admin-nav__item--active' : ''
                  }`}
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="admin-nav__icon">{item.icon}</span>
                  <span className="admin-nav__text">{item.label}</span>
                  {item.badge !== null && (
                    <span
                      className={`admin-nav__badge ${
                        item.highlightBadge ? 'admin-nav__badge--accent' : ''
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar__section admin-sidebar__meta">
          <Link to="/" className="admin-back-link">
            ← Back to Storefront
          </Link>
          <div className="admin-sprint-card">
            <div className="admin-sprint-card__top">
              <span className="admin-sprint-card__dot" />
              <span>Live Store Sync</span>
            </div>
            <p className="admin-sprint-card__desc">
              Catalog, orders &amp; users synced via <code>localStorage</code>.
            </p>
          </div>
        </div>

        <div className="admin-sidebar__footer">
          <div className="admin-user-pill">
            <div className="admin-user-pill__avatar" aria-hidden="true">
              {initials}
            </div>
            <div className="admin-user-pill__info">
              <span className="admin-user-pill__name">{displayName}</span>
              <span className="admin-user-pill__role">{displayRole}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
