import Button from '../../components/Button';
import { getStockStatus } from '../../data/products';
import { ORDER_STATUSES, weeklyRevenueSeries } from '../../data/orders';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatCurrency,
  getOrderStatusBadgeClass,
  getStockBadgeClass,
} from './adminUtils';

function Dashboard({
  products,
  orders,
  users,
  onNavigate,
  onQuickRestock,
  onOpenOrder,
}) {
  const activeOrders = orders.filter((order) => order.status !== 'Cancelled');
  const totalRevenue = activeOrders.reduce(
    (sum, order) => sum + (Number(order.total) || 0),
    0
  );
  const averageOrderValue =
    activeOrders.length > 0 ? totalRevenue / activeOrders.length : 0;
  const pendingOrders = orders.filter(
    (order) => order.status === 'Pending' || order.status === 'Processing'
  );
  const lowStockProducts = products.filter((product) => product.stock <= 7);
  const outOfStockCount = products.filter((product) => product.stock <= 0).length;
  const customerCount = users.filter((user) => user.role === 'Customer').length;

  const recentOrders = [...orders].slice(0, 5);
  const maxWeeklyRevenue = Math.max(
    ...weeklyRevenueSeries.map((entry) => entry.revenue),
    1
  );

  const statusBreakdown = ORDER_STATUSES.map((status) => {
    const count = orders.filter((order) => order.status === status).length;
    const pct = orders.length > 0 ? Math.round((count / orders.length) * 100) : 0;
    return {
      status,
      count,
      pct,
      barClass: `status-row__fill status-row__fill--${status.toLowerCase()}`,
    };
  });

  const categorySummary = Object.values(
    products.reduce((acc, product) => {
      const cat = product.category || 'Other';
      if (!acc[cat]) {
        acc[cat] = { name: cat, count: 0, units: 0, inventoryValue: 0 };
      }
      acc[cat].count += 1;
      acc[cat].units += Number(product.stock) || 0;
      acc[cat].inventoryValue +=
        (Number(product.price) || 0) * (Number(product.stock) || 0);
      return acc;
    }, {})
  ).sort((a, b) => b.inventoryValue - a.inventoryValue);

  return (
    <section className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Admin Dashboard</h1>
          <p className="admin-page-subtitle">
            Live store performance, catalog inventory health, and customer order
            fulfillment.
          </p>
        </div>

        <div className="admin-page-actions">
          <Button variant="secondary" onClick={() => onNavigate('orders')}>
            Manage Orders
          </Button>
          <Button variant="primary" onClick={() => onNavigate('products')}>
            + Manage Products
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="kpi-grid">
        <article className="kpi-card kpi-card--highlight">
          <div className="kpi-card__top">
            <span className="kpi-card__label">Net Revenue</span>
            <span className="kpi-card__trend">
              Avg {formatCurrency(averageOrderValue)}
            </span>
          </div>
          <div className="kpi-card__value">{formatCurrency(totalRevenue)}</div>
          <p className="kpi-card__foot">
            Across {activeOrders.length} active orders
          </p>
        </article>

        <article className="kpi-card">
          <div className="kpi-card__top">
            <span className="kpi-card__label">Total Orders</span>
            <span className="kpi-card__trend">
              {pendingOrders.length} open
            </span>
          </div>
          <div className="kpi-card__value">{orders.length}</div>
          <p className="kpi-card__foot">
            {orders.filter((o) => o.status === 'Delivered').length} delivered
            successfully
          </p>
        </article>

        <article className="kpi-card">
          <div className="kpi-card__top">
            <span className="kpi-card__label">Catalog Products</span>
            <span
              className={`kpi-card__trend ${
                lowStockProducts.length > 0 ? 'kpi-card__trend--warn' : ''
              }`}
            >
              {lowStockProducts.length} low / out
            </span>
          </div>
          <div className="kpi-card__value">{products.length}</div>
          <p className="kpi-card__foot">
            {outOfStockCount} currently out of stock
          </p>
        </article>

        <article className="kpi-card">
          <div className="kpi-card__top">
            <span className="kpi-card__label">Customers</span>
            <span className="kpi-card__trend">Synced</span>
          </div>
          <div className="kpi-card__value">{customerCount}</div>
          <p className="kpi-card__foot">Registered storefront accounts</p>
        </article>
      </div>

      {/* Analytics + Status Breakdown */}
      <div className="dashboard-grid">
        <div className="admin-panel">
          <div className="admin-panel__header">
            <div>
              <h2 className="admin-panel__title">Weekly Revenue Trend</h2>
              <p className="admin-panel__subtitle">
                7-day storefront sales performance
              </p>
            </div>
            <span className="status-badge status-badge--lime">
              Peak: Friday
            </span>
          </div>
          <div className="admin-panel__body">
            <div
              className="revenue-chart"
              role="img"
              aria-label="Weekly revenue bar chart"
            >
              {weeklyRevenueSeries.map((entry) => {
                const heightPct = Math.max(
                  14,
                  Math.round((entry.revenue / maxWeeklyRevenue) * 100)
                );
                const isPeak = entry.revenue === maxWeeklyRevenue;
                return (
                  <div className="revenue-bar-col" key={entry.day}>
                    <span className="revenue-bar-col__value">
                      ${entry.revenue}
                    </span>
                    <div className="revenue-bar-track">
                      <div
                        className={`revenue-bar-fill ${
                          isPeak ? 'revenue-bar-fill--peak' : ''
                        }`}
                        style={{ height: `${heightPct}%` }}
                        title={`${entry.day}: ${formatCurrency(entry.revenue)} (${entry.orders} orders)`}
                      />
                    </div>
                    <span className="revenue-bar-col__day">{entry.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel__header">
            <div>
              <h2 className="admin-panel__title">Order Status Breakdown</h2>
              <p className="admin-panel__subtitle">
                Live distribution across {orders.length} orders
              </p>
            </div>
          </div>
          <div className="admin-panel__body">
            <div className="status-breakdown">
              {statusBreakdown.map((row) => (
                <div key={row.status}>
                  <div className="status-row__head">
                    <span>{row.status}</span>
                    <span>
                      {row.count} ({row.pct}%)
                    </span>
                  </div>
                  <div className="status-row__track">
                    <div
                      className={row.barClass}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders + Low Stock Alerts */}
      <div className="dashboard-grid">
        <div className="admin-panel">
          <div className="admin-panel__header">
            <div>
              <h2 className="admin-panel__title">Recent Orders</h2>
              <p className="admin-panel__subtitle">
                Click any order row to inspect details and update status
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('orders')}
            >
              View all orders →
            </Button>
          </div>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="clickable-row"
                    onClick={() => onOpenOrder(order.id)}
                  >
                    <td className="num-cell">#{order.id}</td>
                    <td>
                      <div className="product-cell__name">
                        {order.customerName}
                      </div>
                      <div className="product-cell__sku">
                        {order.items.length} item
                        {order.items.length > 1 ? 's' : ''}
                      </div>
                    </td>
                    <td>{order.date}</td>
                    <td className="num-cell">{formatCurrency(order.total)}</td>
                    <td>
                      <span className={getOrderStatusBadgeClass(order.status)}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel__header">
            <div>
              <h2 className="admin-panel__title">Inventory Alerts</h2>
              <p className="admin-panel__subtitle">
                Quick-restock items with 7 or fewer units
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('products')}
            >
              All products →
            </Button>
          </div>
          <div className="admin-panel__body">
            {lowStockProducts.length === 0 ? (
              <div className="empty-state">
                <h3>Inventory looks healthy</h3>
                <p>All products currently have sufficient stock.</p>
              </div>
            ) : (
              <div className="alert-list">
                {lowStockProducts.map((product) => (
                  <div className="alert-item" key={product.id}>
                    <div className="alert-item__left">
                      <img
                        src={product.image || FALLBACK_PRODUCT_IMAGE}
                        alt={product.name}
                        className="alert-item__thumb"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                      />
                      <div>
                        <div className="alert-item__name">{product.name}</div>
                        <div className="alert-item__meta">
                          <span className={getStockBadgeClass(product.stock)}>
                            {getStockStatus(product.stock)} ({product.stock})
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onQuickRestock(product, 10)}
                    >
                      +10 Stock
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Inventory Mix */}
      <div className="admin-panel">
        <div className="admin-panel__header">
          <div>
            <h2 className="admin-panel__title">Category Stock &amp; Valuation</h2>
            <p className="admin-panel__subtitle">
              Real-time breakdown across {categorySummary.length} storefront
              categories
            </p>
          </div>
        </div>
        <div className="admin-panel__body">
          <div className="category-mix-list">
            {categorySummary.map((cat) => (
              <div className="category-mix-row" key={cat.name}>
                <div>
                  <div className="category-mix-row__name">{cat.name}</div>
                  <div className="category-mix-row__meta">
                    {cat.count} product{cat.count !== 1 ? 's' : ''} • {cat.units}{' '}
                    units in stock
                  </div>
                </div>
                <div className="num-cell">
                  {formatCurrency(cat.inventoryValue)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
