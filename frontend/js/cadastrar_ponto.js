/* =========================================================
   Descarte Certo DF — script principal
   ---------------------------------------------------------
   Para adicionar um ponto, inclua um objeto no array PONTOS.
   Campos: nome, endereco, regiao, tipo, horario, tipo_aceito
   ========================================================= */

const PONTOS = [

  {
    "endereco": "CSB 02, Lotes 01 a 04 – Taguatinga Sul",
    "tipos_aceitos": "Celulares, tablets, acessórios de informática, cabos, pilhas e baterias.",
    "contato": "(61) 3352-1234",
    "nome": "Alameda Shopping",
    "regiao_id": 4,
    "horario": "Segunda a sábado, das 9h às 21h; domingo, das 12h às 18h."
  },
  {
    "endereco": "Via NS 01, Bloco ADM, Sala B – Planaltina",
    "tipos_aceitos": "Eletrônicos domésticos portáteis, celulares, cabos, roteadores e periféricos.",
    "contato": "Horário de funcionamento comercial da feira local",
    "nome": "Associação dos Feirantes de Planaltina",
    "regiao_id": 2,
    "horario": "Horário de funcionamento comercial da feira local"
  },
  {
    "endereco": "Área Universitária, 01, Vila Nossa Senhora de Fátima",
    "tipos_aceitos": "Eletroeletrônicos de pequeno e médio porte (notebooks, tablets, pequenos aparelhos de até 30x55 cm), pilhas e baterias",
    "contato": "(61) 3107-8205",
    "nome": "UnB – Campus Planaltina:",
    "regiao_id": 2,
    "horario": "Segunda a sexta-feira, de 8h às 22h."
  },
  {
    "endereco": "Setor C Norte, Área Especial 2 – Taguatinga Norte",
    "tipos_aceitos": "Eletroeletrônicos de pequeno/médio porte, periféricos, cabos, pilhas e baterias",
    "contato": "(61) 3353-8700",
    "nome": "SENAI Taguatinga",
    "regiao_id": 4,
    "horario": "Segunda a sexta-feira, em horário comercial/escolar."
  },
  {
    "endereco": "SDN CNB, Conjunto A – Asa Norte",
    "tipos_aceitos": "celulares, periféricos de informática, cabos, pilhas e baterias.",
    "contato": "(61) 2106-9700",
    "nome": "Shopping Conjunto Nacional",
    "regiao_id": 1,
    "horario": "Segunda a sábado, das 9h às 22h; domingos e feriados, das 14h às 20h"
  },
  {
    "endereco": "Setor F Sul, Área Especial 3 – Taguatinga Sul",
    "tipos_aceitos": "Eletroeletrônicos portáteis, carregadores, pilhas e baterias",
    "contato": "(61) 3451-3501",
    "nome": "Sesc Taguatinga Sul",
    "regiao_id": 4,
    "horario": "Segunda a sexta-feira, em horário comercial."
  },
  {
    "endereco": "SRIA II, QE 25, Área Especial do CAVE (ao lado da Feira do Guará) – Guará II",
    "tipos_aceitos": "Eletroeletrônicos de pequeno e médio porte (até 30x55 cm), pilhas e baterias",
    "contato": "(61) 3383-9101",
    "nome": "Administração Regional do Guará",
    "regiao_id": 5,
    "horario": "Segunda a sexta-feira, das 8h às 18h."
  },
  {
    "endereco": "SOF Norte (SOFN), Quadra 1, Conjunto B – Zona Industrial (Asa Norte)",
    "tipos_aceitos": "Eletroeletrônicos de pequeno porte, pilhas, baterias e lâmpadas",
    "contato": "4020-5376",
    "nome": "Leroy Merlin",
    "regiao_id": 1,
    "horario": "Segunda a sábado, das 8h às 21h; domingo, das 10h às 19h."
  },
  {
    "endereco": "Granja do Torto, Lote 4, Edifício de Governança, Bloco B, 2º Andar – Asa Norte",
    "tipos_aceitos": "Equipamentos de informática (notebooks, teclados, mouses, roteadores, HDs, cabos), celulares, tablets e baterias removíveis.",
    "contato": "(61) 3468-1112",
    "nome": "Parque Tecnológico de Brasília (BIOTIC)",
    "regiao_id": 1,
    "horario": "Segunda a sexta-feira, em horário comercial (8h às 18h)."
  },
  {
    "endereco": "Quadra Central, Setor Administrativo, Lote A – Sobradinho",
    "tipos_aceitos": "Computadores, notebooks, periféricos, celulares, cabos e baterias.",
    "contato": "(61) 3550-6460",
    "nome": "Administração Regional de Sobradinho",
    "regiao_id": 3,
    "horario": "Segunda a sexta-feira, das 8h às 12h e das 14h às 18h."
  },
  {
    "endereco": "QE 04, Área Especial A – Guará I",
    "tipos_aceitos": "Equipamentos de informática, celulares, cabos, carregadores, pilhas e baterias.",
    "contato": "(61) 3383-9101",
    "nome": "Sesc Guará",
    "regiao_id": 5,
    "horario": "Segunda a sexta-feira, em horário comercial."
  },
  {
    "endereco": "W3 Sul, Quadra 504/505, Bloco A – Asa Sul",
    "tipos_aceitos": "celulares, notebooks, tablets, cabos, carregadores, pequenos eletrodomésticos, pilhas e baterias",
    "contato": "(61) 3217-9102",
    "nome": "Sesc Estação 504 Sul",
    "regiao_id": 1,
    "horario": "Segunda a sexta-feira, das 8h às 18h"
  },
  {
    "endereco": "Av. Uberdan Cardoso, Setor Administrativo – Planaltina",
    "tipos_aceitos": "Equipamentos de informática, celulares, carregadores, cabos e baterias",
    "contato": "(61) 3550-6337",
    "nome": "Administração Regional de Planaltina",
    "regiao_id": 2,
    "horario": "Segunda a sexta-feira, das 8h às 12h e das 14h às 18h."
  },
  {
    "endereco": "Quadra 13, Área Especial nº 03, Lotes A/F – Sobradinho I",
    "tipos_aceitos": "Eletroeletrônicos portáteis, acessórios de informática, pilhas e baterias.",
    "contato": "(61) 3487-8600",
    "nome": "SESI Sobradinho",
    "regiao_id": 3,
    "horario": "Segunda, das 8h às 17h30; terça a sexta, das 6h30 às 22h; sábado e domingo, das 8h às 17h."
  },
  {
    "endereco": "Av. Hélio Prates, QNM 34, Área Especial 01 – M-Norte (Taguatinga)",
    "tipos_aceitos": "Eletroeletrônicos de pequeno porte, celulares, roteadores, cabos, pilhas e baterias.",
    "contato": "(61) 3246-8600 / (61) 3246-8601",
    "nome": "JK Shopping",
    "regiao_id": 4,
    "horario": "Segunda a sábado, das 10h às 22h; domingos e feriados, das 14h às 20h."
  },
  {
    "endereco": "Av. Hélio Prates, QNM 34, Área Especial 01 – M-Norte (Taguatinga)",
    "tipos_aceitos": "Eletroeletrônicos de pequeno porte, celulares, roteadores, cabos, pilhas e baterias.",
    "contato": "(61) 3246-8600 / (61) 3246-8601",
    "nome": "JK Shopping",
    "regiao_id": 4,
    "horario": "Segunda a sábado, das 10h às 22h; domingos e feriados, das 14h às 20h."
  },
];

