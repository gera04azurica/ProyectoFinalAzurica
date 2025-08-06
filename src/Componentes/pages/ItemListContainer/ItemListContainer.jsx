import { useEffect, useState } from "react";
import productsMock from "../../../productsMock"; 
import { useParams, Link } from "react-router-dom";
import "./ItemListContainer.css";

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const { nombre } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (nombre) {
          resolve(productsMock.filter((producto) => producto.categoria === nombre));
        } else {
          resolve(productsMock);
        }
      }, 800);
    });

    getProducts.then((res) => setItems(res));
  }, [nombre]);

  return (
    <div>
      <h1>Mis productos {nombre ? `- ${nombre}` : ""}</h1>
      <div className="ilc-listado">
        {items.length === 0 && <p>No hay productos para mostrar.</p>}
        {items.map((product) => (
          <div key={product.id} className="ilc-card">
            <img src={product.imagen} alt={product.nombre} className="ilc-img" />
            <h3>{product.nombre}</h3>
            <p className="ilc-precio">${product.precio}</p>
            <p className="ilc-desc">{product.descripcion}</p>
            <p className="ilc-contenido">{product.contenido}</p>
            <Link to={`/detalle/${product.id}`} className="ilc-link">
              Ver detalle
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemListContainer;
