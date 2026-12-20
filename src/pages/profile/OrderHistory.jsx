import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  cancelUserOrder,
  getCurrentUser,
  getUserOrders,
} from '../../data/users';
import './profile.css';

const STATUS_FILTERS = [
  'All',
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const TIMELINE_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

function formatCurrency(amount) {
  return `$${Number(amount || 0).toFixed(2)}`;
}

function OrderHistory() {
  const [user] = useState(() => getCurrentUser());
  const [orders, setOrders] = useState(() =>
    user ? getUserOrders(user.email) : []
  );
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(() =>
    orders[0] ? orders[0].id : null
  );

  if (!user) {
    return <Navigate to="/login" state={{ from: '/orders' }} replace />;
  }

  const handleCancelOrder = (orderId) => {
    const updatedOrders = cancelUserOrder(orderId, user.email);
    setOrders(updatedOrders);
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      order.id.toLowerCase().includes(query) ||
      order.items.some((item) => item.name.toLowerCase().includes(query));
    return matchesStatus && matchesQuery;
  });

  const activeCount = orders.filter(
    (order) =>
      order.status === 'Pending' ||
      order.status === 'Processing' ||
      order.status === 'Shipped'
  ).length;

  const totalSpent = orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + (Number(order.total) || 0), 0);

  const toggleDetails = (orderId) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
  };

  return (
    <section className="volt-orders-page" aria-labelledby="orders-heading">
      <nav className="volt-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/profile">My Profile</Link>
        <span>/</span>
        <span>Order History</span>
      </nav>

      <header className="volt-orders-header">
        <div>
          <h1 id="orders-heading">Order History</h1>
          <p>
            Review past purchases, check tracking status, and inspect receipts
            for {user?.name || 'your account'}.
          </p>
        </div>
        <Link
          to="/profile"
          className="volt-profile-btn volt-profile-btn--secondary"
        >
          ← Back to Profile
        </Link>
      </header>

      <div className="volt-stats-strip">
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">Total Orders</span>
          <span className="volt-stat-card__value">{orders.length}</span>
        </article>
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">In Progress</span>
          <span className="volt-stat-card__value">{activeCount}</span>
        </article>
        <article className="volt-stat-card">
          <span className="volt-stat-card__label">Total Spent</span>
          <span className="volt-stat-card__value">
            {formatCurrency(totalSpent)}
          </span>
        </article>
      </div>

      <div className="volt-orders-toolbar">
        <div
          className="volt-filter-pills"
          role="tablist"
          aria-label="Filter orders by status"
        >
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={statusFilter === status}
              className={`volt-pill-btn ${
                statusFilter === status ? 'volt-pill-btn--active' : ''
              }`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="volt-orders-search">
          <input
            type="search"
            aria-label="Search orders by ID or product"
            placeholder="Search order ID or product..."
            className="volt-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="volt-empty-state">
          <h3>No matching orders</h3>
          <p>
            {orders.length === 0
              ? 'You have not placed any orders on this account yet.'
              : 'No orders match the selected status or search term.'}
          </p>
          {(statusFilter !== 'All' || searchQuery) && (
            <button
              type="button"
              className="volt-profile-btn volt-profile-btn--dark volt-profile-btn--sm"
              onClick={() => {
                setStatusFilter('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="volt-orders-list">
          {filteredOrders.map((order) => {
            const isExpanded = expandedOrderId === order.id;
            const currentStepIndex = TIMELINE_STEPS.indexOf(order.status);

            return (
              <article key={order.id} className="volt-order-card">
                <div className="volt-order-card__top">
                  <div className="volt-order-meta">
                    <div className="volt-order-meta__item">
                      <span className="volt-order-meta__label">Order ID</span>
                      <span className="volt-order-meta__val">{order.id}</span>
                    </div>
                    <div className="volt-order-meta__item">
                      <span className="volt-order-meta__label">Placed On</span>
                      <span className="volt-order-meta__val">{order.date}</span>
                    </div>
                    <div className="volt-order-meta__item">
                      <span className="volt-order-meta__label">Total</span>
                      <span className="volt-order-meta__val">
                        {formatCurrency(order.total)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`volt-status-badge volt-status-badge--${order.status.toLowerCase()}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="volt-order-card__body">
                  <div className="volt-order-items">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.productId}`}
                        className="volt-order-item"
                      >
                        <div>
                          <div className="volt-order-item__name">
                            {item.name}
                          </div>
                          <div className="volt-order-item__sub">
                            {item.variant ? `${item.variant} • ` : ''}Qty:{' '}
                            {item.qty}
                          </div>
                        </div>
                        <div className="volt-order-item__price">
                          {formatCurrency(item.price * item.qty)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="volt-order-card__footer">
                    <div className="volt-order-item__sub">
                      Ship to: <strong>{order.shippingAddress}</strong> •{' '}
                      {order.paymentMethod}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {order.status === 'Pending' && (
                        <button
                          type="button"
                          className="volt-profile-btn volt-profile-btn--danger volt-profile-btn--sm"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </button>
                      )}
                      <button
                        type="button"
                        className="volt-profile-btn volt-profile-btn--secondary volt-profile-btn--sm"
                        onClick={() => toggleDetails(order.id)}
                      >
                        {isExpanded ? 'Hide Tracking' : 'Track & Details'}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="volt-order-details-drawer">
                      <div className="volt-order-meta">
                        <div className="volt-order-meta__item">
                          <span className="volt-order-meta__label">
                            Tracking Number
                          </span>
                          <span className="volt-order-meta__val">
                            {order.trackingCode || 'Pending assignment'}
                          </span>
                        </div>
                        <div className="volt-order-meta__item">
                          <span className="volt-order-meta__label">
                            Estimated Delivery
                          </span>
                          <span className="volt-order-meta__val">
                            {order.estimatedDelivery || '—'}
                          </span>
                        </div>
                        <div className="volt-order-meta__item">
                          <span className="volt-order-meta__label">
                            Shipping Fee
                          </span>
                          <span className="volt-order-meta__val">
                            {order.shippingFee === 0
                              ? 'Free'
                              : formatCurrency(order.shippingFee)}
                          </span>
                        </div>
                      </div>

                      {order.status === 'Cancelled' ? (
                        <div className="volt-alert volt-alert--error">
                          <span>
                            This order was cancelled. No charges were finalized.
                          </span>
                        </div>
                      ) : (
                        <div
                          className="volt-timeline"
                          aria-label="Order delivery progress"
                        >
                          {TIMELINE_STEPS.map((step, index) => {
                            let stepClass = 'volt-timeline__step';
                            if (index < currentStepIndex) {
                              stepClass += ' volt-timeline__step--done';
                            } else if (index === currentStepIndex) {
                              stepClass += ' volt-timeline__step--current';
                            }
                            return (
                              <div key={step} className={stepClass}>
                                <span className="volt-timeline__bar" />
                                <span className="volt-timeline__label">
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default OrderHistory;
