import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import styles from './ItemDetail.module.css';

const ItemDetail = ({ producto }) => {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const { addToCart } = useContext(CartContext);

  const handleRestar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const handleSumar = () => {
    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }
  };

  const handleAgregar = () => {
    addToCart(producto, cantidad);
    setAgregado(true);
  };

  return (
    <div className={styles.detailContainer}>
      <div className={styles.imageContainer}>
        <img src={producto.imagen} alt={producto.nombre} className={styles.image} />
      </div>
      <div className={styles.infoContainer}>
        <h2 className={styles.title}>{producto.nombre}</h2>
        <p className={styles.category}>Categoría: {producto.categoria}</p>
        <p className={styles.description}>{producto.descripcion}</p>
        <p className={styles.price}>${producto.precio.toLocaleString()}</p>
        <p className={styles.stock}>Stock disponible: {producto.stock}</p>
        
        {!agregado ? (
          <div className={styles.actions}>
            <div className={styles.counter}>
              <button onClick={handleRestar} className={styles.counterBtn}>-</button>
              <span className={styles.quantity}>{cantidad}</span>
              <button onClick={handleSumar} className={styles.counterBtn}>+</button>
            </div>
            <button onClick={handleAgregar} className={styles.addBtn}>
              Agregar al carrito
            </button>
          </div>
        ) : (
          <div className={styles.postAddActions}>
            <p className={styles.successMessage}>¡Producto agregado al carrito!</p>
            <div className={styles.links}>
              <Link to="/productos" className={styles.linkSecondary}>Seguir comprando</Link>
              <Link to="/carrito" className={styles.linkPrimary}>Ver carrito</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;
