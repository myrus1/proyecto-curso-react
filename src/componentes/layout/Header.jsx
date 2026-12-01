import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            TS
          </span>
          TalentoShop
        </Link>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
