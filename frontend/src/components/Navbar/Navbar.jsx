import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>GameHistory</Link>
      <div className={styles.actions}>
        <Link to="/" className={styles.btn}>Início</Link>
        <Link to="/admin" className={styles.btn}>Admin</Link>
      </div>
    </nav>
  );
}
