import {
  createContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import STORAGE_KEYS, { getItem, setItem } from '../utils/storage';

export const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload);
    case 'INCREASE_QTY':
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    case 'DECREASE_QTY':
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);
    case 'CLEAR':
      return [];
    case 'SET':
      return action.payload;
    default:
      return state;
  }
};

export default function CartProvider({ children }) {
  const [cartItems, dispatch] = useReducer(cartReducer, []);

  /* ── Hydrate from localStorage ── */
  useEffect(() => {
    const stored = getItem(STORAGE_KEYS.CART);
    if (stored) dispatch({ type: 'SET', payload: stored });
  }, []);

  /* ── Persist on change ── */
  useEffect(() => {
    setItem(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  const addToCart = useCallback((product) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image || product.thumbnail,
      },
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const increaseQty = useCallback((id) => {
    dispatch({ type: 'INCREASE_QTY', payload: id });
  }, []);

  const decreaseQty = useCallback((id) => {
    dispatch({ type: 'DECREASE_QTY', payload: id });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const getCartTotal = useCallback(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart,
      getCartTotal,
    }),
    [
      cartItems,
      cartCount,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart,
      getCartTotal,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
