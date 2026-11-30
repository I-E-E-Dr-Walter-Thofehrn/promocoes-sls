-- =========================================================
-- PROMOÇÕES SLS — Banco de dados (MySQL / MariaDB)
-- Responsável: Aluno 8 — Administração, Banco de Dados e Integração
-- Os dados iniciais são os mesmos de js/dados.js (protótipo).
-- =========================================================

DROP DATABASE IF EXISTS promocoes_sls;
CREATE DATABASE promocoes_sls CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE promocoes_sls;

-- ---------------------------------------------------------
-- RELACIONAMENTOS
--   USUARIO          1:N  ESTABELECIMENTO  (comerciante dono da empresa)
--   ESTABELECIMENTO  1:N  PROMOCAO
--   CATEGORIA        1:N  PROMOCAO
--   USUARIO          N:N  PROMOCAO         (tabela FAVORITOS)
--   PROMOCAO         1:N  DENUNCIA
--   USUARIO          1:N  DENUNCIA         (opcional: visitante pode denunciar)
-- ---------------------------------------------------------

CREATE TABLE usuarios (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  senha_hash    VARCHAR(255) NOT NULL,
  tipo          ENUM('cliente','comerciante','admin') NOT NULL DEFAULT 'cliente',
  criado_em     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorias (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(40) NOT NULL UNIQUE,
  nome          VARCHAR(60) NOT NULL,
  icone         VARCHAR(10)
);

CREATE TABLE estabelecimentos (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id    INT NULL,
  nome          VARCHAR(120) NOT NULL,
  cnpj          CHAR(18) NOT NULL UNIQUE,
  segmento      ENUM('restaurantes','supermercados','lojas','farmacias','oficinas','roupas','construcao','beleza','servicos') NOT NULL,
  grupo_mapa    ENUM('alimentacao','mercados','lojas','servicos') NOT NULL,
  descricao     TEXT,
  endereco      VARCHAR(200) NOT NULL,
  telefone      VARCHAR(20) NOT NULL,
  whatsapp      VARCHAR(20),
  instagram     VARCHAR(60),
  horario       VARCHAR(120),
  mapa_x        DECIMAL(5,2) COMMENT 'posição horizontal (%) no mapa ilustrativo',
  mapa_y        DECIMAL(5,2) COMMENT 'posição vertical (%) no mapa ilustrativo',
  latitude      DECIMAL(10,7) NULL COMMENT 'para uso futuro com mapa real',
  longitude     DECIMAL(10,7) NULL,
  criado_em     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_estab_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE promocoes (
  id                 INT AUTO_INCREMENT PRIMARY KEY,
  estabelecimento_id INT NOT NULL,
  categoria_id       INT NOT NULL,
  titulo             VARCHAR(120) NOT NULL,
  descricao          TEXT,
  preco_original     DECIMAL(10,2) NOT NULL,
  preco_promocional  DECIMAL(10,2) NOT NULL,
  data_inicio        DATE NOT NULL,
  data_fim           DATE NOT NULL,
  imagem             VARCHAR(255) NULL,
  destaque           BOOLEAN NOT NULL DEFAULT FALSE,
  criado_em          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_promo_estab     FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id) ON DELETE CASCADE,
  CONSTRAINT fk_promo_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id),
  CONSTRAINT ck_promo_preco CHECK (preco_promocional > 0 AND preco_promocional < preco_original),
  CONSTRAINT ck_promo_datas CHECK (data_fim >= data_inicio)
);

CREATE TABLE favoritos (
  usuario_id   INT NOT NULL,
  promocao_id  INT NOT NULL,
  criado_em    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (usuario_id, promocao_id),
  CONSTRAINT fk_fav_usuario  FOREIGN KEY (usuario_id)  REFERENCES usuarios(id)  ON DELETE CASCADE,
  CONSTRAINT fk_fav_promocao FOREIGN KEY (promocao_id) REFERENCES promocoes(id) ON DELETE CASCADE
);

