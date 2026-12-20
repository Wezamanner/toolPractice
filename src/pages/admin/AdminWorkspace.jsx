import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Button from '../../components/Button';
import Dashboard from './Dashboard';
import ProductsManagement from './ProductsManagement';
import OrdersManagement from './OrdersManagement';
import {
  adjustProductsStock,
  getStoredProducts,
  resetStoredProducts,
  saveStoredProducts,
} from '../../data/products';
import {
  generateTrackingCode,
  getStoredOrders,
  resetStoredOrders,
  saveStoredOrders,
} from '../../data/orders';
import {
  getCurrentUser,
  getStoredUsers,
  setCurrentUser,
} from '../../data/users';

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
  const [users, setUsers] = useState(getStoredUsers);
  const [currentUser, setActiveUser] = useState(getCurrentUser);
  const [toast, setToast] = useState(null);
  const [selectedOrderIdFromDash, setSelectedOrderIdFromDash] = useState(null);

  useEffect(() => {
    const syncProducts = () => setProducts(getStoredProducts());
    const syncOrders = () => setOrders(getStoredOrders());
    const syncUsers = () => {
      setUsers(getStoredUsers());
      setActiveUser(getCurrentUser());
    };
    const handleStorage = () => {
      syncProducts();
      syncOrders();
      syncUsers();
    };

    window.addEventListener('productsUpdated', syncProducts);
    window.addEventListener('ordersUpdated', syncOrders);
    window.addEventListener('userUpdated', syncUsers);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('productsUpdated', syncProducts);
      window.removeEventListener('ordersUpdated', syncOrders);
      window.removeEventListener('userUpdated', syncUsers);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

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
    showToast('Catalog reset to default sample products.', 'info');
  };

  const handleQuickRestock = (product, amount = 10) => {
    const today = new Date().toISOString().slice(0, 10);
    const nextProducts = products.map((item) =>
      item.id === product.id
        ? { ...item, stock: item.stock + amount, updatedAt: today }
        : item
    );
    handleSaveProducts(nextProducts);
    showToast(
      `Restocked "${product.name}" (+${amount} units).`,
      'success'
    );
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    const targetOrder = orders.find((order) => order.id === orderId);
    if (!targetOrder) return;

    const prevStatus = targetOrder.status;
    let inventoryNote = '';

    if (prevStatus !== 'Cancelled' && nextStatus === 'Cancelled') {
      const updatedProducts = adjustProductsStock(targetOrder.items, 1);
      setProducts(updatedProducts);
      inventoryNote = ' — stock returned to inventory';
    } else if (prevStatus === 'Cancelled' && nextStatus !== 'Cancelled') {
      const updatedProducts = adjustProductsStock(targetOrder.items, -1);
      setProducts(updatedProducts);
      inventoryNote = ' — stock deducted from inventory';
    }

    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            status: nextStatus,
            trackingCode: generateTrackingCode(order.id, nextStatus),
          }
        : order
    );
    setOrders(updatedOrders);
    saveStoredOrders(updatedOrders);
    showToast(
      `Order #${orderId} updated to ${nextStatus}${inventoryNote}.`,
      'success'
    );
  };

  const handleSimulateOrder = () => {
    const availableProducts = products.filter((p) => p.stock > 0);
    if (availableProducts.length === 0) {
      showToast(
        'Cannot simulate checkout: all catalog products are out of stock.',
        'info'
      );
      return;
    }

    const chosen = availableProducts[0];
    const customers = users.filter((u) => u.role === 'Customer');
    const customer =
      customers[orders.length % Math.max(customers.length, 1)] || {
        name: 'Amira Hassan',
        email: 'amira.hassan@example.com',
      };

    const nextNum =
      orders.reduce((max, order) => {
        const num = Number(String(order.id).replace(/\D/g, '')) || 1000;
        return Math.max(max, num);
      }, 1048) + 1;

    const orderId = `VLT-${nextNum}`;
    const price = Number(chosen.price) || 0;
    const newOrder = {
      id: orderId,
      customerName: customer.name,
      customerEmail: customer.email,
      shippingAddress:
        customer.addresses?.[0]?.street || '412 Bole Road, Addis Ababa',
      date: new Date().toISOString().slice(0, 10),
      status: 'Pending',
      trackingCode: generateTrackingCode(orderId, 'Pending'),
      paymentMethod: 'Visa •••• 4242',
      items: [{ productId: chosen.id, name: chosen.name, qty: 1, price }],
      subtotal: price,
      shippingFee: 0,
      total: price,
    };

    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveStoredOrders(nextOrders);

    const nextProducts = adjustProductsStock(newOrder.items, -1);
    setProducts(nextProducts);

    showToast(
      `Simulated order #${orderId} for ${customer.name} (1× ${chosen.name}, inventory deducted).`,
      'success'
    );
  };

  const handleResetOrders = () => {
    const reset = resetStoredOrders();
    setOrders(reset);
    showToast('Orders reset to default sample dataset.', 'info');
  };

  const handleOpenOrderFromDashboard = (orderId) => {
    setSelectedOrderIdFromDash(orderId);
    navigate('/admin/orders');
  };

  const handleSwitchToAdmin = () => {
    const adminAccount =
      users.find((user) => user.role === 'Admin') || users[0];
    if (adminAccount) {
      setCurrentUser(adminAccount);
      setActiveUser(adminAccount);
      showToast(`Signed in as ${adminAccount.name} (Admin).`, 'success');
    }
  };

  const pendingOrderCount = orders.filter(
    (order) => order.status === 'Pending' || order.status === 'Processing'
  ).length;
  const lowStockCount = products.filter((product) => product.stock <= 7).length;

  const isAdminUser = currentUser?.role === 'Admin';

  return (
    <div className="admin-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        productCount={products.length}
        pendingOrderCount={pendingOrderCount}
        lowStockCount={lowStockCount}
        currentUser={currentUser}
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
              Live localStorage Sync
            </span>
          </div>
        </header>

        <main className="admin-content">
          {!isAdminUser && (
            <div className="admin-session-banner" role="status">
              <span>
                {currentUser
                  ? `Signed in as ${currentUser.name} (${currentUser.role}). Previewing Admin Workspace.`
                  : 'No active admin session detected. Previewing Admin Workspace.'}
              </span>
              <div className="admin-session-banner__actions">
                <Button
                  variant="dark"
                  size="sm"
                  onClick={handleSwitchToAdmin}
                >
                  Sign in as Admin (Sifen)
                </Button>
                <Link
                  to="/login"
                  className="volt-btn volt-btn--secondary volt-btn--sm"
                >
                  Login Page
                </Link>
              </div>
            </div>
          )}

          {toast && (
            <div
              className={`admin-toast admin-toast--${toast.type}`}
              role="status"
            >
              <span>{toast.message}</span>
              <button
                type="button"
                className="admin-toast__close"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <Dashboard
              products={products}
              orders={orders}
              users={users}
              onNavigate={handleNavigate}
              onQuickRestock={handleQuickRestock}
              onOpenOrder={handleOpenOrderFromDashboard}
            />
          )}

          {activeTab === 'products' && (
            <ProductsManagement
              products={products}
              onSaveProducts={handleSaveProducts}
              onResetProducts={handleResetProducts}
              onNotify={showToast}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersManagement
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onSimulateOrder={handleSimulateOrder}
              onResetOrders={handleResetOrders}
              onNotify={showToast}
              initialSelectedOrderId={selectedOrderIdFromDash}
              onClearInitialOrder={() => setSelectedOrderIdFromDash(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminWorkspace;
