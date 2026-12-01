import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import { getProducts } from '../api/api';

const CategoriasPage = () => {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    getProducts()
      .then((productos) => {
        if (!activo) {
          return;
        }
        const agrupadas = productos.reduce((acc, producto) => {
          const actual = acc[producto.categoria] ?? { cantidad: 0, stock: 0 };
          acc[producto.categoria] = {
            cantidad: actual.cantidad + 1,
            stock: actual.stock + producto.stock,
          };
          return acc;
        }, {});

        setCategorias(
          Object.entries(agrupadas)
            .map(([nombre, datos]) => ({ nombre, ...datos }))
            .sort((a, b) => a.nombre.localeCompare(b.nombre))
        );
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
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Categorías</h1>
            <p className="page-subtitle">
              Se calculan a partir de los productos cargados en la API. Elegí una
              para ver el catálogo filtrado.
            </p>
          </div>
        </div>

        {cargando && <p className="loading">Cargando categorías…</p>}

        {error && (
          <div className="alert alert--error" role="alert">
            No se pudieron cargar las categorías: {error}
          </div>
        )}

        {!cargando && !error && categorias.length === 0 && (
          <div className="empty-state">
            <h2>Todavía no hay categorías</h2>
            <p>Creá un producto desde la administración para empezar.</p>
            <Link to="/admin" className="btn btn--primary">
              Ir a administración
            </Link>
          </div>
        )}

        <div className="menu-grid">
          {categorias.map((categoria) => (
            <Link
              key={categoria.nombre}
              to={`/productos?categoria=${encodeURIComponent(categoria.nombre)}`}
              className="menu-card"
            >
              <span className="menu-card-title">{categoria.nombre}</span>
              <span className="menu-card-text">
                {categoria.cantidad} producto(s) · {categoria.stock} unidades en stock
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriasPage;
