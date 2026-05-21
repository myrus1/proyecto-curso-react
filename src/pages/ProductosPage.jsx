import Layout from '../componentes/layout/Layout';
import ItemListContainer from '../componentes/ItemListContainer/ItemListContainer';

const ProductosPage = () => {
  return (
    <Layout>
      <ItemListContainer Mensaje="Nuestros Productos" />
    </Layout>
  );
};

export default ProductosPage;
