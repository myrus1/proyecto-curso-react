import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import OrderList from '../componentes/OrderList/OrderList';
import { getOrdersByUser } from '../api/api';
import { getFriendlyError } from '../utils/errors';
import { useUser } from '../context/UserContext';

const PedidosPage = () => {
  const { userId } = useUser();
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let activo = true;

    getOrdersByUser(userId)
      .then((data) => {
        if (activo) {
          setPedidos(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(getFriendlyError(err, 'No pudimos cargar tus pedidos.'));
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
  }, [userId, recarga]);

  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Mis pedidos</h1>
            <p className="page-subtitle">
              Consultá el estado y el detalle de tus compras.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setRecarga((valor) => valor + 1)}
          >
            Actualizar
          </button>
        </div>

        {cargando && <p className="loading">Cargando pedidos…</p>}

        {error && (
          <div className="alert alert--error" role="alert">
            {error}
          </div>
        )}

        {!cargando && !error && pedidos.length === 0 && (
          <div className="empty-state">
            <h2>Todavía no tenés pedidos</h2>
            <p>Agregá productos al carrito y confirmá tu primera compra.</p>
            <Link to="/productos" className="btn btn--primary">
              Ver productos
            </Link>
          </div>
        )}

        {!cargando && !error && <OrderList pedidos={pedidos} />}
      </div>
    </Layout>
  );
};

export default PedidosPage;
