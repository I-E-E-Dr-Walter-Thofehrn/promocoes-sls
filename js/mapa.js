/* MÓDULO 5 — MAPA (Aluno 5)
   Cada estabelecimento tem as coordenadas x/y (em %) no mapa ilustrativo.
   Os pontos (📍) são posicionados com CSS "position: absolute". */

const mapa = document.getElementById("mapa");
const filtroMapa = document.getElementById("filtro-mapa");
const listaMapa = document.getElementById("lista-mapa");
const info = document.getElementById("info-estab");

let grupoAtual = "todos";
let selecionado = Number(parametroURL("id")) || null;

function estabelecimentosVisiveis() {
  return obterEstabelecimentos().filter(e => grupoAtual === "todos" || e.grupo === grupoAtual);
}

function desenharFiltrosMapa() {
  filtroMapa.innerHTML = GRUPOS_MAPA.map(g =>
    `<button class="chip ${g.id === grupoAtual ? "ativo" : ""}" data-grupo="${g.id}">${g.nome}</button>`
  ).join("");
}

function desenharPontos() {
  const lista = estabelecimentosVisiveis();

  mapa.innerHTML = lista.map(e => `
    <button class="pino ${e.id === selecionado ? "pino-ativo" : ""}" data-id="${e.id}"
      style="left:${e.x}%;top:${e.y}%" aria-label="${esc(e.nome)}">
      📍<span class="pino-nome">${esc(e.nome)}</span>
    </button>`).join("");

  listaMapa.innerHTML = lista.length ? lista.map(e => {
    const qtd = obterPromocoes().filter(p => p.estabelecimentoId === e.id).length;
    return `<li><button class="item-mapa ${e.id === selecionado ? "ativo" : ""}" data-id="${e.id}">
      📍 <span><strong>${esc(e.nome)}</strong><small>${esc(nomeCategoriaEstab(e.categoria))} · ${qtd} ${qtd === 1 ? "oferta" : "ofertas"}</small></span>
    </button></li>`;
  }).join("") : `<li class="dica">Nenhum estabelecimento neste filtro.</li>`;
}

function mostrarInformacoes() {
  const e = obterEstabelecimento(selecionado);
  if (!e || !estabelecimentosVisiveis().some(v => v.id === e.id)) {
    info.innerHTML = `<p class="dica">👆 Selecione um estabelecimento no mapa ou na lista abaixo.</p>`;
    return;
  }
  const promos = obterPromocoes().filter(p => p.estabelecimentoId === e.id);
  const melhor = promos.sort((a, b) => calcularDesconto(b) - calcularDesconto(a))[0];
  info.innerHTML = `
    <div class="info-topo">
      <img src="${esc(imagemEstabelecimento(e))}" alt="" width="52" height="52">
      <div><h2>${esc(e.nome)}</h2><span class="etiqueta">${esc(nomeCategoriaEstab(e.categoria))}</span></div>
    </div>
    <ul class="lista-info mt-3">
      <li>📍 ${esc(e.endereco)}</li>
      <li>📞 ${esc(e.telefone)}</li>
      <li>🕒 ${esc(e.horario)}</li>
      <li>🏷️ ${promos.length} ${promos.length === 1 ? "promoção ativa" : "promoções ativas"}</li>
    </ul>
    ${melhor ? `<p class="melhor-oferta">🔥 <a href="promocao.html?id=${melhor.id}">${esc(melhor.titulo)}</a> — ${calcularDesconto(melhor)}% OFF</p>` : ""}
    <a class="btn btn-primario btn-bloco mt-3" href="estabelecimento.html?id=${e.id}">Ver empresa</a>`;
}

function selecionar(id) {
  selecionado = Number(id);
  desenharPontos();
  mostrarInformacoes();
  if (window.innerWidth < 900) info.scrollIntoView({ behavior: "smooth", block: "start" });
}

mapa.addEventListener("click", ev => {
  const pino = ev.target.closest("[data-id]");
  if (pino) selecionar(pino.dataset.id);
});
listaMapa.addEventListener("click", ev => {
  const item = ev.target.closest("[data-id]");
  if (item) selecionar(item.dataset.id);
});
filtroMapa.addEventListener("click", ev => {
  const chip = ev.target.closest("[data-grupo]");
  if (!chip) return;
  grupoAtual = chip.dataset.grupo;
  desenharFiltrosMapa();
  desenharPontos();
  mostrarInformacoes();
});

desenharFiltrosMapa();
desenharPontos();
mostrarInformacoes();
