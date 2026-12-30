import React, { createContext, useContext, useState } from 'react';
import { Product } from '../data/products';
import { useAuth } from './AuthContext';
import { useProducts } from './ProductsContext';
import { useToast } from './ToastContext';

export interface CartItem extends Product {
  userEmail: string;
  quantity: number;
}

export interface WishlistItem extends Product {
  userEmail: string;
}

interface CartWishlistContextValue {
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  userCartItems: CartItem[];
  userWishlistItems: WishlistItem[];
  cartItemCount: number;
  wishlistItemCount: number;
  cartTotal: number;
  existingCartItem: (productId: number) => CartItem | undefined;
  existingWishlistItem: (productId: number) => WishlistItem | undefined;
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  handleQuantityIncrement: (productId: number) => void;
  handleQuantityDecrement: (productId: number) => void;
  clearCart: () => void;
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  clearWishlist: () => void;
}

const CartWishlistContext = createContext<CartWishlistContextValue | null>(null);

export function useCartWishlist() {
  const ctx = useContext(CartWishlistContext);
  if (!ctx) throw new Error('useCartWishlist must be used inside CartWishlistProvider');
  return ctx;
}

function readStorage<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

export function CartWishlistProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const { products } = useProducts();

  const activeEmail = currentUser?.email || 'guest@tegasgadgets.local';

  const [cartItems, setCartItems] = useState<CartItem[]>(() => readStorage<CartItem>('cartContent'));
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>(() =>
    readStorage<WishlistItem>('wishlistContent')
  );

  const existingCartItem = (productId: number) =>
    cartItems.find((item) => item.id === productId && item.userEmail === activeEmail);

  const existingWishlistItem = (productId: number) =>
    wishlistItems.find((item) => item.id === productId && item.userEmail === activeEmail);

  const addToCart = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      showToast({ error: true, message: 'Product not found. Please try again.' });
      return;
    }
    const existing = cartItems.find(
      (item) => item.id === productId && item.userEmail === activeEmail
    );
    if (existing) {
      handleQuantityIncrement(productId);
      showToast({ success: true, message: `Updated ${product.title} quantity in your cart` });
      return;
    }
    const nextItem: CartItem = { ...product, userEmail: activeEmail, quantity: 1 };
    const next = [...cartItems, nextItem];
    setCartItems(next);
    localStorage.setItem('cartContent', JSON.stringify(next));
    showToast({ success: true, message: 'Product successfully added to cart' });
  };

  const removeFromCart = (productId: number) => {
    const next = cartItems.filter(
      (item) => !(item.id === productId && item.userEmail === activeEmail)
    );
    setCartItems(next);
    localStorage.setItem('cartContent', JSON.stringify(next));
    showToast({ success: true, message: 'Product successfully removed from cart' });
  };

  const handleQuantityIncrement = (productId: number) => {
    const next = cartItems.map((item) => {
      if (item.id === productId && item.userEmail === activeEmail) {
        const cap = Math.max(1, Number(item.stock) || 99);
        return { ...item, quantity: Math.min(cap, item.quantity + 1) };
      }
      return item;
    });
    setCartItems(next);
    localStorage.setItem('cartContent', JSON.stringify(next));
  };

  const handleQuantityDecrement = (productId: number) => {
    const target = cartItems.find(
      (item) => item.id === productId && item.userEmail === activeEmail
    );
    if (!target) return;
    if (target.quantity <= 1) {
      removeFromCart(productId);
      return;
    }
    const next = cartItems.map((item) =>
      item.id === productId && item.userEmail === activeEmail
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCartItems(next);
    localStorage.setItem('cartContent', JSON.stringify(next));
  };

  const clearCart = () => {
    const next = cartItems.filter((item) => item.userEmail !== activeEmail);
    setCartItems(next);
    localStorage.setItem('cartContent', JSON.stringify(next));
    showToast({ success: true, message: 'Your cart has been successfully cleared' });
  };

  const addToWishlist = (productId: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      showToast({ error: true, message: 'Product not found. Please try again.' });
      return;
    }
    const existing = wishlistItems.find(
      (item) => item.id === productId && item.userEmail === activeEmail
    );
    if (existing) {
      removeFromWishlist(productId);
      return;
    }
    const nextItem: WishlistItem = { ...product, userEmail: activeEmail };
    const next = [...wishlistItems, nextItem];
    setWishlistItems(next);
    localStorage.setItem('wishlistContent', JSON.stringify(next));
    showToast({ success: true, message: 'Successfully added to wishlist' });
  };

  const removeFromWishlist = (productId: number) => {
    const next = wishlistItems.filter(
      (item) => !(item.id === productId && item.userEmail === activeEmail)
    );
    setWishlistItems(next);
    localStorage.setItem('wishlistContent', JSON.stringify(next));
    showToast({ success: true, message: 'Product successfully removed from wishlist' });
  };

  const clearWishlist = () => {
    const next = wishlistItems.filter((item) => item.userEmail !== activeEmail);
    setWishlistItems(next);
    localStorage.setItem('wishlistContent', JSON.stringify(next));
    showToast({ success: true, message: 'Your wishlist has been successfully cleared' });
  };

  const userCartItems = cartItems.filter((item) => item.userEmail === activeEmail);
  const userWishlistItems = wishlistItems.filter((item) => item.userEmail === activeEmail);
  const cartItemCount = userCartItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const wishlistItemCount = userWishlistItems.length;
  const cartTotal = userCartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  return (
    <CartWishlistContext.Provider
      value={{
        cartItems,
        wishlistItems,
        userCartItems,
        userWishlistItems,
        cartItemCount,
        wishlistItemCount,
        cartTotal,
        existingCartItem,
        existingWishlistItem,
        addToCart,
        removeFromCart,
        handleQuantityIncrement,
        handleQuantityDecrement,
        clearCart,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
}