/* ---------- Atalhos ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const lista = $("#listaPontos");
const busca = $("#busca");
const filtroRegiao = $("#filtroRegiao");
const filtroTipo = $("#filtroTipo");
const contagem = $("#contagem");
const semResultado = $("#semResultado");

/* Remove acentos e deixa minúsculo, para a busca funcionar
   com "aguas claras" ou "Águas Claras" */
const normalizar = (txt) =>
  txt.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* Evita injeção de HTML ao montar os cards */
const escapar = (txt) =>
  txt.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Preenche os selects ---------- */
function preencherSelect(select, valores) {
  [...new Set(valores)]
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      select.appendChild(opt);
    });
}
preencherSelect(filtroRegiao, PONTOS.map((p) => p.regiao));
preencherSelect(filtroTipo, PONTOS.map((p) => p.tipo));

/* ---------- Monta os cards ---------- */
function linkMapa(ponto) {
  const q = encodeURIComponent(`${ponto.nome}, ${ponto.endereco}, Brasília - DF`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function criarCard(ponto, i) {
  return `
    <article class="ponto" style="animation-delay:${i * 40}ms">
      <div class="ponto__tags">
        <span class="tag">${escapar(ponto.regiao)}</span>
        <span class="tag tag--tipo">${escapar(ponto.tipo)}</span>
      </div>
      <h3>${escapar(ponto.nome)}</h3>
      <p class="ponto__info"><span aria-hidden="true">📍</span><span>${escapar(ponto.endereco)}</span></p>
      <p class="ponto__info"><span aria-hidden="true">🕒</span><span>${escapar(ponto.horario)}</span></p>
      <p class="ponto__info"><span aria-hidden="true">♻️</span><span>${escapar(ponto.tipo_aceito)}</span></p>
      <div class="ponto__acoes">
        <a class="btn-mapa" href="${linkMapa(ponto)}" target="_blank" rel="noopener">Como chegar</a>
        <button class="btn-copiar" type="button" data-endereco="${escapar(ponto.endereco)}">Copiar endereço</button>
      </div>
    </article>`;
}

function renderizar() {
  const termo = normalizar(busca.value.trim());
  const regiao = filtroRegiao.value;
  const tipo = filtroTipo.value;

  const filtrados = PONTOS.filter((p) => {
    const texto = normalizar(`${p.nome} ${p.endereco} ${p.regiao} ${p.tipo}`);
    return (!termo || texto.includes(termo)) &&
           (!regiao || p.regiao === regiao) &&
           (!tipo || p.tipo === tipo);
  });

  lista.innerHTML = filtrados.map(criarCard).join("");
  semResultado.hidden = filtrados.length > 0;
  contagem.textContent =
    filtrados.length === 1 ? "1 ponto encontrado" : `${filtrados.length} pontos encontrados`;
}

/* Pequeno atraso na digitação para não renderizar a cada tecla */
let timer;
busca.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(renderizar, 150);
});
filtroRegiao.addEventListener("change", renderizar);
filtroTipo.addEventListener("change", renderizar);

