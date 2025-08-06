import CartWidget from "../CartWidget/CartWidget";
import Custombutton from "../Custombutton/Custombutton";
import logo from "../../assets/logosilea.png";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <Link to="/">
          <img src={logo} alt="Logo de Silea" />
        </Link>
      </div>
      <nav className="navbar-menu-wrap">
        <ul className="navbar-menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/category/Hidratación">Hidratación</Link></li>
          <li><Link to="/category/Tratamiento">Tratamiento</Link></li>
          <li><Link to="/category/Reparación">Reparación</Link></li>
          <li><Link to="/category/Accesorios">Accesorios</Link></li>
        </ul>
      </nav>
      <div className="navbar-actions">
        <Link to="/carrito">
          <CartWidget />
        </Link>
        <Custombutton texto="Comprar" unaFuncion={() => alert("Gracias por tu compra")} />
      </div>
    </header>
  );
};

export default Navbar;

