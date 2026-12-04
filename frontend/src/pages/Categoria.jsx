import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCategoria } from "../api/client.js";
import JogoCard from "../components/JogoCard/JogoCard.jsx";
import styles from "./Categoria.module.css";

// Esta ÚNICA página substitui os 13 HTMLs (geracao2..9, portateis, pc, f2p, mobile, todos-os-tempos).
// O que muda de uma para outra vem do backend, pelo "slug" da URL.
export default function Categoria() {
  const { slug } = useParams();
  const [categoria, setCategoria] = useState(null);
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState("");

  // Ao trocar de categoria, limpa a busca e volta ao topo
  useEffect(() => {
    setBusca("");
    window.scrollTo(0, 0);
  }, [slug]);

  // Busca os dados (com uma pequena espera enquanto a pessoa digita)
  useEffect(() => {
    let cancelado = false;
    setErro("");
    const espera = setTimeout(() => {
      getCategoria(slug, busca)
        .then((dados) => { if (!cancelado) setCategoria(dados); })
        .catch(() => { if (!cancelado) setErro("Não foi possível carregar. O servidor Python está ligado?"); });
    }, 250);
    return () => { cancelado = true; clearTimeout(espera); };
  }, [slug, busca]);

  useEffect(() => {
    if (categoria?.slug === slug) document.title = categoria.titulo_aba;
  }, [categoria, slug]);

  if (erro) return <div className={styles.container}><p role="alert">{erro}</p></div>;
  if (!categoria || categoria.slug !== slug) {
    return <div className={styles.container}><p>Carregando...</p></div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.titulo}>{categoria.titulo_pagina}</h2>

      <div className={styles.artigo}>
        {categoria.paragrafos.map((p, i) => (
          <p key={i}>{p.italico ? <em>{p.texto}</em> : p.texto}</p>
        ))}
      </div>

      <input
        className={styles.busca}
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar jogo nesta lista..."
        aria-label="Buscar jogo"
      />

      {categoria.jogos.length === 0 ? (
        <p>Nenhum jogo encontrado.</p>
      ) : (
        <div className={styles.grid}>
          {categoria.jogos.map((jogo) => (
            <JogoCard
              key={jogo.id}
              jogo={jogo}
              rotuloPlataforma={categoria.rotulo_plataforma}
              rotuloMetrica={categoria.rotulo_metrica}
            />
          ))}
        </div>
      )}
    </div>
  );
}
