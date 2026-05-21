import Layout from '../componentes/layout/Layout';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Layout>
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h1 style={{ fontSize: '3rem', color: '#1a2b4a', marginBottom: '1rem' }}>Bienvenido a TalentoShop</h1>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Encuentra los mejores productos tecnológicos con los mejores precios del mercado. ¡Explora nuestro catálogo!
        </p>
        <Link 
          to="/productos" 
          style={{ 
            backgroundColor: '#f5a623', 
            color: 'white', 
            padding: '0.8rem 2rem', 
            borderRadius: '4px', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            transition: 'background-color 0.3s'
          }}
        >
          Ver Productos
        </Link>
      </div>
    </Layout>
  );
};

export default Home;
