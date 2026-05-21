import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import styles from './CartWidget.module.css';

const CartWidget = () => {
  const { getTotalItems } = useContext(CartContext);
  const totalItems = getTotalItems();

  return (
    <Link to="/carrito" className={styles.cartWidget}>
      <span className={styles.icon}>🛒</span>
      {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
    </Link>
  );
};

export default CartWidget;
