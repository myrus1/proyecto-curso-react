import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { FALLBACK_IMAGE } from '../../api/api';
import { formatPrice } from '../../utils/format';

const ItemDetail = ({ producto }) => {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const { addToCart } = useContext(CartContext);

  const sinStock = producto.stock <= 0;

  const handleRestar = () => {
    setCantidad((valor) => Math.max(1, valor - 1));
  };

  const handleSumar = () => {
    setCantidad((valor) => Math.min(producto.stock, valor + 1));
  };

  const handleAgregar = () => {
    addToCart(producto, cantidad);
    setAgregado(true);
  };

  return (
    <div className="detail">
      <div className="detail__media">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>

      <div>
        <p className="detail__category">{producto.categoria}</p>
        <h1 className="detail__title">{producto.nombre}</h1>
        <p className="detail__description">{producto.descripcion}</p>
        <p className="detail__price">{formatPrice(producto.precio)}</p>
        <p className="detail__stock">
          {sinStock
            ? 'Sin stock disponible'
            : `Stock disponible: ${producto.stock} unidades`}
        </p>

        {!sinStock && (
          <div className="detail__actions">
            <div className="quantity-control">
              <button
                type="button"
                className="quantity-button"
                onClick={handleRestar}
                disabled={cantidad <= 1}
                aria-label="Quitar una unidad"
              >
                −
              </button>
              <span className="quantity-value" aria-live="polite">
                {cantidad}
              </span>
              <button
                type="button"
                className="quantity-button"
                onClick={handleSumar}
                disabled={cantidad >= producto.stock}
                aria-label="Agregar una unidad"
              >
                +
              </button>
            </div>

            <button type="button" className="btn btn--primary" onClick={handleAgregar}>
              Agregar al carrito
            </button>
          </div>
        )}

        {agregado && (
          <div className="alert alert--success" role="status" style={{ marginTop: '1rem' }}>
            Agregaste {cantidad} unidad(es) de {producto.nombre} al carrito.{' '}
            <Link to="/carrito" className="link">
              Ir al carrito
            </Link>
          </div>
        )}

        <p style={{ marginTop: '1.5rem' }}>
          <Link to="/productos" className="link">
            ← Volver al catálogo
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ItemDetail;
