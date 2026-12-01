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
              Confirmá el pedido para que el backend valide y descuente el stock.
            </p>
          </div>
        </div>

        <Cart />
      </div>
    </Layout>
  );
};

export default CarritoPage;
