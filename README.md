# Promoções SLS

Site de divulgação de promoções do comércio local, feito com **HTML, CSS e JavaScript** puros (sem frameworks).
Projeto da disciplina **LP2 — HTML e CSS**, dividido em 8 módulos.

## Como abrir

1. Abra o arquivo `index.html` no navegador (dois cliques) **ou** use a extensão *Live Server* do VS Code.
2. Não precisa de internet: os dados de demonstração estão em `js/dados.js`.
   Só a fonte Poppins é carregada do Google Fonts. Sem internet, o navegador usa Arial.
3. O que for cadastrado no site (contas, empresas, promoções, favoritos) fica salvo no **localStorage** do navegador.
   Para zerar tudo: Painel Administrativo → *Restaurar dados de demonstração*.

### Contas de demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | maria@email.com | 123456 |
| Comerciante (Moda & Estilo) | joao@modaeestilo.com | 123456 |
| Administrador | admin@sls.com | admin123 |

## Estrutura de pastas

```
promocoes-sls/
├── index.html                 Página inicial (Módulo 1)
├── README.md                  Esta documentação
├── pages/
│   ├── promocoes.html         Lista de promoções por categoria (Módulo 2)
│   ├── promocao.html          Detalhes da oferta (Módulo 2)
│   ├── destaques.html         Destaques da semana (Módulo 2)
│   ├── estabelecimentos.html  Lista de estabelecimentos (Módulo 3)
│   ├── estabelecimento.html   Perfil da empresa (Módulo 3)
│   ├── busca.html             Busca e filtros (Módulo 4)
│   ├── mapa.html              Mapa de ofertas (Módulo 5)
│   ├── comerciante.html       Área do comerciante (Módulo 6)
│   ├── login.html             Login (Módulo 7)
│   ├── cadastro.html          Cadastro de usuário (Módulo 7)
│   ├── minha-conta.html       Minha conta (Módulo 7)
│   ├── admin.html             Painel administrativo (Módulo 8)
│   ├── sobre.html             Sobre o projeto
│   └── contato.html           Contato
├── css/
│   ├── style.css              Padrão visual global (TODAS as páginas)
│   ├── home.css               Módulo 1
│   ├── promocoes.css          Módulo 2 (também em destaques.html)
│   ├── estabelecimentos.css   Módulo 3
│   ├── busca.css              Módulo 4
│   ├── mapa.css               Módulo 5 (também no perfil do estabelecimento)
│   ├── comerciante.css        Módulo 6
│   ├── usuario.css            Módulo 7
│   ├── admin.css              Módulo 8
│   └── institucional.css      Sobre e Contato
├── js/
│   ├── dados.js               Dados de demonstração (espelho do banco.sql)
│   ├── storage.js             Leitura/gravação no localStorage (simula o banco)
│   ├── componentes.js         Cards, formatação, favoritar, compartilhar, validação, abas
│   ├── layout.js              Cabeçalho, menu e rodapé iguais em todas as páginas
│   ├── home.js                Módulo 1
│   ├── promocoes.js, promocao.js, destaques.js   Módulo 2
│   ├── estabelecimentos.js, estabelecimento.js   Módulo 3
│   ├── busca.js               Módulo 4
│   ├── mapa.js                Módulo 5
│   ├── comerciante.js         Módulo 6
│   ├── usuario.js             Módulo 7 (login, cadastro e minha conta)
│   ├── admin.js               Módulo 8
│   └── contato.js             Formulário de contato
├── img/
│   ├── logo.svg
│   ├── mapa-cidade.svg        Mapa ilustrativo do protótipo
│   ├── categorias/*.svg       Uma imagem por categoria de promoção
│   └── estabelecimentos/*.svg Logos dos estabelecimentos (id.svg)
└── database/
    └── banco.sql              CREATE DATABASE, tabelas, chaves e dados iniciais
```

## Divisão por aluno

| Aluno | Módulo | Arquivos principais |
|---|---|---|
| Luis | 1 — Página Inicial | `index.html`, `css/home.css`, `js/home.js` |
| Renato | 2 — Promoções | `pages/promocoes.html`, `pages/promocao.html`, `pages/destaques.html`, `css/promocoes.css`, `js/promocoes.js`, `js/promocao.js`, `js/destaques.js` |
| Pablo | 3 — Estabelecimentos | `pages/estabelecimentos.html`, `pages/estabelecimento.html`, `css/estabelecimentos.css`, `js/estabelecimentos.js`, `js/estabelecimento.js` |
| Jeferson | 4 — Busca e Filtros | `pages/busca.html`, `css/busca.css`, `js/busca.js` |
| Julio | 5 — Mapa | `pages/mapa.html`, `css/mapa.css`, `js/mapa.js`, `img/mapa-cidade.svg` |
| Rafaela | 6 — Área do Comerciante | `pages/comerciante.html`, `css/comerciante.css`, `js/comerciante.js` |
| Monique | 7 — Usuário e Interações | `pages/login.html`, `pages/cadastro.html`, `pages/minha-conta.html`, `css/usuario.css`, `js/usuario.js`, favoritar/compartilhar em `js/componentes.js` |
| Anderson | 8 — Administração, Banco e Integração | `pages/admin.html`, `css/admin.css`, `js/admin.js`, `database/banco.sql`, `js/dados.js`, `js/storage.js`, `js/layout.js`, `css/style.css` |

## Padrão visual (obrigatório)

Definido em `css/style.css` com variáveis CSS. Nenhum módulo deve criar cores ou fontes próprias.

