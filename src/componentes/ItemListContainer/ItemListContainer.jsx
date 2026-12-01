import { useEffect, useMemo, useState } from 'react';
import ItemList from '../ItemList/ItemList';
import { getProducts } from '../../api/api';
import { getFriendlyError } from '../../utils/errors';

const ItemListContainer = ({ categoriaInicial = '' }) => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState(categoriaInicial);

  useEffect(() => {
    let activo = true;

    const fetchProductos = async () => {
      try {
        const data = await getProducts();
        if (activo) {
          setProductos(data);
        }
      } catch (err) {
        if (activo) {
          setError(getFriendlyError(err, 'No pudimos cargar los productos.'));
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    fetchProductos();
    return () => {
      activo = false;
    };
  }, []);

  const categorias = useMemo(
    () => [...new Set(productos.map((p) => p.categoria))].sort(),
    [productos]
  );

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return productos.filter((producto) => {
      const coincideTexto =
        !texto ||
        producto.nombre.toLowerCase().includes(texto) ||
        String(producto.id) === texto;
      const coincideCategoria = !categoria || producto.categoria === categoria;

      return coincideTexto && coincideCategoria;
    });
  }, [productos, busqueda, categoria]);

  if (cargando) {
    return <p className="loading">Cargando productos…</p>;
  }

  if (error) {
    return (
      <div className="alert alert--error" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="toolbar">
        <div className="field">
          <label htmlFor="busqueda-producto">Buscar por nombre o número</label>
          <input
            id="busqueda-producto"
            className="input"
            type="search"
            placeholder="Ej.: Notebook Pro o 3"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="filtro-categoria">Categoría</label>
          <select
            id="filtro-categoria"
            className="select"
            value={categoria}
            onChange={(event) => setCategoria(event.target.value)}
          >
            <option value="">Todas las categorías</option>
            {categorias.map((nombre) => (
              <option key={nombre} value={nombre}>
                {nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="muted" aria-live="polite">
        {filtrados.length} producto(s) encontrado(s)
      </p>

      {filtrados.length === 0 ? (
        <div className="empty-state" style={{ marginTop: '1rem' }}>
          <h2>Sin resultados</h2>
          <p>Probá con otro nombre, número o categoría.</p>
        </div>
      ) : (
        <ItemList productos={filtrados} />
      )}
    </div>
  );
};

export default ItemListContainer;
