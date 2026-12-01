import { createContext, useEffect, useState } from 'react';

export const CartContext = createContext();

const STORAGE_KEY = 'techlab-cart';

const readCart = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  }, [carrito]);

  const addToCart = (producto, cantidad) => {
    setCarrito((prevCarrito) => {
      const cantidadValida = Math.max(1, Number(cantidad) || 1);
      const existente = prevCarrito.find((item) => item.id === producto.id);

      if (existente) {
        const nuevaCantidad = Math.min(
          existente.cantidad + cantidadValida,
          producto.stock
        );
        return prevCarrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: nuevaCantidad } : item
        );
      }

      return [
        ...prevCarrito,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          stock: producto.stock,
          imagen: producto.imagen,
          cantidad: Math.min(cantidadValida, producto.stock),
        },
      ];
    });
  };

  const updateQuantity = (id, cantidad) => {
    setCarrito((prevCarrito) =>
      prevCarrito.map((item) => {
        if (item.id !== id) {
          return item;
        }
        const nuevaCantidad = Math.min(
          Math.max(1, Number(cantidad) || 1),
          item.stock
        );
        return { ...item, cantidad: nuevaCantidad };
      })
    );
  };

  const removeFromCart = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCarrito([]);
  };

  const getTotalItems = () =>
    carrito.reduce((total, item) => total + item.cantidad, 0);

  const getTotalPrice = () =>
    carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);

  const value = {
    carrito,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalItems,
    getTotalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
