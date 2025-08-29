import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-main" role="contentinfo">
      <div className="footer-content">
        <h3 className="footer-title">Silea Beauty Store</h3>
        <p className="footer-direccion">
          18 de Julio 1944, Fray Bentos, Uruguay
        </p>
      </div>

      <p className="footer-copy">
        © <time>{new Date().getFullYear()}</time> Silea. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;

