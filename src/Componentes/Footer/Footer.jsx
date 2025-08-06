import Custombutton from "../Custombutton/Custombutton";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-main">
      <div className="footer-content">
        <h3>Silea Beauty Store</h3>
        <p className="footer-direccion">18 de Julio 1944, Fray Bentos, Uruguay</p>
        <Custombutton texto="Dirección" unaFuncion={() => alert("18 de Julio 1944")} />
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Silea. Todos los derechos reservados.</p>
    </footer>
  );
};

export default Footer;
