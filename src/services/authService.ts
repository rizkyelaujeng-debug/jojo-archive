import type { LoginCredentials, RegisterPayload, User } from '../types/auth';

interface StoredUser extends User {
  password: string;
}

const USERS_STORAGE_KEY = 'joestar_archive_users';
const SESSION_STORAGE_KEY = 'joestar_archive_session';

const DEFAULT_DEMO_USER: StoredUser = {
  id: 'usr-jotaro-001',
  name: 'Jotaro Kujo',
  email: 'jotaro@speedwagon.org',
  password: 'starplatinum',
  standName: 'Star Platinum',
  createdAt: '2026-12-01T00:00:00.000Z',
};

function getStoredUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) {
    const initial = [DEFAULT_DEMO_USER];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEFAULT_DEMO_USER];
  } catch {
    return [DEFAULT_DEMO_USER];
  }
}

function sanitizeUser(user: StoredUser): User {
  const { password: _, ...safeUser } = user;
  return safeUser;
}

export const authService = {
  login(credentials: LoginCredentials): User {
    const users = getStoredUsers();
    const matched = users.find(
      (u) =>
        u.email.toLowerCase() === credentials.email.trim().toLowerCase() &&
        u.password === credentials.password
    );

    if (!matched) {
      throw new Error('Email atau password salah. Coba akun demo atau daftar baru.');
    }

    const safeUser = sanitizeUser(matched);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
    return safeUser;
  },

  register(payload: RegisterPayload): User {
    const users = getStoredUsers();
    const emailNormalized = payload.email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === emailNormalized)) {
      throw new Error('Email sudah terdaftar. Silakan login.');
    }

    const newUser: StoredUser = {
      id: `usr-${Date.now()}`,
      name: payload.name.trim(),
      email: emailNormalized,
      password: payload.password,
      standName: payload.standName?.trim() || 'Unawakened Stand',
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, newUser]));
    const safeUser = sanitizeUser(newUser);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
    return safeUser;
  },

  logout(): void {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  },

  getCurrentUser(): User | null {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  },
};
