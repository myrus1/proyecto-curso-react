import Navbar from './Navbar';
import styles from './Header.module.css';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          TalentoShop
        </Link>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
