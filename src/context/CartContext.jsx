// src/context/CartContext.jsx
import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartContextProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Agrega producto; si ya existe, suma cantidades
  const addToCart = (producto) => {
    setCart((prev) => {
      const i = prev.findIndex((p) => p.id === producto.id);
      if (i >= 0) {
        const copia = [...prev];
        const cantidadNueva =
          (copia[i].cantidad || 1) + (producto.cantidad || 1);
        copia[i] = { ...copia[i], cantidad: cantidadNueva };
        return copia;
      }
      return [...prev, { ...producto, cantidad: producto.cantidad || 1 }];
    });
  };

  const removeById = (id) => setCart((prev) => prev.filter((el) => el.id !== id));

  const resetCart = () => setCart([]);

  const getTotalAmount = () =>
    cart.reduce((acc, el) => acc + Number(el.price || 0) * Number(el.cantidad || 1), 0);

  const getTotalQuantity = () =>
    cart.reduce((acc, el) => acc + Number(el.cantidad || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeById,
        resetCart,
        getTotalAmount,
        getTotalQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


