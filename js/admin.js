/* MÓDULO 8 — PAINEL ADMINISTRATIVO (Aluno 8) */

const admin = usuarioLogado();

if (!admin || admin.tipo !== "admin") {
  document.getElementById("sem-acesso").classList.remove("oculto");
} else {
  document.getElementById("painel-admin").classList.remove("oculto");
  desenharTudo();
}

function tabela(cabecalhos, linhas) {
  if (!linhas.length) return mensagemVazia("Nenhum registro.");
  return `<table class="tabela">
    <thead><tr>${cabecalhos.map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${linhas.join("")}</tbody>
  </table>`;
}

function desenharResumo() {
  const abertas = obterDenuncias().filter(d => d.status === "aberta").length;
  const itens = [
    ["👥", obterUsuarios().length, "Usuários"],
    ["🏪", obterEstabelecimentos().length, "Estabelecimentos"],
    ["🏷️", obterPromocoes().length, "Promoções"],
    ["🗂️", CATEGORIAS.length, "Categorias"],
    ["⚠️", abertas, "Denúncias abertas"]
  ];
  document.getElementById("resumo").innerHTML = itens.map(([icone, num, rotulo]) =>
    `<div class="caixa card-resumo"><span>${icone}</span><strong>${num}</strong><small>${rotulo}</small></div>`).join("");
}

function desenharUsuarios() {
  const linhas = obterUsuarios().map(u => `<tr>
    <td>${u.id}</td><td>${esc(u.nome)}</td><td>${esc(u.email)}</td>
    <td><span class="status status-${u.tipo}">${u.tipo}</span></td>
    <td>${u.id === admin.id ? '<span class="dica">você</span>'
      : `<button class="btn btn-perigo btn-pequeno" data-acao="excluir-usuario" data-id="${u.id}">Excluir</button>`}</td>
  </tr>`);
  document.getElementById("tabela-usuarios").innerHTML = tabela(["ID", "Nome", "E-mail", "Tipo", "Ações"], linhas);
}

function desenharEstabelecimentos() {
  const promos = obterPromocoes();
  const linhas = obterEstabelecimentos().map(e => `<tr>
    <td>${e.id}</td><td>${esc(e.nome)}</td><td>${esc(nomeCategoriaEstab(e.categoria))}</td>
    <td>${esc(e.telefone)}</td><td>${promos.filter(p => p.estabelecimentoId === e.id).length}</td>
    <td class="acoes">
      <a class="btn btn-contorno btn-pequeno" href="estabelecimento.html?id=${e.id}">Ver</a>
      <button class="btn btn-perigo btn-pequeno" data-acao="excluir-estab" data-id="${e.id}">Excluir</button>
    </td>
  </tr>`);
  document.getElementById("tabela-estabelecimentos").innerHTML =
    tabela(["ID", "Nome", "Categoria", "Telefone", "Promoções", "Ações"], linhas);
}

function desenharPromocoes() {
  const linhas = obterPromocoes().map(p => {
    const e = obterEstabelecimento(p.estabelecimentoId);
    return `<tr>
      <td>${p.id}</td><td>${esc(p.titulo)}</td><td>${esc(e ? e.nome : "")}</td>
      <td>${formatarPreco(p.precoPromocional)}</td><td>${calcularDesconto(p)}%</td><td>${formatarData(p.dataFim)}</td>
      <td><label class="interruptor"><input type="checkbox" data-acao="destaque" data-id="${p.id}" ${p.destaque ? "checked" : ""}> ⭐</label></td>
      <td class="acoes">
        <a class="btn btn-contorno btn-pequeno" href="promocao.html?id=${p.id}">Ver</a>
        <button class="btn btn-perigo btn-pequeno" data-acao="excluir-promocao" data-id="${p.id}">Excluir</button>
      </td>
    </tr>`;
  });
  document.getElementById("tabela-promocoes").innerHTML =
    tabela(["ID", "Produto", "Estabelecimento", "Preço", "Desconto", "Validade", "Destaque", "Ações"], linhas);
}

