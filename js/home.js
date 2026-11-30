/* MÓDULO 1 — PÁGINA INICIAL (Aluno 1) */

const promocoes = obterPromocoes();
const estabelecimentos = obterEstabelecimentos();

/* Números do banner */
document.getElementById("total-promocoes").textContent = promocoes.length;
document.getElementById("total-estabelecimentos").textContent = estabelecimentos.length;
document.getElementById("maior-desconto").textContent =
  Math.max(0, ...promocoes.map(calcularDesconto)) + "%";

/* Categorias com a quantidade de ofertas */
document.getElementById("lista-categorias").innerHTML = CATEGORIAS.map(c => {
  const qtd = promocoes.filter(p => p.categoria === c.id).length;
  return `<a class="categoria-item" href="pages/promocoes.html?categoria=${c.id}">
    <span class="icone">${c.icone}</span>${c.nome}
    <small>${qtd} ${qtd === 1 ? "oferta" : "ofertas"}</small>
  </a>`;
}).join("");

/* Até 8 promoções em destaque */
const destaques = promocoes.filter(p => p.destaque).slice(0, 8);
document.getElementById("lista-destaques").innerHTML = destaques.map(cardPromocao).join("");

/* 4 estabelecimentos */
document.getElementById("lista-estabelecimentos").innerHTML =
  estabelecimentos.slice(0, 4).map(cardEstabelecimento).join("");
