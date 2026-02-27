const STORAGE_KEYS = {
  USERS: 'ecommerce_users',
  SESSION: 'ecommerce_session',
  CART: 'ecommerce_cart',
};

export const getItem = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full — silently fail */
  }
};

export const removeItem = (key) => {
  localStorage.removeItem(key);
};

export default STORAGE_KEYS;
