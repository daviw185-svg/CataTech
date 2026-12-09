from fastapi import FastAPI
from database import engine, Base
from routers import pontos
from tags import tags_metadata
from fastapi.middleware.cors import CORSMiddleware
from popular_banco import popular_banco


app = FastAPI(
    title="CataTech ♻️",
    description="",
    version="1.0.0",
    openapi_tags=tags_metadata
)

Base.metadata.create_all(bind=engine)
popular_banco()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pontos.router, prefix="/pontos_descarte")

@app.get("/")
def raiz():
    return {"mensagem": "CataTech está on!"}