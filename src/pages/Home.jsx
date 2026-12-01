import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import ItemList from '../componentes/ItemList/ItemList';
import { getProducts } from '../api/api';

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
          setError(err.message);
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
              Catálogo de tecnología conectado a una API REST en Java. Cada
              compra valida el stock, lo descuenta y queda registrada en tu
              historial con su estado.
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
              No se pudieron cargar los últimos productos: {error}
            </div>
          )}

          {!cargando && !error && productos.length === 0 && (
            <div className="empty-state">
              <h2>Todavía no hay productos</h2>
              <p>Agregá el primero desde la administración.</p>
              <Link to="/admin" className="btn btn--primary">
                Ir a administración
              </Link>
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
