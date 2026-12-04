from fastapi import Depends, FastAPI, HTTPException, Response
from sqlalchemy.orm import Session

from . import models, schemas
from .database import Base, SessionLocal, engine, get_db
from .seed import popular

# Cria as tabelas e carrega os dados originais na primeira execução
Base.metadata.create_all(bind=engine)
with SessionLocal() as _db:
    popular(_db)

app = FastAPI(title="GameHistory API")


@app.get("/api/categorias", response_model=list[schemas.CategoriaOut])
def listar_categorias(db: Session = Depends(get_db)):
    return db.query(models.Categoria).order_by(models.Categoria.ordem).all()


@app.get("/api/categorias/{slug}", response_model=schemas.CategoriaOut)
def obter_categoria(slug: str, busca: str = "", db: Session = Depends(get_db)):
    categoria = db.get(models.Categoria, slug)
    if not categoria:
        raise HTTPException(404, "Categoria não encontrada")
    resposta = schemas.CategoriaOut.model_validate(categoria)
    if busca:  # filtro só na resposta; nada é alterado no banco
        termo = busca.lower()
        resposta.jogos = [j for j in resposta.jogos if termo in j.titulo.lower()]
    return resposta


@app.get("/api/jogos", response_model=list[schemas.JogoOut])
def listar_jogos(db: Session = Depends(get_db)):
    return db.query(models.Jogo).order_by(models.Jogo.id.desc()).all()


@app.post("/api/jogos", response_model=schemas.JogoOut, status_code=201)
def criar_jogo(dados: schemas.JogoIn, db: Session = Depends(get_db)):
    if not db.get(models.Categoria, dados.categoria_slug):
        raise HTTPException(422, "Categoria inexistente")
    jogo = models.Jogo(**dados.model_dump(), texto_alt=dados.titulo)
    db.add(jogo)
    db.commit()
    db.refresh(jogo)
    return jogo


@app.put("/api/jogos/{jogo_id}", response_model=schemas.JogoOut)
def editar_jogo(jogo_id: int, dados: schemas.JogoIn, db: Session = Depends(get_db)):
    jogo = db.get(models.Jogo, jogo_id)
    if not jogo:
        raise HTTPException(404, "Jogo não encontrado")
    if not db.get(models.Categoria, dados.categoria_slug):
        raise HTTPException(422, "Categoria inexistente")
    for campo, valor in dados.model_dump().items():
        setattr(jogo, campo, valor)
    jogo.texto_alt = dados.titulo
    db.commit()
    db.refresh(jogo)
    return jogo


@app.delete("/api/jogos/{jogo_id}", status_code=204)
def excluir_jogo(jogo_id: int, db: Session = Depends(get_db)):
    jogo = db.get(models.Jogo, jogo_id)
    if not jogo:
        raise HTTPException(404, "Jogo não encontrado")
    db.delete(jogo)
    db.commit()
    return Response(status_code=204)
