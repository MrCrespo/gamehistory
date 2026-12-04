import styles from "./JogosTabela.module.css";

export default function JogosTabela({ jogos, categorias, onEditar, onExcluir }) {
  const nomeCategoria = (slug) => categorias.find((c) => c.slug === slug)?.titulo_pagina ?? slug;

  return (
    <div className={styles.rolagem}>
      <table className={styles.tabela}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Categoria</th>
            <th>Posição</th>
            <th>Vendas</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {jogos.map((j) => (
            <tr key={j.id}>
              <td>{String(j.id).padStart(3, "0")}</td>
              <td>{j.titulo}</td>
              <td>{nomeCategoria(j.categoria_slug)}</td>
              <td>#{j.ranking}</td>
              <td>{j.metrica}</td>
              <td className={styles.acoes}>
                <button className={styles.editar} onClick={() => onEditar(j)}>Editar</button>
                <button className={styles.excluir} onClick={() => onExcluir(j.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
