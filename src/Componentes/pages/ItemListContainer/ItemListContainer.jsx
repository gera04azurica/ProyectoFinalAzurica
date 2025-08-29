import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import ProductCart from "../../productCart/ProductCart";
import "./ItemListContainer.css";

const ItemListContainer = () => {
  const { nombre } = useParams(); // categoría en la URL
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | empty | error

  useEffect(() => {
    let active = true;

    const fetchProducts = async () => {
      try {
        setStatus("loading");

        const productosCollection = collection(db, "products");
        const q = nombre
          ? query(productosCollection, where("categoria", "==", nombre))
          : productosCollection;

        const snap = await getDocs(q);
        if (!active) return;

        const productos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setItems(productos);
        setStatus(productos.length ? "ready" : "empty");
      } catch (e) {
        console.error("Error obteniendo productos:", e);
        if (active) setStatus("error");
      }
    };

    fetchProducts();
    return () => {
      active = false;
    };
  }, [nombre]);

  if (status === "loading") return <div className="ilc-loading">Cargando productos…</div>;
  if (status === "error") return <div className="ilc-error">No se pudieron cargar los productos.</div>;
  if (status === "empty")
    return (
      <div className="ilc-empty">
        <h1>Mis productos {nombre ? `- ${nombre}` : ""}</h1>
        <p>No hay productos para mostrar.</p>
      </div>
    );

  return (
    <section className="ilc-wrapper">
      <h1>Mis productos {nombre ? `- ${nombre}` : ""}</h1>

      <div className="ilc-listado">
        {items.map((product) => (
          <ProductCart key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ItemListContainer;



