# GameHistory

Projeto de catálogo de jogos que começou como um site estático em HTML, CSS e JavaScript e foi migrado para uma aplicação full-stack com React no frontend, Python/FastAPI no backend e SQLite para persistência dos dados.

## Executar o projeto do zero (Windows)

O frontend e o backend são dois processos separados. Deixe os dois terminais abertos enquanto usa o site.

### Pré-requisitos

- Python 3.12 ou 3.13 (Python 3.13 foi testado neste projeto)
- Node.js 18 ou superior (o npm é instalado junto com o Node.js)

Baixe ou extraia o projeto e abra a pasta `gamehistory-react` no VS Code. Os comandos abaixo devem ser executados a partir da pasta raiz do projeto.

### 1. Iniciar o backend

Abra um terminal na pasta raiz do projeto e execute:

```powershell
cd backend
py -3.13 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Mantenha esse terminal aberto. A documentação interativa da API fica em <http://localhost:8000/docs>.

> O comando seleciona a versão do Python usada pelo ambiente virtual. Se tiver somente Python 3.12 instalado, troque `-3.13` por `-3.12`. Evite Python 3.15 neste projeto por enquanto: nesta máquina, ele causou uma incompatibilidade ao importar o Pydantic. Se trocar a versão, recrie o ambiente virtual.

No macOS ou Linux, os comandos do backend são:

```bash
cd backend
python3.13 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

Se estiver usando Python 3.12, troque `python3.13` por `python3.12`.

### 2. Iniciar o frontend

Abra um segundo terminal na pasta raiz do projeto e execute:

```powershell
cd frontend
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite, normalmente <http://localhost:5173>.

### Endereços úteis

- Aplicação: <http://localhost:5173>
- Painel administrativo: <http://localhost:5173/admin>
- Documentação da API: <http://localhost:8000/docs>
- Lista de categorias da API: <http://localhost:8000/api/categorias>

A API não possui uma página inicial na raiz. Por isso, acessar <http://localhost:8000/> e receber `{"detail":"Not Found"}` é normal; use `/docs` para abrir a documentação.

## O que mudou na migração

| Antes: frontend estático | Depois: aplicação full-stack |
|---|---|
| Páginas HTML separadas para cada categoria | Aplicação React com rotas e componentes reutilizáveis |
| Conteúdo e listas mantidos nas próprias páginas | Dados de categorias e jogos fornecidos pela API Python |
| CSS e JavaScript organizados por página | CSS Modules e estado/interações gerenciados pelos componentes React |
| Sem persistência centralizada dos dados | Banco SQLite acessado pelo backend com SQLAlchemy |
| Painel administrativo apenas visual | Cadastro, edição e exclusão de jogos persistidos no banco |

### Tecnologias e responsabilidades

- **React**: renderiza a interface e reutiliza componentes como navegação, cartões de jogos, formulários e tabelas.
- **React Router**: apresenta a página inicial, as categorias (`/categoria/:slug`) e o painel (`/admin`) sem manter um HTML separado para cada página.
- **Vite**: executa o servidor de desenvolvimento do frontend e encaminha as chamadas `/api` para o backend em `localhost:8000`.
- **FastAPI**: disponibiliza a API REST usada pelo frontend.
- **SQLAlchemy e SQLite**: modelam e armazenam categorias e jogos.
- **Pydantic**: valida os dados enviados para criar ou editar jogos.

O fluxo principal é: o componente React solicita os dados ao cliente HTTP do frontend; o Vite encaminha a chamada `/api` ao FastAPI; o backend consulta ou atualiza o SQLite e devolve os dados em JSON para a interface.

Na primeira inicialização, o backend cria as tabelas e carrega os dados iniciais de `backend/data/seed.json` se o banco ainda não tiver categorias. O banco SQLite fica em `backend/gamehistory.db`.

## Funcionalidades

- Página inicial com acesso às categorias de jogos.
- Páginas de categoria carregadas pela API, com busca por título.
- Painel administrativo para listar, cadastrar, editar e excluir jogos.
- Validação de dados no frontend e no backend.
- Mensagens de carregamento, erro e confirmação das operações.

## Estrutura do projeto

```text
backend/
  app/
    main.py       Rotas da API
    models.py     Modelos das tabelas
    schemas.py    Validação e formatos de entrada/saída
    database.py   Conexão com SQLite
    seed.py       Carga inicial dos dados
  data/
    seed.json     Categorias e jogos iniciais
  requirements.txt
frontend/
  src/
    api/          Chamadas HTTP para o backend
    components/   Componentes reutilizáveis
    pages/        Home, Categoria e Admin
    styles/       Estilos globais e CSS Modules
  package.json
```

## Observação

O frontend depende do backend para carregar categorias e jogos. Se as páginas não carregarem, confirme que os dois terminais continuam abertos e que o backend iniciou sem erros.
