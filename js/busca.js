/* MÓDULO 4 — BUSCA E FILTROS (Aluno 4)
   Funcionamento:
   1. Lê todos os filtros da tela;
   2. Filtra a lista de promoções (texto, categoria, preço, desconto);
   3. Ordena o resultado;
   4. Redesenha os cards. Tudo acontece a cada alteração (evento "input"). */

const campoBusca = document.getElementById("q");
const selCategoria = document.getElementById("categoria");
const precoMin = document.getElementById("preco-min");
const precoMax = document.getElementById("preco-max");
const selOrdenar = document.getElementById("ordenar");
const resultados = document.getElementById("resultados");
const totalResultados = document.getElementById("total-resultados");

/* Preenche o select de categorias */
selCategoria.innerHTML += CATEGORIAS.map(c => `<option value="${c.id}">${c.icone} ${c.nome}</option>`).join("");

/* Valores vindos da URL (ex.: busca feita na página inicial) */
campoBusca.value = parametroURL("q") || "";
selCategoria.value = parametroURL("categoria") || "";

/* Remove acentos e deixa minúsculo: "Calçados" -> "calcados" */
function normalizar(texto) {
  return String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function aplicarFiltros() {
  const termo = normalizar(campoBusca.value.trim());
  const categoria = selCategoria.value;
  const min = precoMin.value === "" ? 0 : Number(precoMin.value);
  const max = precoMax.value === "" ? Infinity : Number(precoMax.value);
  const descontoMin = Number(document.querySelector('input[name="desconto"]:checked').value);

  let lista = obterPromocoes().filter(p => {
    const estab = obterEstabelecimento(p.estabelecimentoId);
    const textoCompleto = normalizar([p.titulo, p.descricao, nomeCategoria(p.categoria), estab ? estab.nome : ""].join(" "));
    return textoCompleto.includes(termo)
      && (categoria === "" || p.categoria === categoria)
      && p.precoPromocional >= min
      && p.precoPromocional <= max
      && calcularDesconto(p) >= descontoMin;
  });

  switch (selOrdenar.value) {
    case "desconto": lista.sort((a, b) => calcularDesconto(b) - calcularDesconto(a)); break;
    case "menor":    lista.sort((a, b) => a.precoPromocional - b.precoPromocional); break;
    case "maior":    lista.sort((a, b) => b.precoPromocional - a.precoPromocional); break;
    default:         lista.sort((a, b) => b.dataInicio.localeCompare(a.dataInicio) || b.id - a.id);
  }

  totalResultados.textContent = `${lista.length} ${lista.length === 1 ? "resultado" : "resultados"}` +
    (campoBusca.value.trim() ? ` para "${campoBusca.value.trim()}"` : "");
  resultados.innerHTML = lista.length
    ? lista.map(cardPromocao).join("")
    : mensagemVazia("Nenhuma promoção encontrada com esses filtros. Tente mudar a busca.");
}

/* Atualiza a cada alteração */
[campoBusca, selCategoria, precoMin, precoMax, selOrdenar].forEach(el => el.addEventListener("input", aplicarFiltros));
document.querySelectorAll('input[name="desconto"]').forEach(r => r.addEventListener("change", aplicarFiltros));
document.getElementById("form-busca").addEventListener("submit", ev => { ev.preventDefault(); aplicarFiltros(); });

document.getElementById("limpar").addEventListener("click", () => {
  document.getElementById("form-filtros").reset();
  campoBusca.value = "";
  selOrdenar.value = "recentes";
  aplicarFiltros();
});

aplicarFiltros();
