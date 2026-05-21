import styles from './TeamCard.module.css';

const TeamCard = ({ nombre, puesto, email }) => {
  return (
    <div className={styles.card}>
      <div className={styles.avatar}>{nombre.charAt(0)}</div>
      <div className={styles.info}>
        <h4 className={styles.name}>{nombre}</h4>
        <p className={styles.role}>{puesto}</p>
        <p className={styles.email}>{email}</p>
      </div>
    </div>
  );
};

export default TeamCard;