CREATE TABLE denuncias (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  promocao_id  INT NOT NULL,
  usuario_id   INT NULL,
  motivo       VARCHAR(150) NOT NULL,
  status       ENUM('aberta','resolvida') NOT NULL DEFAULT 'aberta',
  criado_em    DATE NOT NULL,
  CONSTRAINT fk_den_promocao FOREIGN KEY (promocao_id) REFERENCES promocoes(id) ON DELETE CASCADE,
  CONSTRAINT fk_den_usuario  FOREIGN KEY (usuario_id)  REFERENCES usuarios(id)  ON DELETE SET NULL
);

-- =========================================================
-- DADOS INICIAIS
-- Senhas gravadas com SHA2 apenas para demonstração.
-- Em um sistema real, use password_hash() (bcrypt) no back-end.
-- =========================================================

INSERT INTO usuarios (id, nome, email, senha_hash, tipo) VALUES
  (1, 'Administrador', 'admin@sls.com', SHA2('admin123', 256), 'admin'),
  (2, 'Maria Silva', 'maria@email.com', SHA2('123456', 256), 'cliente'),
  (3, 'João Comerciante', 'joao@modaeestilo.com', SHA2('123456', 256), 'comerciante');

INSERT INTO categorias (id, slug, nome, icone) VALUES
  (1, 'alimentacao', 'Alimentação', '🍔'),
  (2, 'supermercados', 'Supermercados', '🛒'),
  (3, 'moda', 'Moda e Vestuário', '👕'),
  (4, 'calcados', 'Calçados', '👟'),
  (5, 'eletronicos', 'Eletrônicos', '📱'),
  (6, 'casa', 'Casa e Decoração', '🛋️'),
  (7, 'construcao', 'Construção', '🧱'),
  (8, 'saude-beleza', 'Saúde e Beleza', '💄'),
  (9, 'automoveis', 'Automóveis', '🚗'),
  (10, 'servicos', 'Serviços', '🛠️'),
  (11, 'outros', 'Outros', '🎁');

