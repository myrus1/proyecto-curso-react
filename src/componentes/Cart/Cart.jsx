import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import styles from './Cart.module.css';

const Cart = () => {
  const { carrito, removeFromCart, clearCart, getTotalPrice } = useContext(CartContext);

  if (carrito.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Tu carrito está vacío</h2>
        <p>Parece que aún no has agregado productos a tu carrito.</p>
        <Link to="/productos" className={styles.linkButton}>
          Ir a productos
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    alert('¡Gracias por tu compra! (Simulación de checkout)');
    clearCart();
  };

  return (
    <div className={styles.cartContainer}>
      <h2 className={styles.title}>Tu Carrito</h2>
      
      <div className={styles.cartList}>
        {carrito.map((item) => (
          <div key={item.id} className={styles.cartItem}>
            <img src={item.imagen} alt={item.nombre} className={styles.itemImage} />
            <div className={styles.itemInfo}>
              <h3>{item.nombre}</h3>
              <p>Precio unitario: ${item.precio.toLocaleString()}</p>
              <p>Cantidad: {item.cantidad}</p>
              <p className={styles.subtotal}>Subtotal: ${(item.precio * item.cantidad).toLocaleString()}</p>
            </div>
            <button 
              className={styles.removeBtn}
              onClick={() => removeFromCart(item.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div className={styles.cartSummary}>
        <h3>Total: ${getTotalPrice().toLocaleString()}</h3>
        <div className={styles.summaryActions}>
          <button onClick={clearCart} className={styles.clearBtn}>
            Vaciar carrito
          </button>
          <button onClick={handleCheckout} className={styles.checkoutBtn}>
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
