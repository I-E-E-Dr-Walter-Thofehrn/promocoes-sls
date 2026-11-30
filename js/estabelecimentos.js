/* MÓDULO 3 — ESTABELECIMENTOS (Aluno 3) */

const filtroEstab = document.getElementById("filtro-estab");
const listaEstab = document.getElementById("lista-estab");
const buscaEstab = document.getElementById("busca-estab");
let categoriaEstab = parametroURL("categoria") || "todas";

function desenharFiltrosEstab() {
  const chips = [{ id: "todas", nome: "Todos" }].concat(CATEGORIAS_ESTAB);
  filtroEstab.innerHTML = chips.map(c =>
    `<button class="chip ${c.id === categoriaEstab ? "ativo" : ""}" data-categoria="${c.id}">${c.nome}</button>`
  ).join("");
}

function desenharEstabelecimentos() {
  const termo = buscaEstab.value.trim().toLowerCase();
  const lista = obterEstabelecimentos()
    .filter(e => categoriaEstab === "todas" || e.categoria === categoriaEstab)
    .filter(e => e.nome.toLowerCase().includes(termo));
  listaEstab.innerHTML = lista.length
    ? lista.map(cardEstabelecimento).join("")
    : mensagemVazia("Nenhum estabelecimento encontrado.");
}

filtroEstab.addEventListener("click", ev => {
  const chip = ev.target.closest("[data-categoria]");
  if (!chip) return;
  categoriaEstab = chip.dataset.categoria;
  desenharFiltrosEstab();
  desenharEstabelecimentos();
});
buscaEstab.addEventListener("input", desenharEstabelecimentos);

desenharFiltrosEstab();
desenharEstabelecimentos();
