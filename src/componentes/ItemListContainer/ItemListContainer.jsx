import { useState, useEffect } from 'react';
import ItemList from '../ItemList/ItemList';
import styles from './ItemListContainer.module.css';

const ItemListContainer = ({ Mensaje }) => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await fetch('/data/productos.json');
        if (!response.ok) {
          throw new Error('No se pudo cargar los productos');
        }
        const data = await response.json();
        // Simulamos un retraso para ver el loading
        setTimeout(() => {
          setProductos(data);
          setCargando(false);
        }, 500);
      } catch (err) {
        setError(err.message);
        setCargando(false);
      }
    };

    fetchProductos();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{Mensaje}</h2>
      
      {cargando && <p className={styles.loading}>Cargando...</p>}
      
      {error && <p className={styles.error}>Error: {error}</p>}
      
      {!cargando && !error && <ItemList productos={productos} />}
    </div>
  );
};

export default ItemListContainer;
