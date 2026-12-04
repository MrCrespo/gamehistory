from pydantic import BaseModel, ConfigDict, Field


class JogoIn(BaseModel):
    """O que o admin envia ao cadastrar/editar. Aqui ficam as regras de validação."""

    categoria_slug: str
    ranking: int = Field(ge=1, le=10)
    titulo: str = Field(min_length=2, max_length=120)
    imagem: str = Field(pattern=r"(?i)^[\w\-]+\.(jpg|jpeg|png|webp)$")
    plataforma: str | None = Field(default=None, max_length=200)
    metrica: str = Field(min_length=1, max_length=200)
    lancamento: str = Field(min_length=4, max_length=40)
    estudio: str = Field(min_length=2, max_length=120)


class JogoOut(BaseModel):
    """O que a API devolve (sem regras, para nunca quebrar com dados antigos)."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    categoria_slug: str
    ranking: int
    titulo: str
    imagem: str
    texto_alt: str
    plataforma: str | None
    metrica: str
    lancamento: str
    estudio: str


class Paragrafo(BaseModel):
    texto: str
    italico: bool = False


class CategoriaOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    slug: str
    titulo_pagina: str
    titulo_aba: str
    rotulo_plataforma: str | None
    rotulo_metrica: str
    paragrafos: list[Paragrafo]
    jogos: list[JogoOut]
