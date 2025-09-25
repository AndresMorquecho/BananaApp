import type { User } from '../types';

const USERS: User[] = [
  { username: 'tec1', password: '123', fullName: 'Ana Campos', role: 'technician' },
  { username: 'tec2', password: '123', fullName: 'Luis Rodríguez', role: 'technician' },
  { username: 'super1', password: '123', fullName: 'María González', role: 'supervisor' },
  { username: 'admin', password: '123', fullName: 'Carlos Admin', role: 'admin' },
];

const AUTH_KEY = 'banana.auth.currentUser';

export const AuthService = {
  login: async (username: string, password: string): Promise<User | null> => {
    const user = USERS.find((u) => u.username === username && u.password === password) || null;
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },
  logout: async (): Promise<void> => {
    localStorage.removeItem(AUTH_KEY);
  },
  getCurrentUser: (): User | null => {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  },
  getAllUsers: (): User[] => USERS,
};



