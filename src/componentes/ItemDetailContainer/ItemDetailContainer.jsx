import { useState, useEffect } from 'react';
import ItemDetail from '../ItemDetail/ItemDetail';
import styles from './ItemDetailContainer.module.css';

const ItemDetailContainer = ({ id }) => {
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const response = await fetch('/data/productos.json');
        if (!response.ok) {
          throw new Error('No se pudo cargar la información');
        }
        const data = await response.json();
        const item = data.find((p) => p.id === parseInt(id));
        
        setTimeout(() => {
          if (item) {
            setProducto(item);
          } else {
            setError('Producto no encontrado');
          }
          setCargando(false);
        }, 500);
      } catch (err) {
        setError(err.message);
        setCargando(false);
      }
    };

    fetchProducto();
  }, [id]);

  return (
    <div className={styles.container}>
      {cargando && <p className={styles.loading}>Cargando detalle del producto...</p>}
      
      {error && <p className={styles.error}>{error}</p>}
      
      {!cargando && producto && <ItemDetail producto={producto} />}
    </div>
  );
};

export default ItemDetailContainer;
