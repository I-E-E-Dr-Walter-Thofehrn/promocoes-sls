/* MÓDULO 2 — DETALHES DA PROMOÇÃO (Aluno 2)
   Integra: favoritar/compartilhar (Aluno 7), mapa (Aluno 5),
   estabelecimento (Aluno 3) e denúncias (Aluno 8). */

const promo = obterPromocao(parametroURL("id"));
const detalhe = document.getElementById("detalhe");

function somenteDigitos(texto) {
  return String(texto || "").replace(/\D/g, "");
}

if (!promo) {
  detalhe.innerHTML = mensagemVazia('Promoção não encontrada. <a href="promocoes.html">Ver todas as promoções</a>');
  document.querySelector(".secao-relacionadas").classList.add("oculto");
} else {
  const estab = obterEstabelecimento(promo.estabelecimentoId);
  const favorito = obterFavoritos().includes(promo.id);
  const economia = promo.precoOriginal - promo.precoPromocional;
  const zap = "https://wa.me/55" + somenteDigitos(estab.whatsapp) +
    "?text=" + encodeURIComponent(`Olá! Vi a promoção "${promo.titulo}" no Promoções SLS.`);

  document.title = promo.titulo + " — Promoções SLS";
  document.getElementById("migalha-titulo").textContent = promo.titulo;

  detalhe.innerHTML = `
  <article class="detalhe-promocao">
    <div class="detalhe-imagem">
      <img src="${esc(imagemPromocao(promo))}" alt="${esc(promo.titulo)}">
      <span class="selo-desconto">${calcularDesconto(promo)}% OFF</span>
    </div>

    <div class="detalhe-info">
      <span class="etiqueta">${esc(nomeCategoria(promo.categoria))}</span>
      <h1>${esc(promo.titulo)}</h1>
      <p class="detalhe-descricao">${esc(promo.descricao)}</p>

      <div class="caixa-preco">
        <p class="preco-de">De: <s>${formatarPreco(promo.precoOriginal)}</s></p>
        <p class="preco-por">Por: <strong>${formatarPreco(promo.precoPromocional)}</strong></p>
        <p class="economia">Você economiza ${formatarPreco(economia)}</p>
      </div>

      <ul class="lista-info">
        <li>📅 Válido de ${formatarData(promo.dataInicio)} até <strong>${formatarData(promo.dataFim)}</strong></li>
        <li>🏪 <a href="estabelecimento.html?id=${estab.id}">${esc(estab.nome)}</a></li>
        <li>📍 ${esc(estab.endereco)}</li>
        <li>📞 ${esc(estab.telefone)}</li>
      </ul>

      <div class="acoes mt-4">
        <a class="btn btn-sucesso" href="${zap}" target="_blank" rel="noopener">💬 Chamar no WhatsApp</a>
        <button class="btn btn-contorno" data-favoritar="${promo.id}">${favorito ? "❤️ Favoritado" : "🤍 Favoritar"}</button>
        <button class="btn btn-contorno" data-compartilhar="${promo.id}">🔗 Compartilhar</button>
        <a class="btn btn-contorno" href="mapa.html?id=${estab.id}">📍 Ver no mapa</a>
      </div>

      <details class="denuncia mt-4">
        <summary>⚠️ Encontrou algum problema nesta oferta?</summary>
        <form id="form-denuncia" class="formulario mt-3" novalidate>
          <div class="campo">
            <label for="motivo">Motivo <span class="obrigatorio">*</span></label>
            <select id="motivo" required>
              <option value="">Selecione</option>
              <option>Preço diferente na loja</option>
              <option>Produto esgotado</option>
              <option>Promoção vencida</option>
              <option>Informação falsa</option>
            </select>
          </div>
          <button class="btn btn-perigo btn-pequeno" type="submit">Enviar denúncia</button>
        </form>
      </details>
    </div>
  </article>`;

  /* Denúncia (vai para o Painel Administrativo) */
  const formDenuncia = document.getElementById("form-denuncia");
  formDenuncia.addEventListener("submit", ev => {
    ev.preventDefault();
    limparErros(formDenuncia);
    if (!validarObrigatorios(formDenuncia)) return;
    const lista = obterDenuncias();
    const usuario = usuarioLogado();
    lista.push({
      id: proximoId(lista), promocaoId: promo.id, motivo: formDenuncia.motivo.value,
      usuario: usuario ? usuario.email : "visitante",
      data: new Date().toISOString().slice(0, 10), status: "aberta"
    });
    salvarDenuncias(lista);
    formDenuncia.outerHTML = '<p class="alerta alerta-sucesso mt-3">Obrigado! Sua denúncia foi enviada para a administração.</p>';
  });

  /* Ofertas parecidas: mesma categoria ou mesmo estabelecimento */
  const relacionadas = obterPromocoes()
    .filter(p => p.id !== promo.id && (p.categoria === promo.categoria || p.estabelecimentoId === promo.estabelecimentoId))
    .slice(0, 4);
  document.getElementById("relacionadas").innerHTML = relacionadas.length
    ? relacionadas.map(cardPromocao).join("")
    : mensagemVazia("Nenhuma oferta parecida no momento.");
}
