import { useEffect, useState } from "react";
import * as api from "../api/client.js";
import JogoForm from "../components/JogoForm/JogoForm.jsx";
import JogosTabela from "../components/JogosTabela/JogosTabela.jsx";
import Toast from "../components/Toast/Toast.jsx";
import { useToast } from "../hooks/useToast.js";
import styles from "./Admin.module.css";

// Painel CMS: antes era só um mockup; agora cadastra, edita e exclui de verdade (via API + banco).
export default function Admin() {
  const [jogos, setJogos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editando, setEditando] = useState(null);
  const [erro, setErro] = useState("");
  const { mensagem, mostrar } = useToast();

  const carregar = () =>
    api.getJogos().then(setJogos).catch(() => setErro("Não foi possível carregar. O servidor Python está ligado?"));

  useEffect(() => {
    document.title = "Painel CMS - GameHistory";
    carregar();
    api.getCategorias().then(setCategorias).catch(() => {});
  }, []);

  const salvar = async (dados) => {
    if (editando) {
      await api.editarJogo(editando.id, dados);
      mostrar("Jogo atualizado com sucesso!");
      setEditando(null);
    } else {
      await api.criarJogo(dados);
      mostrar("Jogo cadastrado com sucesso!");
    }
    await carregar();
  };

  const excluir = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este jogo?")) return;
    try {
      await api.excluirJogo(id);
      mostrar("Jogo excluído.");
      await carregar();
    } catch (e) {
      mostrar(e.message);
    }
  };

  const editar = (jogo) => {
    setEditando(jogo);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Painel Administrativo (CMS)</h2>
        <p>Bem-vindo, Administrador</p>
      </div>

      {erro && <p role="alert">{erro}</p>}

      {/* key força o formulário a reiniciar ao trocar entre "novo" e "editar" */}
      <JogoForm
        key={editando?.id ?? "novo"}
        categorias={categorias}
        jogoEditado={editando}
        onSalvar={salvar}
        onCancelar={editando ? () => setEditando(null) : undefined}
      />

      <h3 className={styles.subtitulo}>Jogos cadastrados ({jogos.length})</h3>
      <JogosTabela jogos={jogos} categorias={categorias} onEditar={editar} onExcluir={excluir} />

      <Toast mensagem={mensagem} />
    </div>
  );
}
