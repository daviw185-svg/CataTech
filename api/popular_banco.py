from database import SessionLocal
from models import Regiao, PontoDescarte

def popular_banco():
    db = SessionLocal()
    try: 
        #Se já tem dados, não inserir de novo
        if db.query(Regiao).count() > 0:
            print('Banco já preenchido. Pulando...')
            return
        db.add_all([
            Regiao(nome='Plano Piloto'),
            Regiao(nome='Planaltina'),
            Regiao(nome='Sobradinho'),
            Regiao(nome='Taguatinga'),
            Regiao(nome='Guará'),
        ])

        db.add_all({
            PontoDescarte(nome='Sesc Estação 504 Sul', endereco='W3 Sul, Quadra 504/505, Bloco A – Asa Sul', regiao_id=1, tipos_aceitos='celulares, notebooks, tablets, cabos, carregadores, pequenos eletrodomésticos, pilhas e baterias', horario='Segunda a sexta-feira, das 8h às 18h', contato='(61) 3217-9102'),
            PontoDescarte(nome='Shopping Conjunto Nacional', endereco='SDN CNB, Conjunto A – Asa Norte', regiao_id=1, tipos_aceitos='celulares, periféricos de informática, cabos, pilhas e baterias.', horario='Segunda a sábado, das 9h às 22h; domingos e feriados, das 14h às 20h', contato='(61) 2106-9700'),
            PontoDescarte(nome='Leroy Merlin', endereco='SOF Norte (SOFN), Quadra 1, Conjunto B – Zona Industrial (Asa Norte)', regiao_id=1, tipos_aceitos='Eletroeletrônicos de pequeno porte, pilhas, baterias e lâmpadas', horario='Segunda a sábado, das 8h às 21h; domingo, das 10h às 19h.', contato='4020-5376'),
            PontoDescarte(nome='SENAI Taguatinga', endereco='Setor C Norte, Área Especial 2 – Taguatinga Norte', regiao_id=4, tipos_aceitos='Eletroeletrônicos de pequeno/médio porte, periféricos, cabos, pilhas e baterias', horario='Segunda a sexta-feira, em horário comercial/escolar.', contato='(61) 3353-8700'),
            PontoDescarte(nome='Sesc Taguatinga Sul', endereco='Setor F Sul, Área Especial 3 – Taguatinga Sul', regiao_id=4, tipos_aceitos='Eletroeletrônicos portáteis, carregadores, pilhas e baterias', horario='Segunda a sexta-feira, em horário comercial.', contato='(61) 3451-3501'),
            PontoDescarte(nome='JK Shopping', endereco='Av. Hélio Prates, QNM 34, Área Especial 01 – M-Norte (Taguatinga)', regiao_id=4, tipos_aceitos='Eletroeletrônicos de pequeno porte, celulares, roteadores, cabos, pilhas e baterias.', horario='Segunda a sábado, das 10h às 22h; domingos e feriados, das 14h às 20h.', contato='(61) 3246-8600 / (61) 3246-8601'),
            PontoDescarte(nome='UnB – Campus Planaltina:', endereco='Área Universitária, 01, Vila Nossa Senhora de Fátima', regiao_id=2, tipos_aceitos='Eletroeletrônicos de pequeno e médio porte (notebooks, tablets, pequenos aparelhos de até 30x55 cm), pilhas e baterias', horario='Segunda a sexta-feira, de 8h às 22h.', contato='(61) 3107-8205'),
            PontoDescarte(nome='Administração Regional de Planaltina', endereco='Av. Uberdan Cardoso, Setor Administrativo – Planaltina', regiao_id=2, tipos_aceitos='Equipamentos de informática, celulares, carregadores, cabos e baterias', horario='Segunda a sexta-feira, das 8h às 12h e das 14h às 18h.', contato='(61) 3550-6337'),
            PontoDescarte(nome='Associação dos Feirantes de Planaltina', endereco='Via NS 01, Bloco ADM, Sala B – Planaltina', regiao_id=2, tipos_aceitos='Eletrônicos domésticos portáteis, celulares, cabos, roteadores e periféricos.', horario='Horário de funcionamento comercial da feira local', contato='Horário de funcionamento comercial da feira local'),
            PontoDescarte(nome='Administração Regional de Sobradinho', endereco='Quadra Central, Setor Administrativo, Lote A – Sobradinho', regiao_id=3, tipos_aceitos='Computadores, notebooks, periféricos, celulares, cabos e baterias.', horario='Segunda a sexta-feira, das 8h às 12h e das 14h às 18h.', contato='(61) 3550-6460'),
            PontoDescarte(nome='SESI Sobradinho', endereco='Quadra 13, Área Especial nº 03, Lotes A/F – Sobradinho I', regiao_id=3, tipos_aceitos='Eletroeletrônicos portáteis, acessórios de informática, pilhas e baterias.', horario='Segunda, das 8h às 17h30; terça a sexta, das 6h30 às 22h; sábado e domingo, das 8h às 17h.', contato='(61) 3487-8600'),
            PontoDescarte(nome='Administração Regional do Guará', endereco='SRIA II, QE 25, Área Especial do CAVE (ao lado da Feira do Guará) – Guará II', regiao_id=5, tipos_aceitos='Eletroeletrônicos de pequeno e médio porte (até 30x55 cm), pilhas e baterias', horario='Segunda a sexta-feira, das 8h às 18h.', contato='(61) 3383-9101'),
            PontoDescarte(nome='Alameda Shopping', endereco='CSB 02, Lotes 01 a 04 – Taguatinga Sul', regiao_id=4, tipos_aceitos='Celulares, tablets, acessórios de informática, cabos, pilhas e baterias.', horario='Segunda a sábado, das 9h às 21h; domingo, das 12h às 18h.', contato='(61) 3352-1234'),
            PontoDescarte(nome='Parque Tecnológico de Brasília (BIOTIC)', endereco='Granja do Torto, Lote 4, Edifício de Governança, Bloco B, 2º Andar – Asa Norte', regiao_id=1, tipos_aceitos='Equipamentos de informática (notebooks, teclados, mouses, roteadores, HDs, cabos), celulares, tablets e baterias removíveis.', horario='Segunda a sexta-feira, em horário comercial (8h às 18h).', contato='(61) 3468-1112'),
            PontoDescarte(nome='Sesc Guará', endereco='QE 04, Área Especial A – Guará I', regiao_id=5, tipos_aceitos='Equipamentos de informática, celulares, cabos, carregadores, pilhas e baterias.', horario='Segunda a sexta-feira, em horário comercial.', contato='(61) 3383-9101'),
        })

        db.commit()
        print('Banco populado com sucesso!')

    except Exception as erro:
        db.rollback()
        print(f'Erro: {erro}')
    finally:
        db.close()
if __name__=='__main__':
    popular_banco()
