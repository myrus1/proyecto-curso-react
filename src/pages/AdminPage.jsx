import { useEffect, useState } from 'react';
import Layout from '../componentes/layout/Layout';
import OrderList from '../componentes/OrderList/OrderList';
import {
  createProduct,
  deleteProduct,
  getOrders,
  getProducts,
  STATUS_LABELS,
  updateOrderStatus,
  updateProduct,
} from '../api/api';
import { getFriendlyError } from '../utils/errors';
import { formatPrice } from '../utils/format';

const FORM_VACIO = {
  nombre: '',
  precio: '',
  stock: '',
  categoria: '',
  descripcion: '',
  imagen: '',
};

const STOCK_MINIMO = 5;

const AdminPage = () => {
  const [pestana, setPestana] = useState('productos');
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [actualizandoId, setActualizandoId] = useState(null);
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let activo = true;

    Promise.all([getProducts(), getOrders()])
      .then(([listaProductos, listaPedidos]) => {
        if (activo) {
          setProductos(listaProductos);
          setPedidos(listaPedidos);
          setError(null);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(getFriendlyError(err, 'No pudimos cargar los datos.'));
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [recarga]);

  const cambiarCampo = (event) => {
    const { name, value } = event.target;
    setForm((actual) => ({ ...actual, [name]: value }));
  };

  const limpiarFormulario = () => {
    setForm(FORM_VACIO);
    setEditandoId(null);
  };

  const handleEditar = (producto) => {
    setEditandoId(producto.id);
    setForm({
      nombre: producto.nombre,
      precio: String(producto.precio),
      stock: String(producto.stock),
      categoria: producto.categoria,
      descripcion: producto.descripcion ?? '',
      imagen: producto.imagen ?? '',
    });
    setMensaje(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGuardar = async (event) => {
    event.preventDefault();
    setGuardando(true);
    setError(null);
    setMensaje(null);

    try {
      if (editandoId) {
        await updateProduct(editandoId, form);
        setMensaje('Producto actualizado correctamente.');
      } else {
        await createProduct(form);
        setMensaje('Producto creado correctamente.');
      }
      limpiarFormulario();
      setRecarga((valor) => valor + 1);
    } catch (err) {
      setError(getFriendlyError(err, 'No pudimos guardar el producto.'));
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (producto) => {
    const confirmado = window.confirm(
      `¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmado) {
      return;
    }

    setEliminandoId(producto.id);
    setError(null);
    setMensaje(null);

    try {
      await deleteProduct(producto.id);
      setMensaje('Producto eliminado.');
      setRecarga((valor) => valor + 1);
    } catch (err) {
      setError(
        err.status === 409
          ? 'No se puede eliminar: el producto tiene pedidos asociados.'
          : getFriendlyError(err, 'No pudimos eliminar el producto.')
      );
    } finally {
      setEliminandoId(null);
    }
  };

  const handleEstado = async (id, estado) => {
    setActualizandoId(id);
    setError(null);

    try {
      const actualizado = await updateOrderStatus(id, estado);
      setPedidos((actuales) =>
        actuales.map((pedido) => (pedido.id === id ? actualizado : pedido))
      );
      setMensaje(`Pedido #${id} actualizado a ${STATUS_LABELS[estado] ?? estado}.`);
    } catch (err) {
      setError(getFriendlyError(err, 'No pudimos actualizar el pedido.'));
    } finally {
      setActualizandoId(null);
    }
  };

  const stockBajo = productos
    .filter((producto) => producto.stock <= STOCK_MINIMO)
    .sort((a, b) => a.stock - b.stock);

  return (
    <Layout>
      <div className="container page">
        <div className="page-head">
          <div>
            <h1 className="page-title">Administración</h1>
            <p className="page-subtitle">
              Alta, edición y baja de productos, cambio de estado de pedidos y
              reporte de stock bajo.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setRecarga((valor) => valor + 1)}
          >
            Actualizar datos
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <p className="stat-label">Productos</p>
            <p className="stat-value">{productos.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Pedidos</p>
            <p className="stat-value">{pedidos.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Stock bajo (≤ {STOCK_MINIMO})</p>
            <p className="stat-value">{stockBajo.length}</p>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Secciones de administración">
          {[
            ['productos', 'Productos'],
            ['pedidos', 'Pedidos'],
            ['stock', 'Stock bajo'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={pestana === id}
              className={`tab ${pestana === id ? 'tab--active' : ''}`}
              onClick={() => setPestana(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="alert alert--error" role="alert" style={{ marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        {mensaje && (
          <div className="alert alert--success" role="status" style={{ marginBottom: '1rem' }}>
            {mensaje}
          </div>
        )}

        {pestana === 'productos' && (
          <>
            <form className="form-card" onSubmit={handleGuardar}>
              <h2 style={{ marginBottom: '1rem' }}>
                {editandoId ? `Editar producto #${editandoId}` : 'Nuevo producto'}
              </h2>

              <div className="form-grid">
                <div className="field field--full">
                  <label htmlFor="nombre">Nombre *</label>
                  <input
                    id="nombre"
                    name="nombre"
                    className="input"
                    value={form.nombre}
                    onChange={cambiarCampo}
                    required
                    maxLength="120"
                  />
                </div>

                <div className="field">
                  <label htmlFor="precio">Precio *</label>
                  <input
                    id="precio"
                    name="precio"
                    className="input"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.precio}
                    onChange={cambiarCampo}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="stock">Stock *</label>
                  <input
                    id="stock"
                    name="stock"
                    className="input"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={cambiarCampo}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="categoria">Categoría *</label>
                  <input
                    id="categoria"
                    name="categoria"
                    className="input"
                    value={form.categoria}
                    onChange={cambiarCampo}
                    required
                    maxLength="80"
                  />
                </div>

                <div className="field">
                  <label htmlFor="imagen">URL de la imagen</label>
                  <input
                    id="imagen"
                    name="imagen"
                    className="input"
                    type="url"
                    placeholder="https://..."
                    value={form.imagen}
                    onChange={cambiarCampo}
                  />
                </div>

                <div className="field field--full">
                  <label htmlFor="descripcion">Descripción</label>
                  <textarea
                    id="descripcion"
                    name="descripcion"
                    className="textarea"
                    value={form.descripcion}
                    onChange={cambiarCampo}
                    maxLength="500"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn--primary" disabled={guardando}>
                  {guardando
                    ? 'Guardando…'
                    : editandoId
                      ? 'Guardar cambios'
                      : 'Crear producto'}
                </button>
                {editandoId && (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={limpiarFormulario}
                  >
                    Cancelar edición
                  </button>
                )}
              </div>
            </form>

            {cargando ? (
              <p className="loading">Cargando productos…</p>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Categoría</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productos.map((producto) => (
                      <tr key={producto.id}>
                        <td>{producto.id}</td>
                        <td>{producto.nombre}</td>
                        <td>{producto.categoria}</td>
                        <td>{formatPrice(producto.precio)}</td>
                        <td>
                          <span className={producto.stock <= STOCK_MINIMO ? 'low-stock' : ''}>
                            {producto.stock}
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() => handleEditar(producto)}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              className="btn btn--danger btn--sm"
                              onClick={() => handleEliminar(producto)}
                              disabled={eliminandoId === producto.id}
                            >
                              {eliminandoId === producto.id ? 'Eliminando…' : 'Eliminar'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {pestana === 'pedidos' && (
          <>
            {cargando ? (
              <p className="loading">Cargando pedidos…</p>
            ) : pedidos.length === 0 ? (
              <div className="empty-state">
                <h2>No hay pedidos registrados</h2>
                <p>Cuando se confirme una compra, aparecerá en esta lista.</p>
              </div>
            ) : (
              <OrderList
                pedidos={pedidos}
                onStatusChange={handleEstado}
                actualizandoId={actualizandoId}
                mostrarCliente
              />
            )}
          </>
        )}

        {pestana === 'stock' && (
          <>
            {stockBajo.length === 0 ? (
              <div className="empty-state">
                <h2>Sin alertas de stock</h2>
                <p>
                  Todos los productos superan las {STOCK_MINIMO} unidades
                  disponibles.
                </p>
              </div>
            ) : (
              <>
                <div className="alert alert--warning" role="status" style={{ marginBottom: '1rem' }}>
                  {stockBajo.length} producto(s) con stock igual o menor a{' '}
                  {STOCK_MINIMO} unidades.
                </div>

                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stockBajo.map((producto) => (
                        <tr key={producto.id}>
                          <td>{producto.id}</td>
                          <td>{producto.nombre}</td>
                          <td>{producto.categoria}</td>
                          <td>
                            <span className="low-stock">{producto.stock}</span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn--secondary btn--sm"
                              onClick={() => {
                                setPestana('productos');
                                handleEditar(producto);
                              }}
                            >
                              Reponer stock
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default AdminPage;
