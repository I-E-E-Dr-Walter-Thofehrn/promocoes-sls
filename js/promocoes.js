/* MÓDULO 2 — PROMOÇÕES (Aluno 2) */

const filtro = document.getElementById("filtro-categorias");
const lista = document.getElementById("lista-promocoes");
const contador = document.getElementById("contador");
const titulo = document.getElementById("titulo-categoria");

let categoriaAtual = parametroURL("categoria") || "todas";

function desenharFiltros() {
  const chips = [{ id: "todas", nome: "Todas", icone: "✨" }].concat(CATEGORIAS);
  filtro.innerHTML = chips.map(c =>
    `<a class="chip ${c.id === categoriaAtual ? "ativo" : ""}" href="?categoria=${c.id}" data-categoria="${c.id}">
      ${c.icone} ${c.nome}</a>`
  ).join("");
}

function desenharPromocoes() {
  const todas = obterPromocoes();
  const filtradas = categoriaAtual === "todas" ? todas : todas.filter(p => p.categoria === categoriaAtual);

  titulo.textContent = categoriaAtual === "todas" ? "Todas as promoções" : nomeCategoria(categoriaAtual);
  document.title = titulo.textContent + " — Promoções SLS";
  contador.textContent = `${filtradas.length} ${filtradas.length === 1 ? "promoção encontrada" : "promoções encontradas"}`;
  lista.innerHTML = filtradas.length
    ? filtradas.map(cardPromocao).join("")
    : mensagemVazia("Ainda não há promoções nesta categoria.");
}

/* Troca a categoria sem recarregar a página */
filtro.addEventListener("click", ev => {
  const chip = ev.target.closest("[data-categoria]");
  if (!chip) return;
  ev.preventDefault();
  categoriaAtual = chip.dataset.categoria;
  history.replaceState(null, "", "?categoria=" + categoriaAtual);
  desenharFiltros();
  desenharPromocoes();
});

desenharFiltros();
desenharPromocoes();
