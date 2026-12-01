import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import { useUser } from '../context/UserContext';

const UsuarioPage = () => {
  const { userId, setUserId } = useUser();
  const [valor, setValor] = useState(String(userId));
  const [mensaje, setMensaje] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (setUserId(valor)) {
      setMensaje(`Usuario activo actualizado a #${Number(valor)}.`);
    } else {
      setMensaje('Ingresá un ID de usuario entero mayor a cero.');
    }
  };

  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Usuario</h1>
            <p className="page-subtitle">
              El backend identifica al usuario solo por su ID. Elegí uno para
              consultar su historial de pedidos y crear compras a su nombre.
            </p>
          </div>
        </div>

        <div className="form-card" style={{ maxWidth: '520px' }}>
          <p className="muted" style={{ marginBottom: '1rem' }}>
            Usuario activo: <strong>#{userId}</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="user-id">ID de usuario</label>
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

            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                Guardar usuario
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => navigate('/pedidos')}
              >
                Ver sus pedidos
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default UsuarioPage;
