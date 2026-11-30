/* MÓDULO 6 — ÁREA DO COMERCIANTE (Aluno 6)
   Simula o uso do sistema por um estabelecimento:
   cadastro de empresa, cadastro de promoção, painel e validações. */

const boasVindas = document.getElementById("boas-vindas");
const areaEmpresa = document.getElementById("area-empresa");
const cadastroEmpresa = document.getElementById("cadastro-empresa");
const formEmpresa = document.getElementById("form-empresa");
const formPromocao = document.getElementById("form-promocao");
const dadosAcesso = document.getElementById("dados-acesso");

let usuario = usuarioLogado();
let empresa = usuario && usuario.estabelecimentoId ? obterEstabelecimento(usuario.estabelecimentoId) : null;
let imagemSelecionada = null; // imagem (base64) escolhida no formulário de promoção

/* Grupo usado nos filtros do mapa, conforme a categoria da empresa */
const GRUPO_POR_CATEGORIA = {
  restaurantes: "alimentacao", supermercados: "mercados",
  lojas: "lojas", farmacias: "lojas", roupas: "lojas", construcao: "lojas",
  oficinas: "servicos", beleza: "servicos", servicos: "servicos"
};

/* Preenche os selects */
document.getElementById("empresa-categoria").innerHTML += CATEGORIAS_ESTAB.map(c => `<option value="${c.id}">${c.nome}</option>`).join("");
document.getElementById("promo-categoria").innerHTML += CATEGORIAS.map(c => `<option value="${c.id}">${c.nome}</option>`).join("");

/* Máscaras */
document.getElementById("cnpj").addEventListener("input", e => e.target.value = mascaraCNPJ(e.target.value));
["telefone", "whatsapp"].forEach(id =>
  document.getElementById(id).addEventListener("input", e => e.target.value = mascaraTelefone(e.target.value)));

/* ================= Tela inicial ================= */
function iniciar() {
  if (empresa) {
    boasVindas.classList.add("oculto");
    cadastroEmpresa.classList.add("oculto");
    areaEmpresa.classList.remove("oculto");
    // o mesmo formulário de cadastro é reaproveitado para editar
    document.getElementById("aba-empresa").appendChild(cadastroEmpresa.firstElementChild);
    document.getElementById("titulo-form-empresa").textContent = "Dados da empresa";
    preencherFormEmpresa();
    desenharPainel();
  } else {
    boasVindas.classList.remove("oculto");
    if (usuario) {
      document.querySelector("#boas-vindas .dica").classList.add("oculto");
      document.querySelector('#acoes-boas-vindas a').classList.add("oculto");
    }
  }
  // quem já está logado não precisa criar e-mail e senha
  const precisaAcesso = !usuario;
  dadosAcesso.classList.toggle("oculto", !precisaAcesso);
  dadosAcesso.querySelectorAll("input").forEach(i => i.disabled = !precisaAcesso);
}

document.getElementById("btn-iniciar-cadastro").addEventListener("click", () => {
  boasVindas.classList.add("oculto");
  cadastroEmpresa.classList.remove("oculto");
  document.getElementById("empresa-nome").focus();
});

document.getElementById("cancelar-empresa").addEventListener("click", () => {
  if (empresa) { preencherFormEmpresa(); abrirAba("painel"); return; }
  cadastroEmpresa.classList.add("oculto");
  boasVindas.classList.remove("oculto");
});

/* ================= Cadastro / edição da empresa ================= */
function preencherFormEmpresa() {
  const f = formEmpresa;
  f.querySelector("#empresa-nome").value = empresa.nome;
  f.querySelector("#cnpj").value = empresa.cnpj || "";
  f.querySelector("#empresa-categoria").value = empresa.categoria;
  f.querySelector("#endereco").value = empresa.endereco;
  f.querySelector("#telefone").value = empresa.telefone;
  f.querySelector("#whatsapp").value = empresa.whatsapp || "";
  f.querySelector("#instagram").value = empresa.instagram || "";
  f.querySelector("#horario").value = empresa.horario || "";
  f.querySelector("#empresa-descricao").value = empresa.descricao;
}

