import { createContext, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { fallbackProducts, resolveProductImages } from '../assets/assets';
import { apiRequest } from '../lib/api';

export const ShopContext = createContext();

const CART_STORAGE_KEY = 'techbox_guest_cart';

function normalizeProduct(p) {
  return {
    ...p,
    image: Array.isArray(p.image) && p.image.length > 0 ? p.image : resolveProductImages(p.imageKeys),
  };
}

export function formatPrice(amount, currency = '₹') {
  return `${currency}${Number(amount || 0).toLocaleString('en-IN')}`;
}

const ShopContextProvider = ({ children }) => {
  const currency = '₹';
  const delivery_fee = 100;
  const freeDeliveryThreshold = 5000;

  const [products, setProducts] = useState(() => fallbackProducts.map(normalizeProduct));
  const [productsLoading, setProductsLoading] = useState(true);
  const [backendOnline, setBackendOnline] = useState(false);

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const [token, setToken] = useState(() => localStorage.getItem('techbox_token') || '');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(localStorage.getItem('techbox_token')));

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const navigate = useNavigate();

  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    try {
      const data = await apiRequest('/api/products');
      if (Array.isArray(data?.products) && data.products.length > 0) {
        setProducts(data.products.map(normalizeProduct));
        setBackendOnline(true);
      }
    } catch {
      setBackendOnline(false);
    } finally {
      setProductsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Persist guest cart locally
  useEffect(() => {
    if (!token) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [cartItems, token]);

  // Restore session when token is present
  useEffect(() => {
    if (!token) {
      setUser(null);
      setAuthLoading(false);
      return;
    }

    let cancelled = false;
    setAuthLoading(true);

    apiRequest('/api/auth/me')
      .then((data) => {
        if (cancelled) return;
        setUser(data.user);
        setCartItems(data.cart || {});
        setBackendOnline(true);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401) {
          localStorage.removeItem('techbox_token');
          setToken('');
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const loginSuccess = useCallback(async (newToken, newUser, serverCart = {}) => {
    localStorage.setItem('techbox_token', newToken);
    setToken(newToken);
    setUser(newUser);
    setBackendOnline(true);

    // Merge guest cart into server cart if guest had items
    let guestCart = {};
    try {
      guestCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '{}');
    } catch {
      guestCart = {};
    }

    if (Object.keys(guestCart).length > 0) {
      try {
        const synced = await apiRequest('/api/cart/sync', {
          method: 'POST',
          body: JSON.stringify({ cart: guestCart }),
        });
        setCartItems(synced.cart || {});
        localStorage.removeItem(CART_STORAGE_KEY);
        return;
      } catch {
        // Fall back to serverCart
      }
    }

    setCartItems(serverCart || {});
    localStorage.removeItem(CART_STORAGE_KEY);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('techbox_token');
    setToken('');
    setUser(null);
    setCartItems({});
    toast.info('Signed out successfully');
    navigate('/');
  }, [navigate]);

  const addToCart = useCallback(async (itemId) => {
    const product = products.find((p) => p._id === itemId);
    if (!product) return;

    if (product.stock <= 0) {
      toast.error('This product is currently out of stock.');
      return;
    }

    const currentQty = cartItems[itemId] || 0;
    if (currentQty + 1 > product.stock) {
      toast.warning(`Only ${product.stock} unit(s) available.`);
      return;
    }

    const nextCart = { ...cartItems, [itemId]: currentQty + 1 };
    setCartItems(nextCart);

    if (token) {
      try {
        const data = await apiRequest('/api/cart/add', {
          method: 'POST',
          body: JSON.stringify({ itemId }),
        });
        setCartItems(data.cart || nextCart);
      } catch (err) {
        setCartItems(cartItems);
        toast.error(err.message);
        return;
      }
    }

    toast.success(`Added ${product.name} to cart`, { autoClose: 1800 });
  }, [cartItems, products, token]);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    const safeQty = Math.max(0, Math.floor(Number(quantity) || 0));
    const product = products.find((p) => p._id === itemId);

    if (product && safeQty > product.stock) {
      toast.warning(`Only ${product.stock} unit(s) available.`);
      return;
    }

    const previousCart = { ...cartItems };
    const nextCart = { ...cartItems };
    if (safeQty === 0) {
      delete nextCart[itemId];
    } else {
      nextCart[itemId] = safeQty;
    }
    setCartItems(nextCart);

    if (token) {
      try {
        const data = await apiRequest('/api/cart/update', {
          method: 'PUT',
          body: JSON.stringify({ itemId, quantity: safeQty }),
        });
        setCartItems(data.cart || nextCart);
      } catch (err) {
        setCartItems(previousCart);
        toast.error(err.message);
      }
    }
  }, [cartItems, products, token]);

  const getCartCount = useCallback(() => {
    return Object.values(cartItems).reduce((sum, qty) => sum + (qty > 0 ? qty : 0), 0);
  }, [cartItems]);

  const getCartAmount = useCallback(() => {
    let totalAmount = 0;
    for (const [itemId, qty] of Object.entries(cartItems)) {
      if (qty <= 0) continue;
      const itemInfo = products.find((p) => p._id === itemId);
      if (itemInfo) {
        totalAmount += itemInfo.price * qty;
      }
    }
    return totalAmount;
  }, [cartItems, products]);

  const getDeliveryFee = useCallback(() => {
    const subtotal = getCartAmount();
    if (subtotal === 0 || subtotal >= freeDeliveryThreshold) return 0;
    return delivery_fee;
  }, [getCartAmount]);

  const replaceProduct = useCallback((updatedProduct) => {
    const normalized = normalizeProduct(updatedProduct);
    setProducts((prev) => prev.map((p) => (p._id === normalized._id ? normalized : p)));
  }, []);

  const value = {
    products,
    productsLoading,
    backendOnline,
    fetchProducts,
    replaceProduct,
    currency,
    delivery_fee,
    freeDeliveryThreshold,
    formatPrice,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    updateQuantity,
    getCartCount,
    getCartAmount,
    getDeliveryFee,
    token,
    user,
    authLoading,
    loginSuccess,
    logout,
    navigate,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
