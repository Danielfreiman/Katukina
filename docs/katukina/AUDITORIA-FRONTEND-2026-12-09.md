# Auditoria da vitrine Katukina · 9 de dezembro de 2026

**A prioridade é a revisão do checkout.** A interface chegou a habilitar o pedido com uma cidade diferente da enviada para revisão e, em outro cenário, sem nenhuma opção de frete para um item físico. O terceiro problema é a perda do endereço de cobrança ao retomar a compra. Os três comportamentos foram reproduzidos em Chromium com respostas comerciais simuladas. A validação terminou no botão de pedido.

A vitrine manteve a identidade visual entre loja, produto e Journal. Busca, seleção de variações, filtros, sacola lateral e navegação móvel passaram nas regressões selecionadas. Na ficha móvel, o espaço destinado à galeria adia a identificação do produto. O título principal começou abaixo da primeira tela, mesmo após fechar o aviso de cookies.

![Primeira tela em três capturas de Chromium a 390 por 844 pixels. Da esquerda para a direita, loja, ficha de Palo Santo beads e Journal. Na ficha aparecem a foto e as miniaturas, com o título principal abaixo da dobra.](evidence/auditoria-frontend-2026-12-09-mobile.webp)

## Achados prioritários

**CONFIRMADO** descreve a observação local, com a condição indicada em cada item. As correções e critérios de aceite são **PROPOSTOS**. Há três P1 de integridade comercial, seis P2 e um P3. Nenhum bloqueio P0 foi confirmado nos percursos exercitados.

### P1 · Corrigir antes de liberar o checkout

