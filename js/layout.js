/* ==========================================================
   PROMOÇÕES SLS — Cabeçalho, menu e rodapé padronizados
   Todas as páginas usam este arquivo para manter o MESMO
   cabeçalho, menu e rodapé (exigência do padrão visual).

   Como usar em cada página:
   <body data-base="../" data-pagina="promocoes">
     - data-base: "" no index.html e "../" nas páginas de /pages
     - data-pagina: identifica o item ativo do menu
   ========================================================== */

const BASE = document.body.dataset.base || "";
const PAGINA = document.body.dataset.pagina || "";

function link(caminho) {
  return BASE + caminho;
}

const MENU = [
  { id: "inicio",           texto: "Início",              href: "index.html" },
  { id: "promocoes",        texto: "Promoções",           href: "pages/promocoes.html", sub: true },
  { id: "estabelecimentos", texto: "Estabelecimentos",    href: "pages/estabelecimentos.html" },
  { id: "busca",            texto: "Busca",               href: "pages/busca.html" },
  { id: "mapa",             texto: "Mapa",                href: "pages/mapa.html" },
  { id: "destaques",        texto: "Destaques",           href: "pages/destaques.html" },
  { id: "comerciante",      texto: "Área do Comerciante", href: "pages/comerciante.html" },
  { id: "sobre",            texto: "Sobre",               href: "pages/sobre.html" },
  { id: "contato",          texto: "Contato",             href: "pages/contato.html" }
];

function montarCabecalho() {
  const usuario = usuarioLogado();
  const submenu = CATEGORIAS.map(c =>
    `<li><a href="${link("pages/promocoes.html?categoria=" + c.id)}">${c.icone} ${c.nome}</a></li>`
  ).join("");

  const itens = MENU.map(item => {
    const ativo = item.id === PAGINA ? ' class="ativo" aria-current="page"' : "";
    if (item.sub) {
      return `<li class="tem-submenu">
        <a href="${link(item.href)}"${ativo}>${item.texto} <span class="seta">▾</span></a>
        <ul class="submenu">${submenu}</ul>
      </li>`;
    }
    return `<li><a href="${link(item.href)}"${ativo}>${item.texto}</a></li>`;
  }).join("");

  const conta = usuario
    ? `<a class="btn btn-contorno btn-pequeno" href="${link(usuario.tipo === "admin" ? "pages/admin.html" : "pages/minha-conta.html")}">👤 ${esc(usuario.nome.split(" ")[0])}</a>`
    : `<a class="btn btn-primario btn-pequeno" href="${link("pages/login.html")}">Entrar</a>`;

  const html = `
  <header class="cabecalho">
    <div class="container cabecalho-conteudo">
      <a class="logo" href="${link("index.html")}">
        <img src="${link("img/logo.svg")}" alt="" width="40" height="40">
        <span>Promoções <strong>SLS</strong></span>
      </a>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
      <nav class="menu" aria-label="Menu principal">
        <ul>${itens}</ul>
        <div class="menu-conta">${conta}</div>
      </nav>
    </div>
  </header>`;
  document.body.insertAdjacentHTML("afterbegin", html);

  const botao = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
    botao.textContent = aberto ? "✕" : "☰";
  });
}

function montarRodape() {
  const categorias = CATEGORIAS.slice(0, 6).map(c =>
    `<li><a href="${link("pages/promocoes.html?categoria=" + c.id)}">${c.nome}</a></li>`).join("");

  const html = `
  <footer class="rodape">
    <div class="container rodape-grade">
      <div>
        <a class="logo logo-rodape" href="${link("index.html")}">
          <img src="${link("img/logo.svg")}" alt="" width="36" height="36">
          <span>Promoções <strong>SLS</strong></span>
        </a>
        <p>As melhores ofertas do comércio de ${CIDADE} em um só lugar.</p>
      </div>
      <div>
        <h4>Navegação</h4>
        <ul>
          <li><a href="${link("pages/promocoes.html")}">Promoções</a></li>
          <li><a href="${link("pages/estabelecimentos.html")}">Estabelecimentos</a></li>
          <li><a href="${link("pages/mapa.html")}">Mapa</a></li>
          <li><a href="${link("pages/minha-conta.html")}">Minha conta</a></li>
          <li><a href="${link("pages/admin.html")}">Administração</a></li>
        </ul>
      </div>
      <div>
        <h4>Categorias</h4>
        <ul>${categorias}</ul>
      </div>
      <div>
        <h4>Contato</h4>
        <ul>
          <li>📧 contato@promocoessls.com.br</li>
          <li>📞 (53) 3251-0000</li>
          <li>📍 ${CIDADE}</li>
          <li><a href="${link("pages/contato.html")}">Fale conosco</a></li>
        </ul>
      </div>
    </div>
    <div class="rodape-final">
      <div class="container">© 2026 Promoções SLS — Projeto escolar da disciplina LP2 (HTML, CSS e JavaScript).</div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML("beforeend", html);
}

montarCabecalho();
montarRodape();
