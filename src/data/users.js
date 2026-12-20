import { getStoredOrders, saveStoredOrders } from './orders';

export const USERS_STORAGE_KEY = 'volt_admin_users';
export const CURRENT_USER_STORAGE_KEY = 'volt_current_user';

export const initialUsers = [
  {
    id: 'USR-01',
    name: 'Sifen Tsegaye',
    email: 'sifen@volt.store',
    password: 'Password123!',
    role: 'Admin',
    phone: '+251 911 204 810',
    joinedAt: '2026-11-28',
    ordersCount: 0,
    status: 'Active',
    membershipTier: 'Volt Admin',
    newsletterOptIn: true,
    addresses: [
      {
        id: 'ADDR-01',
        label: 'HQ Office',
        recipient: 'Sifen Tsegaye',
        street: '104 Bole Medhanialem Rd',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
    ],
  },
  {
    id: 'USR-02',
    name: 'Amira Hassan',
    email: 'amira.hassan@example.com',
    password: 'Password123!',
    role: 'Customer',
    phone: '+251 912 345 678',
    joinedAt: '2026-11-30',
    ordersCount: 4,
    status: 'Active',
    membershipTier: 'Volt Plus',
    newsletterOptIn: true,
    addresses: [
      {
        id: 'ADDR-02',
        label: 'Home',
        recipient: 'Amira Hassan',
        street: '412 Bole Road, Suite 4B',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
      {
        id: 'ADDR-03',
        label: 'Studio',
        recipient: 'Amira Hassan',
        street: '22 Kazanchis Business District',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: false,
      },
    ],
  },
  {
    id: 'USR-03',
    name: 'Dawit Bekele',
    email: 'dawit.b@example.com',
    password: 'Password123!',
    role: 'Customer',
    phone: '+251 913 881 920',
    joinedAt: '2026-12-01',
    ordersCount: 2,
    status: 'Active',
    membershipTier: 'Member',
    newsletterOptIn: false,
    addresses: [
      {
        id: 'ADDR-04',
        label: 'Home',
        recipient: 'Dawit Bekele',
        street: '88 Kazanchis Ave',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
    ],
  },
  {
    id: 'USR-04',
    name: 'Lina Tadesse',
    email: 'lina.tadesse@example.com',
    password: 'Password123!',
    role: 'Customer',
    phone: '+251 914 662 310',
    joinedAt: '2026-12-03',
    ordersCount: 3,
    status: 'Active',
    membershipTier: 'Volt Plus',
    newsletterOptIn: true,
    addresses: [
      {
        id: 'ADDR-05',
        label: 'Home',
        recipient: 'Lina Tadesse',
        street: '19 Piassa St',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
    ],
  },
  {
    id: 'USR-05',
    name: 'Yonas Girma',
    email: 'yonas.g@example.com',
    password: 'Password123!',
    role: 'Customer',
    phone: '+251 915 410 220',
    joinedAt: '2026-12-04',
    ordersCount: 5,
    status: 'Active',
    membershipTier: 'Volt Plus',
    newsletterOptIn: true,
    addresses: [
      {
        id: 'ADDR-06',
        label: 'Home',
        recipient: 'Yonas Girma',
        street: '205 CMC Square',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
    ],
  },
  {
    id: 'USR-06',
    name: 'Sara Mekonnen',
    email: 'sara.m@example.com',
    password: 'Password123!',
    role: 'Customer',
    phone: '+251 916 704 115',
    joinedAt: '2026-12-06',
    ordersCount: 1,
    status: 'Active',
    membershipTier: 'Member',
    newsletterOptIn: false,
    addresses: [
      {
        id: 'ADDR-07',
        label: 'Home',
        recipient: 'Sara Mekonnen',
        street: '74 Sarbet Blvd',
        city: 'Addis Ababa',
        region: 'Addis Ababa',
        postalCode: '1000',
        country: 'Ethiopia',
        isDefault: true,
      },
    ],
  },
];

export function notifyUserUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('userUpdated'));
  }
}

export function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'VL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial users
  }

  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
  } catch {
    // Ignore storage errors
  }
  return initialUsers;
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email) {
        return parsed;
      }
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

export function setCurrentUser(user) {
  try {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors
  }
  notifyUserUpdated();
  return user;
}

export function clearCurrentUser() {
  try {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  notifyUserUpdated();
}

export function updateStoredUser(updatedUser) {
  const users = getStoredUsers();
  const nextUsers = users.map((u) =>
    u.id === updatedUser.id || u.email === updatedUser.email
      ? { ...u, ...updatedUser }
      : u
  );

  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(updatedUser));
  } catch {
    // Ignore storage errors
  }
  notifyUserUpdated();
  return updatedUser;
}

export function registerStoredUser({ name, email, phone, password }) {
  const users = getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return { error: 'An account with this email already exists.' };
  }

  const newUser = {
    id: `USR-${String(users.length + 1).padStart(2, '0')}`,
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: 'Customer',
    phone: phone?.trim() || '',
    joinedAt: new Date().toISOString().slice(0, 10),
    ordersCount: 0,
    status: 'Active',
    membershipTier: 'Member',
    newsletterOptIn: true,
    addresses: [],
  };

  const nextUsers = [...users, newUser];
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(newUser));
  } catch {
    // Ignore storage errors
  }
  notifyUserUpdated();
  return { user: newUser };
}

export function getUserOrders(userEmail) {
  const allOrders = getStoredOrders();
  const normalized = userEmail ? userEmail.trim().toLowerCase() : '';
  const filtered = normalized
    ? allOrders.filter((order) => {
        const email = order.customerEmail || order.userEmail || '';
        return email.toLowerCase() === normalized;
      })
    : allOrders;

  return filtered.map((order) => ({
    ...order,
    trackingCode:
      order.trackingCode ||
      (order.status === 'Cancelled'
        ? '—'
        : `VLT-TRK-${String(order.id).replace(/\D/g, '') || '1000'}`),
    estimatedDelivery:
      order.estimatedDelivery ||
      (order.status === 'Cancelled'
        ? 'Cancelled'
        : order.status === 'Delivered'
          ? order.date
          : '3–5 business days'),
  }));
}

export function cancelUserOrder(orderId, userEmail) {
  const allOrders = getStoredOrders();
  const nextOrders = allOrders.map((order) =>
    order.id === orderId && order.status === 'Pending'
      ? { ...order, status: 'Cancelled' }
      : order
  );
  saveStoredOrders(nextOrders);
  return getUserOrders(userEmail);
}

export default initialUsers;
