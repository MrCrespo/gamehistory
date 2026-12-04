import json
from pathlib import Path

from .models import Categoria, Jogo

CAMINHO_SEED = Path(__file__).resolve().parent.parent / "data" / "seed.json"


def popular(db):
    """Carrega os 130 jogos originais do site, só se o banco ainda estiver vazio."""
    if db.query(Categoria).count():
        return
    dados = json.loads(CAMINHO_SEED.read_text(encoding="utf-8"))
    for c in dados["categorias"]:
        db.add(Categoria(**c))
    db.flush()
    for j in dados["jogos"]:
        j = dict(j)
        j["categoria_slug"] = j.pop("categoria")
        db.add(Jogo(**j))
    db.commit()
