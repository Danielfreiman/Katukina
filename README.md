# Katukina — plataforma headless

**Primeiro acesso:** [instalar a vitrine e configurar o `.env.local`](#instalar-em-outro-computador).

## Organização e produção visual

[Guia geral do projeto](docs/PROJECT_GUIDE.md) · [Mapa de pastas](docs/PROJECT_STRUCTURE.md) · [Inventário automático](docs/PROJECT_INVENTORY.md) · **[Banners atuais: tamanhos, nomes e pastas](docs/katukina/BANNERS.md)**.

Primeira dobra vigente: três campanhas 4:3, artes recomendadas de **2400 × 1800 px**, em `public/images/home/banners/`. Mestres fora do repositório em `../Assets Site/Banners/Home/`. As descrições de hero de etapas anteriores abaixo são históricas; para esta área, prevalece o guia de banners.

Site público em Next.js App Router, React e TypeScript, com WordPress + WooCommerce como backend. Paleta aprovada em urucum, verde folha, branco quente e neutros, tipografia Sora com apoio Source Sans 3 e grafismo original aplicado discretamente. [Cores, aplicações e referência SVG](docs/katukina/PALETTE.md). Catálogo, categorias, artigos e páginas publicados no WordPress alimentam o frontend renderizado no servidor.

Carrinho, cupons, cálculo de entrega, conta do cliente e checkout usam as APIs do WooCommerce e do WordPress de homologação. A administração usa Products/Variations, Orders, Users, Settings e Analytics nativos. Campos e operações adicionais ampliam essas áreas; não há painel ou catálogo paralelo. Consulte a [cobertura e instruções](docs/katukina/OPERATIONS.md). Sendcloud, HS integrado, publicação por site e outros requisitos ainda têm implementação pendente, conforme a [auditoria funcional](docs/katukina/FUNCTIONAL-COVERAGE.md).

## Diretrizes e discovery

O [contexto do produto](PRODUCT.md) registra o foco desta etapa: frontend público para cliente final internacional de varejo, com backend e regras comerciais sob responsabilidade do parceiro. Decisões visuais aprovadas continuam em seus documentos específicos.

As referências fornecidas em 19/10/2026 foram integradas ao projeto. Consulte o [discovery Katukina](docs/katukina/README.md) para a auditoria local, requisitos rastreáveis, propostas de arquitetura e plano de migração. A [skill Katukina Architecture](skills/katukina-architecture/SKILL.md) orienta o trabalho, com entrada em [AGENTS.md](AGENTS.md).

WordPress + WooCommerce e Next.js como frontend público exclusivo foram confirmados pelo responsável. O [mapa headless](docs/katukina/HEADLESS.md) descreve rotas, contratos, módulos e limites implementados. Infraestrutura remota e topologia multi-site continuam propostas; a ausência do legado limita a migração, sem impedir o desenvolvimento da base nova.

### Impeccable

`PRODUCT.md` é a entrada de contexto de produto. Por escolha de Danilo em 06/11/2026, novas superfícies seguem o fluxo **imagem de referência antes do código**; o padrão está em `.impeccable/config.json` (`buildPath: "comp"`). Uma nova rodada ainda precisa definir a página/fluxo e seu escopo. O `init` não redesenha a interface nem cria uma nova identidade visual.

**Revisão do init em 09/11/2026:** público e responsabilidades reconfirmados no `PRODUCT.md`. A documentação existente permite continuar o frontend sem fechar antecipadamente o estilo de todas as páginas. Para evoluir o visual, trabalhar uma página ou fluxo por rodada: definir objetivo e critérios de aceite, desenvolver os ajustes, conferir desktop/mobile e os estados relevantes, e registrar as decisões aprovadas nos documentos correspondentes. Paleta, tipografia e ativos aprovados são a base vigente; mudanças nessa base precisam de decisão explícita de Danilo. Refinamentos locais podem avançar por etapa, preservando os componentes compartilhados e as integrações. As decisões comerciais e de produção ainda abertas não impedem esses refinamentos quando não afetam o fluxo escolhido.

O alvo de edição visual local está preparado em `.impeccable/live/config.json` para o App Router (`app/layout.tsx`). A detecção de CSP não encontrou política nos arquivos examinados e não exigiu mudança na aplicação. O modo `live` pode ser iniciado quando solicitado, com o frontend em execução; a configuração não injeta scripts nem inicia sessões por si só. Credenciais e estado de sessões ficam fora do Git.

## Instalar em outro computador

A vitrine roda em Next.js na sua máquina e usa o WordPress e o WooCommerce de homologação. Você precisa de Git, Node.js 24.18 ou superior, npm 11.16 ou superior e das credenciais das APIs fornecidas pela equipe.

1. Clone o projeto, instale as dependências da raiz e crie o arquivo de configuração. No PowerShell:

   ```powershell
   git clone https://github.com/Danielfreiman/Katukina.git
   cd Katukina
   npm.cmd ci
   Copy-Item .env.example .env.local
   ```

2. Na raiz do projeto, edite `.env.local`. Defina `WOO_URL=https://teste.hauxhauxshop.com` e preencha `WOO_CK`, `WOO_CS`, `WP_USER` e `WP_PASS` com os acessos de homologação. Mantenha `NEXT_PUBLIC_SITE_URL=http://localhost:3001` e `SITE_INDEXABLE=false`. As credenciais ficam apenas na sua máquina. [Referência das variáveis](docs/katukina/LOCAL-SETUP.md#vitrine-local-com-wordpress-e-woocommerce-remotos)

3. Valide as conexões e inicie a vitrine:

   ```powershell
   npm.cmd run api:check
   npm.cmd run dev
   ```

Abra [a vitrine local](http://localhost:3001/). O catálogo, as fotos e os artigos vêm do servidor configurado. Carrinhos e pedidos também usam esse ambiente. Nos próximos acessos, basta rodar `npm.cmd run dev`. No macOS e Linux, use `npm` e copie o arquivo com `cp .env.example .env.local`.


## Estrutura

- `app/`: home, loja/busca, coleções, produtos, jornal, páginas editoriais, rotas de conta/carrinho/checkout, SEO e erros.
- `components/site/` e `components/catalog/`: interface compartilhada e catálogo no servidor.
- `lib/config/`, `lib/wordpress/` e `lib/commerce/`: canal inicial, cliente HTTP privado, conteúdo e catálogo.
- `next.config.ts` e `proxy.ts`: rotas encaminhadas e normalização de URLs.
- `public/images/`: imagens locais.
- `tests/`: testes públicos, mobile, proxy, login e publicação/edição/despublicação reais.
- `wordpress/`: código dos plugins e ferramentas de manutenção do WordPress.

## SEO, AEO e GEO

HTML de catálogo/conteúdo renderizado no servidor, idioma en-GB, títulos e descrições, canonical por página, Open Graph, Twitter Card, sitemap e robots. JSON-LD WebSite e Product correspondem aos dados publicados; ofertas de compra não são inventadas. Conteúdo editorial usa texto escapado nesta fundação. Não há promessa de posicionamento, citações por IA ou resultados enriquecidos.

Indexação permanece desativada por padrão. Configure `NEXT_PUBLIC_SITE_URL` em conjunto com as URLs públicas do WordPress e só ative `SITE_INDEXABLE=true` quando conteúdo e operação estiverem validados. Consulte `.env.example`. O sitemap acompanha produtos, categorias e conteúdo publicados e exclui rotas transacionais.

## Limites do MVP

Carrinho, checkout, conta e cotação usam o servidor definido em `WOO_URL`. É nesse servidor que ficam os cadastros e pedidos. Lotes/fracionamento são extensões de Products; campos operacionais de pedidos ficam no editor nativo. A [cobertura atual](docs/katukina/OPERATIONS.md) registra pendências e limites. O protótipo anterior foi preservado fora das rotas ativas.

## Referências e ativos

- Referência visual e conteúdo institucional: https://katukina.com/
- Grafismo reutilizado no protótipo: https://katukina.com/upload/images/Katukina/Katukina-BG-all-border.jpg
- Hero atual: produto publicado no WooCommerce, com imagem da biblioteca local. Fontes e apresentações dos seis exemplos em [SAMPLE_CATALOG.md](docs/katukina/SAMPLE_CATALOG.md).
- Fontes atuais: Sora e Source Sans 3, carregadas por `next/font/google` em `app/layout.tsx` e servidas pelo frontend. [Funções e manutenção](docs/katukina/TYPOGRAPHY.md). Escala e pesos centralizados; dependências antigas removidas. [Inventário por seletor](docs/katukina/TYPOGRAPHY-INVENTORY.md). Verificação: `node scripts/audit-typography.mjs --write`.
- Metadata API: https://nextjs.org/docs/app/api-reference/file-conventions/metadata

Assets históricos preservados fora da vitrine ativa: fotografias do catálogo em https://katukina.com/assets/images/items/1871.jpg, https://katukina.com/assets/images/items/1990.jpg e https://katukina.com/assets/images/items/1571.jpg, além da floresta ilustrativa Unsplash `photo-1441974231531-c6227db76b6e`.