INSERT INTO estabelecimentos (id, usuario_id, nome, cnpj, segmento, grupo_mapa, descricao, endereco, telefone, whatsapp, instagram, horario, mapa_x, mapa_y) VALUES
  (1, NULL, 'Restaurante Sabor da Lagoa', '11.222.333/0001-01', 'restaurantes', 'alimentacao', 'Comida caseira, buffet livre no almoço e pratos à la carte com peixes da lagoa.', 'Rua Coronel Alfredo Born, 410 - Centro', '(53) 3251-1010', '(53) 99901-1010', '@saborDaLagoa', 'Seg a Dom, 11h às 15h e 18h às 23h', 70, 22),
  (2, NULL, 'Supermercado Bom Preço', '11.222.333/0001-02', 'supermercados', 'mercados', 'Supermercado completo com hortifrúti, açougue, padaria e entrega em domicílio.', 'Av. Principal, 1200 - Centro', '(53) 3251-2020', '(53) 99902-2020', '@bompreco.sls', 'Seg a Sáb, 8h às 21h; Dom, 8h às 13h', 32, 44),
  (3, NULL, 'Mercado Central', '11.222.333/0001-03', 'supermercados', 'mercados', 'Mercado de bairro com produtos coloniais e ofertas semanais.', 'Rua Marechal Floriano, 88 - Navegantes', '(53) 3251-3030', '(53) 99903-3030', '@mercadocentral.sls', 'Seg a Sáb, 7h30 às 20h', 12, 70),
  (4, NULL, 'Pizzaria Forno a Lenha', '11.222.333/0001-04', 'restaurantes', 'alimentacao', 'Pizzas artesanais no forno a lenha, rodízio às sextas e tele-entrega.', 'Rua XV de Novembro, 321 - Centro', '(53) 3251-4040', '(53) 99904-4040', '@fornoalenha.sls', 'Ter a Dom, 18h às 23h30', 52, 15),
  (5, NULL, 'Farmácia Saúde Mais', '11.222.333/0001-05', 'farmacias', 'lojas', 'Medicamentos, dermocosméticos e perfumaria com atendimento farmacêutico.', 'Av. Principal, 760 - Centro', '(53) 3251-5050', '(53) 99905-5050', '@saudemais.sls', 'Todos os dias, 8h às 22h', 46, 56),
  (6, NULL, 'Auto Center Lagoa', '11.222.333/0001-06', 'oficinas', 'servicos', 'Mecânica geral, troca de óleo, alinhamento, balanceamento e pneus.', 'Rua Barão do Rio Branco, 1500 - Barrinha', '(53) 3251-6060', '(53) 99906-6060', '@autocenterlagoa', 'Seg a Sex, 8h às 18h; Sáb, 8h às 12h', 20, 86),
  (7, 3, 'Moda & Estilo', '11.222.333/0001-07', 'roupas', 'lojas', 'Moda feminina, masculina e infantil com as tendências da estação.', 'Rua Coronel Alfredo Born, 150 - Centro', '(53) 3251-7070', '(53) 99907-7070', '@modaeestilo.sls', 'Seg a Sex, 9h às 19h; Sáb, 9h às 13h', 60, 38),
  (8, NULL, 'Passo Certo Calçados', '11.222.333/0001-08', 'lojas', 'lojas', 'Tênis, sapatos, sandálias e botas para toda a família.', 'Rua XV de Novembro, 98 - Centro', '(53) 3251-8080', '(53) 99908-8080', '@passocerto.sls', 'Seg a Sex, 9h às 19h; Sáb, 9h às 13h', 40, 30),
  (9, NULL, 'TecnoShop Eletrônicos', '11.222.333/0001-09', 'lojas', 'lojas', 'Celulares, informática, acessórios e assistência técnica.', 'Av. Principal, 540 - Centro', '(53) 3251-9090', '(53) 99909-9090', '@tecnoshop.sls', 'Seg a Sex, 9h às 18h30; Sáb, 9h às 13h', 56, 60),
  (10, NULL, 'Casa Bela Decorações', '11.222.333/0001-10', 'lojas', 'lojas', 'Móveis, cama, mesa, banho e itens de decoração.', 'Rua Marechal Floriano, 640 - Centro', '(53) 3251-1111', '(53) 99910-1111', '@casabela.sls', 'Seg a Sex, 9h às 18h; Sáb, 9h às 12h', 26, 18),
  (11, NULL, 'ConstruMais Materiais', '11.222.333/0001-11', 'construcao', 'lojas', 'Materiais de construção, ferragens, tintas e elétrica.', 'Estrada do Boqueirão, 2000 - Boqueirão', '(53) 3251-1212', '(53) 99911-1212', '@construmais.sls', 'Seg a Sex, 7h30 às 18h; Sáb, 8h às 12h', 8, 32),
  (12, NULL, 'Studio Beleza Pura', '11.222.333/0001-12', 'beleza', 'servicos', 'Salão de beleza: cortes, coloração, manicure e estética.', 'Rua Dr. Dias, 75 - Centro', '(53) 3251-1313', '(53) 99912-1313', '@belezapura.sls', 'Ter a Sáb, 9h às 19h', 66, 74),
  (13, NULL, 'Lava Rápido Brilho', '11.222.333/0001-13', 'servicos', 'servicos', 'Lavagem completa, polimento e higienização interna de veículos.', 'Rua Barão do Rio Branco, 900 - Barrinha', '(53) 3251-1414', '(53) 99913-1414', '@lavarapidobrilho', 'Seg a Sáb, 8h às 18h', 36, 80),
  (14, NULL, 'Padaria Pão Quente', '11.222.333/0001-14', 'restaurantes', 'alimentacao', 'Pães fresquinhos, cucas, tortas e café colonial aos domingos.', 'Rua Dr. Dias, 300 - Navegantes', '(53) 3251-1515', '(53) 99914-1515', '@paoquente.sls', 'Todos os dias, 6h às 20h', 16, 52);

