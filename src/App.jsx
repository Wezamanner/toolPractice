import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/home/Home';
import Products from './pages/home/Products';
import ProductDetails from './pages/home/ProductDetails';
import Login from './pages/profile/Login';
import Register from './pages/profile/Register';
import Profile from './pages/profile/Profile';
import OrderHistory from './pages/profile/OrderHistory';
import AdminWorkspace from './pages/admin/AdminWorkspace';
import './App.css';

function AppRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminWorkspace />} />
      </Routes>
    );
  }

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          {/* Kalid's Cart & Checkout routes */}
          <Route path="/cart" element={<div className="page-placeholder"><h2>Cart Page (Kalid&apos;s Work)</h2><p>This page will be implemented by Kalid</p></div>} />
          <Route path="/checkout" element={<div className="page-placeholder"><h2>Checkout Page (Kalid&apos;s Work)</h2><p>This page will be implemented by Kalid</p></div>} />
          {/* Sudeys's User Profile routes */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/profile/orders" element={<OrderHistory />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<div className="page-placeholder"><h2>Page Not Found</h2><p>The page you&apos;re looking for doesn&apos;t exist.</p></div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
