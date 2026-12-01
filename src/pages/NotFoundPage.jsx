import { Link } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';

const NotFoundPage = () => {
  return (
    <Layout>
      <div className="container page">
        <div className="empty-state">
          <h1>Página no encontrada</h1>
          <p>La dirección que abriste no existe o fue movida.</p>
          <Link to="/" className="btn btn--primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFoundPage;
