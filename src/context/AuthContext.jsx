import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import STORAGE_KEYS, { getItem, setItem, removeItem } from '../utils/storage';
import {
  createSession,
  isSessionValid,
  getRemainingTime,
  clearSession,
} from '../utils/session';

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [sessionRemaining, setSessionRemaining] = useState(0);

  /* ── Bootstrap: restore user from session on mount ── */
  useEffect(() => {
    if (isSessionValid()) {
      const users = getItem(STORAGE_KEYS.USERS) || [];
      const session = getItem(STORAGE_KEYS.SESSION);
      if (session) {
        const storedUser = users.find((u) => u.token === session.token);
        if (storedUser) {
          setUser(storedUser);
          setSessionRemaining(getRemainingTime());
        } else {
          // session token doesn't match any user – clear
          clearSession();
        }
      }
    }
  }, []);

  /* ── Session countdown timer ── */
  useEffect(() => {
    if (!user) return;

    const tick = () => {
      const remaining = getRemainingTime();
      if (remaining <= 0) {
        logout();
        return;
      }
      setSessionRemaining(remaining);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  /* ── Register ── */
  const register = useCallback((name, email, password) => {
    const users = getItem(STORAGE_KEYS.USERS) || [];
    const exists = users.some((u) => u.email === email);
    if (exists) return { success: false, message: 'Email already registered' };

    const newUser = { name, email, password };
    users.push(newUser);
    setItem(STORAGE_KEYS.USERS, users);
    return { success: true };
  }, []);

  /* ── Login ── */
  const login = useCallback((email, password) => {
    const users = getItem(STORAGE_KEYS.USERS) || [];
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found)
      return { success: false, message: 'Invalid email or password' };

    const session = createSession();
    // attach token to user for identification
    found.token = session.token;
    setItem(STORAGE_KEYS.USERS, users);
    setUser(found);
    setSessionRemaining(getRemainingTime());
    return { success: true };
  }, []);

  /* ── Logout ── */
  const logout = useCallback(() => {
    clearSession();
    removeItem(STORAGE_KEYS.CART);
    setUser(null);
    setSessionRemaining(0);
  }, []);

  /* ── Update Profile ── */
  const updateProfile = useCallback(
    (updates) => {
      const users = getItem(STORAGE_KEYS.USERS) || [];
      const idx = users.findIndex((u) => u.email === user.email);
      if (idx === -1) return false;

      users[idx] = { ...users[idx], ...updates };
      setItem(STORAGE_KEYS.USERS, users);
      setUser(users[idx]);
      return true;
    },
    [user],
  );

  const isAuthenticated = useMemo(
    () => !!user && isSessionValid(),
    [user, sessionRemaining], // sessionRemaining changes every second, re-checks validity
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      sessionRemainingTime: sessionRemaining,
      register,
      login,
      logout,
      updateProfile,
    }),
    [
      user,
      isAuthenticated,
      sessionRemaining,
      register,
      login,
      logout,
      updateProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
