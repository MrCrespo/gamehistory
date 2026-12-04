from sqlalchemy import JSON, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class Categoria(Base):
    """Cada página do site: uma geração, portáteis, PC, F2P, mobile ou o ranking geral."""

    __tablename__ = "categorias"

    slug: Mapped[str] = mapped_column(String(40), primary_key=True)  # ex.: "geracao5"
    ordem: Mapped[int]
    titulo_pagina: Mapped[str] = mapped_column(String(120))
    titulo_aba: Mapped[str] = mapped_column(String(120))
    # Os rótulos mudam de página para página ("Console", "Plataformas", "Downloads"...)
    rotulo_plataforma: Mapped[str | None] = mapped_column(String(20))
    rotulo_metrica: Mapped[str] = mapped_column(String(20))
    paragrafos: Mapped[list] = mapped_column(JSON, default=list)  # [{"texto": "...", "italico": false}]

    jogos: Mapped[list["Jogo"]] = relationship(
        back_populates="categoria", order_by="Jogo.ranking", cascade="all, delete-orphan"
    )


class Jogo(Base):
    __tablename__ = "jogos"

    id: Mapped[int] = mapped_column(primary_key=True)
    categoria_slug: Mapped[str] = mapped_column(ForeignKey("categorias.slug"))
    ranking: Mapped[int]
    titulo: Mapped[str] = mapped_column(String(120))
    imagem: Mapped[str] = mapped_column(String(120))
    texto_alt: Mapped[str] = mapped_column(String(120))
    plataforma: Mapped[str | None] = mapped_column(String(200))
    metrica: Mapped[str] = mapped_column(String(200))
    lancamento: Mapped[str] = mapped_column(String(40))  # texto: alguns são "2014 / 2017"
    estudio: Mapped[str] = mapped_column(String(120))

    categoria: Mapped[Categoria] = relationship(back_populates="jogos")
