/* DESTAQUES (integra o Módulo 2 — Promoções) */

const todasPromocoes = obterPromocoes();
const hoje = hojeISO();

function preencher(id, lista, vazio) {
  document.getElementById(id).innerHTML = lista.length ? lista.map(cardPromocao).join("") : mensagemVazia(vazio);
}

preencher("lista-escolhidas", todasPromocoes.filter(p => p.destaque), "Nenhuma promoção marcada como destaque.");

preencher("lista-descontos",
  [...todasPromocoes].sort((a, b) => calcularDesconto(b) - calcularDesconto(a)).slice(0, 4),
  "Nenhuma promoção cadastrada.");

preencher("lista-ultimos",
  todasPromocoes.filter(p => p.dataFim >= hoje).sort((a, b) => a.dataFim.localeCompare(b.dataFim)).slice(0, 4),
  "Nenhuma promoção perto de vencer.");
