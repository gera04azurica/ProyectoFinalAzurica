import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import Counter from "../../Counter/Counter";
import "./ItemDetailContainer.css";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | notfound | error

  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        setStatus("loading");
        const ref = doc(db, "products", String(id));
        const snap = await getDoc(ref);

        if (!active) return;

        if (snap.exists()) {
          setProduct({ id: snap.id, ...snap.data() });
          setStatus("ready");
        } else {
          setStatus("notfound");
        }
      } catch (e) {
        console.error(e);
        if (active) setStatus("error");
      }
    };

    if (id) fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  if (status === "loading") return <div className="idc-cargando">Cargando detalle...</div>;
  if (status === "error") return <div className="idc-error">No se pudo cargar el producto.</div>;
  if (status === "notfound" || !product)
    return (
      <div className="idc-noencontrado">
        <p>Producto no encontrado.</p>
        <Link className="idc-btn" to="/">Volver</Link>
      </div>
    );

  const { nombre, descripcion, contenido, precio, imageUrl, imagen, stock } = product;
  const img = imageUrl || imagen || "";
  const formatPrice = (n) =>
    new Intl.NumberFormat("es-UY", { style: "currency", currency: "UYU" }).format(Number(n || 0));

  return (
    <div className="idc-detalle-container">
      <article className="idc-card">
        {img && <img src={img} alt={nombre} className="idc-img" />}
        <div className="idc-info">
          <h2 className="idc-nombre">{nombre}</h2>
          <p className="idc-precio">{formatPrice(precio)}</p>
          {descripcion && <p className="idc-desc">{descripcion}</p>}
          {contenido && <p className="idc-contenido">{contenido}</p>}
          <p className="idc-stock">Stock: {typeof stock === "number" ? stock : "—"}</p>

          <Counter product={{ id: product.id, nombre, price: Number(precio), stock }} />
        </div>
      </article>
    </div>
  );
};

export default ItemDetailContainer;


