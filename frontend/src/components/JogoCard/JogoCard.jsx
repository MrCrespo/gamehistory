import styles from "./JogoCard.module.css";

// Mesmo card do site original. Os rótulos mudam por categoria
// (Console / Plataformas / Vendas / Downloads / Métrica), por isso chegam por props.
export default function JogoCard({ jogo, rotuloPlataforma, rotuloMetrica }) {
  return (
    <div className={styles.card}>
      <span className={styles.rank}>#{jogo.ranking}</span>
      <img src={`/img/${jogo.imagem}`} alt={jogo.texto_alt} />
      <div className={styles.info}>
        <h3>{jogo.titulo}</h3>
        {rotuloPlataforma && jogo.plataforma && (
          <p><strong>{rotuloPlataforma}:</strong> {jogo.plataforma}</p>
        )}
        <p><strong>{rotuloMetrica}:</strong> {jogo.metrica}</p>
        <p><strong>Lançamento:</strong> {jogo.lancamento}</p>
        <p><strong>Estúdio:</strong> {jogo.estudio}</p>
      </div>
    </div>
  );
}
