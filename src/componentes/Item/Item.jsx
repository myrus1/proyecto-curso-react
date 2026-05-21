import { useNavigate } from 'react-router-dom';
import styles from './Item.module.css';

const Item = ({ id, nombre, precio, stock, imagen }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <img src={imagen} alt={nombre} className={styles.image} />
      <div className={styles.content}>
        <h3 className={styles.title}>{nombre}</h3>
        <p className={styles.price}>${precio.toLocaleString()}</p>
        <p className={styles.stock}>Stock disponible: {stock}</p>
        <button 
          className={styles.button}
          onClick={() => navigate(`/producto/${id}`)}
        >
          Ver detalle
        </button>
      </div>
    </div>
  );
};

export default Item;
