import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/admin/Dashboard';
import ProductsManagement from './pages/admin/ProductsManagement';
import OrdersManagement from './pages/admin/OrdersManagement';
import {
  getStoredProducts,
  resetStoredProducts,
  saveStoredProducts,
} from './data/products';
import {
  getStoredOrders,
  resetStoredOrders,
  saveStoredOrders,
} from './data/orders';
import { getStoredUsers } from './data/users';
import './App.css';

const TAB_LABELS = {
  dashboard: 'Dashboard',
  products: 'Products Management',
  orders: 'Orders Management',
};

function getTabFromHash() {
  const hash = window.location.hash.toLowerCase();
  if (hash.includes('products')) return 'products';
  if (hash.includes('orders')) return 'orders';
  return 'dashboard';
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState(getStoredProducts);
  const [orders, setOrders] = useState(getStoredOrders);
  const [users] = useState(getStoredUsers);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(getTabFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    const targetHash =
      tab === 'dashboard' ? '#/admin' : `#/admin/${tab}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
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

export default App;
