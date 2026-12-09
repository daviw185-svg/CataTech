from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import PontoDescarte as PontoModel
from models import Regiao as RegiaoModel


router = APIRouter(prefix="/pontos_descarte", tags=["pontos_descarte"])

class Regiao(BaseModel):
    nome: str

class Ponto(BaseModel):
    nome: str
    endereco: str
    regiao_id: int
    tipos_aceitos: str
    horario: str
    contato: str

class PontoCreate(BaseModel):
    nome: str
    endereco: str
    regiao_id: int
    tipos_aceitos: str
    horario: str
    contato: str

class PontoUpdate(BaseModel):
    nome: str
    endereco: str
    regiao_id: int
    tipos_aceitos: str
    horario: str
    contato: str

def get_or_404(ponto_id: int, db: Session) -> Ponto:
    p = db.query(PontoModel).filter(PontoModel.id == ponto_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Ponto de descarte não encontrado")
    return p

@router.get(
    "/",
    tags=["pontos_descarte"],
    summary="Lista os pontos de descarte",
    description="Lista todos os pontos registrados ou filtra por região",
    responses={200: {"description": "Listagem concluída"}},
)
def listar(regiao_id: int | None = None, db: Session = Depends(get_db)):
    query = db.query(PontoModel)
    if regiao_id is not None:
        query = query.filter(PontoModel.regiao_id == regiao_id)
    return query.all()

@router.get("/regioes",
            tags=["regioes"],
            summary="Lista das regiões administrativas",
            description="Lista todos as regiões administrativas registradas",
            responses={200: {"description": "Listagem concluída"}})
def listar_regioes(db: Session = Depends(get_db)):
    return db.query(RegiaoModel).all()

@router.get("/{ponto_id}", 
            tags=['pontos_descarte'],
            summary='Busca o ponto pelo ID',
            description='Digite o ID do ponto para encontrar suas informações', 
            responses={
                200: {'description': 'Busca concluída!'},
                404: {'description': 'Ponto não encontrado. Verifique se o ID está correto'},
            })
def buscar(ponto_id: int, db: Session = Depends(get_db)):
    return get_or_404(ponto_id, db)

@router.post("/", 
            status_code=201,
            tags=['pontos_descarte'],
            summary='Registrar ponto de descarte',
            description='Registre um ponto de descarte com seu nome, endereço, região, tipo de lixo aceito, horario e contato', 
            responses={
                201: {'description': 'Ponto de coleta criado e adicionado!'},
            })
def criar(dados: PontoCreate, db: Session = Depends(get_db)):
    novo = Ponto(**dados.model_dump())
    dados_ponto= novo.model_dump() 
    novo_ponto_db = PontoModel(**dados_ponto)
    if not Regiao:
        raise HTTPException(status_code=404, detail='Região não encontrada')
    db.add(novo_ponto_db)
    db.commit()
    db.refresh(novo_ponto_db)
    return novo_ponto_db

@router.put("/{ponto_id}",
            tags=['pontos_descarte'],
            summary='Atualizar ponto',
            description='Atualize o ponto por inteiro', 
            responses={
                200: {'description': 'Atualização feita'},
                404: {'description': 'Ponto não encontrado. Verifique se o ID está correto'},
            })
def atualizar(ponto_id: int, dados: PontoUpdate, db: Session = Depends(get_db)):
    p = get_or_404(ponto_id, db)
    if dados.nome is not None: p.nome = dados.nome
    if dados.endereco is not None: p.endereco = dados.endereco
    if dados.tipos_aceitos is not None: p.tipos_aceitos = dados.tipos_aceitos
    if dados.horario is not None: p.horario = dados.horario
    if dados.contato is not None: p.contato = dados.contato
    if dados.regiao_id is not None: p.regiao_id = dados.regiao_id
    db.commit()
    db.refresh(p)
    return p

@router.delete("/{ponto_id}",
               tags=['pontos_descarte'],
                summary='Excluir ponto',
                description='Digite o ID correto do ponto e confirme a exclusão', 
                responses={
                    200: {'description': 'Ponto de descarte excluído'},
                    404: {'description': 'Ponto não encontrado. Verifique se o ID está correto'},
                })
def deletar(ponto_id: int, db: Session = Depends(get_db)):
    p = get_or_404(ponto_id, db)
    db.delete(p)
    db.commit()
    return {"mensagem": f"Ponto de descarte {ponto_id} removido"}
