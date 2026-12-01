import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import { CartContext } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const menu = [
  {
    to: '/productos',
    titulo: 'Productos',
    texto: 'Explorá el catálogo, buscá por nombre o ID y mirá el detalle.',
  },
  {
    to: '/categorias',
    titulo: 'Categorías',
    texto: 'Computación, celulares, audio y más, agrupados por rubro.',
  },
  {
    to: '/carrito',
    titulo: 'Carrito',
    texto: 'Revisá cantidades y confirmá el pedido con validación de stock.',
  },
  {
    to: '/pedidos',
    titulo: 'Pedidos',
    texto: 'Consultá tu historial con estado, fecha, ítems y total.',
  },
  {
    to: '/admin',
    titulo: 'Administración',
    texto: 'Alta, edición y baja de productos, pedidos y stock bajo.',
  },
  {
    to: '/usuario',
    titulo: 'Usuario',
    texto: 'Cambiá el ID de usuario activo para probar distintos historiales.',
  },
];

const Home = () => {
  const { userId, logout } = useUser();
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleSalir = () => {
    logout();
    clearCart();
    navigate('/');
  };

  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">TalentoShop · Tecnología</p>
            <h1 className="hero-title">Stock real, pedidos claros.</h1>
            <p className="hero-text">
              Catálogo de tecnología conectado a una API REST en Java. Cada
              compra valida el stock, lo descuenta y queda registrada en tu
              historial con su estado.
            </p>
            <p className="hero-fact">Usuario activo: #{userId}</p>
            <div className="hero-actions">
              <Link to="/productos" className="btn btn--primary">
                Ver productos
              </Link>
              <Link to="/pedidos" className="btn btn--secondary">
                Mis pedidos
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80"
              alt="Notebook y accesorios tecnológicos sobre un escritorio"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Menú principal</h2>
              <p className="section-subtitle">
                Las siete opciones del proyecto: catálogo, categorías, carrito,
                pedidos, administración, usuario y salir.
              </p>
            </div>
          </div>

          <div className="menu-grid">
            {menu.map((item) => (
              <Link key={item.to} to={item.to} className="menu-card">
                <span className="menu-card-title">{item.titulo}</span>
                <span className="menu-card-text">{item.texto}</span>
              </Link>
            ))}

            <button
              type="button"
              className="menu-card"
              onClick={handleSalir}
              style={{ textAlign: 'left', cursor: 'pointer' }}
            >
              <span className="menu-card-title">Salir</span>
              <span className="menu-card-text">
                Cerrá la sesión del usuario activo y vaciá el carrito.
              </span>
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
