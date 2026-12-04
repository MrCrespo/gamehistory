// Toda a comunicação com o backend Python fica neste arquivo.
async function requisicao(url, opcoes = {}) {
  const resposta = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opcoes,
  });
  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}));
    const detalhe = Array.isArray(corpo.detail) ? corpo.detail[0]?.msg : corpo.detail;
    throw new Error(detalhe || `Erro ${resposta.status}`);
  }
  return resposta.status === 204 ? null : resposta.json();
}

export const getCategorias = () => requisicao("/api/categorias");
export const getCategoria = (slug, busca = "") =>
  requisicao(`/api/categorias/${slug}?busca=${encodeURIComponent(busca)}`);
export const getJogos = () => requisicao("/api/jogos");
export const criarJogo = (dados) =>
  requisicao("/api/jogos", { method: "POST", body: JSON.stringify(dados) });
export const editarJogo = (id, dados) =>
  requisicao(`/api/jogos/${id}`, { method: "PUT", body: JSON.stringify(dados) });
export const excluirJogo = (id) => requisicao(`/api/jogos/${id}`, { method: "DELETE" });
