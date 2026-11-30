/* ==========================================================
   PROMOÇÕES SLS — Dados de demonstração (compartilhados)
   Responsável: Aluno 8 (Banco de Dados e Integração)
   Estes dados espelham o arquivo database/banco.sql.
   ========================================================== */

const CIDADE = "São Lourenço do Sul - RS";

/* Categorias de PROMOÇÕES (Arquitetura geral) */
const CATEGORIAS = [
  { id: "alimentacao",   nome: "Alimentação",      icone: "🍔" },
  { id: "supermercados", nome: "Supermercados",    icone: "🛒" },
  { id: "moda",          nome: "Moda e Vestuário", icone: "👕" },
  { id: "calcados",      nome: "Calçados",         icone: "👟" },
  { id: "eletronicos",   nome: "Eletrônicos",      icone: "📱" },
  { id: "casa",          nome: "Casa e Decoração", icone: "🛋️" },
  { id: "construcao",    nome: "Construção",       icone: "🧱" },
  { id: "saude-beleza",  nome: "Saúde e Beleza",   icone: "💄" },
  { id: "automoveis",    nome: "Automóveis",       icone: "🚗" },
  { id: "servicos",      nome: "Serviços",         icone: "🛠️" },
  { id: "outros",        nome: "Outros",           icone: "🎁" }
];

/* Categorias de ESTABELECIMENTOS (Aluno 3) */
const CATEGORIAS_ESTAB = [
  { id: "restaurantes",  nome: "Restaurantes" },
  { id: "supermercados", nome: "Supermercados" },
  { id: "lojas",         nome: "Lojas" },
  { id: "farmacias",     nome: "Farmácias" },
  { id: "oficinas",      nome: "Oficinas" },
  { id: "roupas",        nome: "Lojas de roupas" },
  { id: "construcao",    nome: "Construção" },
  { id: "beleza",        nome: "Beleza" },
  { id: "servicos",      nome: "Serviços" }
];

/* Filtros do mapa (Aluno 5) — campo "grupo" do estabelecimento */
const GRUPOS_MAPA = [
  { id: "todos",       nome: "Todos" },
  { id: "alimentacao", nome: "Alimentação" },
  { id: "mercados",    nome: "Mercados" },
  { id: "lojas",       nome: "Lojas" },
  { id: "servicos",    nome: "Serviços" }
];

