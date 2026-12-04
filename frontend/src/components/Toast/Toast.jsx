import styles from "./Toast.module.css";

export default function Toast({ mensagem }) {
  if (!mensagem) return null;
  return <div className={styles.toast} role="status">{mensagem}</div>;
}
