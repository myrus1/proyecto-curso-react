import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import { createOrder, FALLBACK_IMAGE, getProducts } from '../../api/api';
import { formatPrice } from '../../utils/format';

const Cart = () => {
  const {
    carrito,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalPrice,
  } = useContext(CartContext);
  const { userId } = useUser();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const [pedido, setPedido] = useState(null);

  if (pedido) {
    return (
      <div className="empty-state">
        <h2>Pedido #{pedido.id} creado</h2>
        <p>
          Total: {formatPrice(pedido.total)} · Estado: {pedido.estado}
        </p>
        <div className="form-actions" style={{ justifyContent: 'center' }}>
          <Link to="/pedidos" className="btn btn--primary">
            Ver mis pedidos
          </Link>
          <Link to="/productos" className="btn btn--secondary">
            Seguir comprando
          </Link>
        </div>
      </div>
    );
  }

  if (carrito.length === 0) {
    return (
      <div className="empty-state">
        <h2>Tu carrito está vacío</h2>
        {error ? (
          <p className="alert alert--error" role="alert" style={{ marginBottom: '1.25rem' }}>
            {error}
          </p>
        ) : (
          <p>Parece que todavía no agregaste productos.</p>
        )}
        <Link to="/productos" className="btn btn--primary">
          Ir a productos
        </Link>
      </div>
    );
  }

  const handleQuantity = (item, valor) => {
    updateQuantity(item.id, valor);
  };

  const handleCheckout = async () => {
    setEnviando(true);
    setError(null);

    try {
      // El carrito se guarda en localStorage, por lo que puede quedar
      // desactualizado si un producto se eliminó o cambió su stock.
      const productos = await getProducts();
      const catalogo = new Map(productos.map((producto) => [producto.id, producto]));

      const faltantes = carrito.filter((item) => !catalogo.has(item.id));
      if (faltantes.length > 0) {
        faltantes.forEach((item) => removeFromCart(item.id));
        setError(
          `Estos productos ya no están disponibles y se quitaron del carrito: ${faltantes
            .map((item) => item.nombre)
            .join(', ')}. Revisá el carrito y volvé a intentar.`
        );
        return;
      }

      const sinStock = carrito.filter(
        (item) => catalogo.get(item.id).stock < item.cantidad
      );
      if (sinStock.length > 0) {
        sinStock.forEach((item) => {
          const stockActual = catalogo.get(item.id).stock;
          if (stockActual > 0) {
            updateQuantity(item.id, stockActual);
          } else {
            removeFromCart(item.id);
          }
        });
        setError(
          `El stock cambió para: ${sinStock
            .map((item) => item.nombre)
            .join(', ')}. Ajustamos las cantidades; revisá el carrito y volvé a intentar.`
        );
        return;
      }

      const creado = await createOrder(userId, carrito);
      clearCart();
      setPedido(creado);
    } catch (err) {
      setError(
        err.status === 404
          ? 'La API no encontró el recurso para crear el pedido (404). Verificá que el backend esté actualizado y corriendo en el puerto 8080.'
          : err.message
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="cart-layout">
      <div>
        <div className="cart-list">
          {carrito.map((item) => (
            <article key={item.id} className="cart-row">
              <div className="cart-row__media">
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              </div>

              <div className="cart-row__info">
                <h3>{item.nombre}</h3>
                <p>{formatPrice(item.precio)} por unidad</p>
                <p>Stock disponible: {item.stock}</p>
              </div>

              <div className="cart-row__actions">
                <div className="quantity-control">
                  <button
                    type="button"
                    className="quantity-button"
                    onClick={() => handleQuantity(item, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                    aria-label={`Quitar una unidad de ${item.nombre}`}
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.cantidad}</span>
                  <button
                    type="button"
                    className="quantity-button"
                    onClick={() => handleQuantity(item, item.cantidad + 1)}
                    disabled={item.cantidad >= item.stock}
                    aria-label={`Agregar una unidad de ${item.nombre}`}
                  >
                    +
                  </button>
                </div>

                <strong>{formatPrice(item.precio * item.cantidad)}</strong>

                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Quitar
                </button>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="btn btn--ghost btn--sm"
          style={{ marginTop: '1rem' }}
          onClick={clearCart}
        >
          Vaciar carrito
        </button>
      </div>

      <aside className="cart-summary">
        <h2>Resumen del pedido</h2>

        <div className="summary-row">
          <span>Productos</span>
          <span>{carrito.reduce((total, item) => total + item.cantidad, 0)}</span>
        </div>
        <div className="summary-row">
          <span>Usuario</span>
          <span>#{userId}</span>
        </div>

        <div className="summary-total">
          <span>Total</span>
          <strong>{formatPrice(getTotalPrice())}</strong>
        </div>

        {error && (
          <div className="alert alert--error" role="alert" style={{ marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={handleCheckout}
          disabled={enviando}
        >
          {enviando ? 'Confirmando pedido…' : 'Realizar pedido'}
        </button>

        <p className="muted" style={{ marginTop: '0.75rem', fontSize: '0.82rem' }}>
          Al confirmar, el backend valida el stock y lo descuenta automáticamente.
        </p>
      </aside>
    </div>
  );
};

export default Cart;