renderizar();

/* ---------- Copiar endereço ---------- */
function mostrarToast(msg) {
  let toast = $(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("visivel");
  setTimeout(() => toast.classList.remove("visivel"), 2000);
}

lista.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-copiar");
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.dataset.endereco);
    mostrarToast("Endereço copiado!");
  } catch {
    mostrarToast("Não foi possível copiar. Selecione o texto manualmente.");
  }
});

/* ---------- Menu mobile ---------- */
const menuToggle = $("#menuToggle");
const menu = $("#menu");

menuToggle.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuToggle.classList.toggle("aberto", aberto);
  menuToggle.setAttribute("aria-expanded", aberto);
});

$$(".menu a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuToggle.classList.remove("aberto");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Destaca o item do menu da seção visível ---------- */
const secoes = $$("section[id]");
const observadorMenu = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((ent) => {
      if (ent.isIntersecting) {
        $$(".menu a").forEach((a) =>
          a.classList.toggle("ativo", a.getAttribute("href") === `#${ent.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
secoes.forEach((s) => observadorMenu.observe(s));

/* ---------- Contadores animados do banner ---------- */
function animarContador(el) {
  const alvo = Number(el.dataset.contador);
  const sufixo = el.dataset.sufixo || "";
  const duracao = 1200;
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suave = 1 - Math.pow(1 - progresso, 3);
    el.textContent = Math.round(alvo * suave) + sufixo;
    if (progresso < 1) requestAnimationFrame(passo);
  }
  requestAnimationFrame(passo);
}

const observadorContador = new IntersectionObserver((entradas, obs) => {
  entradas.forEach((ent) => {
    if (ent.isIntersecting) {
      animarContador(ent.target);
      obs.unobserve(ent.target);
    }
  });
});
$$("[data-contador]").forEach((el) => observadorContador.observe(el));

/* ---------- Botão voltar ao topo ---------- */
const voltarTopo = $("#voltarTopo");
window.addEventListener("scroll", () => {
  voltarTopo.classList.toggle("visivel", window.scrollY > 500);
});
voltarTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Ano no rodapé ---------- */
$("#ano").textContent = new Date().getFullYear();





