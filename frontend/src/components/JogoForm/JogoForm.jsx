import { useState } from "react";
import styles from "./JogoForm.module.css";

const VAZIO = {
  categoria_slug: "geracao3",
  ranking: 1,
  titulo: "",
  imagem: "",
  plataforma: "",
  metrica: "",
  lancamento: "",
  estudio: "",
};

// Formulário "controlado": o React guarda o valor de cada campo em estado.
// Substitui os document.getElementById(...).value do script.js original.
export default function JogoForm({ categorias, jogoEditado, onSalvar, onCancelar }) {
  const [form, setForm] = useState(jogoEditado ?? VAZIO);
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const mudar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();

    // Validação no front (o backend valida de novo)
    if (form.titulo.trim().length < 2) return setErro("Informe o título do jogo.");
    const ranking = Number(form.ranking);
    if (!Number.isInteger(ranking) || ranking < 1 || ranking > 10) return setErro("O ranking deve ser de 1 a 10.");
    if (!form.metrica.trim()) return setErro("Informe as vendas / métrica.");
    if (form.lancamento.trim().length < 4) return setErro("Informe o ano de lançamento.");
    if (form.estudio.trim().length < 2) return setErro("Informe o estúdio.");
    if (!/^[\w-]+\.(jpg|jpeg|png|webp)$/i.test(form.imagem.trim())) {
      return setErro("Imagem: digite só o nome do arquivo da pasta img/ (ex.: half-life-2.jpg).");
    }

    try {
      setSalvando(true);
      await onSalvar({
        categoria_slug: form.categoria_slug,
        ranking,
        titulo: form.titulo.trim(),
        imagem: form.imagem.trim(),
        plataforma: form.plataforma?.trim() || null,
        metrica: form.metrica.trim(),
        lancamento: form.lancamento.trim(),
        estudio: form.estudio.trim(),
      });
      setErro("");
      setForm(VAZIO);
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={enviar}>
      <h3 className={`${styles.full} ${styles.titulo}`}>{jogoEditado ? "Editar Jogo" : "Adicionar Novo Jogo"}</h3>

      <div className={styles.grupo}>
        <label htmlFor="titulo">Título do Jogo</label>
        <input id="titulo" value={form.titulo} onChange={mudar("titulo")} placeholder="Ex: Half-Life 2" />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="categoria">Categoria / Geração</label>
        <select id="categoria" value={form.categoria_slug} onChange={mudar("categoria_slug")}>
          {categorias.map((c) => (
            <option key={c.slug} value={c.slug}>{c.titulo_pagina}</option>
          ))}
        </select>
      </div>

      <div className={styles.grupo}>
        <label htmlFor="plataforma">Plataforma(s)</label>
        <input id="plataforma" value={form.plataforma ?? ""} onChange={mudar("plataforma")} placeholder="Ex: PC, Xbox" />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="metrica">Vendas / métrica</label>
        <input id="metrica" value={form.metrica} onChange={mudar("metrica")} placeholder="Ex: ~12,00 milhões" />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="ranking">Posição no ranking (1 a 10)</label>
        <input id="ranking" type="number" min="1" max="10" value={form.ranking} onChange={mudar("ranking")} />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="lancamento">Ano de Lançamento</label>
        <input id="lancamento" value={form.lancamento} onChange={mudar("lancamento")} placeholder="Ex: 2004" />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="estudio">Estúdio Desenvolvedor</label>
        <input id="estudio" value={form.estudio} onChange={mudar("estudio")} placeholder="Ex: Valve" />
      </div>

      <div className={styles.grupo}>
        <label htmlFor="imagem">Nome do Arquivo de Imagem (pasta img/)</label>
        <input id="imagem" value={form.imagem} onChange={mudar("imagem")} placeholder="Ex: half-life-2.jpg" />
      </div>

      {erro && <p className={`${styles.full} ${styles.erro}`} role="alert">{erro}</p>}

      <div className={`${styles.full} ${styles.botoes}`}>
        <button type="submit" className={styles.salvar} disabled={salvando}>
          {salvando ? "Salvando..." : jogoEditado ? "Salvar alterações" : "Salvar Jogo"}
        </button>
        {onCancelar && (
          <button type="button" className={styles.cancelar} onClick={onCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
