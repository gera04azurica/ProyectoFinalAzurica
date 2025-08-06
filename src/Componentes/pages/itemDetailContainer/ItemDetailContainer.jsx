import { useEffect, useState } from "react";
import productsMock from "../../../productsMock"; 
import { useParams } from "react-router-dom";
import "./ItemDetailContainer.css";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Simulación de promesa con delay
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(productsMock.find((producto) => String(producto.id) === id));
      }, 600);
    });

    getProduct.then((res) => setProduct(res));
  }, [id]);

  if (!product) {
    return <div className="idc-cargando">Cargando detalle...</div>;
  }

  return (
    <div className="idc-detalle-container">
      <div className="idc-card">
        <img src={product.imagen} alt={product.nombre} className="idc-img" />
        <h2 className="idc-nombre">{product.nombre}</h2>
        <p className="idc-precio">${product.precio}</p>
        <p className="idc-desc">{product.descripcion}</p>
        <p className="idc-contenido">{product.contenido}</p>
        <button className="idc-btn">Agregar al carrito</button>
      </div>
    </div>
  );
};

export default ItemDetailContainer;
