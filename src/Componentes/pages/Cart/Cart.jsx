import "./Cart.css";

const Cart = () => {
  // Acá podrías recibir productos del carrito como props/context más adelante.
  return (
    <div className="cart-container">
      <h2>Carrito</h2>
      <div className="cart-empty">
        <p>Tu carrito está vacío.</p>
      </div>
    </div>
  );
};

export default Cart;