function digitos(v) { return v.replace(/\D/g, ""); }

formEmpresa.addEventListener("submit", ev => {
  ev.preventDefault();
  limparErros(formEmpresa);
  let ok = validarObrigatorios(formEmpresa);

  const cnpj = formEmpresa.querySelector("#cnpj");
  const tel = formEmpresa.querySelector("#telefone");
  const zap = formEmpresa.querySelector("#whatsapp");
  if (cnpj.value && digitos(cnpj.value).length !== 14) { marcarErro(cnpj, "O CNPJ deve ter 14 números."); ok = false; }
  if (tel.value && digitos(tel.value).length < 10) { marcarErro(tel, "Telefone incompleto. Use DDD + número."); ok = false; }
  if (zap.value && digitos(zap.value).length < 10) { marcarErro(zap, "WhatsApp incompleto. Use DDD + número."); ok = false; }

  const email = document.getElementById("acesso-email");
  const senha = document.getElementById("acesso-senha");
  if (!email.disabled) {
    if (email.value && !emailValido(email.value)) { marcarErro(email, "Informe um e-mail válido."); ok = false; }
    else if (email.value && buscarUsuarioPorEmail(email.value)) { marcarErro(email, "Este e-mail já está cadastrado. Faça login."); ok = false; }
    if (senha.value && senha.value.length < 6) { marcarErro(senha, "A senha deve ter pelo menos 6 caracteres."); ok = false; }
  }

  if (!ok) {
    formEmpresa.querySelector(".com-erro input, .com-erro select, .com-erro textarea").focus();
    aviso("Verifique os campos destacados.", "erro");
    return;
  }

  const categoria = formEmpresa.querySelector("#empresa-categoria").value;
  const dados = {
    id: empresa ? empresa.id : novoIdEstabelecimento(),
    nome: formEmpresa.querySelector("#empresa-nome").value.trim(),
    cnpj: cnpj.value,
    categoria,
    grupo: GRUPO_POR_CATEGORIA[categoria] || "lojas",
    endereco: formEmpresa.querySelector("#endereco").value.trim(),
    telefone: tel.value,
    whatsapp: zap.value,
    instagram: formEmpresa.querySelector("#instagram").value.trim(),
    horario: formEmpresa.querySelector("#horario").value.trim() || "Consulte",
    descricao: formEmpresa.querySelector("#empresa-descricao").value.trim(),
    // posição no mapa: mantém a atual ou sorteia uma dentro da cidade
    x: empresa ? empresa.x : Math.round(10 + Math.random() * 65),
    y: empresa ? empresa.y : Math.round(15 + Math.random() * 70)
  };
  salvarEstabelecimentoExtra(dados);

  if (!empresa) {
    let conta;
    if (usuario) {
      conta = obterUsuarios().find(u => u.id === usuario.id);
    } else {
      conta = cadastrarUsuario(dados.nome, email.value.trim(), senha.value, "comerciante");
    }
    conta.tipo = conta.tipo === "admin" ? "admin" : "comerciante";
    conta.estabelecimentoId = dados.id;
    atualizarUsuario(conta);
    iniciarSessao(conta);
    alert("Empresa cadastrada com sucesso! Agora cadastre sua primeira promoção.");
    location.reload();
    return;
  }

  empresa = dados;
  desenharPainel();
  abrirAba("painel");
  aviso("✅ Dados da empresa atualizados.", "sucesso");
});

/* ================= Painel ================= */
function situacao(p) {
  const hoje = hojeISO();
  if (p.dataFim < hoje) return { texto: "Vencida", classe: "status-vencida" };
  if (p.dataInicio > hoje) return { texto: "Agendada", classe: "status-agendada" };
  return { texto: "Ativa", classe: "status-ativa" };
}

