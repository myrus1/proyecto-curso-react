import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import { useUser } from '../context/UserContext';

const UsuarioPage = () => {
  const { userId, setUserId } = useUser();
  const [valor, setValor] = useState(String(userId));
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setMensaje(null);
    setError(null);

    if (setUserId(valor)) {
      setMensaje(`Listo. Ahora estás viendo la cuenta del cliente #${Number(valor)}.`);
    } else {
      setError('Ingresá un número de cliente válido (mayor a cero).');
    }
  };

  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Mi cuenta</h1>
            <p className="page-subtitle">
              Consultá tus compras y seguí el estado de cada pedido.
            </p>
          </div>
        </div>

        <div className="form-card" style={{ maxWidth: '520px' }}>
          <p className="muted" style={{ marginBottom: '1rem' }}>
            Cliente actual: <strong>#{userId}</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="user-id">Número de cliente</label>
              <input
                id="user-id"
                className="input"
                type="number"
                min="1"
                step="1"
                value={valor}
                onChange={(event) => setValor(event.target.value)}
                required
              />
            </div>

            {mensaje && (
              <p className="alert alert--success" role="status" style={{ marginTop: '1rem' }}>
                {mensaje}
              </p>
            )}

            {error && (
              <p className="alert alert--error" role="alert" style={{ marginTop: '1rem' }}>
                {error}
              </p>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => navigate('/pedidos')}
              >
                Ver mis pedidos
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default UsuarioPage;
