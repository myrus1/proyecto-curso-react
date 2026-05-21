import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductosPage from './pages/ProductosPage';
import ProductoDetallePage from './pages/ProductoDetallePage';
import CarritoPage from './pages/CarritoPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/productos" element={<ProductosPage />} />
      <Route path="/producto/:id" element={<ProductoDetallePage />} />
      <Route path="/carrito" element={<CarritoPage />} />
    </Routes>
  );
}

export default App;
