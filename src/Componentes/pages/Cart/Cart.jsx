import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, resetCart, removeById, getTotalAmount } =
    useContext(CartContext);

  const total = getTotalAmount();

  if (!cart || cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Tu carrito está vacío</h1>
        <Link to="/" className="btn">
          Seguir comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Carrito de compras</h1>

      {cart.map((producto) => (
        <div key={producto.id} className="cart-item">
          <h2>{producto.name}</h2>
          <p>Precio: ${producto.price}</p>
          <p>Cantidad: {producto.cantidad}</p>
          <button onClick={() => removeById(producto.id)}>Eliminar</button>
        </div>
      ))}

      <h3>Total: ${total}</h3>

      <div className="cart-actions">
        <button onClick={resetCart}>Vaciar carrito</button>
        <Link to="/checkout" className="btn btn-primary">
          Finalizar compra
        </Link>
      </div>
    </div>
  );
};

export default Cart;
