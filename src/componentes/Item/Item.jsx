import { Link } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../api/api';
import { formatPrice } from '../../utils/format';

const Item = ({ producto }) => {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{producto.categoria}</p>
        <h3 className="product-card__title">{producto.nombre}</h3>
        <p className="product-card__price">{formatPrice(producto.precio)}</p>
        <p className="product-card__stock">
          {producto.stock > 0
            ? `Stock disponible: ${producto.stock}`
            : 'Sin stock'}
        </p>
        <div className="product-card__actions">
          <Link to={`/producto/${producto.id}`} className="btn btn--secondary btn--block">
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
};

export default Item;
