"use client";

import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  getDefaultVariant,
  getProductBySlug,
  getVariantByKey,
  getVariantKey,
} from "@/lib/products";

const CART_STORAGE_KEY = "athar_cart_v1";
const FAVORITES_STORAGE_KEY = "athar_favorites_v1";
const STORE_EVENT = "athar-store-change";
const MAX_QTY = 10;
const EMPTY_STRING = "[]";

const StoreContext = createContext(null);

function subscribeStore(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getStorageSnapshot(key) {
  try {
    return window.localStorage.getItem(key) ?? EMPTY_STRING;
  } catch {
    return EMPTY_STRING;
  }
}

function getServerSnapshot() {
  return EMPTY_STRING;
}

function parseArray(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

export default function StoreProvider({ children }) {
  const rawCartJson = useSyncExternalStore(
    subscribeStore,
    () => getStorageSnapshot(CART_STORAGE_KEY),
    getServerSnapshot,
  );
  const rawFavoritesJson = useSyncExternalStore(
    subscribeStore,
    () => getStorageSnapshot(FAVORITES_STORAGE_KEY),
    getServerSnapshot,
  );

  const rawCart = useMemo(() => parseArray(rawCartJson), [rawCartJson]);
  const favorites = useMemo(() => parseArray(rawFavoritesJson), [rawFavoritesJson]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCartOpen(false);
        setIsSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((message, actionLabel) => {
    clearTimeout(toastTimerRef.current);
    setToast({ message, actionLabel });
    toastTimerRef.current = setTimeout(() => setToast(null), 3500);
  }, []);

  const cartItems = useMemo(() => {
    return rawCart
      .map((entry) => {
        const product = getProductBySlug(entry.slug);
        if (!product) return null;
        const variant = getVariantByKey(product, entry.variantKey);
        if (!variant) return null;
        const quantity = Math.min(MAX_QTY, Math.max(1, Number(entry.quantity) || 1));
        return {
          product,
          variant,
          variantKey: getVariantKey(variant),
          quantity,
        };
      })
      .filter(Boolean);
  }, [rawCart]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.variant.price * item.quantity, 0),
    [cartItems],
  );

  const cartSavings = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        const diff =
          item.variant.oldPrice && item.variant.oldPrice > item.variant.price
            ? (item.variant.oldPrice - item.variant.price) * item.quantity
            : 0;
        return sum + diff;
      }, 0),
    [cartItems],
  );

  const addToCart = useCallback(
    (product, variant, quantity = 1) => {
      const resolvedVariant = variant ?? getDefaultVariant(product);
      if (!product || !resolvedVariant) return;
      const variantKey = getVariantKey(resolvedVariant);
      const qtyToAdd = Math.max(1, Number(quantity) || 1);
      const current = parseArray(getStorageSnapshot(CART_STORAGE_KEY));
      const idx = current.findIndex(
        (item) => item.slug === product.slug && item.variantKey === variantKey,
      );

      let next;
      if (idx === -1) {
        next = [...current, { slug: product.slug, variantKey, quantity: Math.min(MAX_QTY, qtyToAdd) }];
      } else {
        next = [...current];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(MAX_QTY, (Number(next[idx].quantity) || 1) + qtyToAdd),
        };
      }

      writeStorage(CART_STORAGE_KEY, next);
      showToast(`تمت إضافة "${product.name}" إلى السلة`, "عرض السلة");
    },
    [showToast],
  );

  const updateQuantity = useCallback((slug, variantKey, quantity) => {
    const current = parseArray(getStorageSnapshot(CART_STORAGE_KEY));
    const next =
      quantity <= 0
        ? current.filter((item) => !(item.slug === slug && item.variantKey === variantKey))
        : current.map((item) =>
            item.slug === slug && item.variantKey === variantKey
              ? { ...item, quantity: Math.min(MAX_QTY, quantity) }
              : item,
          );
    writeStorage(CART_STORAGE_KEY, next);
  }, []);

  const removeFromCart = useCallback((slug, variantKey) => {
    const current = parseArray(getStorageSnapshot(CART_STORAGE_KEY));
    const next = current.filter((item) => !(item.slug === slug && item.variantKey === variantKey));
    writeStorage(CART_STORAGE_KEY, next);
  }, []);

  const clearCart = useCallback(() => {
    writeStorage(CART_STORAGE_KEY, []);
  }, []);

  const toggleFavorite = useCallback((slug) => {
    const current = parseArray(getStorageSnapshot(FAVORITES_STORAGE_KEY));
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    writeStorage(FAVORITES_STORAGE_KEY, next);
  }, []);

  const isFavorite = useCallback((slug) => favorites.includes(slug), [favorites]);

  const openCart = useCallback(() => {
    setIsSearchOpen(false);
    setToast(null);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openSearch = useCallback(() => {
    setIsCartOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartSubtotal,
      cartSavings,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      favorites,
      favoritesCount: favorites.length,
      isFavorite,
      toggleFavorite,
    }),
    [
      cartItems,
      cartCount,
      cartSubtotal,
      cartSavings,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      favorites,
      isFavorite,
      toggleFavorite,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 left-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-gold bg-burgundy px-4 py-3 text-sm text-cream shadow-xl md:bottom-6 md:left-auto md:right-6"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="font-medium">{toast.message}</span>
          </div>
          <div className="flex items-center gap-2">
            {toast.actionLabel && (
              <button
                type="button"
                onClick={openCart}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-bold text-burgundy transition hover:bg-beige"
              >
                <ShoppingBag className="size-3.5" aria-hidden="true" />
                {toast.actionLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="إغلاق الإشعار"
              className="flex size-7 items-center justify-center rounded-full text-cream/80 transition hover:text-cream"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
