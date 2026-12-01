import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">TalentoShop</p>
            <p className="footer-text">
              Tecnología con disponibilidad actualizada, pedidos en línea y
              seguimiento de cada compra.
            </p>
          </div>

          <div>
            <p className="footer-title">Tienda</p>
            <div className="footer-links">
              <Link to="/productos">Productos</Link>
              <Link to="/categorias">Categorías</Link>
              <Link to="/carrito">Carrito</Link>
              <Link to="/pedidos">Mis pedidos</Link>
            </div>
          </div>

          <div>
            <p className="footer-title">Contacto</p>
            <div className="footer-links">
              <a href="mailto:contacto@talentoshop.com">contacto@talentoshop.com</a>
              <span>Lunes a viernes, 9 a 18 h</span>
              <span>Buenos Aires, Argentina</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TalentoShop. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
