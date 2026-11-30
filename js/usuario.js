/* MÓDULO 7 — USUÁRIO E INTERAÇÕES (Aluno 7)
   Um único arquivo para login.html, cadastro.html e minha-conta.html:
   cada bloco só executa se o formulário/elemento existir na página.
   Favoritar e compartilhar estão em componentes.js (usados em todo o site). */

/* Mostrar/ocultar senha */
document.querySelectorAll("[data-ver-senha]").forEach(btn => {
  btn.addEventListener("click", () => {
    const campo = document.getElementById(btn.dataset.verSenha);
    campo.type = campo.type === "password" ? "text" : "password";
    btn.textContent = campo.type === "password" ? "👁️" : "🙈";
  });
});

/* Só aceita voltar para páginas internas (evita redirecionar para outro site) */
function destinoDepoisDoLogin(usuario) {
  const voltar = parametroURL("voltar");
  if (voltar && /^[a-z-]+\.html$/.test(voltar)) return voltar;
  if (usuario.tipo === "admin") return "admin.html";
  if (usuario.tipo === "comerciante") return "comerciante.html";
  return "minha-conta.html";
}

/* Favoritos marcados antes do login passam para a conta */
function levarFavoritosDoVisitante() {
  const doVisitante = lerLS(CHAVES.favoritos + "_visitante", []);
  if (!doVisitante.length) return;
  const atuais = obterFavoritos();
  salvarLS(chaveFavoritos(), Array.from(new Set(atuais.concat(doVisitante))));
  localStorage.removeItem(CHAVES.favoritos + "_visitante");
}

/* ================= LOGIN ================= */
const formLogin = document.getElementById("form-login");
if (formLogin) {
  formLogin.addEventListener("submit", ev => {
    ev.preventDefault();
    limparErros(formLogin);
    const caixaErro = document.getElementById("erro-login");
    caixaErro.classList.add("oculto");

    const email = formLogin.querySelector("#email");
    const senha = formLogin.querySelector("#senha");
    let ok = validarObrigatorios(formLogin);
    if (email.value && !emailValido(email.value)) { marcarErro(email, "Informe um e-mail válido."); ok = false; }
    if (!ok) return;

    const usuario = buscarUsuarioPorEmail(email.value.trim());
    if (!usuario || usuario.senha !== senha.value) {
      caixaErro.textContent = "E-mail ou senha incorretos.";
      caixaErro.classList.remove("oculto");
      return;
    }
    iniciarSessao(usuario);
    levarFavoritosDoVisitante();
    location.href = destinoDepoisDoLogin(usuario);
  });
}

/* ================= CADASTRO ================= */
const formCadastro = document.getElementById("form-cadastro");
if (formCadastro) {
  formCadastro.addEventListener("submit", ev => {
    ev.preventDefault();
    limparErros(formCadastro);
    const nome = formCadastro.querySelector("#nome");
    const email = formCadastro.querySelector("#email");
    const senha = formCadastro.querySelector("#senha");
    const confirmar = formCadastro.querySelector("#confirmar");

    let ok = validarObrigatorios(formCadastro);
    if (nome.value.trim() && nome.value.trim().length < 3) { marcarErro(nome, "Digite seu nome completo."); ok = false; }
    if (email.value && !emailValido(email.value)) { marcarErro(email, "Informe um e-mail válido."); ok = false; }
    else if (email.value && buscarUsuarioPorEmail(email.value.trim())) { marcarErro(email, "Este e-mail já está cadastrado."); ok = false; }
    if (senha.value && senha.value.length < 6) { marcarErro(senha, "A senha deve ter pelo menos 6 caracteres."); ok = false; }
    if (confirmar.value && confirmar.value !== senha.value) { marcarErro(confirmar, "As senhas não conferem."); ok = false; }
    if (!ok) return;

    const usuario = cadastrarUsuario(nome.value.trim(), email.value.trim(), senha.value, "cliente");
    iniciarSessao(usuario);
    levarFavoritosDoVisitante();
    alert("Conta criada com sucesso! Bem-vindo(a), " + usuario.nome.split(" ")[0] + ".");
    location.href = "minha-conta.html";
  });
}

/* ================= MINHA CONTA ================= */
const listaFavoritos = document.getElementById("lista-favoritos");
if (listaFavoritos) {
  const sessao = usuarioLogado();
  if (!sessao) {
    location.replace("login.html?voltar=minha-conta.html");
  } else {
    const conta = obterUsuarios().find(u => u.id === sessao.id) || sessao;

    document.getElementById("avatar").textContent = conta.nome.charAt(0).toUpperCase();
    document.getElementById("conta-nome").textContent = conta.nome;
    document.getElementById("conta-email").textContent = conta.email;

    function desenharFavoritos() {
      const ids = obterFavoritos();
      const favoritos = obterPromocoes().filter(p => ids.includes(p.id));
      listaFavoritos.innerHTML = favoritos.length
        ? favoritos.map(cardPromocao).join("")
        : mensagemVazia('Você ainda não tem favoritos. Clique no 🤍 de uma promoção para salvá-la. <a href="promocoes.html">Ver promoções</a>');
    }
    desenharFavoritos();
    document.addEventListener("favoritosAlterados", desenharFavoritos);

    /* Minhas promoções: para comerciantes, as promoções da empresa */
    const minhas = document.getElementById("minhas-promocoes");
    if (conta.estabelecimentoId) {
      const promos = obterPromocoes().filter(p => p.estabelecimentoId === conta.estabelecimentoId);
      minhas.innerHTML = `
        <div class="acoes" style="margin-bottom:var(--esp-4)">
          <a class="btn btn-secundario" href="comerciante.html">Gerenciar no painel do comerciante</a>
        </div>
        <div class="grade">${promos.length ? promos.map(cardPromocao).join("") : mensagemVazia("Nenhuma promoção cadastrada.")}</div>`;
    } else {
      minhas.innerHTML = mensagemVazia('Você ainda não publica promoções. Tem um comércio? <a href="comerciante.html">Cadastre sua empresa</a>');
    }

    /* Configurações */
    const formConfig = document.getElementById("form-config");
    formConfig.querySelector("#cfg-nome").value = conta.nome;
    formConfig.querySelector("#cfg-email").value = conta.email;
    formConfig.addEventListener("submit", ev => {
      ev.preventDefault();
      limparErros(formConfig);
      const nome = formConfig.querySelector("#cfg-nome");
      const senha = formConfig.querySelector("#cfg-senha");
      const confirmar = formConfig.querySelector("#cfg-confirmar");
      let ok = validarObrigatorios(formConfig);
      if (senha.value && senha.value.length < 6) { marcarErro(senha, "A senha deve ter pelo menos 6 caracteres."); ok = false; }
      if (senha.value !== confirmar.value) { marcarErro(confirmar, "As senhas não conferem."); ok = false; }
      if (!ok) return;

      conta.nome = nome.value.trim();
      if (senha.value) conta.senha = senha.value;
      atualizarUsuario(conta);
      document.getElementById("conta-nome").textContent = conta.nome;
      document.getElementById("avatar").textContent = conta.nome.charAt(0).toUpperCase();
      senha.value = confirmar.value = "";
      aviso("✅ Dados atualizados.", "sucesso");
    });

    document.getElementById("sair").addEventListener("click", () => {
      encerrarSessao();
      location.href = "../index.html";
    });
  }
}
