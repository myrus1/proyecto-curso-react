import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import ItemList from '../componentes/ItemList/ItemList';
import { getProducts } from '../api/api';
import { getFriendlyError } from '../utils/errors';

const Home = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    getProducts()
      .then((data) => {
        if (activo) {
          // Los últimos productos cargados son los de id más alto.
          setProductos([...data].sort((a, b) => b.id - a.id).slice(0, 4));
        }
      })
      .catch((err) => {
        if (activo) {
          setError(getFriendlyError(err, 'No pudimos cargar los últimos productos.'));
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">TalentoShop · Tecnología</p>
            <h1 className="hero-title">Stock real, pedidos claros.</h1>
            <p className="hero-text">
              Tecnología con disponibilidad actualizada y seguimiento de cada
              compra. Elegí tus productos, confirmá el pedido y seguí su estado
              desde tu cuenta.
            </p>
            <div className="hero-actions">
              <Link to="/productos" className="btn btn--primary">
                Ver catálogo completo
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
              <h2 className="section-title">Últimos productos</h2>
              <p className="section-subtitle">
                Las últimas incorporaciones al catálogo.
              </p>
            </div>
            <Link to="/productos" className="link">
              Ver todos
            </Link>
          </div>

          {cargando && <p className="loading">Cargando productos…</p>}

          {error && (
            <div className="alert alert--error" role="alert">
              {error}
            </div>
          )}

          {!cargando && !error && productos.length === 0 && (
            <div className="empty-state">
              <h2>Todavía no hay productos</h2>
              <p>Volvé pronto, estamos preparando el catálogo.</p>
            </div>
          )}

          {!cargando && !error && productos.length > 0 && (
            <ItemList productos={productos} />
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Home;
