import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">TalentoShop</p>
            <p className="footer-text">
              Tecnología con stock real, pedidos en línea y seguimiento de cada
              compra. Un proyecto de e-commerce para el curso de Back-End Java.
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
              <a href="mailto:hola@talentoshop.example">hola@talentoshop.example</a>
              <span>Lunes a viernes, 9 a 18 h</span>
              <span>Buenos Aires, Argentina</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} TalentoShop. Imágenes: Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
