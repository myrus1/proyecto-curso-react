import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemDetail from '../ItemDetail/ItemDetail';
import { getProductById } from '../../api/api';
import { getFriendlyError } from '../../utils/errors';

const ItemDetailContainer = ({ id }) => {
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    const fetchProducto = async () => {
      try {
        const data = await getProductById(id);
        if (activo) {
          setProducto(data);
        }
      } catch (err) {
        if (activo) {
          setError(
            err.status === 404
              ? 'El producto solicitado no existe.'
              : getFriendlyError(err, 'No pudimos cargar el producto.')
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    fetchProducto();
    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return <p className="loading">Cargando producto…</p>;
  }

  if (error) {
    return (
      <div className="empty-state" role="alert">
        <h2>Producto no disponible</h2>
        <p>{error}</p>
        <Link to="/productos" className="btn btn--primary">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return <ItemDetail producto={producto} />;
};

export default ItemDetailContainer;
