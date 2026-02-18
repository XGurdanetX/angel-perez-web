'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Service {
  id: string;
  title: string;
  price: number;
  description?: string;
}

interface CartContextType {
  cart: Service[];
  addToCart: (service: Service) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  total: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Service[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Persistencia en localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('angel-perez-cart');
      if (saved) setCart(JSON.parse(saved));
    } catch { /* ignora errores de parse */ }
  }, []);

  useEffect(() => {
    localStorage.setItem('angel-perez-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (service: Service) => {
    if (!cart.find(s => s.id === service.id)) {
      setCart(prev => [...prev, service]);
      setIsOpen(true); // abre el carrito automáticamente
    }
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(s => s.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total, isOpen, setIsOpen }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
