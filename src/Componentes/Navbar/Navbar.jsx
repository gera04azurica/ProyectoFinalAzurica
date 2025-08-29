import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";
import Custombutton from "../Custombutton/Custombutton";
import logo from "../../assets/logosilea.png";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar" role="banner">
      <div className="navbar-logo">
        <Link to="/" aria-label="Ir al inicio">
          <img src={logo} alt="Silea Beauty Store" />
        </Link>
      </div>

      <nav className="navbar-menu-wrap" aria-label="Navegación principal">
        <ul className="navbar-menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/category/Hidratación">Hidratación</Link></li>
          <li><Link to="/category/Tratamiento">Tratamiento</Link></li>
          <li><Link to="/category/Reparación">Reparación</Link></li>
          <li><Link to="/category/Accesorios">Accesorios</Link></li>
        </ul>
      </nav>

      <div className="navbar-actions">
        <Link to="/cart" aria-label="Ver carrito">
          <CartWidget />
        </Link>

        <Custombutton
          texto="Comprar"
          onClick={() => alert("Gracias por tu compra")}
          className="navbar-cta"
        />
      </div>
    </header>
  );
};

export default Navbar;