/* Estabelecimentos — x/y = posição (%) no mapa ilustrativo */
const ESTABELECIMENTOS = [
  { id: 1, nome: "Restaurante Sabor da Lagoa", categoria: "restaurantes", grupo: "alimentacao",
    descricao: "Comida caseira, buffet livre no almoço e pratos à la carte com peixes da lagoa.",
    endereco: "Rua Coronel Alfredo Born, 410 - Centro", telefone: "(53) 3251-1010", whatsapp: "(53) 99901-1010",
    instagram: "@saborDaLagoa", horario: "Seg a Dom, 11h às 15h e 18h às 23h", cnpj: "11.222.333/0001-01", x: 70, y: 22 },
  { id: 2, nome: "Supermercado Bom Preço", categoria: "supermercados", grupo: "mercados",
    descricao: "Supermercado completo com hortifrúti, açougue, padaria e entrega em domicílio.",
    endereco: "Av. Principal, 1200 - Centro", telefone: "(53) 3251-2020", whatsapp: "(53) 99902-2020",
    instagram: "@bompreco.sls", horario: "Seg a Sáb, 8h às 21h; Dom, 8h às 13h", cnpj: "11.222.333/0001-02", x: 32, y: 44 },
  { id: 3, nome: "Mercado Central", categoria: "supermercados", grupo: "mercados",
    descricao: "Mercado de bairro com produtos coloniais e ofertas semanais.",
    endereco: "Rua Marechal Floriano, 88 - Navegantes", telefone: "(53) 3251-3030", whatsapp: "(53) 99903-3030",
    instagram: "@mercadocentral.sls", horario: "Seg a Sáb, 7h30 às 20h", cnpj: "11.222.333/0001-03", x: 12, y: 70 },
  { id: 4, nome: "Pizzaria Forno a Lenha", categoria: "restaurantes", grupo: "alimentacao",
    descricao: "Pizzas artesanais no forno a lenha, rodízio às sextas e tele-entrega.",
    endereco: "Rua XV de Novembro, 321 - Centro", telefone: "(53) 3251-4040", whatsapp: "(53) 99904-4040",
    instagram: "@fornoalenha.sls", horario: "Ter a Dom, 18h às 23h30", cnpj: "11.222.333/0001-04", x: 52, y: 15 },
  { id: 5, nome: "Farmácia Saúde Mais", categoria: "farmacias", grupo: "lojas",
    descricao: "Medicamentos, dermocosméticos e perfumaria com atendimento farmacêutico.",
    endereco: "Av. Principal, 760 - Centro", telefone: "(53) 3251-5050", whatsapp: "(53) 99905-5050",
    instagram: "@saudemais.sls", horario: "Todos os dias, 8h às 22h", cnpj: "11.222.333/0001-05", x: 46, y: 56 },
  { id: 6, nome: "Auto Center Lagoa", categoria: "oficinas", grupo: "servicos",
    descricao: "Mecânica geral, troca de óleo, alinhamento, balanceamento e pneus.",
    endereco: "Rua Barão do Rio Branco, 1500 - Barrinha", telefone: "(53) 3251-6060", whatsapp: "(53) 99906-6060",
    instagram: "@autocenterlagoa", horario: "Seg a Sex, 8h às 18h; Sáb, 8h às 12h", cnpj: "11.222.333/0001-06", x: 20, y: 86 },
  { id: 7, nome: "Moda & Estilo", categoria: "roupas", grupo: "lojas",
    descricao: "Moda feminina, masculina e infantil com as tendências da estação.",
    endereco: "Rua Coronel Alfredo Born, 150 - Centro", telefone: "(53) 3251-7070", whatsapp: "(53) 99907-7070",
    instagram: "@modaeestilo.sls", horario: "Seg a Sex, 9h às 19h; Sáb, 9h às 13h", cnpj: "11.222.333/0001-07", x: 60, y: 38 },
  { id: 8, nome: "Passo Certo Calçados", categoria: "lojas", grupo: "lojas",
    descricao: "Tênis, sapatos, sandálias e botas para toda a família.",
    endereco: "Rua XV de Novembro, 98 - Centro", telefone: "(53) 3251-8080", whatsapp: "(53) 99908-8080",
    instagram: "@passocerto.sls", horario: "Seg a Sex, 9h às 19h; Sáb, 9h às 13h", cnpj: "11.222.333/0001-08", x: 40, y: 30 },
  { id: 9, nome: "TecnoShop Eletrônicos", categoria: "lojas", grupo: "lojas",
    descricao: "Celulares, informática, acessórios e assistência técnica.",
    endereco: "Av. Principal, 540 - Centro", telefone: "(53) 3251-9090", whatsapp: "(53) 99909-9090",
    instagram: "@tecnoshop.sls", horario: "Seg a Sex, 9h às 18h30; Sáb, 9h às 13h", cnpj: "11.222.333/0001-09", x: 56, y: 60 },
  { id: 10, nome: "Casa Bela Decorações", categoria: "lojas", grupo: "lojas",
    descricao: "Móveis, cama, mesa, banho e itens de decoração.",
    endereco: "Rua Marechal Floriano, 640 - Centro", telefone: "(53) 3251-1111", whatsapp: "(53) 99910-1111",
    instagram: "@casabela.sls", horario: "Seg a Sex, 9h às 18h; Sáb, 9h às 12h", cnpj: "11.222.333/0001-10", x: 26, y: 18 },
  { id: 11, nome: "ConstruMais Materiais", categoria: "construcao", grupo: "lojas",
    descricao: "Materiais de construção, ferragens, tintas e elétrica.",
    endereco: "Estrada do Boqueirão, 2000 - Boqueirão", telefone: "(53) 3251-1212", whatsapp: "(53) 99911-1212",
    instagram: "@construmais.sls", horario: "Seg a Sex, 7h30 às 18h; Sáb, 8h às 12h", cnpj: "11.222.333/0001-11", x: 8, y: 32 },
  { id: 12, nome: "Studio Beleza Pura", categoria: "beleza", grupo: "servicos",
    descricao: "Salão de beleza: cortes, coloração, manicure e estética.",
    endereco: "Rua Dr. Dias, 75 - Centro", telefone: "(53) 3251-1313", whatsapp: "(53) 99912-1313",
    instagram: "@belezapura.sls", horario: "Ter a Sáb, 9h às 19h", cnpj: "11.222.333/0001-12", x: 66, y: 74 },
  { id: 13, nome: "Lava Rápido Brilho", categoria: "servicos", grupo: "servicos",
    descricao: "Lavagem completa, polimento e higienização interna de veículos.",
    endereco: "Rua Barão do Rio Branco, 900 - Barrinha", telefone: "(53) 3251-1414", whatsapp: "(53) 99913-1414",
    instagram: "@lavarapidobrilho", horario: "Seg a Sáb, 8h às 18h", cnpj: "11.222.333/0001-13", x: 36, y: 80 },
  { id: 14, nome: "Padaria Pão Quente", categoria: "restaurantes", grupo: "alimentacao",
    descricao: "Pães fresquinhos, cucas, tortas e café colonial aos domingos.",
    endereco: "Rua Dr. Dias, 300 - Navegantes", telefone: "(53) 3251-1515", whatsapp: "(53) 99914-1515",
    instagram: "@paoquente.sls", horario: "Todos os dias, 6h às 20h", cnpj: "11.222.333/0001-14", x: 16, y: 52 }
];

