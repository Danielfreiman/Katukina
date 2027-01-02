# Discovery Katukina

**02/01/2027 · Versão única da vitrine.** A pedido de Danilo, o projeto mantém o layout atual. As versões para comparação e os comandos de alternância foram retirados. O [guia de banners](BANNERS.md) identifica as pastas em uso. O registro da limpeza e os arquivos de restauração ficam em Katukina.com/.local-backups/limpeza-2027-01-02/, fora da aplicação.

**16/12/2026 · Revisão da vitrine.** Página inicial, categorias, busca, compra e textos originais foram revisados no ambiente local. [Entregas, testes e pendências](REVISAO-VITRINE-2026-12-16.md)

**09/12/2026 · Banner do Journal.** O responsável solicitou centralizar o símbolo, o título, a descrição e o campo de busca na abertura de `/journal`.

**09/12/2026 · [Auditoria geral da vitrine](AUDITORIA-FRONTEND-2026-12-09.md).** Revisão do checkout, navegação por teclado, ficha móvel, peso das imagens, metadados e cobertura de regressão. Inclui evidência visual e critérios de aceite para os três achados prioritários do checkout.

**09/12/2026 · Backend e pagamentos.** A revisão cobre reservas por pedido, atendimento, volume de pedidos, prévia contábil, transferências e protótipo de cartão Worldpay. [Entregas, evidências e dependências](BACKEND-2026-12-09.md)

**09/12/2026 · Fundo da About Us.** O responsável solicitou a remoção do grafismo. A página usa fundo branco liso.

**09/12/2026 · Layout de leitura da About Us.** A abertura reúne o título e a primeira seção. Os sete capítulos seguintes usam uma coluna de leitura, com índice lateral no desktop e recolhível no celular. O conteúdo renderizado foi comparado ao WordPress e as larguras de 320, 390, 820 e 1440 px foram verificadas.

**09/12/2026 · About Us.** A página abre com o título e um divisor fino antes do conteúdo editorial publicado no WordPress. A foto de floresta foi retirada da abertura.

**09/12/2026 · Fidelidade na migração editorial.** O responsável determinou que os textos trazidos do site oficial sejam sempre idênticos ao original, incluindo títulos, parágrafos, pontuação e ordem.

**09/12/2026 · Banner da home.** Até 640 px, os controles ficam centralizados na base do banner. Acima dessa largura, ficam no canto inferior direito.

**09/12/2026 · Carrossel de coleções.** Os cartões verdes abaixo do banner da categoria usam o grafismo da navegação no fundo, atrás da miniatura circular e do nome.

**09/12/2026 · Créditos das fotografias do Journal.** Na leitura, a legenda e a atribuição aparecem como texto abaixo da foto, com os links de crédito. Nos cartões de capa, ficam no controle “Photo credit”.

**09/12/2026 · Foto compartilhada das nove matérias sem foto própria.** Para Arara, Fulni-ô, Katukina, Kulina, Matsés, Pataxó, Puyanawa, Shanenawa e Shawãdawa, colocar `<slug>-materia.webp` em `public/images/home/journal/`. O cartão e o corpo usam esse arquivo assim que estiver disponível. Tamanho de entrega recomendado: 1500 × 1000 px.

**09/12/2026 · Fotos durante a leitura do Journal.** Uma foto avulsa ou ilustrativa aparece perto do meio do texto. Quando há várias, a vitrine as distribui entre os parágrafos na ordem original, mantendo as legendas junto das imagens. Fotos introduzidas pelo texto no mesmo parágrafo acompanham esse trecho. Avisos, referências e copyright ficam fora da distribuição.

**09/12/2026 · Cartões do Journal.** Todos exibem “Read article” no rodapé, inclusive os de matérias com data de publicação no WordPress.

**09/12/2026 · Avisos editoriais.** As seções Disclaimer nas páginas de leitura têm ícone de informação, fundo verde-claro, contorno suave e o raio padrão dos cartões. O espaçamento interno acompanha a largura da tela.

