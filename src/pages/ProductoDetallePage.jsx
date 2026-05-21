import { useParams } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import ItemDetailContainer from '../componentes/ItemDetailContainer/ItemDetailContainer';

const ProductoDetallePage = () => {
  const { id } = useParams();

  return (
    <Layout>
      <ItemDetailContainer id={id} />
    </Layout>
  );
};

export default ProductoDetallePage;