/* Promoções (Aluno 2) — datas no formato AAAA-MM-DD */
const PROMOCOES = [
  { id: 1,  titulo: "Buffet livre no almoço", categoria: "alimentacao", estabelecimentoId: 1, precoOriginal: 49.90, precoPromocional: 34.90, dataInicio: "2026-11-20", dataFim: "2026-12-20", destaque: true,
    descricao: "Buffet livre com saladas, pratos quentes, peixes e sobremesa. Válido de segunda a sexta." },
  { id: 2,  titulo: "Pizza grande + refri 2L", categoria: "alimentacao", estabelecimentoId: 4, precoOriginal: 89.90, precoPromocional: 64.90, dataInicio: "2026-11-18", dataFim: "2026-12-31", destaque: true,
    descricao: "Pizza grande de até 2 sabores tradicionais com refrigerante 2 litros. Tele-entrega grátis no Centro." },
  { id: 3,  titulo: "Cuca colonial de uva", categoria: "alimentacao", estabelecimentoId: 14, precoOriginal: 28.00, precoPromocional: 21.00, dataInicio: "2026-11-22", dataFim: "2026-12-08", destaque: false,
    descricao: "Cuca colonial artesanal de uva, cerca de 800 g, feita diariamente." },
  { id: 4,  titulo: "Arroz tipo 1 — 5 kg", categoria: "supermercados", estabelecimentoId: 2, precoOriginal: 32.90, precoPromocional: 24.90, dataInicio: "2026-11-24", dataFim: "2026-12-01", destaque: true,
    descricao: "Arroz branco tipo 1, pacote de 5 kg. Limite de 3 unidades por cliente." },
  { id: 5,  titulo: "Picanha bovina (kg)", categoria: "supermercados", estabelecimentoId: 2, precoOriginal: 79.90, precoPromocional: 59.90, dataInicio: "2026-11-24", dataFim: "2026-11-30", destaque: false,
    descricao: "Picanha bovina resfriada, preço por quilo, no açougue do Bom Preço." },
  { id: 6,  titulo: "Cesta de hortifrúti", categoria: "supermercados", estabelecimentoId: 3, precoOriginal: 45.00, precoPromocional: 29.90, dataInicio: "2026-11-21", dataFim: "2026-12-05", destaque: false,
    descricao: "Cesta com frutas e verduras da estação de produtores da região." },
  { id: 7,  titulo: "Jaqueta jeans unissex", categoria: "moda", estabelecimentoId: 7, precoOriginal: 199.90, precoPromocional: 119.90, dataInicio: "2026-11-15", dataFim: "2026-12-15", destaque: true,
    descricao: "Jaqueta jeans com lavagem clara, tamanhos P ao GG." },
  { id: 8,  titulo: "Vestido floral verão", categoria: "moda", estabelecimentoId: 7, precoOriginal: 159.90, precoPromocional: 99.90, dataInicio: "2026-11-20", dataFim: "2026-12-20", destaque: false,
    descricao: "Vestido midi estampado, tecido leve, ideal para o verão." },
  { id: 9,  titulo: "Tênis esportivo", categoria: "calcados", estabelecimentoId: 8, precoOriginal: 299.90, precoPromocional: 199.90, dataInicio: "2026-11-10", dataFim: "2026-12-10", destaque: true,
    descricao: "Tênis para corrida e caminhada com amortecimento, numeração 34 a 44." },
  { id: 10, titulo: "Sandália feminina", categoria: "calcados", estabelecimentoId: 8, precoOriginal: 129.90, precoPromocional: 89.90, dataInicio: "2026-11-20", dataFim: "2026-12-24", destaque: false,
    descricao: "Sandália de couro com salto baixo, várias cores." },
  { id: 11, titulo: "Fone Bluetooth", categoria: "eletronicos", estabelecimentoId: 9, precoOriginal: 249.90, precoPromocional: 149.90, dataInicio: "2026-11-25", dataFim: "2026-12-02", destaque: true,
    descricao: "Fone sem fio com cancelamento de ruído e até 30 horas de bateria." },
  { id: 12, titulo: "Smartphone 128 GB", categoria: "eletronicos", estabelecimentoId: 9, precoOriginal: 1599.00, precoPromocional: 1299.00, dataInicio: "2026-11-25", dataFim: "2026-12-05", destaque: false,
    descricao: "Smartphone com tela de 6,5\", 128 GB de armazenamento e câmera tripla." },
  { id: 13, titulo: "Jogo de cama casal", categoria: "casa", estabelecimentoId: 10, precoOriginal: 189.90, precoPromocional: 129.90, dataInicio: "2026-11-15", dataFim: "2026-12-15", destaque: false,
    descricao: "Jogo de cama 4 peças, 150 fios, 100% algodão." },
  { id: 14, titulo: "Luminária de mesa", categoria: "casa", estabelecimentoId: 10, precoOriginal: 119.90, precoPromocional: 79.90, dataInicio: "2026-11-20", dataFim: "2026-12-20", destaque: false,
    descricao: "Luminária articulada com lâmpada LED inclusa." },
  { id: 15, titulo: "Cimento 50 kg", categoria: "construcao", estabelecimentoId: 11, precoOriginal: 42.90, precoPromocional: 36.90, dataInicio: "2026-11-18", dataFim: "2026-12-18", destaque: false,
    descricao: "Saco de cimento CP II 50 kg. Entrega grátis acima de 20 sacos." },
  { id: 16, titulo: "Tinta acrílica 18 L", categoria: "construcao", estabelecimentoId: 11, precoOriginal: 389.90, precoPromocional: 289.90, dataInicio: "2026-11-18", dataFim: "2026-12-18", destaque: true,
    descricao: "Tinta acrílica fosca, lata de 18 litros, cor branca." },
  { id: 17, titulo: "Protetor solar FPS 50", categoria: "saude-beleza", estabelecimentoId: 5, precoOriginal: 69.90, precoPromocional: 44.90, dataInicio: "2026-11-20", dataFim: "2026-12-31", destaque: false,
    descricao: "Protetor solar facial FPS 50, 50 g, toque seco." },
  { id: 18, titulo: "Corte + escova", categoria: "saude-beleza", estabelecimentoId: 12, precoOriginal: 90.00, precoPromocional: 45.00, dataInicio: "2026-11-20", dataFim: "2026-12-20", destaque: true,
    descricao: "Corte feminino com escova. Agendamento pelo WhatsApp." },
  { id: 19, titulo: "Troca de óleo + filtro", categoria: "automoveis", estabelecimentoId: 6, precoOriginal: 220.00, precoPromocional: 169.90, dataInicio: "2026-11-15", dataFim: "2026-12-15", destaque: false,
    descricao: "Troca de óleo sintético (até 4 L) com filtro e checagem de 20 itens." },
  { id: 20, titulo: "Alinhamento e balanceamento", categoria: "automoveis", estabelecimentoId: 6, precoOriginal: 120.00, precoPromocional: 79.90, dataInicio: "2026-11-15", dataFim: "2026-12-15", destaque: false,
    descricao: "Alinhamento e balanceamento das 4 rodas para carros de passeio." },
  { id: 21, titulo: "Lavagem completa", categoria: "servicos", estabelecimentoId: 13, precoOriginal: 80.00, precoPromocional: 50.00, dataInicio: "2026-11-20", dataFim: "2026-12-20", destaque: false,
    descricao: "Lavagem externa, aspiração interna, pretinho nos pneus e cera." },
  { id: 22, titulo: "Vale-presente R$ 100", categoria: "outros", estabelecimentoId: 7, precoOriginal: 100.00, precoPromocional: 85.00, dataInicio: "2026-11-25", dataFim: "2026-12-24", destaque: false,
    descricao: "Vale-presente de R$ 100 para usar em qualquer produto da loja. Ideal para o Natal." }
];

/* Usuários de demonstração (Aluno 7 / Aluno 8) — somente para protótipo */
const USUARIOS_DEMO = [
  { id: 1, nome: "Administrador", email: "admin@sls.com", senha: "admin123", tipo: "admin" },
  { id: 2, nome: "Maria Silva", email: "maria@email.com", senha: "123456", tipo: "cliente" },
  { id: 3, nome: "João Comerciante", email: "joao@modaeestilo.com", senha: "123456", tipo: "comerciante", estabelecimentoId: 7 }
];

/* Denúncias de demonstração (Aluno 8) */
const DENUNCIAS_DEMO = [
  { id: 1, promocaoId: 12, motivo: "Preço diferente na loja", usuario: "maria@email.com", data: "2026-11-25", status: "aberta" },
  { id: 2, promocaoId: 5, motivo: "Produto esgotado", usuario: "visitante", data: "2026-11-24", status: "resolvida" }
];
