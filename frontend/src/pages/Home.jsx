import { useEffect } from "react";
import { Link } from "react-router-dom";
import { secoes } from "../data/secoesHome.js";
import styles from "./Home.module.css";

export default function Home() {
  useEffect(() => { document.title = "GameHistory - Início"; }, []);

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1>Os Titãs da Indústria</h1>
        <p>Explore os jogos mais vendidos da história, divididos por cada geração de consoles, portáteis e PC.</p>
      </div>

      {secoes.map((secao) => (
        <section key={secao.titulo}>
          <h2 className={styles.secao}>{secao.titulo}</h2>
          <div className={styles.grid}>
            {secao.itens.map((item) => (
              <Link key={item.to} to={item.to} className={styles.card}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
