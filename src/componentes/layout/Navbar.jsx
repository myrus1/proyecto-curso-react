import { Link } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        <li>
          <Link to="/" className={styles.link}>Inicio</Link>
        </li>
        <li>
          <Link to="/productos" className={styles.link}>Productos</Link>
        </li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default Navbar;
