from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# O banco fica na pasta backend/, não importa de onde você rode o comando
CAMINHO_DB = Path(__file__).resolve().parent.parent / "gamehistory.db"

engine = create_engine(
    f"sqlite:///{CAMINHO_DB}",
    connect_args={"check_same_thread": False},  # necessário para SQLite com FastAPI
)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


class Base(DeclarativeBase):
    pass


def get_db():
    """Abre uma sessão por requisição e fecha no final."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
