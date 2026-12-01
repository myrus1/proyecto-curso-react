import { useSearchParams } from 'react-router-dom';
import Layout from '../componentes/layout/Layout';
import ItemListContainer from '../componentes/ItemListContainer/ItemListContainer';

const ProductosPage = () => {
  const [searchParams] = useSearchParams();
  const categoria = searchParams.get('categoria') ?? '';

  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Productos</h1>
            <p className="page-subtitle">
              Catálogo conectado a <code>/api/productos</code>. Buscá por nombre
              o ID y filtrá por categoría.
            </p>
          </div>
        </div>

        <ItemListContainer key={categoria} categoriaInicial={categoria} />
      </div>
    </Layout>
  );
};

export default ProductosPage;