function desenharCategorias() {
  const promos = obterPromocoes();
  const linhas = CATEGORIAS.map((c, i) => `<tr>
    <td>${i + 1}</td><td>${c.icone}</td><td>${c.nome}</td><td><code>${c.id}</code></td>
    <td>${promos.filter(p => p.categoria === c.id).length}</td>
  </tr>`);
  document.getElementById("tabela-categorias").innerHTML =
    tabela(["ID", "Ícone", "Nome", "Identificador (slug)", "Promoções"], linhas);
}

function desenharDenuncias() {
  const linhas = obterDenuncias().map(d => {
    const p = obterPromocao(d.promocaoId);
    return `<tr>
      <td>${d.id}</td>
      <td>${p ? `<a href="promocao.html?id=${p.id}">${esc(p.titulo)}</a>` : '<span class="dica">(removida)</span>'}</td>
      <td>${esc(d.motivo)}</td><td>${esc(d.usuario)}</td><td>${formatarData(d.data)}</td>
      <td><span class="status status-${d.status}">${d.status}</span></td>
      <td class="acoes">
        ${d.status === "aberta" ? `<button class="btn btn-sucesso btn-pequeno" data-acao="resolver" data-id="${d.id}">Resolver</button>` : ""}
        ${p && d.status === "aberta" ? `<button class="btn btn-perigo btn-pequeno" data-acao="remover-denunciada" data-id="${d.id}">Remover promoção</button>` : ""}
      </td>
    </tr>`;
  });
  document.getElementById("tabela-denuncias").innerHTML =
    tabela(["ID", "Promoção", "Motivo", "Usuário", "Data", "Status", "Ações"], linhas);
}

function desenharTudo() {
  desenharResumo();
  desenharUsuarios();
  desenharEstabelecimentos();
  desenharPromocoes();
  desenharCategorias();
  desenharDenuncias();
}

function resolverDenuncia(id) {
  const lista = obterDenuncias();
  const d = lista.find(x => x.id === id);
  d.status = "resolvida";
  salvarDenuncias(lista);
  return d;
}

/* Ações dos botões (delegação de eventos) */
document.getElementById("painel-admin").addEventListener("click", ev => {
  const alvo = ev.target.closest("[data-acao]");
  if (!alvo || alvo.type === "checkbox") return;
  const id = Number(alvo.dataset.id);

  switch (alvo.dataset.acao) {
    case "excluir-usuario":
      if (confirm("Excluir este usuário?")) { removerUsuario(id); aviso("Usuário excluído."); }
      break;
    case "excluir-estab":
      if (confirm("Excluir este estabelecimento? As promoções dele deixarão de aparecer.")) { removerEstabelecimento(id); aviso("Estabelecimento excluído."); }
      break;
    case "excluir-promocao":
      if (confirm("Excluir esta promoção?")) { removerPromocao(id); aviso("Promoção excluída."); }
      break;
    case "resolver":
      resolverDenuncia(id); aviso("Denúncia marcada como resolvida.", "sucesso");
      break;
    case "remover-denunciada":
      if (confirm("Remover a promoção denunciada e resolver a denúncia?")) {
        const d = resolverDenuncia(id);
        removerPromocao(d.promocaoId);
        aviso("Promoção removida.", "sucesso");
      }
      break;
  }
  desenharTudo();
});

/* Marcar/desmarcar destaque (aparece na página inicial e em Destaques) */
document.getElementById("painel-admin").addEventListener("change", ev => {
  if (ev.target.dataset.acao !== "destaque") return;
  const p = obterPromocao(ev.target.dataset.id);
  p.destaque = ev.target.checked;
  salvarPromocaoExtra(p);
  aviso(p.destaque ? "⭐ Promoção marcada como destaque." : "Destaque removido.");
});

document.getElementById("restaurar").addEventListener("click", () => {
  if (confirm("Apagar tudo o que foi cadastrado no navegador e voltar aos dados de demonstração?")) {
    restaurarDadosDemo();
    location.href = "login.html?voltar=admin.html";
  }
});

document.getElementById("sair-admin").addEventListener("click", () => {
  encerrarSessao();
  location.href = "../index.html";
});
