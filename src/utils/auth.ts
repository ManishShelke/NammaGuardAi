const USERS_KEY = 'nammaguard_users';
const SESSION_KEY = 'nammaguard_session';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export const registerUser = (name: string, email: string, password: string): { success: boolean; message: string } => {
  try {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'User already exists with this email.' };
    }
    const newUser: User = { id: `U-${Date.now()}`, name, email, password };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'Registration successful. Please login.' };
  } catch (e) {
    return { success: false, message: 'Registration failed.' };
  }
};

export const loginUser = (email: string, password: string): { success: boolean; message: string; user?: User } => {
  try {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return { success: true, message: 'Login successful.', user };
  } catch (e) {
    return { success: false, message: 'Login failed.' };
  }
};

export const getCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch {
    return null;
  }
};

export const logoutUser = (): void => {
  localStorage.removeItem(SESSION_KEY);
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};