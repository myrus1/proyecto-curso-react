import { useParams } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import ItemDetailContainer from '../componentes/ItemDetailContainer/ItemDetailContainer';

const ProductoDetallePage = () => {
  const { id } = useParams();

  return (
    <Layout>
      <div className="container page">
        <ItemDetailContainer id={id} />
      </div>
    </Layout>
  );
};

export default ProductoDetallePage;
