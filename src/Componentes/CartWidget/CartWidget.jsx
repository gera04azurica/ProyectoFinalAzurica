import { useContext, useMemo } from "react";
import { CartContext } from "../../context/CartContext";
import cartIcon from "../../assets/carrito.png";
import "./CartWidget.css";

const CartWidget = () => {
  const { cart, getTotalQuantity } = useContext(CartContext);

  // Fallback por si no existiera getTotalQuantity en el contexto
  const totalQty = useMemo(() => {
    if (typeof getTotalQuantity === "function") return getTotalQuantity();
    return Array.isArray(cart)
      ? cart.reduce((acc, el) => acc + Number(el?.cantidad || 0), 0)
      : 0;
  }, [cart, getTotalQuantity]);

  return (
    <div className="cart-widget">
      <img
        src={cartIcon}
        alt="Carrito de compras"
        className="cart-widget-icon"
        aria-hidden="true"
      />
      {totalQty > 0 && (
        <span className="cart-widget-badge" aria-label={`Cantidad en carrito: ${totalQty}`}>
          {totalQty}
        </span>
      )}
    </div>
  );
};

export default CartWidget;