**09/12/2026 · Journal local.** Os quatro cartões de arquivo agora abrem a leitura integral em `/journal/`. Os textos foram recuperados do corpo editorial das páginas oficiais [Kuripe & Tepi](https://katukina.com/doc/applicators), [Palo Santo](https://katukina.com/doc/palosanto), [Dragon’s Blood](https://katukina.com/doc/dragonsblood) e [Rose of Jericho](https://katukina.com/doc/jericho-rose). As publicações do WordPress têm prioridade quando o slug coincide. Das 15 matérias importadas publicadas, nove vieram sem imagem no corpo e nenhuma tinha imagem destacada. A vitrine usa a imagem destacada ou uma foto do conteúdo quando disponível. Para as nove sem foto, usa a imagem de floresta de “Our roots”, com legenda ilustrativa na leitura. As fotos recuperadas estão no projeto. Uma ilustração interna de Caboclo retornou HTTP 403 na origem e foi omitida na leitura local.

**08/12/2026 · CONFIRMADO pelo responsável.** Os cartões do carrossel de categorias abaixo do banner também usam verde-folha.

**08/12/2026 · CONFIRMADO pelo responsável.** Os cartões de “Shop by category” na home usam verde-folha, com verde mais escuro ao passar o mouse e contorno verde no foco por teclado.

**08/12/2026 ? Leitura do Journal.** As 15 mat?rias locais usam um ?ndice de se??es com indica??o durante a rolagem, legendas do pr?prio conte?do e links de produto resolvidos pelo SKU no WooCommerce. Quatro entradas de arquivo abrem as publica??es externas originais. Verifica??o em Chromium nas 15 rotas e confer?ncia da leitura de Kaxinawa em desktop e celular.

**26/11/2026 · Espaço abaixo do cabeçalho da loja.** Em `/shop`, o espaço até a trilha “Home / Shop” varia de 16 a 32 px. A verificação em Chromium mediu 16 px na largura de 390 px e 32 px na de 1669 px.

**26/11/2026 · Foto principal do produto.** A galeria usa a mesma borda cinza de 1 px e os mesmos cantos de 12 px do painel “Your selection”.

**26/11/2026 · Rodapé.** O link “Explore incense” foi removido da coluna “A little guidance”.

**26/11/2026 · Fundo da inscrição.** Na página `/subscribe`, o painel “Get email updates” usa o grafismo da Katukina em verde-folha sobre branco quente.

**26/11/2026 · Inscrição por e-mail.** Em `/subscribe`, uma fotografia editorial da coleção de incensos acompanha a apresentação das novidades, histórias e ofertas. O formulário explica a confirmação por e-mail e dá acesso ao aviso de privacidade. A verificação em Chromium cobriu cinco larguras entre 320 e 1440 px, consentimento e validação do endereço. Os estados de falha, nova tentativa e solicitação aceita foram testados com respostas simuladas da API.

**26/11/2026 · Cabeçalho da vitrine.** A sombra abaixo da navegação ganhou um pouco mais de intensidade para destacar o cabeçalho sobre o banner da home.

**26/11/2026 · Títulos dos cartões de coleções.** Nomes com exatamente duas palavras exibem uma palavra por linha. A verificação no Chromium confirmou as duas linhas nos 17 títulos correspondentes, em nove larguras entre 320 e 1600 px.

**26/11/2026 · Shop by category.** O carrossel da home escolhe uma foto distinta por categoria. Quando os produtos candidatos não oferecem outra foto, usa a arte própria da coleção, se disponível. A verificação no navegador comparou os pixels das 37 miniaturas renderizadas e encontrou 37 imagens distintas.

**26/11/2026 · Our roots.** A página `/about` recebe os textos e as fotos em `app/about/content.ts`. O bloco `story` define a abertura e a capa. Cada item de `sections` acrescenta um capítulo com título e parágrafos, além de foto e link opcionais. Para fotos locais, coloque o arquivo em `public/images/` e informe o caminho público, a descrição alternativa e as dimensões.

**26/11/2026 · Página Collections.** A grade alfabética usa cartões retangulares com o título à esquerda e a arte horizontal da categoria com o produto à direita. Na verificação a 1440 × 900 px, 36 cartões ficaram inteiramente visíveis antes da primeira rolagem, com o aviso de cookies fechado. A 390 × 844 px, apareceram cinco em uma coluna. O cartão inteiro abre a coleção. Ao passar o mouse, o cartão recebe um contorno verde e a foto amplia 3,5% em 280 ms. Com movimento reduzido, o destaque usa apenas o contorno. A busca aceita diferenças de maiúsculas e acentos.

**26/11/2026 · [Auditoria e correções de navegação](AUDITORIA-FRONTEND-2026-11-26.md).** O responsável confirmou como definitivos as cores e o contraste atuais. A vitrine recebeu ajustes na busca por teclado, nos nomes acessíveis de produtos e zoom, na hierarquia de títulos e na navegação por regiões.

**26/11/2026 · Vitrine local.** Quando há produtos fora da área visível, o carrossel “Recently viewed” aceita arraste e roda do mouse. Com foco no carrossel, as setas esquerda e direita percorrem os produtos, Home volta ao início e End vai ao fim. Ao chegar à extremidade, a roda volta a rolar a página nessa direção.

**Banners de categoria no celular · 24/11/2026.** Até 640 px, o banner é quadrado, com título e descrição centralizados no topo. As novas artes usam 1080 × 1080 px e produto centralizado abaixo do texto. [Medidas e arquivos por categoria](../../public/images/collections/banners/LEIA-ME.md)

**24/11/2026 · Rodapé compartilhado.** Uma linha contínua de 1 px em verde folha separa o conteúdo do rodapé em toda a largura da vitrine.

**24/11/2026 · Catálogo.** A pedido do responsável, a loja, a busca e as coleções deixam de exibir o resumo da faixa de preços abaixo dos resultados.

[Registro completo da identidade visual de 24/11/2026](IDENTIDADE-VISUAL-2026-11-24.md) · Fontes, pranchetas, cores, exceções, implementação e validação local.

**24/11/2026 · Identidade da vitrine.** O manual fornecido pelo responsável passa a reger as assinaturas Katukina.com, o respiro e a aplicação das seis cores. As três exceções cromáticas das campanhas da home foram reconfirmadas. [Assinaturas e arquivos de uso](ASSETS.md#assinaturas-vigentes-em-24112026) · [Paleta](PALETTE.md)

**24/11/2026 · Vitrine local.** As políticas de privacidade e cookies, as páginas de conteúdo do WordPress e os artigos do Journal compartilham o padrão editorial. Textos com pelo menos dois capítulos mostram o índice lateral no desktop e recolhível no celular. Nos conteúdos do WordPress, os títulos de maior nível no corpo definem os capítulos. Textos curtos como o artigo de exemplo usam uma coluna. [Políticas e navegação](PRIVACY-COOKIES.md)

**24/11/2026 · Vitrine local.** O menu mobile reúne conta, entrega e história em “Account & information”, antes da lista contínua “Product categories”.

**24/11/2026 · Vitrine local.** O banner de acesso à conta ocupa o fundo atrás do formulário. Exportar a arte em WebP, 2400 × 1200 px, como `public/images/account/account-banner.webp`, com o assunto principal à direita.

**24/11/2026 · Vitrine local.** O formulário de conta permanece em uma coluna à esquerda, com fundo branco, borda discreta e espaçamento interno responsivo.

**24/11/2026 · CONFIRMADO pelo responsável.** A faixa abaixo do hero apresenta mensagens de marca em inglês sobre qualidade, procedência internacional, raízes amazônicas e opções de envio rápido conforme o destino.

**24/11/2026 · CONFIRMADO pelo responsável.** Na home, a faixa “Explore Katukina” fica entre o banner principal e a seção “Shop by category”.

**24/11/2026 · CONFIRMADO pelo responsável.** Os textos e endereços dos links de navegação da vitrine devem estar em inglês. O endereço de exemplo da página 404 é `/page-not-found`.

**24/11/2026 · CONFIRMADO pelo responsável.** Na página de endereço inexistente, o número 404 ocupa o maior destaque visual acima da mensagem e do link para a home.

**24/11/2026 · CONFIRMADO no catálogo local.** Os 1.592 anexos de produto voltaram a usar as fotos com a marca d’água lateral. A verificação HTTP conferiu os 1.592 arquivos e as 1.535 referências de imagem dos 370 produtos públicos, sem divergências. [Aplicação e reversão](PHOTOS-WATERMARK-2026-11-10.md#restauração-dos-vínculos-em-24112026)

**24/11/2026 · CONFIRMADO pelo responsável.** Os banners das categorias exibem o título e a descrição completa no desktop e no celular. O botão de navegação foi removido, e o subtexto ganhou mais destaque.

**24/11/2026 · CONFIRMADO pelo responsável.** Nas páginas de coleção com mais de quatro produtos nos resultados da página atual, a faixa “Stay connected to the collection” fica logo antes de “Recently viewed”, após a listagem e a paginação.

**23/11/2026 · Confirmado na vitrine local.** Os formulários usam 18 px após o título e os campos comerciais têm raio de 8 px. A inscrição acompanha a largura da conta até 440 px. A abertura da loja e da busca usa 24 px entre a trilha e a introdução. [Auditoria e verificação das correções em cinco larguras](ESPACAMENTOS-E-RAIOS-2026-11-23.md)

**23/11/2026 · CONFIRMADO na vitrine local.** Os cards de produto da loja, das coleções, dos relacionados e dos vistos recentemente seguem a referência da home, com categoria sobre a foto, destaque verde da ação e a mesma elevação, sombra e ampliação da imagem ao passar o mouse.

**23/11/2026 · CONFIRMADO na vitrine local.** A faixa de inscrição das coleções usa fundo verde-folha e um envelope em formato de selo. O botão “Get email updates” leva a `/subscribe`.

**23/11/2026 · CONFIRMADO na vitrine local.** A pedido do responsável, a seção “About Katukina & your order” foi removida do catálogo compartilhado por todas as coleções.

**23/11/2026 · CONFIRMADO na home local.** Os CTAs “Explore the collection”, “Shop Blends” e “Discover the Collection” do carrossel principal usam a mesma elevação de 4 px em 180 ms do botão “Explore incense”. O link mantém a área clicável fixa. A elevação respeita a preferência por movimento reduzido. Typecheck e teste Playwright da home aprovados. Os três slides foram verificados em 1440, 600 e 390 px, incluindo seus destinos, foco por teclado no desktop e toque no celular.

**23/11/2026 · CONFIRMADO na home local.** No banner “Make room for a little ritual.”, o CTA “Explore incense” sobe 4 px em 180 ms quando o ponteiro entra na área do botão e retorna ao sair. O banner inteiro continua levando à coleção Sacred Incense. Typecheck e teste Playwright da home aprovados. Playwright verificou a elevação, o retorno, a preferência por movimento reduzido e a navegação por teclado e toque.

**23/11/2026 · CONFIRMADO na home local.** Em “Shop by category”, o card sob o mouse sobe 4 px em 180 ms e volta ao sair. A área clicável permanece fixa. O deslocamento fica desativado durante o arraste, no toque e com preferência por movimento reduzido. Typecheck e teste Playwright da home aprovados. A verificação no navegador cobriu hover na borda inferior, retorno, arraste, foco por teclado e abertura da categoria por toque.

Apresentação e contribuição da Conexão Ancestral em 23/11/2026 — **CONFIRMADO por Danilo.** A apresentação institucional e o convite a apoiar um projeto passam para a esquerda e o mosaico para a direita. O logotipo ganha o maior destaque da seção. Esta revisão substitui o bloco de valores com ícones. A home aceita um fundo WebP opcional. [Guia da seção e especificação do fundo](CONEXAO-ANCESTRAL.md)

Revisão da Conexão Ancestral em 23/11/2026 — **CONFIRMADO por Danilo.** A referência vigente é a seção de valores da ONG com quatro fotografias, três ícones e a cartela oficial de cinco cores. O fundo passa para verde `#284E32`, com títulos brancos e botão vermelho. Esta revisão substitui a composição de duas fotos registrada a seguir. [Paleta, grade, imagem de referência e instruções de mídia](CONEXAO-ANCESTRAL.md)

Conexão Ancestral na home em 23/11/2026 — **CONFIRMADO por Danilo.** A apresentação da ONG ocupa o lugar de “Stories & inspiration”, com identidade própria, logotipo, duas fotos e link para o site. **Implementado localmente.** O bloco usa o verde e o amarelo da ONG e apresenta em inglês os projetos de água para o povo Katukina e do centro cultural Kuntanawa. As mídias de prévia são cópias locais de `logo-horizontal.svg`, `initiative-culture.webp` e `initiative-water.webp` do site oficial. As pastas `logo`, `foto-principal` e `foto-secundaria` aceitam as imagens fornecidas pelo responsável de forma independente. **A validar com Danilo.** A seleção final das imagens e seus recortes. Typecheck, build e teste Playwright da home aprovados. A seção foi conferida de 320 a 1440 px, com imagens carregadas e foco do botão por teclado. A seleção de arquivos foi verificada com nomes acentuados, imagens substituídas e pastas vazias. [Site da ONG](https://www.conexaoancestral.org/) · [Projetos](https://www.conexaoancestral.org/projects) · [Pasta e instruções de mídia](../../public/images/home/conexao-ancestral/LEIA-ME.txt)

Faixa de serviços da home em 23/11/2026 — **CONFIRMADO no ambiente local.** Os quatro atalhos rolam em sequência acima do rodapé. A faixa pausa sob o ponteiro, fora da área visível e quando a aba fica oculta. Ao navegar por teclado, a rolagem automática pausa e a faixa acompanha o link em foco sem deslocar o rodapé. Com movimento reduzido, os quatro links aparecem em uma grade estática. Typecheck e teste Playwright da home aprovados. Playwright verificou o movimento, a pausa fora da tela, o foco e o modo estático em 320, 390 e 1440 px.

Estilos dos CTAs em 23/11/2026 — **CONFIRMADO no ambiente local.** Os botões de campanha usam o mesmo preenchimento claro, os links auxiliares de seção usam contorno cinza e os botões de produto e inscrição compartilham o estilo de sua família na home, no catálogo, nas coleções e no rodapé. Typecheck e teste Playwright da home aprovados. Playwright confirmou a consistência em 390 e 1440 px, além do hover de campanhas e do foco por teclado na home. Capturas revisadas nas duas larguras. Na suíte de catálogo, o teste da consulta passou. Dois testes falharam ao localizar o campo `Min` no filtro e o grupo `Presentation` na página do produto.

CTAs da vitrine em 23/11/2026 — **CONFIRMADO no ambiente local:** botões de ação, links com apresentação de botão e abas de coleção usam cantos de 8 px, seguindo a barra de busca. Typecheck e testes Playwright da home, navegação e checkout aprovados. Capturas dos CTAs da home e do catálogo revisadas em 390 e 1440 px.

Busca do cabeçalho em 23/11/2026 — **CONFIRMADO no ambiente local:** a barra e o botão usam o raio padrão de campos de 8 px. Typecheck aprovado. Playwright confirmou o raio e o encaixe do botão em 390 e 1440 px. Capturas revisadas nas duas larguras.

Fotos dos cards Urucum e Yerba Santa em 23/11/2026 — **CONFIRMADO no ambiente local:** ampliadas em 15%. Typecheck aprovado. Playwright confirmou escala e imagens dentro dos cards em 320, 390 e 1440 px. Captura de 390 px revisada.

Atualização de segurança em 23/11/2026 — **CONFIRMADO no ambiente local:** Next.js atualizado de 16.4.3 para 16.4.6, versão indicada por `next upgrade --agent=security`, fixada em package.json e no lockfile. Política de lembretes definida como security. Typecheck, build e npm audit aprovados, com zero vulnerabilidades no frontend. O verificador do Next.js confirmou ausência de atualização de segurança necessária. Playwright aprovou reference-home.spec.ts e storefront.spec.ts. O segundo teste excedeu inicialmente 60 segundos ao aguardar o sitemap e passou na repetição com limite de 180 segundos. Login WordPress via /wp-admin/ respondeu HTTP 200. Servidor local reiniciado em localhost:3001.

Recorte Yerba Santa em 23/11/2026 — CONFIRMADO no frontend local. ImageGen integrado produziu transparência a partir da foto do catálogo. A versão para o card fica em public/images/home/product-cutouts/yerba-santa.webp, 900 × 900 px. Prompt solicitado: remover fundo branco e sombra, preservar folhas, caules, cordão, orientação e enquadramento, eliminar halo sem apagar o cordão branco. Typecheck aprovado e captura do card em 390 px revisada.

Cards Urucum e Yerba Santa em 23/11/2026 — CONFIRMADO no ambiente local. Título, subtítulo curto, preço e CTA alinhados à esquerda, com foto à direita sobre o fundo. Typecheck aprovado. Playwright verificou alinhamento, espaço do botão e ausência de overflow dos cards em 320, 390, 768 e 1440 px. Captura de 390 px revisada.

Faixa da home em 23/11/2026 - controle de pausa removido a pedido do responsável. A faixa continua respeitando movimento reduzido.

Faixa da home em 23/11/2026 - CONFIRMADO no frontend local. Fundo carvao, texto branco e quatro mensagens sobre qualidade e origens, entrega, colecoes e Journal. A mensagem de entrega aponta para o calculo por destino.

Faixa de descoberta em 23/11/2026 ? CONFIRMADO no ambiente local. A home apresenta tr?s links em ingl?s com rolagem cont?nua e controle de pausa. Typecheck aprovado. Playwright verificou anima??o em 390 e 1440 px, pausa e prefer?ncia por movimento reduzido.

Indicador de arrasto em 18/11/2026 — **CONFIRMADO no ambiente local:** Danilo pediu o retorno à apresentação original. O aviso fica centralizado abaixo dos cards com seta de 16 px, texto cinza e fundo transparente. Playwright confirmou a posição, as cores e o tamanho da seta nos quatro carrosséis da home em 390 e 1440 px. Typecheck aprovado.

Indicador de arrasto em 18/11/2026 — **CONFIRMADO no ambiente local:** o aviso passou para o início dos carrosséis, com seta branca em círculo verde e texto em seminegrito. Playwright verificou o aviso acima dos cards nos quatro carrosséis da home em 390 e 1440 px. Typecheck aprovado.

Grafismo das categorias em 18/11/2026 — **CONFIRMADO no CSS local:** novo ajuste de opacidade de 22% para 30%. Typecheck aprovado.

Grafismo das categorias em 18/11/2026 — **CONFIRMADO no ambiente local:** opacidade aumentada de 12% para 22%. Playwright confirmou a opacidade e o fundo urucum no primeiro card. Typecheck aprovado.

Cor dos cards de categorias em 18/11/2026 — **CONFIRMADO no ambiente local:** fundo em urucum oficial (#782E26) com textura suavizada. Playwright confirmou a cor de fundo dos 37 cards da home. Typecheck aprovado.

Indicador de arrasto em 18/11/2026 — **CONFIRMADO no ambiente local:** os carrosséis da home, categorias e produtos vistos recentemente mostram uma seta horizontal dupla e uma instrução abaixo da lista quando há conteúdo para rolar. Playwright confirmou posição e texto nos quatro carrosséis da home em 1440 e 390 px. Typecheck aprovado.

Barras horizontais em 18/11/2026 — **CONFIRMADO no ambiente local:** as áreas com rolagem horizontal da vitrine ocultam a barra nativa. Playwright confirmou navegação no carrossel de categorias por teclado em 1440 px e por toque emulado em 390 px, e a barra oculta na tabela de cookies em 390 px. Typecheck aprovado.

Faixa de serviços da home em 18/11/2026 — **CONFIRMADO no ambiente local:** fundo carvão e faixa mais fina, separada do rodapé. Playwright mediu 66 px de altura e 29 px de intervalo em 1440 px, e 135 px de altura e 20 px de intervalo em 390 px, com os quatro atalhos e sem overflow horizontal. Typecheck aprovado.

Rodapé em 18/11/2026 — **CONFIRMADO no ambiente local:** os links de navegação recebem fundo verde suave no hover e o botão “Email updates” passa a verde folha com texto branco. O deslocamento do texto respeita a preferência por movimento reduzido. Typecheck aprovado. Playwright verificou hover, foco por teclado e movimento reduzido em 1440 px e ausência de overflow horizontal em 1440 e 390 px.

Tipografia em 18/11/2026 — [auditoria da vitrine moderna, medições com texto ampliado e prioridades de correção](TYPESET-2026-11-18.md).

Logotipos em 18/11/2026 — **CONFIRMADO no ambiente local:** cabeçalho e rodapé apontam para `/#top` com links nativos. Playwright confirmou retorno ao topo a partir da home e da loja em 390 e 1440 px, incluindo cliques repetidos com o fragmento já presente e ativação por Enter. Typecheck aprovado.

Ritmo vertical em 18/11/2026 — [intervalos entre as seções da vitrine e medições nas cinco larguras da home](LAYOUT-2026-11-18.md).

Espaçamentos em 18/11/2026 — [cinco correções aplicadas na vitrine, medidas e recortes mobile antes e depois](LAYOUT-2026-11-18.md).

Faixa de descoberta em 18/11/2026 — **CONFIRMADO no ambiente local:** “Stories, origins & inspiration” abre o Journal. Playwright confirmou a navegação por Tab e Enter no desktop e por toque emulado em 390 px. Typecheck aprovado.

Links de Stories & inspiration em 18/11/2026 — **CONFIRMADO no ambiente local:** os cartões identificam a página da marca, o índice de categorias e as coleções específicas. Artigos usam “Read article”. Playwright conferiu os quatro cartões exibidos, todos com destinos fora do Journal. Typecheck aprovado.

Lista lateral de novidades em 18/11/2026 — **CONFIRMADO no ambiente local:** “More new arrivals” exibe do 7º ao 12º produto mais recente. Playwright confirmou que a grade e a lista seguem a ordem dos 12 primeiros produtos de `/shop?sort=newest` e que o link da lista aponta para esse destino. Typecheck aprovado.

Vitrine por abas em 18/11/2026 — **CONFIRMADO no ambiente local:** título atualizado para “Browse products by collection”. Typecheck aprovado. Em 390 px, Playwright confirmou o título e a ativação da aba Sacred Incense pelo teclado.

Categorias da home em 18/11/2026 — **CONFIRMADO no ambiente local:** o link de “Shop by category” passou de “See more” para “View all categories”. Playwright confirmou sua visibilidade em 390 px e o destino `/collections`. Typecheck aprovado.

Faixa de serviços da home em 18/11/2026 — **CONFIRMADO no ambiente local:** o atalho para a loja usa “Browse all products” e “See the full catalogue”. Playwright confirmou o texto e o destino `/shop`. Typecheck aprovado.

Novidades da home em 18/11/2026 — **CONFIRMADO no ambiente local:** “New in the catalogue” começa pelo produto mais recente. Playwright confirmou que os seis cartões seguem a mesma ordem de `/shop?sort=newest` e que o banner Giftshop continua na grade. Typecheck aprovado.

Segunda rodada da revisão da home em 18/11/2026 — **CONFIRMADO no ambiente local:** a vitrine central sorteia, a cada renderização da home no servidor, um departamento com produtos além dos exibidos em Featured products. Exibe até seis desses itens e leva à coleção completa. Typecheck aprovado. Quatro entradas via Playwright em desktop e celular exibiram Aromatics, Giftshop, Beauty & Body e Rapé, com links das respectivas coleções e sem repetição de itens de Featured products.

Primeira rodada da revisão da home em 18/11/2026 — **CONFIRMADO no ambiente local:** Shop by category passou para logo após o banner principal, antes das três campanhas, da faixa descritiva e de Featured products. Typecheck aprovado. Playwright confirmou a sequência e ausência de overflow horizontal em 390 × 844 e 1440 × 900. O início da seção passou de 1.652 para 793 px no celular e de 1.106 para 723 px no desktop.

Hover das três campanhas em 18/11/2026 — **CONFIRMADO por Danilo:** efeito ao passar o mouse nos cards Rapé, Kuripe & Tepi e Herbal Teas. Elevação de 4 px com sombra suave e transição de 180 ms, preservando destaque verde do botão e textos sem sublinhado. Movimento restrito a ponteiro preciso sem preferência de movimento reduzido; foco visível preservado. Typecheck aprovado; Playwright confirmou transformação, sombra e ausência de sublinhado nos três cards, além de transformação ausente com movimento reduzido. Captura revisada.

Ordem das vitrines em 18/11/2026 — **CONFIRMADO por Danilo:** Shop by category acima de Featured products. Blocos reordenados no DOM da home, preservando dados e carrosséis. Typecheck aprovado; Playwright confirmou ordem das seções e ausência de overflow em desktop (1440 px) e celular (390 px).

Traçado da navegação em 18/11/2026 — **CONFIRMADO por Danilo:** retirar o sublinhado dos textos da faixa de navegação também no estado normal e no foco, removendo a decoração herdada e a regra que reativava sua cor. Contorno acessível de foco preservado. Typecheck aprovado e estados conferidos com Playwright.

Logo do header e hover em 18/11/2026 — **CONFIRMADO por Danilo:** aumentar um pouco o logotipo e remover sublinhados ao passar o mouse em toda a vitrine. Logo passa de 230 para 260 px no desktop, 185 para 205 px no celular e 160 para 176 px até 360 px. Regra compartilhada remove decoração no hover dos links/botões e seus textos, preservando elementos semânticos de preço riscado; feedback usa cor/fundo e navegação ativa recebe fundo suave. Foco por teclado preservado. Typecheck e detector Impeccable aprovados; Playwright confirmou larguras e ausência de overflow em 1440, 1024, 390 e 320 px, ausência de sublinhado no hover em rodapé, jornal, serviços e navegação e foco sólido. Capturas desktop/mobile revisadas.

Faixa de serviços e rodapé em 18/11/2026 — **CONFIRMADO por Danilo:** faixa de serviços em verde folha, rodapé branco e logotipo nas cores originais. Faixa ocupa a largura inteira com textos, ícones e foco claros; rodapé usa textos carvão/cinza, foco verde e SVG original sem filtro. Typecheck aprovado; Playwright confirmou cores, filtro removido e ausência de overflow em 1440 e 390 px; capturas desktop e mobile revisadas.

Layout de Stories & inspiration em 18/11/2026 — **CONFIRMADO por Danilo:** melhorar a composição da seção. Implementação local destaca a primeira história com fotografia ampla e organiza as outras três em chamadas horizontais separadas por divisórias. Até 800 px, a leitura segue em coluna única; miniaturas compactas no celular. Textos, imagens, destinos e faixa de serviços preservados. Typecheck aprovado; detector de layout sem achados; Playwright confirmou quatro conteúdos e ausência de overflow em 1440, 1024, 768, 390 e 320 px. Capturas desktop e mobile revisadas. Aprovação visual final permanece a validar.

Setas de Shop by collection em 18/11/2026 — **CONFIRMADO por Danilo:** incluir controles anterior/próximo como nos outros carrosséis. Controles operam o painel ativo, atualizam limites por rolagem, troca de aba e redimensionamento e ficam desabilitados nas extremidades. Arraste e teclado preservados. Typecheck aprovado; Playwright confirmou avanço, retorno, estado inicial e setas visíveis em 390 px sem overflow; captura desktop revisada.

Arraste dos carrosséis em 18/11/2026 — **CONFIRMADO por Danilo:** permitir mouse e teclado nas listas horizontais de produtos da home. HomeRail e painéis Shop by collection usam interação compartilhada: arraste com botão principal após limiar de 6 px, captura do ponteiro e bloqueio do clique após arraste. Toque mantém rolagem nativa; trilhos focáveis aceitam setas esquerda/direita, Home e End, respeitando movimento reduzido. Typecheck aprovado; Playwright confirmou deslocamento por arraste sem navegação, Home em 0, seta avançando e End no limite final; captura revisada.

Elevação dos cards em 18/11/2026 — **CONFIRMADO por Danilo:** cards de produtos da home sobem 4 px no hover, com sombra suave e transição de 180 ms. Nesse estado, a sombra substitui o contorno; textos estáveis preservados. Movimento restrito a ponteiro preciso sem preferência por movimento reduzido. Typecheck aprovado; Playwright confirmou elevação nas duas famílias e transformação ausente com movimento reduzido; captura do carrossel revisada.

Revisão de layout dos cards em 18/11/2026 — **CONFIRMADO por Danilo:** corrigir o efeito sobre os textos e melhorar todos os cards de produtos da home. Substitui o hover anterior: nomes mantêm cor e ausência de sublinhado; fundo da área textual permanece estável. Detalhes dos cards verticais recebem recuo de 12 px e cards compactos, 8 px. Hover destaca contorno, fundo da foto e CTA; zoom fica restrito à imagem e respeita movimento reduzido. Foco mantém contorno visível sem recorte externo. Typecheck aprovado; detector Impeccable de layout sem achados antes/depois. Playwright confirmou nomes estáveis em carrosséis, listas compactas, novidades e lista lateral; contorno, foco por teclado, movimento reduzido e ausência de overflow em 1440, 1024, 768, 390 e 320 px. Capturas de cards verticais, compactos e mobile revisadas.

Hover dos produtos da home em 18/11/2026 — **CONFIRMADO por Danilo:** tornar mais evidente a interação nos cards de produtos. Cards compactos e maiores recebem fundo verde suave, sombra e nome sublinhado no hover; imagem amplia 6% somente com ponteiro preciso e sem preferência por movimento reduzido. Foco recebe fundo, sombra e contorno. Typecheck aprovado; Playwright confirmou fundo, sombra e escala nas duas famílias, ausência de transformação com movimento reduzido e de overflow em 390 px. Capturas de hover revisadas. Destinos e dados comerciais preservados.

Subtexto Beauty & Body em 18/11/2026 — **CONFIRMADO por Danilo:** melhorar o texto e quebrar a linha no mobile. Aplicado “Botanical care for your everyday rituals.”, com quebra após “for” até 640 px. Typecheck aprovado; Playwright confirmou duas linhas em 390 e 320 px e uma em 1440 px, sem overflow; capturas mobile revisadas.

Destaque das categorias em 18/11/2026 — **CONFIRMADO por Danilo:** tornar evidente a categoria sob o mouse no menu All categories. Linha inteira em verde folha com nome e quantidade em branco quente, transição de 160 ms e mesmo estilo em foco visível. Typecheck aprovado; Playwright confirmou cores no hover e fechamento por Escape; captura do menu revisada.

Alinhamento da navegação em 18/11/2026 — **CONFIRMADO por Danilo:** All categories no limite esquerdo do conteúdo e demais links agrupados à direita. Aplicados alinhamento inicial e margem automática após o seletor. Typecheck aprovado; Playwright confirmou recuos de 0 px nos dois extremos do contêiner em 1880, 1440 e 1024 px, sem overflow; captura desktop revisada.

Faixa de categorias em 18/11/2026 — **CONFIRMADO por Danilo:** deixar a faixa verde um pouco mais fina. Altura reduzida de 60 para 52 px; padding vertical do seletor de categorias reduzido de 11 para 8 px e variável de altura do header alinhada. Typecheck aprovado; Playwright confirmou 52 px e ausência de overflow em 1440 px; captura revisada.

Hover Account e Bag em 18/11/2026 — **CONFIRMADO por Danilo:** efeito retangular como nos links da navegação inferior. Controles com raio de 8 px e fundo verde suave em hover/foco e quando expandidos, preservando ícones, rótulos e ações. Typecheck aprovado; Playwright confirmou fundo e raio nos dois controles, foco e ausência de overflow em 390 px; capturas de hover revisadas.

Sombra do header em 18/11/2026 — **CONFIRMADO por Danilo:** adicionar sombra sutil na borda inferior. Sombra do contêiner ajustada para `0 5px 12px -6px rgb(41 44 39 / 22%)`. Typecheck aprovado; Playwright confirmou sombra aplicada e ausência de overflow em 1440 e 390 px; capturas dos dois formatos revisadas.

Cores Beauty & Body em 18/11/2026 — **CONFIRMADO por Danilo:** título e descrição brancos sobre a arte fornecida; CTA em branco quente com texto carvão, invertendo para carvão com texto claro no hover/foco. Typecheck aprovado; Playwright confirmou as cores normais e no hover; captura desktop revisada.

Banner Beauty & Body em 18/11/2026 — **CONFIRMADO por Danilo:** preparar arte própria como no banner de incensos. Layout compartilhado, texto e CTA agrupados à esquerda, foto avulsa removida e fundo liso até receber as artes. Pasta `public/images/home/beauty-body-banner/`: `beauty-body-desktop.webp` (2400 × 560 px) e `beauty-body-mobile.webp` (960 × 960 px, até 640 px). Atualizar a página após salvar. Typecheck aprovado; Playwright em 1440, 390 e 320 px confirmou destino preservado, ausência de imagem provisória e de overflow; capturas desktop/mobile revisadas. **A VALIDAR:** enquadramento e contraste das artes após fornecimento.

CTA Giftshop em 18/11/2026 — **CONFIRMADO por Danilo:** igualar o efeito ao CTA Essential oils. Hover e foco do banner agora aplicam fundo carvão e texto branco quente, com a mesma transição de 180 ms. Typecheck aprovado; Playwright confirmou igualdade das cores e transição no hover, foco de Giftshop e ausência de overflow em 390 px. Captura desktop revisada.

Revisão dos efeitos dos CTAs em 17/11/2026 — **CONFIRMADO por Danilo:** verificar os estados dos CTAs. Corrigidos hover herdado em banners, resposta dos botões internos ao foco do link pai, transições e hover indevido em botões desabilitados. Movimento reduzido respeitado na elevação dos botões primários. Evidências, cobertura e limites em [CTA-STATES-2026-11-17.md](CTA-STATES-2026-11-17.md).

Correção de hover Giftshop em 17/11/2026 — **CONFIRMADO por inspeção:** a regra global `a:hover` alterava a cor herdada do título e descrição para verde. Banner agora mantém branco quente `#F7F7F2` em hover e foco visível. Typecheck aprovado; Playwright confirmou título e descrição com a mesma cor nos estados normal, hover e foco; captura com hover revisada.

Prévia carvão nas categorias em 17/11/2026 — **CONFIRMADO por Danilo para comparação visual:** substituir o verde da seção “Shop by category” por carvão `#292C27`. Tema limitado à seção, incluindo cards, indicadores e controles; grafismo e textos claros preservados, hover clareado. Não representa aprovação definitiva da troca de paleta. Typecheck aprovado; Playwright confirmou cor calculada, captura desktop revisada e ausência de overflow no mobile de 390 px.

Texto e contraste Giftshop em 17/11/2026 — **CONFIRMADO por Danilo:** ampliar a descrição e melhorar as cores sobre a arte verde fornecida. Título e texto em branco quente `#F7F7F2`; CTA claro com texto carvão. Nova descrição: “Shells, incense accessories and meaningful gifts for everyday rituals, special occasions and people you care about.” Apenas a arte desktop foi fornecida; até chegar a mobile, o celular preserva a proporção vertical para não cortar os objetos nem colocar o texto sobre eles. Typecheck aprovado; Playwright em 1618, 768, 390 e 320 px confirmou imagem carregada, cor aplicada e ausência de overflow; capturas desktop/mobile revisadas.

Banner Giftshop em 17/11/2026 — **CONFIRMADO por Danilo:** substituir o card grande de produto em “New in the catalogue” por banner da categoria Giftshop, com arte a fornecer. Título “Giftshop”, descrição “Meaningful objects to give or keep.”, CTA na base para `/collections/giftshop`, sem preço/estoque. Outros seis cards preservados. Pasta `public/images/home/giftshop-banner/`: `giftshop-desktop.webp` (1000 × 2000 px) e `giftshop-mobile.webp` (1200 × 800 px, aplicado até 800 px). Imagens detectadas ao atualizar a página; fundo liso enquanto ausentes. **A VALIDAR:** enquadramento e contraste das artes após fornecimento. Typecheck aprovado; Playwright conferiu destino e seis produtos restantes, layouts desktop/tablet e mobile; após ajuste de texto, 1618, 390 e 320 px sem overflow e com CTA a 28/24 px da base. Capturas desktop/mobile revisadas.

CTAs dos cards laterais em 17/11/2026 — **CONFIRMADO por Danilo:** descer os botões dos banners Urucum Coconut Creme e Yerba Santa. Ações alinhadas à base por flex e margem automática, com recuo inferior de 22 px no desktop e 24 px no mobile. Typecheck aprovado; Playwright confirmou os recuos em 1618 e 320 px, com capturas revisadas.

Preenchimento da lista lateral em 17/11/2026 — **CONFIRMADO por Danilo:** adicionar produtos à seção “More to explore” para preencher o espaço vazio. Limite ampliado de quatro para seis produtos distintos da seleção existente, com fotos, nomes, preços e disponibilidade do catálogo. Na validação local, entraram Wooden stand Abalone Shell e Tubes Glass. Typecheck aprovado; Playwright confirmou seis itens em 1618, 1440, 1024 e 390 px, sem overflow horizontal; capturas desktop e mobile revisadas.

Cards de produtos em 17/11/2026 — **CONFIRMADO por Danilo:** corrigir título, foto e preço dos dois banners laterais e melhorar o tamanho das fotos. Identificados na Store API local: Urucum Coconut Creme (slug `urucum-coconut-creme`, ID 1222) e Yerba Santa smudge bundle (slug `yerba-santa-smudge-bundle`, ID 1288). Seleção explícita por slug; nome, imagem, preço/faixa e link vêm do mesmo produto WooCommerce, respeitando moeda/destino do consumo existente. CTA “View product” abre o produto correspondente; ausência/falha de consulta omite o card sem substituir por outro produto. Fotos ampliadas e contidas no card, com espaço adicional no mobile. Validação: typecheck aprovado; Playwright conferiu título, imagem, preço e destino; layouts em 1618, 1024, 390 e 320 px sem overflow horizontal, com revisão visual desktop/tablet/mobile e nova captura de 320 px após ajuste final.

Subtextos das três promoções em 17/11/2026 — **CONFIRMADO por Danilo:** melhorar descrições com práticas de SEO e evitar “Explore” e “Discover” na redação. Cards Rapé, Kuripe & Tepi e Herbal Teas agora descrevem diretamente categoria e seleção; faixa adjacente usa “Incense, resins & aromatic woods”. Preferência editorial vigente: linguagem específica e natural, sem esses verbos genéricos, sem repetição artificial de palavras-chave ou alegações sem evidência. Referência: Google Search Essentials, https://developers.google.com/search/docs/essentials. Escopo desta alteração: três cards e faixa mostrados pelo responsável.

Espaçamento de Discover the collection em 17/11/2026 — **CONFIRMADO por Danilo:** corrigir o espaçamento da seção. O banner com proporção 2:3 e altura mínima ultrapassava sua coluna; largura explícita de 100% restaura o gap de 26 px entre banner e produtos. Typecheck aprovado; Playwright confirmou 26 px e ausência de overflow em 1651 e 1440 px, com captura desktop revisada.

Contraste do título Essential oils em 17/11/2026 — **CONFIRMADO por Danilo:** substituir o amarelo por uma cor de maior contraste e harmonia com o fundo. Aplicado carvão `#292C27`, da paleta, sobre a área clara superior da arte. Substitui o amarelo registrado abaixo.

Título Essential oils em 17/11/2026 — **CONFIRMADO por Danilo:** substituir o verde do título do banner por amarelo `#f2d64d`. Cor aplicada ao título da campanha com arte própria.

CTA Essential oils em 17/11/2026 — **CONFIRMADO por Danilo:** remover “Explore” do botão. Rótulo atualizado para “Essential oils”, mantendo o destino da categoria.

Arte Essential oils em 17/11/2026 — **CONFIRMADO:** Danilo forneceu `essential-oils.webp` (1000 × 1500 px). Integrada como fundo completo do banner, sem foto provisória sobreposta; texto, CTA e ausência de preço preservados. Sem variante mobile fornecida, composição vertical mantida no celular.

Banner Essential oils em 17/11/2026 — **CONFIRMADO por Danilo:** substituir o banner de chás por óleos essenciais. Título “Essential oils”, descrição “Explore botanical aromas and find a new favourite scent for your everyday rituals.” e CTA “Explore essential oils” para `/collections/essential-oils`. Sem preço; imagem provisória obtida de produto dessa categoria. Substitui o tema de chás registrado abaixo; arte própria pendente.

Texto do banner de chás em 17/11/2026 — **CONFIRMADO por Danilo:** melhorar título e descrição, ampliando o subtexto. Aplicado “A moment for tea” e “Discover herbal teas for slow mornings, quiet afternoons and the simple pleasure of a warm cup.” Descrição ampliada de 14 para 16 px, entrelinha 1,55; CTA e ausência de preço preservados.

Banner de chás sem preço em 17/11/2026 — **CONFIRMADO por Danilo:** remover o preço de “The art of slowing down” e usar CTA para a categoria de chás. Implementado “Explore teas” com destino `/collections/herbal-teas`; demais campanhas preservadas. A arte própria será fornecida por Danilo; até lá permanece a imagem existente.

Arte do banner de chás em 17/11/2026 — **CONFIRMADO por Danilo:** solicitar tamanho, pasta e nome para criar a imagem de “The art of slowing down”. Pasta preparada: `public/images/home/tea-banner/`; arquivo previsto `herbal-tea.webp`, dimensão recomendada 1000 × 1500 px. Orientação: fundo sem texto/preço/botão, área superior livre e produto abaixo. **A VALIDAR:** arte fornecida e integração responsiva; o componente ainda usa a imagem do catálogo.

Arraste do hero em 17/11/2026 — **CONFIRMADO por Danilo:** permitir trocar banners com o mouse. `HomeHeroSlider` aceita o botão principal, captura o ponteiro até a soltura e indica a interação com cursores grab/grabbing. Gestos horizontais acima de 50 px avançam ou voltam; links e botões não iniciam arraste. Mantidos o gesto de toque, a rolagem vertical e os controles existentes. Validação executada: `npm.cmd run typecheck` aprovado; Playwright desktop confirmou arraste nos dois sentidos, movimentos curtos/verticais ignorados e botões anterior/próximo; captura visual revisada.

CTA do banner ritual em 17/11/2026 ? **CONFIRMADO por Danilo:** descer o botao no mobile. Acao alinhada na base do bloco, com recuo inferior de 32 px e altura minima do banner preservada. Artes desktop e mobile fornecidas na pasta e detectadas localmente.

Banner ritual em 17/11/2026 ? **CONFIRMADO por Danilo:** melhorar o layout e deixar a arte de fundo para ele fornecer. Mensagem e CTA agrupados ? esquerda, respiro ampliado e produto avulso removido para receber a composi??o. Fundo liso enquanto os arquivos n?o existem. Pasta `public/images/home/ritual-banner/`: `ritual-incense-desktop.webp` (2400 ? 560 px) e `ritual-incense-mobile.webp` opcional (960 ? 960 px). **A VALIDAR:** arte e contraste ap?s fornecimento. Valida??o executada: typecheck aprovado; Playwright em 1440, 768, 390 e 320 px sem overflow, destino do link preservado e capturas revisadas; detector de layout sem achados.

Faixa superior neutra em 17/11/2026 — **CONFIRMADO por Danilo:** remover o verde da faixa “Nature. Culture. Connection.”. Fundo em branco quente, texto cinza e seletor de país com texto escuro; foco adaptado à superfície clara. Faixa de navegação verde com pattern preservada.

Faixa de navegação em 17/11/2026 — **CONFIRMADO por Danilo:** aplicar verde folha e pattern à faixa de categorias do cabeçalho. Reutilizado `original-background.jpg` em camada tonal; links, ícones, contorno do seletor e foco em branco quente, com estados hover/aberto ajustados para leitura sobre verde.

Azul de Sananga em 17/11/2026 — **CONFIRMADO por Danilo:** trocar novamente a palavra “Sananga” do terceiro hero para azul. Restaurado `#80ADDE`, mantendo itálico e composição em desktop/mobile. Substitui a reversão para verde registrada anteriormente.

Enquadramento dos cards mobile em 17/11/2026 — **CONFIRMADO por Danilo:** deslocar para a esquerda as imagens de Rapé e Kuripe & Tepi somente no mobile. Após pedido de ampliar o deslocamento, posição horizontal do fundo em 90% nos dois primeiros cards até 540 px, preservando preenchimento `cover`, textos e botões.

Acabamento das categorias em 17/11/2026 — **CONFIRMADO por Danilo:** refinar sutilmente a seção “Shop by category”. Aplicadas sombras suaves aos cards, fotos circulares e setas, traçado interno discreto e realce no hover, preservando verde, grafismo, conteúdo e navegação. Validação local: `npm.cmd run typecheck` passou; Playwright em 1600, 768 e 390 px sem overflow da página, 37 cards, avanço do carrossel e foco visível conferidos. Capturas desktop, tablet e mobile revisadas.

Controles centralizados no mobile em 17/11/2026 — **CONFIRMADO por Danilo:** centralizar horizontalmente os controles dos três banners abaixo do CTA em telas de até 640 px. Alinhamento desktop preservado.

Fundo integral do hero mobile em 17/11/2026 — **CONFIRMADO por Danilo:** a imagem deve preencher toda a largura e altura, inclusive atrás do CTA e dos controles. Restaurado `cover` centralizado, removida a faixa inferior separada e mantida a altura `max(640px, 125vw)`. Danilo ajustará a posição dos produtos na arte ao espaço disponível. Esta decisão substitui o encaixe `contain` e a reserva inferior na área da imagem.

Encaixe das artes mobile em 17/11/2026 — **CONFIRMADO por Danilo:** corrigir o corte das artes 1080 × 1350 px. Até 640 px, usar `object-fit: contain`, centralizado na base da área de imagem. Arte integral e proporção preservadas, sem aumentar a altura do hero; eventuais sobras mostram o fundo do banner. Desktop mantém `cover`.

Destino mobile revisado em 17/11/2026 ? **CONFIRMADO por Danilo:** mover as artes mobile para `public/images/home/hero-slider/mobile/`, preservando os nomes `banner-01-mobile.webp`, `banner-02-mobile.webp` e `banner-03-mobile.webp` e o tamanho 1080 ? 1350 px. Movidos os arquivos 01 e 03 existentes; 02 ainda pendente. Vers?o diferente de 01 j? presente no destino preservada em `.local-backups/hero-mobile-move-2026-11-17/` antes da movimenta??o. Esta decis?o substitui o destino junto das imagens desktop.

Correção da altura mobile do hero em 17/11/2026 — **CONFIRMADO por Danilo:** não aumentar a altura vertical. Restaurado `max(640px, 125vw)`; CTA e controles acomodados dentro da altura original, com textos centralizados e CTA abaixo da área da imagem. Substitui o acréscimo de 120 px registrado anteriormente.

Composição mobile do hero em 17/11/2026 — **CONFIRMADO por Danilo:** centralizar títulos e descrições dos três banners e colocar o CTA centralizado abaixo da imagem. Até 640 px, a área da arte mantém sua altura e ganha faixa inferior de 120 px para CTA e controles, sem alterar a composição desktop.

Links auxiliares do hero em 17/11/2026 — **CONFIRMADO por Danilo:** remover os textos “Sacred incense” e “Herbal teas” e seus ícones abaixo do CTA do banner 01.

Controles compactos do hero em 17/11/2026 — **CONFIRMADO por Danilo:** reduzir fortemente o bloco. Botões de 24 × 24 px, ícones de 12 px e indicadores de 5 px; bloco com aproximadamente 154 × 28 px quando os seis controles estão visíveis. Alinhamento esquerdo preservado.

Imagens mobile do hero em 17/11/2026 ? **CONFIRMADO por Danilo:** artes mobile pr?prias, salvas na mesma pasta das desktop. Destino `public/images/home/hero-slider/desktop/`; nomes `banner-01-mobile.webp`, `banner-02-mobile.webp` e `banner-03-mobile.webp`; 1080 ? 1350 px, WebP sRGB. Desktop mant?m nomes e 2400 ? 900 px. Mobile usado at? 640 px; nomes antigos na pasta `mobile/` preservados como alternativa.

Controles do hero em 17/11/2026 — **CONFIRMADO por Danilo:** alinhar o bloco de navegação à esquerda, na mesma borda do texto do banner. Aplicado o mesmo recuo responsivo do contêiner `.mh-wrap`, preservando a posição inferior e os controles existentes.

Cor do título do banner 03 em 17/11/2026 — **CONFIRMADO por Danilo:** aplicação de `#80adde` à palavra “Sananga” desfeita a pedido do responsável; restaurada a cor anterior `var(--green)`.

Texto do terceiro hero em 17/11/2026 — **CONFIRMADO por Danilo:** título “The Spirit of Sananga”, com Sananga em itálico; subtítulo “Rooted in Amazonian tradition. Discover our pure Katukina and Matses extracts, crafted for clarity, focus, and deep connection.”; botão “Discover the Collection”. Redação fornecida pelo responsável, substituindo a anterior; destino `/collections/sananga` preservado.

Revisão do terceiro hero em 17/11/2026 — **CONFIRMADO por Danilo:** substituir Kuripes & Tepis por Sananga. Implementados título “The essence of Sananga”, descrição e CTA “Explore Sananga” para `/collections/sananga`; categoria confirmada na API local WooCommerce (slug `sananga`). Mantido fundo liso enquanto aguarda a arte `banner-03.webp`. Esta decisão substitui o tema anterior registrado abaixo.

Terceiro hero em 17/11/2026 — **CONFIRMADO por Danilo:** completar os três banners com Kuripes e Tepis; arte será produzida por ele. Conteúdo e CTA para `/collections/kuripe-and-tepi` implementados. O terceiro banner já participa da rotação sobre fundo liso enquanto aguarda `banner-03.webp`; salvar a arte nas pastas desktop/mobile do hero a integra automaticamente no desenvolvimento local. Dimensões e composição no [guia dos banners](../../public/images/home/hero-slider/LEIA-ME.md).

Revisão da cor do banner 02 em 17/11/2026 — **CONFIRMADO por Danilo:** substituir `#f60259` por `#582f12` somente na palavra “Rapé” do título “Authentic Brazilian Rapé”.

Cor do título do banner 02 em 17/11/2026 — **CONFIRMADO por Danilo:** aplicar `#f60259` somente à palavra “Rapé” em “Authentic Brazilian Rapé”, substituindo `#F2AC59`.

Cards de produtos em 16/11/2026 — **CONFIRMADO por Danilo:** remover a lupa sobre as imagens. Links das fotografias e botões de acesso ao produto preservados.

Alinhamento dos cards em 16/11/2026 — **CONFIRMADO por Danilo:** equilibrar o respiro acima e abaixo do conteúdo e destacar títulos sobre as contagens. Padding vertical de 28 px no desktop e 24 px no celular; espaço de 16 px após a imagem, títulos em 16 px/peso 700 com área mínima de duas linhas, contagens em 12 px/peso 400.

Pattern nos cards em 16/11/2026 — **CONFIRMADO por Danilo:** reaplicar o grafismo padrão apenas dentro dos cards de categorias, sobre o verde folha. Reutilizado `public/images/original-background.jpg`, com mistura tonal escura e fotos/textos acima da camada decorativa. Esta exceção substitui a orientação de fundo liso somente nesses cards.

Carrossel de categorias em 16/11/2026 — **CONFIRMADO por Danilo:** incluir as 37 categorias da captura fornecida, excluindo Uncategorized. As oito categorias em destaque permanecem primeiro; demais categorias seguem no carrossel horizontal com fotos do catálogo, contagens reais, setas, arraste e teclado. Verde folha e círculos brancos preservados.

Cards de categorias em 16/11/2026 — **CONFIRMADO por Danilo:** destacar a seção com fundo verde folha oficial (#526B35), títulos e contagens em branco quente, mantendo círculos brancos para as fotografias. Hover escurece o verde e foco de teclado permanece visível.

Imagens das categorias em 16/11/2026 — **CONFIRMADO por Danilo:** eliminar o recorte retangular aparente nas fotos de produtos. Fundo circular ajustado para branco puro, correspondente ao fundo das fotografias; encaixe integral (`contain`) e respiro preservados.

Espaçamento da navegação em 16/11/2026 — **CONFIRMADO por Danilo:** separar um pouco mais as categorias, mantendo o conjunto centralizado. Gap desktop ampliado de 18 para 30 px; regra compacta preservada para telas menores.

Logotipo em 16/11/2026 — **CONFIRMADO por Danilo:** ampliar um pouco no cabeçalho. Largura desktop ajustada de 205 para 230 px, mantendo proporções e tamanhos móveis.

Navegação em 16/11/2026 — **CONFIRMADO por Danilo:** aproximar “All categories” dos links de categorias e centralizar o conjunto na faixa branca do cabeçalho.

Transição do overlay em 16/11/2026 — **CONFIRMADO por Danilo:** final mais sutil nos três cards. Mantida largura de 70%, com redução gradual da opacidade em etapas até zero, preservando a maior intensidade à esquerda.

Overlay dos três cards em 16/11/2026 — **CONFIRMADO por Danilo:** reduzir sua largura. Camada limitada aos 70% à esquerda, com transição para transparente; 30% à direita mostram a arte sem escurecimento.

Busca do cabeçalho em 16/11/2026 — **CONFIRMADO por Danilo:** reduzir a largura da barra. Limite desktop definido em 650 px; no celular, preservada a largura disponível da linha.

Descrições nos cards em 16/11/2026 — **CONFIRMADO por Danilo:** pequenos textos abaixo dos títulos Rapé, Kuripe & Tepi e Herbal Teas. Redação em inglês, mantendo links e fundos WebP. Na conferência inicial, `01-rape.webp` já estava na pasta; os fundos 02 e 03 ainda não haviam sido salvos.

Cabeçalho em 16/11/2026 — **CONFIRMADO por Danilo:** removido o bloco editorial “Get inspired / The Katukina journal” com o ícone de livro, liberando espaço para a busca. Link Journal da navegação preservado.

Título do banner 02 em 16/11/2026 — **FORNECIDO por Danilo:** “Authentic Brazilian Rapé”, mantendo “Rapé” em `#F2AC59`. Subtítulo e CTA anteriores preservados.

Copy final do banner 02 em 16/11/2026 — **FORNECIDA E CONFIRMADA por Danilo:** título “Authentic Rapé”; subtítulo “Grounding blends sourced from the heart of the Amazon. Browse our signature varieties and find the right size for your journey.”; CTA “Shop Blends” para `/collections/rape`. Substitui a redação anterior de Rapé. Texto de origem e posicionamento fornecido pelo responsável, não resultado de verificação independente.

Texto do banner 02 em 16/11/2026 — **CONFIRMADO por Danilo:** conteúdo específico sobre Rapé. Título “Discover Rapé.”, descrição da coleção e apresentações disponíveis, CTA “Explore Rapé” para `/collections/rape`. Conteúdo alterna junto com a imagem 02; demais banners preservam o texto anterior.

Título do hero em 16/11/2026 — Danilo solicitou desfazer a troca para “Sacred Incense”. Restaurado “Find your natural rhythm.”, mantendo “natural rhythm.” em `#F4AC30`.

Correção de pasta em 16/11/2026 — nova troca de imagem havia sido salva em `home/banners/sacred-incense.webp`, fora da pasta observada. Arte atual copiada para `home/hero-slider/desktop/banner-01.webp`. Pastas sem uso `hero-01`, `hero-02` e `hero-03` arquivadas fora de `public`, em `artifacts/unused-hero-folders-20261116-153804`. Imagens do visual antigo transferidas para `public/images/legacy-storefront/banners/`, com referências ativas e snapshots atualizados. Windows bloqueou a remoção da pasta antiga `home/banners`; seus arquivos de imagem foram retirados e foi deixado aviso apontando a pasta correta.

Atualização imediata dos heros em 16/11/2026 — **CONFIRMADO por Danilo:** detectar imagens salvas na pasta e atualizar sem recarregar. Implementado observador das pastas desktop/mobile com eventos enviados ao navegador no desenvolvimento local, agrupando gravações por 120 ms; polling de 2 s mantido como recuperação.

Atualização de imagens e remoção do overlay em 16/11/2026 — **CONFIRMADO por Danilo:** integrar as novas artes e retirar a camada clara do hero. Nova arte encontrada em `public/images/home/banners/sacred-incense.webp` copiada sem alteração para `hero-slider/desktop/banner-01.webp`, preservando o original. Hero local verifica os arquivos da pasta `hero-slider` a cada 2 segundos; alterações em outras pastas não são sincronizadas automaticamente. Textos e botão mantidos, sem overlay.

Hero full com três banners em 16/11/2026 — **CONFIRMADO por Danilo:** fundos rotativos, mantendo título, descrição e botão atuais. Artes futuras sempre WebP, com variantes desktop/celular. Pastas, nomes, dimensões e funcionamento em [HERO-SLIDER-2026-11-16.md](HERO-SLIDER-2026-11-16.md). Substitui a foto avulsa ampliada do incenso no hero.

Cards abaixo do hero em 16/11/2026 — **CONFIRMADO por Danilo:** três cards de categoria, na ordem Rapé, Kuripe & Tepi e Herbal Teas, preparados para fundos que ele produzirá. Novas imagens sempre WebP, com pastas, nomes e dimensões documentados. Arquivos: [guia dos fundos 1600 × 900 px](../../public/images/home/promotion-cards/LEIA-ME.md). Sem imagens, exibir fundo liso; preços e fotos avulsas removidos somente desses três cards. Validação: typecheck e teste Playwright da home aprovados; nomes/links conferidos, sem overflow em 1440/768/390 px; carregamento de WebP após recarregar confirmado com arquivo temporário removido ao final. Capturas desktop/mobile inspecionadas.

Faixa de navegação em 16/11/2026 — **CONFIRMADO por Danilo:** fundo branco puro (`#FFFFFF`) na faixa de categorias/menu do visual moderno, conforme captura fornecida.

Ampliação do incenso no hero em 16/11/2026 — **CONFIRMADO por Danilo:** aumentar a imagem principal. Área visual ampliada, fotografia ocupando toda a largura disponível da coluna, com proporção preservada e altura responsiva no celular.

Simplificação do hero em 16/11/2026 — **CONFIRMADO por Danilo:** retirar do hero a foto complementar de Kuripe & Tepi e a legenda com nome/preço do Palo Santo, mantendo somente a imagem do incenso na área visual. Demais seções preservadas.

Remoção do pattern em 2026-11-16 — **CONFIRMADO por Danilo:** fundos lisos no visual moderno, incluindo navegação, hero, banners e rodapé. Paleta oficial mantida; arte original e versão antiga preservadas.

Paleta oficial e identidade xamânica em 2026-11-16 — **CONFIRMADO por Danilo:** manter a estrutura moderna e aplicar as seis cores oficiais em toda a vitrine. Grafismo original reutilizado; visual antigo preservado. Direção vigente em [PALETTE.md](PALETTE.md) e implementação/validação em [Modern Storefront](MODERN-STOREFRONT-2026-11-16.md).

Alternância de visual em 2026-11-16 — Comparação encerrada em 02/01/2027. [Registro histórico](MODERN-STOREFRONT-2026-11-16.md).

**Entradas atuais:** [guia geral do projeto](../PROJECT_GUIDE.md), [mapa das pastas](../PROJECT_STRUCTURE.md), [inventário de todos os documentos](../PROJECT_INVENTORY.md) e [produção dos banners 4:3](BANNERS.md). As entregas datadas abaixo preservam o histórico; não substituem o guia vigente dos banners.

Versão 0.9 · 2026-10-19 · Elaboração técnica: Codex.

A vitrine local usa Next.js e acessa WordPress e WooCommerce pelas APIs de homologação. Site e painel usam http://localhost:3001/ e `/wp-admin/`. Após correção explícita do responsável, a administração usa as telas nativas: Products/Variations, Orders, Users, Settings e Analytics. O painel paralelo foi removido; lotes, fracionamento e campos operacionais ampliam essas áreas. Catálogo, conteúdo, carrinho, cotação, conta e checkout fictício funcionam pela API. A [cobertura vigente e ADR-009](OPERATIONS.md) registra pendências reais: integrações comerciais, regras fiscais, outras lojas e migração do legado não estão concluídas.

## Entregas

Redesign Zilly Home 05 em 2026-11-16 — **CONFIRMADO por Danilo:** substituir toda a estética, inclusive cores, usando as seções das sete capturas fornecidas e os produtos existentes. Implementadas nova home comercial, paleta esmeralda/amarela, campanhas coloridas, categorias fotográficas, vitrines variadas, jornal e chrome compartilhado. Preservados catálogo, apresentações, preços, busca e carrinho. Escopo, limites e validação em [MODERN-STOREFRONT-2026-11-16.md](MODERN-STOREFRONT-2026-11-16.md). Substitui a direção visual dos ajustes anteriores abaixo.

Cards de produtos em 2026-11-16 — pedido de Danilo para modernizar os cards com mais informações e CTA. Home com imagem quadrada, painel sobreposto, categoria, SKU, opções, descrição quando disponível, preço, estoque e link de ação permanente. Componente unificado também em From the collection. Escopo e validações em [PRODUCT-CARDS-2026-11-16.md](PRODUCT-CARDS-2026-11-16.md).

Círculos claros em 2026-11-16 — **CONFIRMADO por Danilo:** usar nos círculos o fundo das pílulas e ajustar ícones/textos. Aplicado `--support-soft` aos círculos, com ícones, legendas e contorno em verde folha; pattern suavizado para 12%, linha branca e hover preservados. Typecheck aprovado; Playwright confirmou correspondência exata dos oito fundos com as pílulas, cores verdes e ausência de overflow em 1780/390 px. Capturas `artifacts/category-light-circles-*.png` inspecionadas. Atualiza a combinação anterior em [PALETTE.md](PALETTE.md).

Pílulas de coleções em 2026-11-16 — **CONFIRMADO por Danilo:** igualar visual, cores e traçados de Shop by collection às pílulas de categorias acima. Ambos compartilham regras CSS de fundo `--support-soft`, texto/contorno verde folha, linha branca interna, tipografia, dimensões, espaçamento e hover/foco. Coleção selecionada mantém preenchimento verde e texto branco para indicar o painel ativo. Respeitado movimento reduzido e preservado funcionamento das abas. Typecheck aprovado; Playwright comparou estilos computados em 1780/390 px, seleção de abas, movimento reduzido e ausência de overflow. Capturas desktop/mobile `artifacts/collection-pills-*.png` inspecionadas.

Correção do contorno no hover em 2026-11-16 — **CONFIRMADO por Danilo:** corrigir o traço superior cortado e manter o destaque verde folha. Causa observada: elevação de 4 px ultrapassava o topo do scrollport dos carrosséis. Adicionada folga vertical interna com compensação de margens aos trilhos de produtos e à grade de coleções da home; mesmo ajuste no carrossel de produtos vistos recentemente. Preservados alinhamento, rolagem, hover e borda em `--green` (alias de `--leaf`, `#526B35`). Typecheck aprovado; Playwright verificou primeiro/último card dos trilhos e coleções em 1780/390 px, cor verde, topo dentro do scrollport, ausência de overflow da página e movimento reduzido. Captura desktop `artifacts/product-hover-border-fixed-desktop.png` inspecionada.

Faixa de navegação em 2026-11-16 — **CONFIRMADO por Danilo:** aplicar verde folha à faixa das categorias do header. Fundo `--leaf`, textos/ícones brancos e pattern original sutil preservado; estados interativos claros com texto verde. Typecheck aprovado; Playwright confirmou cores, hover, abertura e Escape do menu All categories e ausência de overflow móvel. Captura `artifacts/header-leaf-green.png` inspecionada. Detalhes em [PALETTE.md](PALETTE.md).

Efeito nos cards de produtos em 2026-11-16 — **CONFIRMADO por Danilo:** adicionar feedback ao passar o mouse sobre os cards mostrados na home. Implementados elevação de 4 px, contorno verde, sombra suave e zoom de 3,5% na imagem, também nos cards compartilhados do catálogo. Destaque de contorno/sombra disponível ao foco interno por teclado; movimento e zoom desativados com `prefers-reduced-motion`. Efeito de elevação restrito a ponteiro preciso com hover. Typecheck aprovado; Playwright confirmou hover/zoom e movimento reduzido na home e em `/shop`, além de ausência de overflow em 390 px. Captura desktop `artifacts/product-hover-desktop.png` inspecionada. Conteúdo, preços e links preservados.

Harmonização das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** ajustar a seção à paleta do site. Implementado verde folha nos círculos com ícones brancos e contorno verde escurecido; pílulas claras esverdeadas com texto/contorno verde, preenchimento verde e texto branco no hover/foco. Escolha visual de implementação descrita em [PALETTE.md](PALETTE.md). Typecheck aprovado; Playwright confirmou oito ícones, 18 pílulas, hover, foco por teclado e ausência de overflow em 1440/390 px. Contrastes 5,98:1 e 4,87:1; capturas desktop/mobile inspecionadas. Substitui as cores cinza/carvão anteriores, preservando estrutura e navegação.

Pílulas cinza/carvão em 2026-11-16 — **CONFIRMADO por Danilo:** ajustar as pílulas para acompanhar os círculos. Fundo em `#595957`, contorno em `#292C27` e texto branco; linhas internas e hover preservados. Typecheck aprovado; Playwright confirmou as cores nas 18 pílulas. Captura desktop inspecionada.

Círculos cinza e carvão em 2026-11-16 — **CONFIRMADO por Danilo:** fundo dos círculos em `#595957` e contorno externo em carvão `#292C27`, usando `--medium-gray` e `--charcoal`. Pílulas mantidas na configuração anterior. Typecheck aprovado; Playwright confirmou as cores nos oito círculos e preservação das cores das pílulas. Captura desktop inspecionada.

Conjunto de categorias em 2026-11-16 — **CONFIRMADO por Danilo:** fundo dos círculos em `#617871`, contorno em `#203931` e pílulas acompanhando essas cores. Ambos usam os mesmos tokens locais da seção; textos das pílulas e ícones brancos, linhas brancas internas, pattern dos círculos e hover preservados. Typecheck aprovado; Playwright confirmou as cores nos oito círculos e 18 pílulas, texto branco, manutenção da cor no hover e ausência de overflow em 1440/390 px. Captura desktop inspecionada.

Contorno externo dos círculos em 2026-11-16 — **CONFIRMADO por Danilo:** usar `#88B8A8` no traçado externo, mantendo 4 px e o restante da composição. Typecheck aprovado; Playwright confirmou a cor nos oito círculos. Captura desktop inspecionada.

Círculos escuros com ícones em 2026-11-16 — **CONFIRMADO por Danilo:** voltar aos ícones e usar `#203931` no fundo dos círculos. As oito fotografias ficam desativadas no manifesto, sem apagar os arquivos; os ícones do pacote voltam a aparecer em branco. Preservados contorno verde, linha branca interna, pattern sutil, hover e pílulas claras. Typecheck aprovado; Playwright confirmou oito ícones, fundo correto, nenhuma fotografia ativa e ausência de overflow em 1440/390 px. Captura desktop inspecionada.

Fotos nas demais categorias em 2026-11-16 — **CONFIRMADO por Danilo:** está substituindo também as outras categorias. Habilitada a leitura de fotos para os oito círculos, mantendo ícone/pattern enquanto não houver fotografia ou em caso de erro. As fotos seguem a versão mais recente por categoria, com atualização automática local a cada segundo. Na conferência, Rapé, Sacred Incense, Beauty & Body e Herbal Teas carregaram fotografias; quatro categorias mantinham ícones. Typecheck aprovado; Playwright confirmou polling, oito categorias e ausência de overflow em 1440/390 px. Captura desktop inspecionada. Substitui a limitação anterior de teste somente em Rapé.

Teste da foto de Rapé em 2026-11-16 — **CONFIRMADO por Danilo:** voltar a testar imagem somente no círculo de Rapé, usando a nova `public/images/home/category-circles/01-rape.webp`. Prévia habilitada explicitamente apenas para `rape`; as outras sete categorias continuam com ícones, mesmo havendo fotos históricas na pasta. Foto com recorte central, borda verde e linha branca preservadas, sem pattern sobre a fotografia. Manifesto `/api/home-category-media` mantém ícones e fotos de teste atualizados a cada segundo em desenvolvimento. Falha de carregamento, inclusive anterior à hidratação, restaura o ícone. Typecheck aprovado; Playwright confirmou foto de Rapé, sete ícones, polling, fallback de imagem e ausência de overflow em 1440/390 px. Capturas desktop/mobile inspecionadas.

Atualização do pacote de ícones em 2026-11-16 — **CONFIRMADO por Danilo:** reaplicar `icones-xamanicos-brancos.zip`, agora com SHA-256 `90338bdbb1d015e7b9c8e7522fa960eb45bd15f1d08e371f16590dfbb6672d45`. Os oito SVGs foram comparados por hash: somente `sacred-incense.svg` mudou (480 → 662 bytes). Versão anterior preservada em backup local de `artifacts/`; os oito arquivos instalados correspondem ao novo ZIP. Playwright confirmou os oito ícones carregados, nova versão de Sacred Incense usada também na máscara, ausência de erros JavaScript e de overflow em 1440/390 px. Captura desktop inspecionada; cores, contornos e pattern preservados.

Contorno e intensidade do pattern em 2026-11-16 — **CONFIRMADO por Danilo:** contorno dos círculos no mesmo verde dos ícones e pattern mais transparente. Aplicado `--green` (`#526B35`) à borda externa de 4 px dos círculos e reduzida a opacidade do pattern de 50% para 25%. Typecheck aprovado; Playwright confirmou borda igual à cor do ícone e opacidade de 25% nos oito círculos. Captura desktop inspecionada.

Pattern dentro dos círculos em 2026-11-16 — **CONFIRMADO por Danilo:** aplicar o grafismo da marca dentro de cada círculo, atrás dos ícones. Reutilizado `public/images/original-background.jpg` em camada circular própria, com escala de 360 px, tons neutros, multiplicação e opacidade de 50%; ícones e linha branca permanecem em camadas superiores. Base clara, pílulas e hover preservados. Typecheck aprovado; Playwright confirmou oito fundos circulares, camadas, passagem dos eventos do ponteiro e hover, além de ausência de overflow em 1440/390 px. Capturas finais desktop/mobile inspecionadas.

Fundo claro das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** usar nos círculos e nas pílulas a mesma cor clara do fundo das fotos dos produtos. Ambos consomem `--soft`, o mesmo token de `.rh-product-photo`, com contorno em `--line`. Ícones e textos apresentados em verde para preservar legibilidade sobre o fundo claro; os SVG brancos fornecidos permanecem intactos, usados como máscara alfa. Mantidos linha branca interna, hover e detecção automática do pacote. Typecheck aprovado; Playwright confirmou correspondência exata dos fundos com os produtos, oito máscaras de ícones carregadas, contraste do texto de 5,19:1, hover e ausência de overflow em 1440/390 px ou erros JavaScript. Capturas desktop/mobile inspecionadas.

Pílulas verde folha em 2026-11-16 — **CONFIRMADO por Danilo:** estender o verde `#526B35` às pílulas, no fundo e no contorno, acompanhando os círculos. Texto das pílulas passa para branco para manter contraste; linha branca interna e hover preservados. Typecheck aprovado; Playwright confirmou as 18 pílulas, as cores no hover e ausência de overflow em 390 px. Captura desktop inspecionada.

Círculos verde folha em 2026-11-16 — **CONFIRMADO por Danilo:** fundo e contorno externo dos oito círculos passam para `#526B35`, consumindo o token aprovado `--leaf`. Mantidos ícones brancos, linha branca interna e hover. As pílulas permanecem com a configuração anterior. Playwright confirmou a cor nos oito círculos e no hover; captura desktop inspecionada.

Pacote de ícones brancos em 2026-11-16 — **CONFIRMADO por Danilo:** instalar e substituir pelo pacote fornecido `icones-xamanicos-brancos.zip` (SHA-256 `8881005d4d19e1a340e08591421de5f53644ea91e640016e4d96a34542ba3bfb`). Os oito SVGs de `svg/`, com prancheta `128 × 128`, foram copiados sem alteração para `public/images/icons/categories/custom/`, usando os nomes simples já suportados pela integração. As prévias não foram incorporadas. Playwright confirmou os oito ícones personalizados carregados, ausência de erros JavaScript e layout sem overflow em 1440 e 390 px. Capturas desktop/mobile inspecionadas; mantidos fundo `#9EAA8F`, contornos, pílulas e hover existentes.

Retorno aos ícones em 2026-11-16 — **CONFIRMADO por Danilo:** substituir as fotos por ícones brancos e preencher círculos e pílulas com `#9EAA8F`, usando um contorno mais forte do mesmo tom. Aplicado contorno `#6B7B59` como escolha de implementação, preservando a linha branca interna e o hover. Ícones originais apresentados em branco até o recebimento do novo pacote; fotos preservadas e retiradas da integração ativa. Nova pasta e especificações: [`public/images/icons/categories/custom/LEIA-ME.md`](../../public/images/icons/categories/custom/LEIA-ME.md). SVG/PNG/WebP transparentes, nomes com ou sem numeração, detecção local a cada segundo e versão por alteração de arquivo. Typecheck aprovado; Playwright confirmou os oito ícones, as cores nos dois grupos e no hover, layout sem overflow em 1440/390/320 px, contraste dos textos das pílulas de 5,80:1 e inclusão/substituição/remoção de SVG sem recarregar. Arquivo temporário removido; capturas desktop/mobile inspecionadas. Esta decisão substitui o uso das fotos registrado abaixo.

Fotos ao vivo, ajuste em 2026-11-16 — **CONFIRMADO por Danilo:** continuar incluindo fotos e vê-las em tempo real. `sacred-incense.webp` foi encontrado sem prefixo numérico; ampliada a resolução dos nomes para aceitar tanto o nome numerado quanto o nome simples e o slug da categoria, preservando os arquivos fornecidos. Havendo mais de um candidato, vence o mais recentemente modificado. Guia da pasta atualizado. Rapé e Sacred Incense carregaram no navegador com 600 × 600 px; Playwright confirmou consultas automáticas sucessivas em aproximadamente 1 segundo sem recarregar a página. Typecheck aprovado; captura da seção com as duas fotos inspecionada.

Pílulas das categorias em 2026-11-16 — **CONFIRMADO por Danilo via Impeccable/layout:** aproximar as categorias complementares da linguagem dos círculos, por pertencerem à mesma seção. Contorno compartilhado em `#7E9563`, borda de 2 px e linha branca interna de 1 px com recuo de 2 px; fundo branco quente, texto verde semibold e hover/foco com elevação de 2 px, proporcional aos círculos de 6 px. Mantidos os links, a hierarquia e a rolagem; trilho com folga para não cortar sombra/foco e movimento reduzido preservado. Typecheck aprovado e detector de layout sem achados. Playwright verificou as 18 pílulas, alvos de pelo menos 44 px, ausência de overflow da página em 1920/1440/800/390/320 px, hover, foco, movimento reduzido, setas e rolagem por teclado. Contraste de texto: 5,56:1 normal e 4,87:1 no hover. Capturas desktop, mobile e hover inspecionadas sem sobreposição do consentimento.

Hover das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** fazer os círculos subirem ao passar o mouse. Aplicada elevação de 6 px e sombra com transição de 220 ms; efeito equivalente no foco por teclado, contornos verde/branco preservados e texto estável. Movimento desativado com `prefers-reduced-motion: reduce`, mantendo o feedback por cor/sombra. Playwright confirmou elevação e retorno, ausência de recorte, foco de teclado, movimento reduzido e layout móvel em 390 px sem overflow. Captura desktop inspecionada; `npm.cmd run typecheck` aprovado.

Recuo do traçado branco das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** mover a linha branca para dentro e, após visualizar 4 px de recuo, reduzir. Recuo final de 2 px a partir da borda interna do contorno verde, mantendo linha branca de 2 px e contorno verde de 4 px. Verificado nos oito círculos com Playwright; captura desktop inspecionada.

Traçado interno das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** acrescentar linha branca interna. Aplicado traçado de 2 px em branco puro, dentro do contorno externo de 4 px em `#7E9563`, sem alterar dimensões ou bloquear links. Playwright confirmou os dois contornos nos oito círculos em 1440 e 390 px, sem overflow horizontal; captura desktop inspecionada.

Contorno das categorias, ajuste posterior em 2026-11-16 — **CONFIRMADO por Danilo:** substituir `#475537` por `#7E9563` somente na borda dos oito círculos, mantendo 4 px. Cor conferida no navegador com Playwright.

Cor final do contorno das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** usar especificamente `#475537`, substituindo o carvão solicitado anteriormente somente nesse contorno. Mantida a espessura de 4 px. Playwright confirmou a cor nos oito círculos e no hover; captura desktop inspecionada.

Contorno das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** usar o carvão da marca no traçado ao redor de cada círculo, substituindo os pedidos anteriores de branco e verde. Borda de 4 px em `var(--charcoal)` (`#292C27`), mantida no hover, com foco de teclado preservado. Playwright confirmou os oito contornos em 1440 e 390 px, sem overflow horizontal, e cor preservada no hover. Captura desktop inspecionada; typecheck aprovado durante este ajuste.

Fotos das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** preparar novamente a substituição dos oito ícones por fotos fornecidas pelo responsável, com atualização automática durante os ajustes. Esta instrução substitui a decisão anterior de manter somente os ícones. Pasta e especificações em [`public/images/home/category-circles/LEIA-ME.md`](../../public/images/home/category-circles/LEIA-ME.md): 600 × 600 px, WebP preferido, nomes numerados por categoria. Sem foto, o ícone original permanece. Em desenvolvimento, a home consulta um manifesto a cada segundo enquanto a aba está visível; a versão da URL muda conforme a data de modificação e o tamanho do arquivo. Inclusão, substituição e remoção foram verificadas com Playwright sem recarregar a página, restaurando o ícone ao final e removendo a foto temporária. Recorte circular e ausência de overflow conferidos em 1440, 390 e 320 px; capturas desktop/mobile inspecionadas. `npm.cmd run typecheck` aprovado. Fotos finais **A FORNECER** pelo responsável; atualização contínua restrita ao desenvolvimento.

Controles em 2026-11-16 — **CONFIRMADO por Danilo:** remover sublinhados de pílulas e botões em todo o site, inclusive hover/foco. Regra global em `app/globals.css` cobre botões, links com apresentação de botão, categorias em pílulas, tags, paginação e controles equivalentes. Efeitos de cor, fundo, borda e indicadores de foco continuam regidos pelos estilos dos componentes. Typecheck aprovado.

Categorias em 2026-11-16 — decisão final de Danilo: manter somente os oito ícones originais. Integração automática de fotos desfeita e pasta `public/images/home/category-circles/`, incluindo a foto de teste e suas instruções, removida a pedido. Os registros abaixo sobre fotos e pattern preservam o histórico das decisões substituídas.

Categorias em 2026-11-16 — correção posterior confirmada por Danilo: seção e divisórias seguem a largura das seções vizinhas da home (`.rh-wide`, máximo de 1600 px), substituindo o limite de 1280 px solicitado anteriormente. Navegador confirmou larguras iguais nas três seções em 1920, 1440 e 390 px, sem overflow. Typecheck aprovado.

Categorias em 2026-11-16 — **CONFIRMADO por Danilo:** remover o pattern da seção e preparar imagens para os oito círculos. Pattern removido; especificações e nomes em `public/images/home/category-circles/LEIA-ME.md`. Imagens a fornecer pelo responsável, com integração após o recebimento. Esta decisão substitui a aplicação do pattern registrada abaixo.

Home em 2026-11-16 — ajuste posterior confirmado por Danilo: conteúdo da faixa de categorias limitado a 1280 px, alinhado ao limite do cabeçalho, com fundo em largura total. “Shop by collection” reduzido de até 18 para até 12 produtos por coleção, removendo uma fileira de seis no desktop. Typecheck aprovado; navegador a 1920 px confirmou 12 produtos, contêiner de 1280 px e ausência de overflow horizontal.

Pattern das categorias em 2026-11-16 — **CONFIRMADO por Danilo:** fundo dentro da seção “Shop by category”, atrás dos círculos, ocupando a largura total; conteúdo mantém o contêiner anterior `.rh-wide`, com limite de 1600 px. Reutilizado o grafismo original com o tratamento suave do header. Conferido em navegador a 1920, 1440, 390 e 320 px, com fundo de ponta a ponta, conteúdo centralizado e sem overflow horizontal. Capturas locais em `artifacts/category-full-width-*.png`.

Home em 2026-11-16 — **CONFIRMADO por Danilo:** remover a seção “Discover Katukina”. Removido o carrossel correspondente em `app/page.tsx`; “Shop by collection” passa a seguir as categorias. Os dois testes existentes de home/navegação foram atualizados para verificar o carrossel “New in the catalogue” e aprovados; o seletor antigo dos CTAs dos banners também foi corrigido no teste de composição. Ausência da seção e composição conferidas em navegador a 1440 e 390 px, sem overflow horizontal.

Categorias da home em 2026-11-16 — **CONFIRMADO por Danilo:** reforçar o destaque dos círculos dentro do estilo visual existente. Aplicados contorno verde suave, sombra discreta, ícones maiores, rótulos semibold e estados de hover/foco em `app/reference-home.css`; categorias adicionais com borda leve e alvo mínimo de 44 px. Conferido em navegador a 1440, 800, 390 e 320 px, sem overflow horizontal da página; foco visível, rolagem por teclado e movimento reduzido verificados. Detector de layout sem achados. Capturas locais em `artifacts/category-layout-*.png`.

Ambiente local em 2026-11-16: [recuperação do banco vazio com backup de 10/11 e validação da home, catálogo e painel](LOCAL-RECOVERY-2026-11-16.md).

Navegação do histórico em 2026-11-11: “Recently viewed” usa setas circulares com estados de início/fim e mantém rolagem por toque, links dos produtos e limpeza do histórico. Barra de rolagem visual removida. Validado em navegador a 1440 e 390 px; typecheck aprovado.

Rodapé compacto em 2026-11-11: logo integrada à introdução, links em duas colunas e remoção da assinatura gigante inferior. Conferido em 1440, 800, 390 e 320 px, sem overflow horizontal; altura de 369 px no desktop de 1440 px. Typecheck aprovado.

Fluxo de compra em 2026-11-11: [perfil de desempenho e redução de consultas no carrinho/checkout](COMMERCE-PERFORMANCE-2026-11-11.md).

Carrinho lateral em 2026-11-11: [ícone de folha, sessão WooCommerce e validações](SIDE-CART-2026-11-11.md).

PDP em 2026-11-11: [estrutura iHerb integrada à galeria, opções e compra existentes](PDP-REFERENCE-2026-11-11.md).

Tipografia em 11/11/2026: [sistema e regras](TYPOGRAPHY.md), [inventário por seletor](TYPOGRAPHY-INVENTORY.md) e [revisão com validações](TYPESET-2026-11-11.md).

Categorias em 2026-11-11: [estrutura da referência iHerb com filtros preservados](CATEGORY-REFERENCE-2026-11-11.md).

Atualização do GitHub em 2026-11-09: [16 commits incorporados, conciliação local e validações](GITHUB-INTEGRATION-2026-11-09.md).

Fotos vigentes: [substituição por imagens com marca d’água e exclusão das versões antigas](WATERMARK-PHOTOS-2026-11-09.md), solicitada em 2026-11-09.

Pacote de fotos recebido em 2026-11-09: [WebP de 6 de novembro, compatibilidade e aplicação local](WEBP-PACKAGE-2026-11-06.md).

Atualizações de 2026-11-04: [recebimento e estoque nativo interligados, busca por SKU e testes](STOCK-INTEGRATION-2026-11-04.md); [pattern sutil nos swatches](SWATCH-PATTERN-2026-11-04.md).

Home redesenhada em 2026-11-04: [paleta urucum, preservação do pattern e validações](HOME-URUCUM-2026-11-04.md).

Atualização de fotos por SKU em 2026-11-04: [fonte, critérios de associação e reprodução local](IMAGE-UPDATE-2026-11-04.md).

Atualização de 2026-10-26: a [expansão do backend e sua matriz de implementação](../IMPLEMENTATION_STATUS.md) documentam o novo pedido de auditoria e implementação nativa. Os documentos anteriores abaixo permanecem como evidência histórica; consulte a matriz nova para cobertura, testes executados e bloqueios atuais.

A [auditoria de cobertura funcional de 2026-10-22](FUNCTIONAL-COVERAGE.md) é a referência para comparar o escopo original com a implementação vigente. Sendcloud, HS automático/invoice/API e publicação seletiva multi-site estão pendentes; cadastros preparatórios não equivalem a essas integrações.

| Artefato | Conteúdo |
| --- | --- |
| [Fotos com marca d'água de 2026-11-10](PHOTOS-WATERMARK-2026-11-10.md) | Fonte, correspondência exata, backup e verificação da atualização local das fotos |
| [Assets e logotipo horizontal](ASSETS.md) | Pasta, nome, especificações do SVG e organização dos próximos assets |
| [Contexto do produto e escopo frontend](../../PRODUCT.md) | Público de varejo internacional, responsabilidades, capacidades, limites e decisões abertas para novas tarefas |
| [Tipografia Sora e Source Sans 3](TYPOGRAPHY.md) | Famílias oficiais, escala, pesos, hierarquia por superfície e inventário automatizado por seletor |
| [Fotos WebP de 2026-11-06](PHOTOS-WEBP-2026-11-06.md) | Substituição das fotos do catálogo, remoção das antigas dos uploads, cache privado e recuperação |
| [Paleta urucum e verde folha](PALETTE.md) | Fonte SVG aprovada, cores, funções, estados derivados, contraste e manutenção do tema público |
| [Fotos WebP de 900 × 900 px](CATALOG-WEBP-2026-11-06.md) | Atualização local de todas as mídias do catálogo, correspondência por categoria, backup, validação e reversão |
| [Privacidade e cookies](PRIVACY-COOKIES.md) | Política, consentimento, inventário, fontes públicas e pendências de GDPR/ePrivacy antes de produção |
| [Categorias e produtos](CATALOG-UX-BLUEPRINT.md) | Esquema, implementação, contratos, verificações e limites; [wireframe inicial](CATALOG-WIREFRAMES.html) |
| [Importação Sacred Incense UK](PRODUCT-IMPORT-2026-10-27.md) | Fonte XLSX, produtos/variações, preços atualizados para USD, imagens, reprodução e validação local |
| [Instalação em outro computador](LOCAL-SETUP.md) | Clone, bootstrap, credenciais públicas de teste, rotação obrigatória antes de publicação, atualização e persistência |
| [Cobertura funcional auditada](FUNCTIONAL-COVERAGE.md) | Comparação requisito a requisito com código e configuração local; lacunas de Sendcloud, HS, multi-site e demais domínios |
| [Operação local](OPERATIONS.md) | Administração nativa, cobertura, limites, ADR-009, migração e testes; referência histórica ao ADR-008 |
| [Estrutura headless](HEADLESS.md) | Rotas, integração real de leitura, módulos, execução e limites atuais |
| [Catálogo de exemplo](SAMPLE_CATALOG.md) | Seis produtos do site público cadastrados localmente, fontes, preços e reprodução |
| [Backend remoto](../../wordpress/README.md) | Acesso ao WordPress e configuração das APIs |
| [Início do desenvolvimento](START.md) | Instalação limpa, fluxo piloto headless, SEO/desempenho e critérios de saída |
| [Auditoria local](AUDIT.md) | Código existente, planilhas, divergências e dependências ausentes |
| [Registro de requisitos](REQUIREMENTS.md) | Origem, estado, papéis, aceite, dependências e riscos por domínio |
| [Arquitetura e ADRs](ARCHITECTURE.md) | Modelo lógico, contratos propostos e decisões ainda abertas |
| [Migração e execução](MIGRATION.md) | Mapeamento inicial, etapas, reconciliação, testes, rollback e pendências |
| [Relatório dos exports](evidence/exports-audit.json) | Contagens, hashes, cabeçalhos e diferenças entre esquemas; sem registros pessoais |
| [Manifesto das fontes](sources/manifest.json) | SHA-256, origem e destino de cada arquivo incorporado |
| [Histórico](CHANGELOG.md) | Mudanças e validações realizadas |

## Fontes incorporadas

Os dois documentos avulsos são idênticos, byte a byte, às versões correspondentes no ZIP. Os sete arquivos do pacote foram lidos e preservados em `skills/katukina-architecture/`.

- [Skill fornecida](../../skills/katukina-architecture/SKILL.md).
- [Prompt mestre](../../skills/katukina-architecture/references/MASTER_PROMPT.md).
- [Baseline de arquitetura](../../skills/katukina-architecture/references/architecture-baseline.md).
- [Inventário funcional](../../skills/katukina-architecture/references/functional-scope.md).
- [Levantamento original](../../skills/katukina-architecture/references/newSiteFunctions-original.txt).
- [Governança](../../skills/katukina-architecture/references/project-governance.md).
- [Metadados da interface da skill](../../skills/katukina-architecture/agents/openai.yaml).
- Cópias avulsas: [KATUKINA_SKILL.md](sources/KATUKINA_SKILL.md) e [KATUKINA_MASTER_PROMPT.md](sources/KATUKINA_MASTER_PROMPT.md).

A skill foi incorporada como orientação deste repositório por [AGENTS.md](../../AGENTS.md). Não houve instalação global nem alteração nas instruções de um Projeto ChatGPT. As fontes originais foram preservadas; a confirmação posterior de WordPress + WooCommerce pelo responsável está registrada no ADR-001 e prevalece sobre o estado anterior de WooCommerce como proposta. As demais recomendações continuam propostas, e referências a sistemas externos não comprovam acesso.

## Reproduzir a auditoria

Execute na raiz do repositório com Python 3, sem dependências adicionais:

```powershell
python -B scripts/audit_legacy_exports.py --output docs/katukina/evidence/exports-audit.json
python -B -m unittest discover -s scripts/tests -v
npm.cmd run typecheck
```

O auditor lê os dois arquivos `export 2026-10-05 *.xlsx`, mantém as fontes intactas e produz somente metadados estruturais e contagens agregadas. Ele exige o formato observado de duas linhas de cabeçalho e datas textuais ISO; não é um importador XLSX genérico. Não calcula tributos, saldos ou totais financeiros, não escolhe uma versão vencedora entre duplicatas e não confirma a unicidade global dos IDs entre sites. Fórmulas são contadas e seus caches lidos, sem avaliação.

## Próxima execução

Avançar da leitura headless de catálogo/conteúdo para o [fluxo piloto](START.md#3-concluir-o-primeiro-fluxo-integrado): contexto comercial de teste, sessão de carrinho e pedido. A ausência do banco legado não bloqueia esse desenvolvimento. Definir autoridade de inventário e políticas mínimas antes da integração operacional de estoque.

Quando disponíveis, incorporar uma cópia do esquema e dos relacionamentos do banco PHP, o código relevante dos fluxos de pedido/estoque e a documentação do gateway. O diretório adicional indicado pelo responsável, `C:\Users\User\Desktop\katukina`, contém outro protótipo Next.js; o material de backend não foi encontrado, e o responsável informou não ter o legado disponível por ora se não estivesse ali. A inspeção está registrada na [auditoria](AUDIT.md#diretório-adicional-indicado-pelo-responsável).

Em paralelo, resolver propriedade do estoque, empresas por canal e regras comerciais. A [matriz de dependências](MIGRATION.md#dependências-e-perguntas) identifica o que cada evidência destrava. As planilhas disponíveis permitem discovery contábil parcial; não contêm o catálogo, os lotes ou o histórico completo de estados.

**08/12/2026 · Journal local.** Quatro cartões apresentam resumos em inglês e levam aos artigos originais sobre [Kuripe e Tepi](https://katukina.com/doc/applicators), [palo santo](https://katukina.com/doc/palosanto), [Dragon’s Blood](https://katukina.com/doc/dragonsblood) e [rosa-de-jericó](https://katukina.com/doc/jericho-rose). As datas originais não foram confirmadas. A foto da rosa vem do artigo oficial e a de Dragon’s Blood vem do catálogo local (1534).

**08/12/2026 · Rodapé.** A vitrine exibe as cinco bandeiras e a assinatura Worldpay conforme a referência do responsável, com cópias locais dos GIFs fornecidos pelo widget Worldpay do site Katukina. Mudança visual; a integração do gateway real segue pendente.

**08/12/2026 · Aviso de idade na ficha de produto.** Texto fornecido pelo responsável abaixo da compra em Raw Tabaco, Tabaco Powders, Rapé e nos sucos e kits identificados. Exceções sem tabaco documentadas no catálogo oficial: [Apurina Awiry](https://katukina.com/item/apurina-awiry), [Apurina Purus](https://katukina.com/item/apurina-purus) e [Apurina Verde](https://katukina.com/item/apurina-verde). Novas misturas sem tabaco, kits e sucos exigem revisão da classificação.

**Cards de produto · 08/12/2026.** Os cards da home e das grades de produtos compartilham o contorno interno verde-folha de 1 px ao passar o mouse.

**08/12/2026 · Botões dos cards.** Ao passar o mouse sobre um card de produto, o CTA recebe o grafismo da faixa de navegação sobre o verde-folha.

**08/12/2026 · Carrossel de categorias.** Com mouse, a faixa acompanha 85% da distância arrastada e permite parar entre dois cartões. O toque mantém a rolagem nativa.

**08/12/2026 · Contorno dos cards.** O traçado de hover acompanha o perímetro interno do card em uma camada acima da foto, inclusive nas extremidades dos carrosséis.
