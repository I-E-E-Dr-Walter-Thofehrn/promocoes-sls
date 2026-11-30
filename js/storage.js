/* ==========================================================
   PROMOÇÕES SLS — Camada de dados (simula o banco com localStorage)
   Responsável: Aluno 8 (Integração)
   Atenção: protótipo didático. Em produção, senhas e dados
   ficam no servidor (banco.sql), nunca no navegador.
   ========================================================== */

const CHAVES = {
  usuarios: "sls_usuarios",
  sessao: "sls_sessao",
  favoritos: "sls_favoritos",
  promocoesExtras: "sls_promocoes_extras",
  promocoesRemovidas: "sls_promocoes_removidas",
  estabelecimentosExtras: "sls_estabelecimentos_extras",
  estabelecimentosRemovidos: "sls_estabelecimentos_removidos",
  usuariosRemovidos: "sls_usuarios_removidos",
  denuncias: "sls_denuncias",
  mensagens: "sls_mensagens"
};

function lerLS(chave, padrao) {
  try {
    const valor = localStorage.getItem(chave);
    return valor ? JSON.parse(valor) : padrao;
  } catch (e) {
    return padrao;
  }
}

function salvarLS(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (e) {
    alert("Não foi possível salvar os dados no navegador (espaço cheio?).");
    return false;
  }
}

/* Junta a lista base com a lista salva: itens salvos com o mesmo id substituem o original */
function mesclarPorId(base, extras) {
  const mapa = new Map(base.map(item => [item.id, item]));
  extras.forEach(item => mapa.set(item.id, item));
  return Array.from(mapa.values());
}

function proximoId(lista) {
  return lista.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

/* ---------- Estabelecimentos ---------- */
function obterEstabelecimentos() {
  const removidos = lerLS(CHAVES.estabelecimentosRemovidos, []);
  const extras = lerLS(CHAVES.estabelecimentosExtras, []);
  return mesclarPorId(ESTABELECIMENTOS, extras).filter(e => !removidos.includes(e.id));
}

function obterEstabelecimento(id) {
  return obterEstabelecimentos().find(e => e.id === Number(id));
}

function salvarEstabelecimentoExtra(estab) {
  const extras = lerLS(CHAVES.estabelecimentosExtras, []);
  const i = extras.findIndex(e => e.id === estab.id);
  if (i >= 0) extras[i] = estab; else extras.push(estab);
  salvarLS(CHAVES.estabelecimentosExtras, extras);
}

function removerEstabelecimento(id) {
  const removidos = lerLS(CHAVES.estabelecimentosRemovidos, []);
  if (!removidos.includes(id)) removidos.push(id);
  salvarLS(CHAVES.estabelecimentosRemovidos, removidos);
}

/* ---------- Promoções ---------- */
function obterPromocoes() {
  const removidas = lerLS(CHAVES.promocoesRemovidas, []);
  const extras = lerLS(CHAVES.promocoesExtras, []);
  const estabIds = obterEstabelecimentos().map(e => e.id);
  return mesclarPorId(PROMOCOES, extras)
    .filter(p => !removidas.includes(p.id))
    .filter(p => estabIds.includes(p.estabelecimentoId));
}

function obterPromocao(id) {
  return obterPromocoes().find(p => p.id === Number(id));
}

function salvarPromocaoExtra(promo) {
  const extras = lerLS(CHAVES.promocoesExtras, []);
  const i = extras.findIndex(p => p.id === promo.id);
  if (i >= 0) extras[i] = promo; else extras.push(promo);
  salvarLS(CHAVES.promocoesExtras, extras);
}

function novoIdPromocao() {
  return proximoId(PROMOCOES.concat(lerLS(CHAVES.promocoesExtras, [])));
}

function novoIdEstabelecimento() {
  return proximoId(ESTABELECIMENTOS.concat(lerLS(CHAVES.estabelecimentosExtras, [])));
}

function removerPromocao(id) {
  id = Number(id);
  const extras = lerLS(CHAVES.promocoesExtras, []);
  salvarLS(CHAVES.promocoesExtras, extras.filter(p => p.id !== id));
  if (PROMOCOES.some(p => p.id === id)) {
    const removidas = lerLS(CHAVES.promocoesRemovidas, []);
    if (!removidas.includes(id)) removidas.push(id);
    salvarLS(CHAVES.promocoesRemovidas, removidas);
  }
}

/* ---------- Usuários e sessão ---------- */
function obterUsuarios() {
  const removidos = lerLS(CHAVES.usuariosRemovidos, []);
  return mesclarPorId(USUARIOS_DEMO, lerLS(CHAVES.usuarios, [])).filter(u => !removidos.includes(u.id));
}

function cadastrarUsuario(nome, email, senha, tipo) {
  const extras = lerLS(CHAVES.usuarios, []);
  const usuario = { id: proximoId(USUARIOS_DEMO.concat(extras)), nome, email, senha, tipo: tipo || "cliente" };
  extras.push(usuario);
  salvarLS(CHAVES.usuarios, extras);
  return usuario;
}

function atualizarUsuario(usuario) {
  const extras = lerLS(CHAVES.usuarios, []);
  const i = extras.findIndex(u => u.id === usuario.id);
  if (i >= 0) extras[i] = usuario; else extras.push(usuario); // usuário demo editado é salvo com o mesmo id
  salvarLS(CHAVES.usuarios, extras);
  const sessao = usuarioLogado();
  if (sessao && sessao.id === usuario.id) iniciarSessao(usuario);
}

function removerUsuario(id) {
  const removidos = lerLS(CHAVES.usuariosRemovidos, []);
  removidos.push(id);
  salvarLS(CHAVES.usuariosRemovidos, removidos);
}

function buscarUsuarioPorEmail(email) {
  return obterUsuarios().find(u => u.email.toLowerCase() === email.toLowerCase());
}

function iniciarSessao(usuario) {
  const { senha, ...semSenha } = usuario;
  salvarLS(CHAVES.sessao, semSenha);
}

function usuarioLogado() {
  return lerLS(CHAVES.sessao, null);
}

function encerrarSessao() {
  localStorage.removeItem(CHAVES.sessao);
}

/* ---------- Favoritos (por usuário, ou "visitante") ---------- */
function chaveFavoritos() {
  const u = usuarioLogado();
  return CHAVES.favoritos + "_" + (u ? u.id : "visitante");
}

function obterFavoritos() {
  return lerLS(chaveFavoritos(), []);
}

function alternarFavorito(promocaoId) {
  promocaoId = Number(promocaoId);
  let favs = obterFavoritos();
  const ativo = favs.includes(promocaoId);
  favs = ativo ? favs.filter(id => id !== promocaoId) : favs.concat(promocaoId);
  salvarLS(chaveFavoritos(), favs);
  return !ativo;
}

/* ---------- Denúncias ---------- */
function obterDenuncias() {
  return lerLS(CHAVES.denuncias, DENUNCIAS_DEMO);
}

function salvarDenuncias(lista) {
  salvarLS(CHAVES.denuncias, lista);
}

/* ---------- Restaurar dados de demonstração ---------- */
function restaurarDadosDemo() {
  Object.keys(localStorage)
    .filter(k => k.startsWith("sls_"))
    .forEach(k => localStorage.removeItem(k));
}
