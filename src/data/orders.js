export const ORDERS_STORAGE_KEY = 'volt_admin_orders';

export const ORDER_STATUSES = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const initialOrders = [
  {
    id: 'VLT-1048',
    customerName: 'Amira Hassan',
    customerEmail: 'amira.hassan@example.com',
    shippingAddress: '412 Bole Road, Addis Ababa',
    date: '2026-12-12',
    status: 'Pending',
    paymentMethod: 'Visa •••• 4242',
    items: [
      { productId: 1, name: 'Soniq Pro', qty: 1, price: 249.0 },
      { productId: 7, name: 'Volt Dock 65W', qty: 1, price: 54.0 },
    ],
    subtotal: 303.0,
    shippingFee: 0,
    total: 303.0,
  },
  {
    id: 'VLT-1047',
    customerName: 'Dawit Bekele',
    customerEmail: 'dawit.b@example.com',
    shippingAddress: '88 Kazanchis Ave, Addis Ababa',
    date: '2026-12-11',
    status: 'Processing',
    paymentMethod: 'Mastercard •••• 8819',
    items: [
      { productId: 3, name: 'Pulse Watch', qty: 1, price: 179.0 },
      { productId: 2, name: 'Air Mini', qty: 1, price: 89.0 },
    ],
    subtotal: 268.0,
    shippingFee: 0,
    total: 268.0,
  },
  {
    id: 'VLT-1046',
    customerName: 'Lina Tadesse',
    customerEmail: 'lina.tadesse@example.com',
    shippingAddress: '19 Piassa St, Addis Ababa',
    date: '2026-12-10',
    status: 'Shipped',
    paymentMethod: 'Apple Pay',
    items: [
      { productId: 5, name: 'Type One', qty: 1, price: 159.0 },
      { productId: 8, name: 'Nomad Desk Mat', qty: 1, price: 39.0 },
    ],
    subtotal: 198.0,
    shippingFee: 0,
    total: 198.0,
  },
  {
    id: 'VLT-1045',
    customerName: 'Yonas Girma',
    customerEmail: 'yonas.g@example.com',
    shippingAddress: '205 CMC Square, Addis Ababa',
    date: '2026-12-09',
    status: 'Delivered',
    paymentMethod: 'Visa •••• 1004',
    items: [{ productId: 6, name: 'Focus Mini', qty: 1, price: 389.0 }],
    subtotal: 389.0,
    shippingFee: 0,
    total: 389.0,
  },
  {
    id: 'VLT-1044',
    customerName: 'Sara Mekonnen',
    customerEmail: 'sara.m@example.com',
    shippingAddress: '74 Sarbet Blvd, Addis Ababa',
    date: '2026-12-08',
    status: 'Delivered',
    paymentMethod: 'Mastercard •••• 3170',
    items: [
      { productId: 4, name: 'Boom Go', qty: 2, price: 69.0 },
      { productId: 2, name: 'Air Mini', qty: 1, price: 89.0 },
    ],
    subtotal: 227.0,
    shippingFee: 0,
    total: 227.0,
  },
  {
    id: 'VLT-1043',
    customerName: 'Henok Alemayehu',
    customerEmail: 'henok.a@example.com',
    shippingAddress: '331 Megenagna Rd, Addis Ababa',
    date: '2026-12-06',
    status: 'Cancelled',
    paymentMethod: 'Visa •••• 9912',
    items: [{ productId: 7, name: 'Volt Dock 65W', qty: 1, price: 54.0 }],
    subtotal: 54.0,
    shippingFee: 10.0,
    total: 64.0,
  },
  {
    id: 'VLT-1042',
    customerName: 'Meron Tesfaye',
    customerEmail: 'meron.t@example.com',
    shippingAddress: '12 Old Airport Rd, Addis Ababa',
    date: '2026-12-05',
    status: 'Delivered',
    paymentMethod: 'Apple Pay',
    items: [{ productId: 1, name: 'Soniq Pro', qty: 2, price: 249.0 }],
    subtotal: 498.0,
    shippingFee: 0,
    total: 498.0,
  },
];

export const weeklyRevenueSeries = [
  { day: 'Mon', revenue: 420, orders: 3 },
  { day: 'Tue', revenue: 690, orders: 5 },
  { day: 'Wed', revenue: 540, orders: 4 },
  { day: 'Thu', revenue: 880, orders: 6 },
  { day: 'Fri', revenue: 1120, orders: 8 },
  { day: 'Sat', revenue: 960, orders: 7 },
  { day: 'Sun', revenue: 740, orders: 5 },
];

export function getStoredOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to seed orders
  }
  saveStoredOrders(initialOrders);
  return initialOrders;
}

export function saveStoredOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('ordersUpdated'));
  }
}

export function generateTrackingCode(orderId, status) {
  if (status === 'Cancelled') return '—';
  const digits = String(orderId).replace(/\D/g, '') || '1000';
  return `VLT-TRK-${digits}`;
}

export function resetStoredOrders() {
  saveStoredOrders(initialOrders);
  return initialOrders;
}

export default initialOrders;
