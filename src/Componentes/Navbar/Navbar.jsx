import { CartWidget } from "../CartWidget/CartWidget";
import { Custombutton } from "../Custombutton/Custombutton";
import logo from "../../assets/logosilea.png";

export const Navbar = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <img src={logo} alt="Logo de Silea" style={{ height: "50px" }} />

      <nav>
        <ul style={{ listStyle: "none", display: "flex", gap: "20px" }}>
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Productos</a></li>
          <li><a href="#">Nosotros</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </nav>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <CartWidget />
        <Custombutton texto="Comprar" unaFuncion={() => alert("Gracias por tu compra")} />
      </div>
    </div>
  );
};
