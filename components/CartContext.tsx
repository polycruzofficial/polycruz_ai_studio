import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { useActiveAccount } from "thirdweb/react";

interface CartItem {
  contract: string;
  tokenId: string;
  name: string;
  image: string;
  price: number;
  collection: string;
  quantity: number;
  selected: boolean;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (contract: string, tokenId: string) => void;
  updateCartItem: (contract: string, tokenId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CustomCartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const activeAccount = useActiveAccount();

  useEffect(() => {
    if (activeAccount?.address) {
      const savedCart = localStorage.getItem(`cart_${activeAccount.address}`);
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    }
  }, [activeAccount?.address]);

  useEffect(() => {
    if (activeAccount?.address) {
      localStorage.setItem(`cart_${activeAccount.address}`, JSON.stringify(cartItems));
    }
  }, [cartItems, activeAccount?.address]);

  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItem) => cartItem.contract === item.contract && cartItem.tokenId === item.tokenId
      );
      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.contract === item.contract && cartItem.tokenId === item.tokenId
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { ...item, quantity: 1, selected: true }];
    });
  }, []);

  const removeFromCart = useCallback((contract: string, tokenId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.contract === contract && item.tokenId === tokenId))
    );
  }, []);

  const updateCartItem = useCallback((contract: string, tokenId: string, updates: Partial<CartItem>) => {
    setCartItems((prevItems) =>
      prevItems.map(item =>
        item.contract === contract && item.tokenId === tokenId
          ? { ...item, ...updates }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateCartItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCustomCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCustomCart must be used within a CustomCartProvider');
  }
  return context;
};