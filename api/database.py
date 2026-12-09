"""
Conexão com o banco MySQL usando SQLAlchemy.
Configure a variável DATABASE_URL no arquivo .env.
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = "sqlite:///./catatech.db"

if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL não foi definida. Copie .env.example para .env "
        "e configure os dados de acesso ao MySQL."
    )

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
