import { Link } from "react-router-dom";

const ProductCart = ({ product }) => {
  if (!product) return null;

  const { id, nombre, precio, descripcion, imageUrl, imagen } = product;
  const img = imageUrl || imagen || "";
  const formatPrice = (n) =>
    new Intl.NumberFormat("es-UY", { style: "currency", currency: "UYU" })
      .format(Number(n || 0));

  return (
    <article className="product-card">
      {img && <img src={img} alt={nombre} className="product-card__img" />}

      <h3 className="product-card__title">{nombre}</h3>

      {descripcion && <p className="product-card__desc">{descripcion}</p>}

      <p className="product-card__price">{formatPrice(precio)}</p>

      <Link to={`/detalle/${id}`} className="product-card__link">
        Ver detalle
      </Link>
    </article>
  );
};

export default ProductCart;

