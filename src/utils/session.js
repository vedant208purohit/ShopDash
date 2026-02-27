import STORAGE_KEYS, { getItem, setItem, removeItem } from './storage';

const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes

export const createSession = () => {
  const token = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
  const session = {
    token,
    expiry: Date.now() + SESSION_DURATION,
  };
  setItem(STORAGE_KEYS.SESSION, session);
  return session;
};

export const getSession = () => getItem(STORAGE_KEYS.SESSION);

export const isSessionValid = () => {
  const session = getSession();
  if (!session) return false;
  return Date.now() < session.expiry;
};

export const getRemainingTime = () => {
  const session = getSession();
  if (!session) return 0;
  const remaining = session.expiry - Date.now();
  return remaining > 0 ? remaining : 0;
};

export const clearSession = () => {
  removeItem(STORAGE_KEYS.SESSION);
};
