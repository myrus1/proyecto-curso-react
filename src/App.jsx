import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductosPage from './pages/ProductosPage';
import ProductoDetallePage from './pages/ProductoDetallePage';
import CarritoPage from './pages/CarritoPage';
import CategoriasPage from './pages/CategoriasPage';
import PedidosPage from './pages/PedidosPage';
import AdminPage from './pages/AdminPage';
import UsuarioPage from './pages/UsuarioPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/productos" element={<ProductosPage />} />
      <Route path="/producto/:id" element={<ProductoDetallePage />} />
      <Route path="/categorias" element={<CategoriasPage />} />
      <Route path="/carrito" element={<CarritoPage />} />
      <Route path="/pedidos" element={<PedidosPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/usuario" element={<UsuarioPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
