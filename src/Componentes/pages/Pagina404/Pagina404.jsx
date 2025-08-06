import { Link } from "react-router-dom";
import "./Pagina404.css";

const Pagina404 = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfound-titulo">404</h1>
      <p className="notfound-texto">
        Perdón, la página que buscás no existe.<br />
        <Link to="/" className="notfound-link">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
};

export default Pagina404;
