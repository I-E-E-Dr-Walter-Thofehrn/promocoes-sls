/* MÓDULO 3 — PERFIL DO ESTABELECIMENTO (Aluno 3) */

const estab = obterEstabelecimento(parametroURL("id"));
const topo = document.getElementById("perfil-topo");
const conteudo = document.getElementById("perfil-conteudo");

if (!estab) {
  topo.innerHTML = "<h1>Estabelecimento não encontrado</h1>";
  conteudo.innerHTML = mensagemVazia('<a href="estabelecimentos.html">Voltar para a lista de estabelecimentos</a>');
} else {
  document.title = estab.nome + " — Promoções SLS";
  const promos = obterPromocoes().filter(p => p.estabelecimentoId === estab.id);
  const insta = String(estab.instagram || "").replace("@", "");
  const zap = String(estab.whatsapp || "").replace(/\D/g, "");

  topo.innerHTML = `
    <p class="migalhas"><a href="../index.html">Início</a> › <a href="estabelecimentos.html">Estabelecimentos</a> › ${esc(estab.nome)}</p>
    <div class="perfil-cabecalho">
      <img class="perfil-logo" src="${esc(imagemEstabelecimento(estab))}" alt="Logo ${esc(estab.nome)}">
      <div>
        <span class="etiqueta etiqueta-clara">${esc(nomeCategoriaEstab(estab.categoria))}</span>
        <h1>${esc(estab.nome)}</h1>
        <p>${esc(estab.descricao)}</p>
      </div>
    </div>`;

  conteudo.innerHTML = `
    <aside class="caixa perfil-info">
      <h2>Informações</h2>
      <ul class="lista-info">
        <li>📍 <strong>Endereço:</strong> ${esc(estab.endereco)}</li>
        <li>📞 <strong>Telefone:</strong> ${esc(estab.telefone)}</li>
        <li>🕒 <strong>Horário:</strong> ${esc(estab.horario)}</li>
      </ul>
      <h3>Redes sociais</h3>
      <div class="acoes">
        ${insta ? `<a class="btn btn-contorno btn-pequeno" href="https://instagram.com/${encodeURIComponent(insta)}" target="_blank" rel="noopener">📷 ${esc(estab.instagram)}</a>` : ""}
        ${zap ? `<a class="btn btn-sucesso btn-pequeno" href="https://wa.me/55${zap}" target="_blank" rel="noopener">💬 WhatsApp</a>` : ""}
      </div>

      <h3>Localização</h3>
      <a class="mapa-area mapa-mini" href="mapa.html?id=${estab.id}" title="Abrir no mapa">
        <span class="pino pino-ativo" style="left:${estab.x}%;top:${estab.y}%">📍</span>
      </a>
      <a class="btn btn-contorno btn-bloco mt-3" href="mapa.html?id=${estab.id}">Abrir no mapa</a>
    </aside>

    <div>
      <div class="secao-titulo">
        <h2>Promoções de ${esc(estab.nome)}</h2>
        <span class="etiqueta">${promos.length} ${promos.length === 1 ? "oferta" : "ofertas"}</span>
      </div>
      <div class="grade">
        ${promos.length ? promos.map(cardPromocao).join("") : mensagemVazia("Este estabelecimento ainda não tem promoções ativas.")}
      </div>
    </div>`;
}