INSERT INTO promocoes (id, estabelecimento_id, categoria_id, titulo, descricao, preco_original, preco_promocional, data_inicio, data_fim, imagem, destaque) VALUES
  (1, 1, 1, 'Buffet livre no almoço', 'Buffet livre com saladas, pratos quentes, peixes e sobremesa. Válido de segunda a sexta.', 49.90, 34.90, '2026-11-20', '2026-12-20', 'img/categorias/alimentacao.svg', TRUE),
  (2, 4, 1, 'Pizza grande + refri 2L', 'Pizza grande de até 2 sabores tradicionais com refrigerante 2 litros. Tele-entrega grátis no Centro.', 89.90, 64.90, '2026-11-18', '2026-12-31', 'img/categorias/alimentacao.svg', TRUE),
  (3, 14, 1, 'Cuca colonial de uva', 'Cuca colonial artesanal de uva, cerca de 800 g, feita diariamente.', 28.00, 21.00, '2026-11-22', '2026-12-08', 'img/categorias/alimentacao.svg', FALSE),
  (4, 2, 2, 'Arroz tipo 1 — 5 kg', 'Arroz branco tipo 1, pacote de 5 kg. Limite de 3 unidades por cliente.', 32.90, 24.90, '2026-11-24', '2026-12-01', 'img/categorias/supermercados.svg', TRUE),
  (5, 2, 2, 'Picanha bovina (kg)', 'Picanha bovina resfriada, preço por quilo, no açougue do Bom Preço.', 79.90, 59.90, '2026-11-24', '2026-11-30', 'img/categorias/supermercados.svg', FALSE),
  (6, 3, 2, 'Cesta de hortifrúti', 'Cesta com frutas e verduras da estação de produtores da região.', 45.00, 29.90, '2026-11-21', '2026-12-05', 'img/categorias/supermercados.svg', FALSE),
  (7, 7, 3, 'Jaqueta jeans unissex', 'Jaqueta jeans com lavagem clara, tamanhos P ao GG.', 199.90, 119.90, '2026-11-15', '2026-12-15', 'img/categorias/moda.svg', TRUE),
  (8, 7, 3, 'Vestido floral verão', 'Vestido midi estampado, tecido leve, ideal para o verão.', 159.90, 99.90, '2026-11-20', '2026-12-20', 'img/categorias/moda.svg', FALSE),
  (9, 8, 4, 'Tênis esportivo', 'Tênis para corrida e caminhada com amortecimento, numeração 34 a 44.', 299.90, 199.90, '2026-11-10', '2026-12-10', 'img/categorias/calcados.svg', TRUE),
  (10, 8, 4, 'Sandália feminina', 'Sandália de couro com salto baixo, várias cores.', 129.90, 89.90, '2026-11-20', '2026-12-24', 'img/categorias/calcados.svg', FALSE),
  (11, 9, 5, 'Fone Bluetooth', 'Fone sem fio com cancelamento de ruído e até 30 horas de bateria.', 249.90, 149.90, '2026-11-25', '2026-12-02', 'img/categorias/eletronicos.svg', TRUE),
  (12, 9, 5, 'Smartphone 128 GB', 'Smartphone com tela de 6,5", 128 GB de armazenamento e câmera tripla.', 1599.00, 1299.00, '2026-11-25', '2026-12-05', 'img/categorias/eletronicos.svg', FALSE),
  (13, 10, 6, 'Jogo de cama casal', 'Jogo de cama 4 peças, 150 fios, 100% algodão.', 189.90, 129.90, '2026-11-15', '2026-12-15', 'img/categorias/casa.svg', FALSE),
  (14, 10, 6, 'Luminária de mesa', 'Luminária articulada com lâmpada LED inclusa.', 119.90, 79.90, '2026-11-20', '2026-12-20', 'img/categorias/casa.svg', FALSE),
  (15, 11, 7, 'Cimento 50 kg', 'Saco de cimento CP II 50 kg. Entrega grátis acima de 20 sacos.', 42.90, 36.90, '2026-11-18', '2026-12-18', 'img/categorias/construcao.svg', FALSE),
  (16, 11, 7, 'Tinta acrílica 18 L', 'Tinta acrílica fosca, lata de 18 litros, cor branca.', 389.90, 289.90, '2026-11-18', '2026-12-18', 'img/categorias/construcao.svg', TRUE),
  (17, 5, 8, 'Protetor solar FPS 50', 'Protetor solar facial FPS 50, 50 g, toque seco.', 69.90, 44.90, '2026-11-20', '2026-12-31', 'img/categorias/saude-beleza.svg', FALSE),
  (18, 12, 8, 'Corte + escova', 'Corte feminino com escova. Agendamento pelo WhatsApp.', 90.00, 45.00, '2026-11-20', '2026-12-20', 'img/categorias/saude-beleza.svg', TRUE),
  (19, 6, 9, 'Troca de óleo + filtro', 'Troca de óleo sintético (até 4 L) com filtro e checagem de 20 itens.', 220.00, 169.90, '2026-11-15', '2026-12-15', 'img/categorias/automoveis.svg', FALSE),
  (20, 6, 9, 'Alinhamento e balanceamento', 'Alinhamento e balanceamento das 4 rodas para carros de passeio.', 120.00, 79.90, '2026-11-15', '2026-12-15', 'img/categorias/automoveis.svg', FALSE),
  (21, 13, 10, 'Lavagem completa', 'Lavagem externa, aspiração interna, pretinho nos pneus e cera.', 80.00, 50.00, '2026-11-20', '2026-12-20', 'img/categorias/servicos.svg', FALSE),
  (22, 7, 11, 'Vale-presente R$ 100', 'Vale-presente de R$ 100 para usar em qualquer produto da loja. Ideal para o Natal.', 100.00, 85.00, '2026-11-25', '2026-12-24', 'img/categorias/outros.svg', FALSE);

