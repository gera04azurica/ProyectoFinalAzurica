import { useState, useContext } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebaseConfig.js";        
import { CartContext } from "../../../context/CartContext.jsx"; 
import "./checkout.css";


const Checkout = () => {
  const { cart, getTotalAmount, resetCart } = useContext(CartContext);

  const [user, setUser] = useState({ nombre: "", telefono: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");

  const total = typeof getTotalAmount === "function" ? getTotalAmount() : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart?.length) {
      alert("Tu carrito está vacío.");
      return;
    }
    setLoading(true);

    const order = {
      buyer: user,
      items: cart,
      total,
      createdAt: serverTimestamp(),
    };

    try {
      const ref = await addDoc(collection(db, "orders"), order);
      setOrderId(ref.id);
      resetCart?.();
    } catch (err) {
      console.error(err);
      alert("No se pudo crear la orden. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout-success">
        <h2>¡Gracias por tu compra! 🎉</h2>
        <p>Tu número de pedido es:</p>
        <code className="order-id">{orderId}</code>
        <a className="btn" href="/">Volver al inicio</a>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Finalizar Compra</h2>

      <form onSubmit={handleSubmit} className="checkout-form" noValidate>
        <div className="form-group">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            value={user.nombre}
            onChange={handleChange}
            required
            placeholder="Tu nombre"
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            value={user.telefono}
            onChange={handleChange}
            required
            inputMode="tel"
            placeholder="09x xxx xxx"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={user.email}
            onChange={handleChange}
            required
            placeholder="tu@email.com"
          />
        </div>

        <div className="checkout-resumen">
          <p>Total a pagar: <strong>${total}</strong></p>
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={loading || !cart?.length}
          aria-busy={loading ? "true" : "false"}
        >
          {loading ? "Procesando..." : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
