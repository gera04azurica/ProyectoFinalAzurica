import { Link } from "react-router-dom";
import "./Pagina404.css";

const Pagina404 = () => {
  return (
    <main className="notfound-container" role="main" aria-labelledby="titulo-404">
      <h1 id="titulo-404" className="notfound-titulo">404</h1>
      <p className="notfound-texto">
        La página que buscás no existe o fue movida.
      </p>
      <Link to="/" className="notfound-link">
        Volver al inicio
      </Link>
    </main>
  );
};

export default Pagina404;