INSERT INTO favoritos (usuario_id, promocao_id) VALUES
  (2, 1), (2, 9), (2, 11);

INSERT INTO denuncias (id, promocao_id, usuario_id, motivo, status, criado_em) VALUES
  (1, 12, 2, 'Preço diferente na loja', 'aberta', '2026-11-25'),
  (2, 5, NULL, 'Produto esgotado', 'resolvida', '2026-11-24');

-- =========================================================
-- CONSULTAS ÚTEIS (exemplos para a documentação)
-- =========================================================

-- Promoções ativas com estabelecimento, categoria e % de desconto
-- SELECT p.titulo, e.nome AS estabelecimento, c.nome AS categoria,
--        p.preco_original, p.preco_promocional,
--        ROUND((1 - p.preco_promocional / p.preco_original) * 100) AS desconto
--   FROM promocoes p
--   JOIN estabelecimentos e ON e.id = p.estabelecimento_id
--   JOIN categorias c       ON c.id = p.categoria_id
--  WHERE CURDATE() BETWEEN p.data_inicio AND p.data_fim
--  ORDER BY desconto DESC;

-- Favoritos de um usuário
-- SELECT p.titulo FROM favoritos f JOIN promocoes p ON p.id = f.promocao_id WHERE f.usuario_id = 2;

-- Quantidade de promoções por categoria
-- SELECT c.nome, COUNT(p.id) AS total FROM categorias c
--   LEFT JOIN promocoes p ON p.categoria_id = c.id GROUP BY c.id ORDER BY total DESC;
