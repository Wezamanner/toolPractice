import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Dashboard from './Dashboard';
import ProductsManagement from './ProductsManagement';
import OrdersManagement from './OrdersManagement';
import {
  getStoredProducts,
  resetStoredProducts,
  saveStoredProducts,
} from '../../data/products';
import {
  getStoredOrders,
  resetStoredOrders,
  saveStoredOrders,
} from '../../data/orders';
import { getStoredUsers } from '../../data/users';

const TAB_LABELS = {
  dashboard: 'Dashboard',
  products: 'Products Management',
  orders: 'Orders Management',
};

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function AdminWorkspace() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState(getStoredProducts);
  const [orders, setOrders] = useState(getStoredOrders);
  const [users] = useState(getStoredUsers);

  const path = location.pathname.toLowerCase();
  const activeTab = path.includes('/admin/products')
    ? 'products'
    : path.includes('/admin/orders')
      ? 'orders'
      : 'dashboard';

  const handleNavigate = (tab) => {
    if (tab === 'products') {
      navigate('/admin/products');
    } else if (tab === 'orders') {
      navigate('/admin/orders');
    } else {
      navigate('/admin');
    }
  };

  const handleSaveProducts = (nextProducts) => {
    setProducts(nextProducts);
    saveStoredProducts(nextProducts);
  };

  const handleResetProducts = () => {
    const reset = resetStoredProducts();
    setProducts(reset);
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    const updated = orders.map((order) =>
      order.id === orderId ? { ...order, status: nextStatus } : order
    );
    setOrders(updated);
    saveStoredOrders(updated);
  };

  const handleResetOrders = () => {
    const reset = resetStoredOrders();
    setOrders(reset);
  };

  const pendingOrderCount = orders.filter(
    (order) => order.status === 'Pending' || order.status === 'Processing'
  ).length;

  return (
    <div className="admin-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        productCount={products.length}
        pendingOrderCount={pendingOrderCount}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-menu-trigger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </button>
            <div className="admin-breadcrumb">
              <span>volt. Admin</span>
              <span aria-hidden="true">/</span>
              <strong>{TAB_LABELS[activeTab]}</strong>
            </div>
          </div>

          <div className="admin-topbar__right">
            <span className="admin-status-chip">
              <span className="admin-status-chip__dot" aria-hidden="true" />
              localStorage Active
            </span>
          </div>
        </header>

        <main className="admin-content">
          {activeTab === 'dashboard' && (
            <Dashboard
              products={products}
              orders={orders}
              users={users}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'products' && (
            <ProductsManagement
              products={products}
              onSaveProducts={handleSaveProducts}
              onResetProducts={handleResetProducts}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersManagement
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onResetOrders={handleResetOrders}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminWorkspace;