function desenharPainel() {
  const minhas = obterPromocoes().filter(p => p.estabelecimentoId === empresa.id);
  const ativas = minhas.filter(p => situacao(p).texto === "Ativa");

  document.getElementById("painel-nome-empresa").textContent = empresa.nome;
  document.getElementById("link-perfil").href = "estabelecimento.html?id=" + empresa.id;
  document.getElementById("stat-total").textContent = ativas.length;
  document.getElementById("stat-desconto").textContent = minhas.length
    ? Math.round(minhas.reduce((s, p) => s + calcularDesconto(p), 0) / minhas.length) + "%" : "0%";
  const proxima = ativas.map(p => p.dataFim).sort()[0];
  document.getElementById("stat-vence").textContent = proxima ? formatarData(proxima) : "—";

  document.getElementById("minhas-promocoes").innerHTML = minhas.length ? minhas.map(p => {
    const s = situacao(p);
    return `
    <div class="item-promocao caixa">
      <img src="${esc(imagemPromocao(p))}" alt="">
      <div class="item-promocao-info">
        <h4>${esc(p.titulo)}</h4>
        <p><s>${formatarPreco(p.precoOriginal)}</s> → <strong>${formatarPreco(p.precoPromocional)}</strong> · ${calcularDesconto(p)}% OFF</p>
        <p class="dica">${formatarData(p.dataInicio)} a ${formatarData(p.dataFim)} <span class="status ${s.classe}">${s.texto}</span></p>
      </div>
      <div class="acoes">
        <a class="btn btn-contorno btn-pequeno" href="promocao.html?id=${p.id}">Ver</a>
        <button class="btn btn-contorno btn-pequeno" data-editar="${p.id}">Editar</button>
        <button class="btn btn-perigo btn-pequeno" data-excluir="${p.id}">Excluir</button>
      </div>
    </div>`;
  }).join("") : mensagemVazia('Você ainda não tem promoções. Clique em "+ NOVA PROMOÇÃO".');
}

document.getElementById("minhas-promocoes").addEventListener("click", ev => {
  const editar = ev.target.closest("[data-editar]");
  const excluir = ev.target.closest("[data-excluir]");
  if (editar) editarPromocao(Number(editar.dataset.editar));
  if (excluir) {
    const p = obterPromocao(excluir.dataset.excluir);
    if (confirm(`Excluir a promoção "${p.titulo}"?`)) {
      removerPromocao(p.id);
      desenharPainel();
      aviso("Promoção excluída.");
    }
  }
});

document.getElementById("btn-nova-promocao").addEventListener("click", () => { limparFormPromocao(); abrirAba("promocao"); });

/* ================= Cadastro / edição de promoção ================= */
const precoNormal = document.getElementById("preco-normal");
const precoPromo = document.getElementById("preco-promocional");
const inputImagem = document.getElementById("imagem");
const previewImagem = document.getElementById("preview-imagem");

function atualizarPreviewDesconto() {
  const n = Number(precoNormal.value), p = Number(precoPromo.value);
  document.getElementById("preview-desconto").value = n > 0 && p > 0 && p < n
    ? Math.round((1 - p / n) * 100) + "% OFF" : "—";
}
precoNormal.addEventListener("input", atualizarPreviewDesconto);
precoPromo.addEventListener("input", atualizarPreviewDesconto);

function mostrarPreview(src) {
  previewImagem.src = src || "";
  previewImagem.classList.toggle("oculto", !src);
}

inputImagem.addEventListener("change", () => {
  limparErros(formPromocao);
  const arquivo = inputImagem.files[0];
  if (!arquivo) return;
  if (!arquivo.type.startsWith("image/")) {
    marcarErro(inputImagem, "Escolha um arquivo de imagem.");
    inputImagem.value = "";
    return;
  }
  if (arquivo.size > 300 * 1024) {
    marcarErro(inputImagem, "Imagem muito grande (máximo 300 KB).");
    inputImagem.value = "";
    return;
  }
  const leitor = new FileReader();
  leitor.onload = () => { imagemSelecionada = leitor.result; mostrarPreview(imagemSelecionada); };
  leitor.readAsDataURL(arquivo);
});

