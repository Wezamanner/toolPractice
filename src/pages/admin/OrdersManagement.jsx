import { useState } from 'react';
import Button from '../../components/Button';
import { generateTrackingCode, ORDER_STATUSES } from '../../data/orders';
import {
  downloadCsv,
  formatCurrency,
  getOrderStatusBadgeClass,
} from './adminUtils';

const TIMELINE_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

function OrdersManagement({
  orders,
  onUpdateOrderStatus,
  onSimulateOrder,
  onResetOrders,
  onNotify,
  initialSelectedOrderId = null,
  onClearInitialOrder,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedOrderId, setSelectedOrderId] = useState(initialSelectedOrderId);

  const activeOrderId = initialSelectedOrderId || selectedOrderId;
  const selectedOrder =
    orders.find((order) => order.id === activeOrderId) || null;

  const closeOrderModal = () => {
    setSelectedOrderId(null);
    onClearInitialOrder?.();
  };

  const filteredOrders = orders
    .filter((order) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.customerEmail.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === 'highest') return b.total - a.total;
      if (sortOrder === 'lowest') return a.total - b.total;
      if (sortOrder === 'oldest') return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });

  const statusTabs = ['All', ...ORDER_STATUSES];

  const handleExportCsv = () => {
    downloadCsv(
      'volt-orders.csv',
      ['Order ID', 'Customer', 'Email', 'Date', 'Items', 'Total', 'Status'],
      filteredOrders.map((order) => [
        order.id,
        order.customerName,
        order.customerEmail,
        order.date,
        order.items.map((item) => `${item.name} x${item.qty}`).join('; '),
        order.total,
        order.status,
      ])
    );
    onNotify?.(
      `Exported ${filteredOrders.length} orders to volt-orders.csv.`,
      'success'
    );
  };

  const activeStepIndex = selectedOrder
    ? TIMELINE_STEPS.indexOf(selectedOrder.status)
    : -1;

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Orders Management</h1>
          <p className="admin-page-subtitle">
            Review customer orders, track fulfillment milestones, and sync
            status updates with customer Order History.
          </p>
        </div>

        <div className="admin-page-actions">
          <Button variant="secondary" size="sm" onClick={handleExportCsv}>
            Export CSV
          </Button>
          <Button variant="secondary" size="sm" onClick={onResetOrders}>
            Reset Sample Orders
          </Button>
          <Button variant="primary" size="sm" onClick={onSimulateOrder}>
            + Simulate Checkout Order
          </Button>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-toolbar">
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Order status filters"
          >
            {statusTabs.map((status) => {
              const count =
                status === 'All'
                  ? orders.length
                  : orders.filter((o) => o.status === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === status}
                  className={`filter-tab ${
                    statusFilter === status ? 'filter-tab--active' : ''
                  }`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="admin-toolbar">
          <input
            type="search"
            className="admin-search-input"
            placeholder="Search order ID, customer name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search orders"
          />

          <div className="admin-filter-group">
            <select
              className="admin-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort orders"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="highest">Sort: Highest Total</option>
              <option value="lowest">Sort: Lowest Total</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <h3>No orders found</h3>
            <p>Adjust your status tab or search term to view matching orders.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Update Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const totalUnits = order.items.reduce(
                    (sum, item) => sum + item.qty,
                    0
                  );
                  return (
                    <tr key={order.id}>
                      <td className="num-cell">#{order.id}</td>
                      <td>
                        <div className="product-cell__name">
                          {order.customerName}
                        </div>
                        <div className="product-cell__sku">
                          {order.customerEmail}
                        </div>
                      </td>
                      <td>{order.date}</td>
                      <td>
                        {totalUnits} unit{totalUnits > 1 ? 's' : ''}
                      </td>
                      <td className="num-cell">{formatCurrency(order.total)}</td>
                      <td>
                        <span className={getOrderStatusBadgeClass(order.status)}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="admin-select"
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value)
                          }
                          aria-label={`Change status for order ${order.id}`}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedOrderId(order.id)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <div>
                <h2 className="admin-modal__title" id="order-modal-title">
                  Order #{selectedOrder.id}
                </h2>
                <p className="admin-panel__subtitle">
                  Placed on {selectedOrder.date} • Tracking:{' '}
                  {selectedOrder.trackingCode ||
                    generateTrackingCode(selectedOrder.id, selectedOrder.status)}
                </p>
              </div>
              <span className={getOrderStatusBadgeClass(selectedOrder.status)}>
                {selectedOrder.status}
              </span>
            </div>

            <div className="admin-modal__body">
              {selectedOrder.status !== 'Cancelled' && (
                <div className="order-timeline" aria-label="Fulfillment timeline">
                  {TIMELINE_STEPS.map((step, index) => {
                    const isDone =
                      activeStepIndex >= 0 && index <= activeStepIndex;
                    const isCurrent = index === activeStepIndex;
                    return (
                      <div
                        key={step}
                        className={`order-timeline__step ${
                          isDone ? 'order-timeline__step--done' : ''
                        } ${isCurrent ? 'order-timeline__step--current' : ''}`}
                      >
                        {step}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="order-detail-section">
                <h4>Customer &amp; Shipping</h4>
                <div className="order-info-card">
                  <div>
                    <div className="product-cell__sku">Customer</div>
                    <div className="product-cell__name">
                      {selectedOrder.customerName}
                    </div>
                  </div>
                  <div>
                    <div className="product-cell__sku">Email</div>
                    <div>{selectedOrder.customerEmail}</div>
                  </div>
                  <div>
                    <div className="product-cell__sku">Shipping Address</div>
                    <div>{selectedOrder.shippingAddress}</div>
                  </div>
                  <div>
                    <div className="product-cell__sku">Payment</div>
                    <div>{selectedOrder.paymentMethod}</div>
                  </div>
                </div>
              </div>

              <div className="order-detail-section">
                <h4>Order Items</h4>
                <div className="order-items-list">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      className="order-item-row"
                      key={`${item.productId}-${idx}`}
                    >
                      <div>
                        <div className="product-cell__name">{item.name}</div>
                        <div className="product-cell__sku">
                          Qty {item.qty} × {formatCurrency(item.price)}
                        </div>
                      </div>
                      <div className="num-cell">
                        {formatCurrency(item.qty * item.price)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-totals">
                <div className="order-totals__row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="order-totals__row">
                  <span>Shipping</span>
                  <span>
                    {selectedOrder.shippingFee === 0
                      ? 'Free'
                      : formatCurrency(selectedOrder.shippingFee)}
                  </span>
                </div>
                <div className="order-totals__row order-totals__row--grand">
                  <span>Total</span>
                  <span>{formatCurrency(selectedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="admin-modal__footer">
              <select
                className="admin-select"
                value={selectedOrder.status}
                onChange={(e) =>
                  onUpdateOrderStatus(selectedOrder.id, e.target.value)
                }
                aria-label="Update selected order status"
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    Status: {status}
                  </option>
                ))}
              </select>
              <Button variant="dark" onClick={closeOrderModal}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default OrdersManagement;
