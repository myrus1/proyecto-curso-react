import Layout from '../componentes/layout/Layout';
import Cart from '../componentes/Cart/Cart';

const CarritoPage = () => {
  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Carrito</h1>
            <p className="page-subtitle">
              Revisá tus productos y confirmá el pedido cuando estés listo.
            </p>
          </div>
        </div>

        <Cart />
      </div>
    </Layout>
  );
};

export default CarritoPage;
