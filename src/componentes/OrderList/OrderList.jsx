import { ORDER_STATUSES, STATUS_LABELS } from '../../api/api';
import { formatDate, formatPrice, statusClass } from '../../utils/format';

const OrderList = ({ pedidos, onStatusChange, actualizandoId, mostrarCliente = false }) => {
  if (pedidos.length === 0) {
    return null;
  }

  return (
    <div className="order-list">
      {pedidos.map((pedido) => (
        <article key={pedido.id} className="order-card">
          <div className="order-head">
            <div>
              <h2>Pedido #{pedido.id}</h2>
              <div className="order-meta">
                {mostrarCliente && <span>Cliente #{pedido.userId}</span>}
                <span>{formatDate(pedido.fecha)}</span>
              </div>
            </div>

            <div className="order-meta">
              {onStatusChange ? (
                <label className="field" style={{ gap: '0.2rem' }}>
                  <span className="muted" style={{ fontSize: '0.75rem' }}>
                    Estado
                  </span>
                  <select
                    className="status-select"
                    value={pedido.estado}
                    disabled={actualizandoId === pedido.id}
                    onChange={(event) => onStatusChange(pedido.id, event.target.value)}
                  >
                    {ORDER_STATUSES.map((estado) => (
                      <option key={estado} value={estado}>
                        {STATUS_LABELS[estado]}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <span className={`badge badge--${statusClass(pedido.estado)}`}>
                  {STATUS_LABELS[pedido.estado] ?? pedido.estado}
                </span>
              )}
              <strong>{formatPrice(pedido.total)}</strong>
            </div>
          </div>

          <div className="order-items">
            {pedido.items.map((item) => (
              <div key={`${pedido.id}-${item.productId}`} className="order-item">
                <span>
                  {item.nombre} × {item.cantidad}
                </span>
                <span>{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};

export default OrderList;
