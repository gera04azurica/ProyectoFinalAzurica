import { useContext, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const Counter = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const stock = useMemo(
    () => Number(product?.stock ?? 99),
    [product?.stock]
  );

  const [cantidad, setCantidad] = useState(1);
  const [added, setAdded] = useState(false);

  const sumar = () => {
    if (cantidad < stock) setCantidad((c) => c + 1);
  };

  const restar = () => {
    if (cantidad > 1) setCantidad((c) => c - 1);
  };

  const agregarAlCarrito = () => {
    if (stock <= 0) return;

    const item = {
      id: product.id,
      name: product.nombre ?? product.name,
      price: Number(product.precio ?? product.price ?? 0),
      cantidad,
    };

    addToCart(item);
    setAdded(true); // Ocultamos el contador y mostramos opciones de navegación
  };

  // Estados especiales
  if (stock <= 0) {
    return (
      <div className="counter">
        <p className="idc-sinstock">Producto sin stock</p>
        <Link to="/" className="idc-btn idc-btn-secondary">Volver</Link>
      </div>
    );
  }

  // Vista luego de agregar
  if (added) {
    return (
      <div className="counter counter-added">
        <p className="idc-confirm">Producto agregado al carrito ✔</p>
        <div className="idc-actions">
          <Link to="/cart" className="idc-btn">Ir al carrito</Link>
          <Link to="/" className="idc-btn idc-btn-secondary">Seguir comprando</Link>
        </div>
      </div>
    );
  }

  // Vista por defecto (selector de cantidad)
  return (
    <div className="counter">
      <div className="counter-controls" role="group" aria-label="Selector de cantidad">
        <button
          type="button"
          onClick={restar}
          disabled={cantidad <= 1}
          aria-label="Disminuir cantidad"
        >
          −
        </button>

        <span aria-live="polite" aria-atomic="true">{cantidad}</span>

        <button
          type="button"
          onClick={sumar}
          disabled={cantidad >= stock}
          aria-label="Aumentar cantidad"
        >
          +
        </button>
      </div>

      <button
        className="idc-btn"
        onClick={agregarAlCarrito}
        disabled={stock === 0}
      >
        Agregar al carrito
      </button>

      <small className="idc-stock-hint">
        Stock disponible: {stock - cantidad >= 0 ? stock - cantidad : 0}
      </small>
    </div>
  );
};

export default Counter;
