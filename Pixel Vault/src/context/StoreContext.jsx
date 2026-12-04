import { createContext, useContext, useEffect, useState } from 'react';
import { findProduct } from '../data/products';

const StoreContext = createContext(null);

function useSavedState(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {  }
  }, [key, value]);

  return [value, setValue];
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useSavedState('pixel-vault-cart', {});
  const [wishlist, setWishlist] = useSavedState('pixel-vault-wishlist', []);
  const [recentIds, setRecentIds] = useSavedState('pixel-vault-recent', []);
  const [toast, setToast] = useState('');

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => ({ product: findProduct(id), quantity }))
    .filter((item) => item.product);
  const cartSubtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  function notify(message) { setToast(message); }

  function addToCart(id, quantity = 1) {
    const product = findProduct(id);
    if (!product || product.stock === 0) return;
    const current = cart[id] || 0;
    if (current >= product.stock) {
      notify('You already have all available stock in your bag.');
      return;
    }
    setCart((previous) => ({
      ...previous, [id]: Math.min((previous[id] || 0) + quantity, product.stock),
    }));
    notify(`${product.name} added to your bag!`);
  }

  function changeQuantity(id, quantity) {
    const product = findProduct(id);
    if (!product) return;
    setCart((previous) => {
      const next = { ...previous };
      if (quantity <= 0) delete next[id];
      else next[id] = Math.min(quantity, product.stock);
      return next;
    });
  }

  function removeFromCart(id) {
    changeQuantity(id, 0);
    notify('Item removed from your bag.');
  }

  function toggleWishlist(id) {
    const product = findProduct(id);
    const isSaved = wishlist.includes(id);
    setWishlist((previous) => isSaved ? previous.filter((item) => item !== id) : [...previous, id]);
    notify(isSaved ? 'Removed from wishlist.' : `${product?.name || 'Item'} saved to wishlist!`);
  }

  function markViewed(id) {
    setRecentIds((previous) => [id, ...previous.filter((item) => item !== id)].slice(0, 5));
  }

  function placeOrder() {
    if (cartCount === 0) return '';
    const orderNumber = `PV-${String(Date.now()).slice(-6)}`;
    setCart({});
    return orderNumber;
  }

  return (
    <StoreContext.Provider value={{
      cart, cartItems, cartCount, cartSubtotal, wishlist, recentIds,
      addToCart, changeQuantity, removeFromCart, toggleWishlist,
      markViewed, placeOrder, notify, toast, setToast,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