1. **Uma resposta atrasada confirma um endereço que o cliente acabou de editar.** Com uma modalidade de entrega selecionada na simulação, enviamos Londres para revisão, editamos a cidade para Manchester enquanto a resposta estava pendente e liberamos a resposta de Londres. O resumo passou a dizer Manchester e o botão de pedido ficou habilitado. O cliente pode associar o total e a entrega revistos ao endereço errado. Propomos vincular o resultado aos dados enviados. Se algum campo mudar, o botão deve aguardar uma revisão correspondente aos novos valores. Repetir com cidade, país e cobrança separada. [Revisão e atualização dos campos](../../components/commerce/checkout.tsx#L80)

2. **O pedido fica habilitado sem modalidade de entrega.** Em uma revisão concluída normalmente, a resposta continha um item que exigia envio, um método de pagamento de teste e uma lista vazia de pacotes de frete. O botão ficou habilitado. A condição usa `every()` sobre a lista vazia. Propomos habilitar o pedido de itens físicos somente após receber pacotes e ao menos uma modalidade selecionada em cada um. Na ausência de opções, explicar como rever o destino. Cobrir também o caso de um item que dispense frete. [Condição do botão de pedido](../../components/commerce/checkout.tsx#L388)

3. **A cobrança separada perde dados ao retomar o checkout.** O carrinho de teste devolveu entrega no Reino Unido e cobrança nos EUA, com estado de Nova York. A opção de cobrança separada abriu desmarcada. Ao marcá-la, o país exibido era o Reino Unido e o estado estava vazio. Em uma verificação independente, a calculadora de entrega também enviou o CEP digitado nos dois endereços. Propomos restaurar os campos próprios de cobrança e conservar um endereço distinto ao estimar entrega. Revisar um carrinho assim, sair, voltar e conferir os dois endereços no corpo da próxima revisão. [Inicialização do checkout](../../components/commerce/checkout.tsx#L49) · [Estimativa de entrega](../../components/commerce/shipping.tsx#L25) · [Estimativa na sacola](../../components/commerce/cart.tsx#L195)

### P2 · Navegação, leitura e custo de carregamento

| Achado | Evidência e impacto | Critério de aceite proposto |
|---|---|---|
| O teclado pula os artigos recém-carregados | No Journal, Enter em “Load more” expandiu a lista de 6 para 12. O Tab seguinte foi para o logotipo no rodapé. Quem continua a navegação pula seis artigos. [Expansão da lista](../../app/journal/journal-grid.tsx#L58) | Ao expandir pelo teclado, continuar no primeiro artigo inserido. Repetir no último lote, quando o botão desaparece. |
| Uma falha da conta mantém a mensagem de espera | Na leitura inicial de sessão, um 503 simulado exibiu o alerta de erro e “Loading your account…” ao mesmo tempo. A tela ficou sem formulário e sem ação de recuperação. [Estado da conta](../../components/commerce/account.tsx#L89) | Encerrar a espera na falha e oferecer nova tentativa. Um 503 seguido de sucesso deve recuperar o formulário na mesma página. |
| O título do produto ignora a preferência de fonte | A 390 px, passar a fonte raiz de 100% para 200% manteve “Palo Santo beads” em 28 px. Essa configuração exercita a preferência de texto do navegador. O verificador acusou 24 declarações em pixels na ficha e 14 na sacola lateral. [CSS do produto](../../app/product-reference.css#L62) · [Cobertura do verificador](../../scripts/audit-typography.mjs#L7) | Usar limites relativos nos textos de compra. Conferir nome, preço, quantidade e ações com fonte ampliada, inclusive nos estilos das subpastas que o verificador hoje deixa de ler. |
| A galeria ocupa a primeira tela da ficha móvel | Na ficha de Palo Santo beads a 390 × 844, o título principal começou a 865 px do topo. Há uma identificação menor no breadcrumb. No desktop, foto, opções e resumo de compra aparecem lado a lado. [Ordem da ficha](../../components/catalog/product-purchase.tsx#L118) | Tornar o nome principal visível na primeira tela móvel com a galeria disponível. Conferir também uma ficha de nome longo e outra com uma única foto. |
| A vitrine entrega imagens grandes para espaços pequenos | Em uma sessão móvel nova, Collections carregou 3,85 MB em imagens observadas. O primeiro banner fornecia 2.880 px para um cartão de 350 px, sem `srcset`. No Journal foram 1,51 MB. A capa da rosa-de-jericó sozinha carregou 521.708 bytes a 1.966 px do topo, antes de qualquer rolagem. A textura editorial respondeu por outros 568.884 bytes. [Origem do banner](../../app/collections/page.tsx#L16) · [Imagem do cartão](../../app/collections/collection-directory.tsx#L65) · [Capas](../../app/journal/journal-grid.tsx#L48) · [Textura](../../app/globals.css#L2339) | Servir variantes adequadas à largura e densidade, adiar capas distantes e otimizar a textura preservando o grafismo. Repetir a medição em sessão nova, na mesma largura e densidade. |
| O teste do diretório interrompe as verificações de busca | A suíte exige cartões quadrados. O formato retangular está documentado e o cartão mediu 350 × 78 px no celular. A falha acontece antes das asserções de busca. Em verificação separada, a busca encontrou Aromatics com acento e o teclado abriu Shipibo Art. [Asserção](../../tests/collections.spec.ts#L24) · [Decisão visual de 26/11](README.md) | Atualizar a expectativa para o layout aprovado em cada largura e manter a regressão de filtro e navegação executável independentemente da geometria. |

### P3 · Prévia dos links compartilhados

A ficha de Palo Santo beads e o artigo Kuripe & Tepi têm títulos e endereços canônicos próprios, mas o HTML de ambos publicou “Katukina — Find your natural rhythm” como título Open Graph. A imagem social definida no layout é o grafismo da marca. Isso limita a identificação do destino em um compartilhamento. O aceite proposto exige que o HTML contenha o título e a imagem daquele produto ou artigo, usando a marca quando faltar mídia específica. [Metadados compartilhados](../../app/layout.tsx#L28) · [Metadados do produto](../../app/products/%5Bslug%5D/page.tsx#L23) · [Metadados do artigo](../../app/journal/%5Bslug%5D/page.tsx#L6)

## Verificações e cobertura

| Verificação | Resultado observado |
|---|---|
| Ambiente | Vitrine local em `localhost:3001`, Next.js em desenvolvimento, revisão `8ddc72e` e alterações de trabalho presentes na abertura da auditoria. |
| Páginas | Home, loja, diretório de coleções, coleção Rapé, produto Palo Santo beads, Journal, artigo Kuripe & Tepi, About, entrega, conta, sacola, checkout, favoritos, privacidade, cookies e inscrição responderam HTTP 200. Uma rota inexistente respondeu 404. |
| Responsividade | As 17 rotas foram medidas a 320, 390, 768 e 1440 px. Nas 68 combinações, a largura do documento coincidiu com a da janela. Cada rota apresentou um H1 e um destino para o atalho de conteúdo. Capturas de sete rotas foram feitas a 390 e 1440 px. |
| Interação | No Chromium com toque sintetizado e movimento reduzido, o banner permaneceu no slide 01 por 7,1 s. O gesto horizontal levou ao slide 02. As regressões cobriram busca real e simulada, filtros, histórico de variação, zoom, sacola lateral com Escape, menu móvel e revisão do checkout com dados de teste. |
| Privacidade e conteúdo | Passaram os testes dos índices de privacidade e cookies em desktop e celular, de preferências inválidas ou expiradas e de retirada de consentimento entre abas preservando a sacola. |
| SEO técnico | A ficha entregou dados estruturados `Product` e `BreadcrumbList`, e a home, `WebSite`. Idioma `en-GB` na amostra. Sitemap respondeu 200 e robots listou as exclusões de rotas privadas. O ambiente local declarou `noindex`. |
| Desempenho | Amostra de imagens em contexto novo por rota, a 390 × 844 e densidade 1, sem rolar, após fechar o aviso e aguardar 1,8 s. Os recursos de imagem concluídos nessa janela somaram 2,18 MB na home, 3,85 MB em Collections e 1,51 MB no Journal, em MB decimais de corpo codificado. São medidas locais de transferência. |
| Verificadores | `npm.cmd run typecheck` passou. Em oito arquivos Playwright foram executados 15 testes selecionados, com 14 aprovados e a falha de geometria descrita acima. `npm.cmd run typography:check` apontou 38 declarações em 12 folhas CSS examinadas. O detector do Impeccable em `app` e `components` retornou zero ocorrências principais e 175 observações consultivas. |

## Comparação com a auditoria de 8 de dezembro

- **Melhora confirmada.** No Journal, o H1 passou de 36 para 72 px ao dobrar a fonte raiz a 390 px. O comportamento da ficha, a perda de sequência no Journal e a mensagem de espera da conta foram reproduzidos. [Auditoria anterior](AUDITORIA-FRONTEND-2026-12-08.md)
- **A VALIDAR com um acervo maior.** O Journal continua solicitando somente a primeira página de até 100 posts. O WordPress local informou 21 posts publicados na consulta. A perda de resultados além do centésimo permanece um risco de crescimento. [Consulta editorial](../../app/journal/stories.ts#L10)
- **A VALIDAR com a direção visual.** A decisão registrada em 09/12 pede fundo branco liso em About. Na versão local em edição, a abertura exibia o grafismo compartilhado com Journal e entrega. A divergência entre tela e registro está confirmada. A decisão visual vigente para essa abertura precisa ser reconciliada. [Registro do projeto](README.md) · [Cabeçalho da página](../../app/about/page.tsx#L23)

## Avaliação e ordem de trabalho proposta

| Dimensão | Nota de triagem | Motivo |
|---|---:|---|
| Acessibilidade | 2/4 | Há nomes e controles de teclado funcionais em busca, galeria e sacola. A leitura incremental e a preferência de fonte têm falhas reproduzíveis. |
| Desempenho | 2/4 | Há WebP e carregamento adiado em parte do catálogo. O diretório envia banners desktop aos cartões móveis e o Journal carrega capas distantes. |
| Coerência visual | 3/4 | Marca, cabeçalho, botões e tipografia são reconhecíveis entre rotas. A abertura de About diverge do registro visual vigente no repositório. |
| Responsividade | 3/4 | As larguras e o gesto testados funcionaram. Na ficha móvel, o título vem depois de toda a galeria. |
| Integridade funcional | 2/4 | O fluxo usual passou nas regressões. Retomada, latência e ausência de frete expuseram três falhas no estado do checkout. |
| **Total local** | **12/20** | A pontuação orienta a priorização desta amostra. |

1. **Checkout.** Cobrir em regressão os três cenários P1 e corrigir a revisão, a condição do frete e a restauração da cobrança. Usar `$impeccable harden` para verificar esses estados.
2. **Compra e leitura no celular.** Antecipar a identificação do produto, adaptar a tipografia e medir novamente os bytes de imagens. Corrigir também o foco do Journal e a recuperação da conta. As verificações correspondentes são `$impeccable adapt`, `$impeccable typeset` e `$impeccable optimize`.
3. **Regressão final.** Alinhar o teste do diretório, conferir as prévias sociais e repetir a auditoria após as correções. Encerrar a revisão visual com `$impeccable polish`.

**Limites.** A avaliação cobre a vitrine pública local e as interações indicadas. Ficaram fora desta rodada build de produção, tráfego real e métricas de campo, Safari/iOS físico, leitor de tela, conta autenticada, envio de pedido e pagamento. A decisão anterior sobre cores e contraste segue registrada na [auditoria de novembro](AUDITORIA-FRONTEND-2026-11-26.md). As propostas acima ainda dependem de implementação.
