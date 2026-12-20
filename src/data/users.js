export const USERS_STORAGE_KEY = 'volt_admin_users';
export const CURRENT_USER_STORAGE_KEY = 'volt_current_user';
export const USER_ORDERS_STORAGE_KEY = 'volt_user_orders';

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
];

export const sampleUserOrders = [
  {
    id: 'VLT-1048',
    userEmail: 'amira.hassan@example.com',
    date: '2026-12-12',
    status: 'Pending',
    paymentMethod: 'Visa •••• 4242',
    shippingAddress: '412 Bole Road, Suite 4B, Addis Ababa',
    trackingCode: 'VLT-TRK-9048',
    estimatedDelivery: '2026-12-18',
    items: [
      {
        productId: 1,
        name: 'Soniq Pro',
        variant: 'Graphite Black',
        qty: 1,
        price: 249.0,
      },
      {
        productId: 7,
        name: 'Volt Dock 65W',
        variant: 'Matte Navy',
        qty: 1,
        price: 54.0,
      },
    ],
    subtotal: 303.0,
    shippingFee: 0,
    total: 303.0,
  },
  {
    id: 'VLT-1039',
    userEmail: 'amira.hassan@example.com',
    date: '2026-12-06',
    status: 'Shipped',
    paymentMethod: 'Visa •••• 4242',
    shippingAddress: '412 Bole Road, Suite 4B, Addis Ababa',
    trackingCode: 'VLT-TRK-8821',
    estimatedDelivery: '2026-12-15',
    items: [
      {
        productId: 2,
        name: 'Air Mini',
        variant: 'Chalk White',
        qty: 1,
        price: 89.0,
      },
      {
        productId: 8,
        name: 'Nomad Desk Mat',
        variant: 'Slate',
        qty: 1,
        price: 39.0,
      },
    ],
    subtotal: 128.0,
    shippingFee: 0,
    total: 128.0,
  },
  {
    id: 'VLT-1024',
    userEmail: 'amira.hassan@example.com',
    date: '2026-11-29',
    status: 'Delivered',
    paymentMethod: 'Apple Pay',
    shippingAddress: '22 Kazanchis Business District, Addis Ababa',
    trackingCode: 'VLT-TRK-7712',
    estimatedDelivery: '2026-12-03',
    items: [
      {
        productId: 3,
        name: 'Pulse Watch',
        variant: 'Midnight Navy',
        qty: 1,
        price: 179.0,
      },
    ],
    subtotal: 179.0,
    shippingFee: 0,
    total: 179.0,
  },
  {
    id: 'VLT-1011',
    userEmail: 'amira.hassan@example.com',
    date: '2026-11-18',
    status: 'Cancelled',
    paymentMethod: 'Visa •••• 4242',
    shippingAddress: '412 Bole Road, Suite 4B, Addis Ababa',
    trackingCode: '—',
    estimatedDelivery: 'Cancelled',
    items: [
      {
        productId: 5,
        name: 'Type One',
        variant: 'Lime Keycaps',
        qty: 1,
        price: 159.0,
      },
    ],
    subtotal: 159.0,
    shippingFee: 0,
    total: 159.0,
  },
];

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
    // Fallback to initialUsers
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
    // Fallback to default customer preview
  }

  // Default to the primary sample customer so Profile & OrderHistory render cleanly in Week 2
  const defaultCustomer = initialUsers[1];
  return defaultCustomer;
}

export function setCurrentUser(user) {
  try {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors
  }
  return user;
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
  return { user: newUser };
}

export function getUserOrders(userEmail) {
  let orders = sampleUserOrders;
  try {
    const raw = localStorage.getItem(USER_ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        orders = parsed;
      }
    } else {
      localStorage.setItem(
        USER_ORDERS_STORAGE_KEY,
        JSON.stringify(sampleUserOrders)
      );
    }
  } catch {
    // Use sampleUserOrders fallback
  }

  if (!userEmail) return orders;
  return orders.filter(
    (order) => order.userEmail.toLowerCase() === userEmail.toLowerCase()
  );
}

export default initialUsers;
