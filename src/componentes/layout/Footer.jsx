import TeamCard from '../TeamCard/TeamCard';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h2>TalentoShop</h2>
          <p>La mejor tecnología, a un clic de distancia.</p>
          <p>Contacto: info@talentoshop.com</p>
        </div>
        
        <div className={styles.team}>
          <h3>Nuestro Equipo</h3>
          <div className={styles.teamCards}>
            <TeamCard nombre="Ana Gómez" puesto="CEO" email="ana@talentoshop.com" />
            <TeamCard nombre="Luis Pérez" puesto="CTO" email="luis@talentoshop.com" />
            <TeamCard nombre="María López" puesto="CMO" email="maria@talentoshop.com" />
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} TalentoShop. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
