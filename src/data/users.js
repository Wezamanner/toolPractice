export const USERS_STORAGE_KEY = 'volt_admin_users';

export const initialUsers = [
  {
    id: 'USR-01',
    name: 'Sifen Tsegaye',
    email: 'sifen@volt.store',
    role: 'Admin',
    joinedAt: '2026-11-28',
    ordersCount: 0,
    status: 'Active',
  },
  {
    id: 'USR-02',
    name: 'Amira Hassan',
    email: 'amira.hassan@example.com',
    role: 'Customer',
    joinedAt: '2026-11-30',
    ordersCount: 4,
    status: 'Active',
  },
  {
    id: 'USR-03',
    name: 'Dawit Bekele',
    email: 'dawit.b@example.com',
    role: 'Customer',
    joinedAt: '2026-12-01',
    ordersCount: 2,
    status: 'Active',
  },
  {
    id: 'USR-04',
    name: 'Lina Tadesse',
    email: 'lina.tadesse@example.com',
    role: 'Customer',
    joinedAt: '2026-12-03',
    ordersCount: 3,
    status: 'Active',
  },
  {
    id: 'USR-05',
    name: 'Yonas Girma',
    email: 'yonas.g@example.com',
    role: 'Customer',
    joinedAt: '2026-12-04',
    ordersCount: 5,
    status: 'Active',
  },
  {
    id: 'USR-06',
    name: 'Sara Mekonnen',
    email: 'sara.m@example.com',
    role: 'Customer',
    joinedAt: '2026-12-06',
    ordersCount: 1,
    status: 'Active',
  },
];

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

export default initialUsers;
