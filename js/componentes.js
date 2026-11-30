/* ==========================================================
   PROMOÇÕES SLS — Funções e componentes reutilizáveis
   (cards, formatação, favoritar, compartilhar, avisos)
   ========================================================== */

/* Evita que texto digitado pelo usuário vire HTML (segurança) */
function esc(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularDesconto(p) {
  return Math.round((1 - p.precoPromocional / p.precoOriginal) * 100);
}

function formatarData(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

function nomeCategoria(id) {
  const c = CATEGORIAS.find(c => c.id === id);
  return c ? c.nome : "Outros";
}

function nomeCategoriaEstab(id) {
  const c = CATEGORIAS_ESTAB.find(c => c.id === id);
  return c ? c.nome : "Outros";
}

function parametroURL(nome) {
  return new URLSearchParams(location.search).get(nome);
}

function imagemPromocao(p) {
  return p.imagem ? p.imagem : BASE + "img/categorias/" + p.categoria + ".svg";
}

function imagemEstabelecimento(e) {
  return e.logo ? e.logo : BASE + "img/estabelecimentos/" + e.id + ".svg";
}

/* ---------- Card de promoção (Aluno 2) ---------- */
function cardPromocao(p) {
  const estab = obterEstabelecimento(p.estabelecimentoId);
  const favorito = obterFavoritos().includes(p.id);
  return `
  <article class="card card-promocao">
    <div class="card-imagem">
      <img src="${esc(imagemPromocao(p))}" alt="${esc(p.titulo)}" loading="lazy">
      <span class="selo-desconto">${calcularDesconto(p)}% OFF</span>
      <button class="btn-icone btn-favoritar ${favorito ? "ativo" : ""}" data-favoritar="${p.id}"
        aria-label="Favoritar" title="Favoritar">${favorito ? "❤️" : "🤍"}</button>
    </div>
    <div class="card-corpo">
      <span class="etiqueta">${esc(nomeCategoria(p.categoria))}</span>
      <h3 class="card-titulo">${esc(p.titulo)}</h3>
      <p class="card-loja">🏪 ${esc(estab ? estab.nome : "")}</p>
      <p class="preco-de">De: <s>${formatarPreco(p.precoOriginal)}</s></p>
      <p class="preco-por">Por: <strong>${formatarPreco(p.precoPromocional)}</strong></p>
      <p class="validade">⏰ Válido até ${formatarData(p.dataFim)}</p>
    </div>
    <div class="card-rodape">
      <a class="btn btn-primario btn-bloco" href="${BASE}pages/promocao.html?id=${p.id}">Ver oferta</a>
      <button class="btn-icone" data-compartilhar="${p.id}" aria-label="Compartilhar" title="Compartilhar">🔗</button>
    </div>
  </article>`;
}

/* ---------- Card de estabelecimento (Aluno 3) ---------- */
function cardEstabelecimento(e) {
  return `
  <article class="card card-estab">
    <div class="card-estab-topo">
      <img class="logo-estab" src="${esc(imagemEstabelecimento(e))}" alt="Logo ${esc(e.nome)}" loading="lazy">
      <div>
        <h3 class="card-titulo">${esc(e.nome)}</h3>
        <span class="etiqueta">${esc(nomeCategoriaEstab(e.categoria))}</span>
      </div>
    </div>
    <ul class="lista-info">
      <li>📍 ${esc(e.endereco)}</li>
      <li>📞 ${esc(e.telefone)}</li>
      <li>🕒 ${esc(e.horario)}</li>
    </ul>
    <a class="btn btn-contorno btn-bloco" href="${BASE}pages/estabelecimento.html?id=${e.id}">Ver empresa</a>
  </article>`;
}

function mensagemVazia(texto) {
  return `<div class="vazio">🔍 ${texto}</div>`;
}

/* ---------- Aviso rápido (toast) ---------- */
function aviso(texto, tipo) {
  let caixa = document.querySelector(".toast");
  if (!caixa) {
    caixa = document.createElement("div");
    caixa.className = "toast";
    caixa.setAttribute("role", "status");
    document.body.appendChild(caixa);
  }
  caixa.textContent = texto;
  caixa.className = "toast visivel " + (tipo || "");
  clearTimeout(caixa._t);
  caixa._t = setTimeout(() => caixa.classList.remove("visivel"), 2800);
}

/* ---------- Compartilhar (Aluno 7) ---------- */
async function compartilharPromocao(id) {
  const p = obterPromocao(id);
  if (!p) return;
  const url = new URL(BASE + "pages/promocao.html?id=" + p.id, location.href).href;
  const texto = `${p.titulo} por ${formatarPreco(p.precoPromocional)} (${calcularDesconto(p)}% OFF) — Promoções SLS`;
  if (navigator.share) {
    try { await navigator.share({ title: p.titulo, text: texto, url }); } catch (e) { /* cancelado */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(texto + "\n" + url);
    aviso("🔗 Link copiado! Cole onde quiser compartilhar.", "sucesso");
  } catch (e) {
    prompt("Copie o link da promoção:", url);
  }
}

/* Delegação de eventos: funciona em qualquer card, mesmo os criados depois */
document.addEventListener("click", ev => {
  const fav = ev.target.closest("[data-favoritar]");
  if (fav) {
    const ativo = alternarFavorito(fav.dataset.favoritar);
    document.querySelectorAll(`[data-favoritar="${fav.dataset.favoritar}"]`).forEach(b => {
      b.classList.toggle("ativo", ativo);
      if (b.classList.contains("btn-icone")) b.textContent = ativo ? "❤️" : "🤍";
      else b.textContent = ativo ? "❤️ Favoritado" : "🤍 Favoritar";
    });
    aviso(ativo ? "❤️ Adicionado aos favoritos" : "Removido dos favoritos", ativo ? "sucesso" : "");
    document.dispatchEvent(new CustomEvent("favoritosAlterados"));
  }
  const comp = ev.target.closest("[data-compartilhar]");
  if (comp) compartilharPromocao(comp.dataset.compartilhar);
});

/* ---------- Validação de formulários (usada por vários módulos) ---------- */
function marcarErro(campo, mensagem) {
  const grupo = campo.closest(".campo");
  grupo.classList.add("com-erro");
  let msg = grupo.querySelector(".msg-erro");
  if (!msg) {
    msg = document.createElement("small");
    msg.className = "msg-erro";
    grupo.appendChild(msg);
  }
  msg.textContent = mensagem;
}

function limparErros(form) {
  form.querySelectorAll(".com-erro").forEach(g => g.classList.remove("com-erro"));
  form.querySelectorAll(".msg-erro").forEach(m => m.remove());
}

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/* Valida campos com o atributo "required" e retorna true/false */
function validarObrigatorios(form) {
  let ok = true;
  form.querySelectorAll("[required]:not(:disabled)").forEach(campo => {
    if (!campo.value.trim()) {
      marcarErro(campo, "Campo obrigatório.");
      ok = false;
    }
  });
  return ok;
}

/* ---------- Abas (comerciante, minha conta e admin) ----------
   Botões: <button class="aba" data-aba="nome">  Painéis: <div class="painel-aba" id="aba-nome"> */
function abrirAba(nome) {
  document.querySelectorAll(".aba").forEach(b => {
    const ativa = b.dataset.aba === nome;
    b.classList.toggle("ativa", ativa);
    b.setAttribute("aria-selected", ativa);
  });
  document.querySelectorAll(".painel-aba").forEach(p => p.classList.toggle("ativo", p.id === "aba-" + nome));
  document.dispatchEvent(new CustomEvent("abaAberta", { detail: nome }));
}

document.addEventListener("click", ev => {
  const aba = ev.target.closest(".aba[data-aba]");
  if (aba) abrirAba(aba.dataset.aba);
});

/* ---------- Máscaras simples ---------- */
function mascaraTelefone(valor) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? "(" + d : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function mascaraCNPJ(valor) {
  return valor.replace(/\D/g, "").slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function hojeISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
