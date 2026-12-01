import { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import CartWidget from '../CartWidget/CartWidget';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/productos', label: 'Productos' },
  { to: '/categorias', label: 'Categorías' },
  { to: '/pedidos', label: 'Pedidos' },
  { to: '/admin', label: 'Administración' },
];

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);
  const { userId, logout } = useUser();
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const cerrar = () => setAbierto(false);

  const handleSalir = () => {
    logout();
    clearCart();
    cerrar();
    navigate('/');
  };

  return (
    <>
      <button
        type="button"
        className="nav-toggle"
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => setAbierto((valor) => !valor)}
      >
        <span aria-hidden="true" />
      </button>

      <nav id="menu-principal" className={`nav ${abierto ? 'nav--open' : ''}`}>
        <ul className="nav-list">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={cerrar}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <span className="user-pill">Usuario #{userId}</span>
          <CartWidget onClick={cerrar} />
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleSalir}>
            Salir
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
