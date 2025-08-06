import cartIcon from "../../assets/carrito.png";
import "./CartWidget.css";

const CartWidget = () => {
  return (
    <img
      src={cartIcon}
      alt="Carrito de compras"
      className="cart-widget-icon"
    />
  );
};

export default CartWidget;