| Uso | Cor | Variável |
|---|---|---|
| Principal | `#2563EB` | `--cor-principal` |
| Secundária | `#F59E0B` | `--cor-secundaria` |
| Fundo | `#F8FAFC` | `--cor-fundo` |
| Texto | `#1E293B` | `--cor-texto` |
| Sucesso | `#16A34A` | `--cor-sucesso` |
| Erro | `#DC2626` | `--cor-erro` |

- **Fonte:** Poppins (alternativas: Roboto, Inter, Arial).
- **Espaçamentos:** `--esp-1` (4px) até `--esp-7` (64px).
- **Botões:** `.btn` + `.btn-primario`, `.btn-secundario`, `.btn-contorno`, `.btn-perigo`, `.btn-sucesso`, `.btn-pequeno`, `.btn-bloco`.
- **Cards:** `.card` (gerados por `cardPromocao()` e `cardEstabelecimento()` em `componentes.js`).
- **Formulários:** `.formulario` > `.campo` > `label` + `input`. Erros com `.com-erro` e `.msg-erro`.

## Modelo de cada página

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nome da página — Promoções SLS</title>
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/MEU-MODULO.css">
</head>
<body data-base="../" data-pagina="ID-DO-MENU">
  <main> ... conteúdo do módulo ... </main>

  <!-- a ordem dos scripts importa -->
  <script src="../js/dados.js"></script>
  <script src="../js/storage.js"></script>
  <script src="../js/componentes.js"></script>
  <script src="../js/layout.js"></script>
  <script src="../js/MEU-MODULO.js"></script>
</body>
</html>
```

- `data-base`: `""` no `index.html` e `"../"` nas páginas da pasta `pages/`.
- `data-pagina`: deixa o item do menu destacado (`inicio`, `promocoes`, `estabelecimentos`, `busca`, `mapa`, `destaques`, `comerciante`, `sobre`, `contato`).
- O cabeçalho, o menu e o rodapé são inseridos por `layout.js`. Para mudar o menu, altere **só** esse arquivo.

## Banco de dados

`database/banco.sql` (MySQL 8 / MariaDB 10.5 ou superior), testado no MariaDB 10.11.

```
USUARIOS ──1:N──> ESTABELECIMENTOS ──1:N──> PROMOCOES <──N:1── CATEGORIAS
    │                                          │   ▲
    └──────────── N:N (FAVORITOS) ─────────────┘   │
    └──────────── 1:N ──> DENUNCIAS ──N:1──────────┘
```

Para importar: abra o phpMyAdmin (XAMPP) → *Importar* → selecione `banco.sql`. Ou no terminal: `mysql -u root -p < database/banco.sql`.

O site usa `js/dados.js` + `localStorage` no lugar do banco, porque é só HTML/CSS/JS (sem back-end).
Os dois têm os mesmos registros. Para ligar ao banco de verdade, é preciso criar um back-end (PHP, Java, Node), que fica fora deste projeto.

> **Segurança:** guardar senhas no navegador serve só para o protótipo. Em produção, as senhas ficam no servidor, com hash (bcrypt).

## Relatório de testes (roteiro)

Marque cada item ao testar no **computador** e no **celular** (ou no modo responsivo do navegador, F12 → ícone de celular).

| # | Teste | Resultado esperado | PC | Celular |
|---|---|---|---|---|
| 1 | Clicar em todos os itens do menu | Todas as páginas abrem, item ativo destacado | ☐ | ☐ |
| 2 | Menu no celular (☰) | Abre e fecha | — | ☐ |
| 3 | Buscar "tênis" no banner da página inicial | Abre a busca com o resultado | ☐ | ☐ |
| 4 | Clicar em uma categoria | Lista só as promoções da categoria | ☐ | ☐ |
| 5 | Ver oferta | Página de detalhes com preço, desconto e validade | ☐ | ☐ |
| 6 | Favoritar (🤍) e abrir Minha conta → Meus favoritos | Promoção aparece nos favoritos | ☐ | ☐ |
| 7 | Compartilhar (🔗) | Abre o compartilhamento ou copia o link | ☐ | ☐ |
| 8 | Busca: preço mín. 50 e máx. 200 | Só preços dentro da faixa | ☐ | ☐ |
| 9 | Busca: desconto 50% ou mais | Só "Corte + escova" | ☐ | ☐ |
| 10 | Busca: ordenar por menor preço | Do mais barato ao mais caro | ☐ | ☐ |
| 11 | Mapa: filtro "Mercados" | Só 2 pontos | ☐ | ☐ |
| 12 | Mapa: clicar em um ponto | Mostra as informações do estabelecimento | ☐ | ☐ |
| 13 | Cadastro de usuário com senhas diferentes | Mensagem "As senhas não conferem" | ☐ | ☐ |
| 14 | Login com senha errada | Mensagem "E-mail ou senha incorretos" | ☐ | ☐ |
| 15 | Comerciante: cadastrar empresa com CNPJ incompleto | Mensagem de erro no CNPJ | ☐ | ☐ |
| 16 | Comerciante: promoção com preço promocional maior que o normal | Mensagem de erro | ☐ | ☐ |
| 17 | Comerciante: cadastrar promoção válida | Aparece no painel, em Promoções e na Busca | ☐ | ☐ |
| 18 | Comerciante: editar e excluir promoção | Alterações aparecem no site | ☐ | ☐ |
| 19 | Denunciar uma oferta | Denúncia aparece no Painel Administrativo | ☐ | ☐ |
| 20 | Admin: marcar destaque ⭐ | Promoção aparece na página inicial | ☐ | ☐ |
| 21 | Formulário de contato vazio | Campos obrigatórios destacados em vermelho | ☐ | ☐ |
| 22 | Importar `banco.sql` no MySQL | Banco criado sem erros, 22 promoções | ☐ | — |