function limparFormPromocao() {
  formPromocao.reset();
  limparErros(formPromocao);
  document.getElementById("promo-id").value = "";
  document.getElementById("data-inicial").value = hojeISO();
  document.getElementById("titulo-form-promocao").textContent = "Cadastrar promoção";
  imagemSelecionada = null;
  mostrarPreview(null);
  atualizarPreviewDesconto();
}

function editarPromocao(id) {
  const p = obterPromocao(id);
  limparFormPromocao();
  document.getElementById("titulo-form-promocao").textContent = "Editar promoção";
  document.getElementById("promo-id").value = p.id;
  document.getElementById("produto").value = p.titulo;
  document.getElementById("promo-descricao").value = p.descricao;
  precoNormal.value = p.precoOriginal;
  precoPromo.value = p.precoPromocional;
  document.getElementById("promo-categoria").value = p.categoria;
  document.getElementById("data-inicial").value = p.dataInicio;
  document.getElementById("data-final").value = p.dataFim;
  imagemSelecionada = p.imagem || null;
  mostrarPreview(imagemSelecionada);
  atualizarPreviewDesconto();
  abrirAba("promocao");
}

document.getElementById("cancelar-promocao").addEventListener("click", () => { limparFormPromocao(); abrirAba("painel"); });

formPromocao.addEventListener("submit", ev => {
  ev.preventDefault();
  limparErros(formPromocao);
  let ok = validarObrigatorios(formPromocao);

  const normal = Number(precoNormal.value);
  const promocional = Number(precoPromo.value);
  const inicio = document.getElementById("data-inicial");
  const fim = document.getElementById("data-final");
  const idEdicao = Number(document.getElementById("promo-id").value) || null;

  if (precoNormal.value && normal <= 0) { marcarErro(precoNormal, "Informe um valor maior que zero."); ok = false; }
  if (precoPromo.value && promocional <= 0) { marcarErro(precoPromo, "Informe um valor maior que zero."); ok = false; }
  else if (precoPromo.value && precoNormal.value && promocional >= normal) {
    marcarErro(precoPromo, "O preço promocional deve ser menor que o preço normal."); ok = false;
  }
  if (inicio.value && fim.value && fim.value < inicio.value) { marcarErro(fim, "A data final deve ser igual ou posterior à data inicial."); ok = false; }
  if (!idEdicao && fim.value && fim.value < hojeISO()) { marcarErro(fim, "A data final já passou."); ok = false; }

  if (!ok) {
    formPromocao.querySelector(".com-erro input, .com-erro select, .com-erro textarea").focus();
    aviso("Verifique os campos destacados.", "erro");
    return;
  }

  const anterior = idEdicao ? obterPromocao(idEdicao) : null;
  const promo = {
    id: idEdicao || novoIdPromocao(),
    titulo: document.getElementById("produto").value.trim(),
    descricao: document.getElementById("promo-descricao").value.trim(),
    categoria: document.getElementById("promo-categoria").value,
    estabelecimentoId: empresa.id,
    precoOriginal: normal,
    precoPromocional: promocional,
    dataInicio: inicio.value,
    dataFim: fim.value,
    destaque: anterior ? anterior.destaque : false
  };
  if (imagemSelecionada) promo.imagem = imagemSelecionada;

  salvarPromocaoExtra(promo);
  limparFormPromocao();
  desenharPainel();
  abrirAba("painel");
  aviso(idEdicao ? "✅ Promoção atualizada." : "✅ Promoção cadastrada!", "sucesso");
});

/* Abrir a aba "Nova promoção" já limpa, se for clicada diretamente */
document.addEventListener("abaAberta", ev => {
  if (ev.detail === "promocao" && !document.getElementById("promo-id").value && !document.getElementById("produto").value) {
    limparFormPromocao();
  }
});

iniciar();
