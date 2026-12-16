# Revisão da vitrine de 16 de dezembro de 2026

**CONFIRMADO no ambiente local.** O responsável aprovou a aplicação de *Katukina Website Copy* e *Katukina Website Review*, ambos de 15/12/2026. A redação pública permanece em inglês. A implementação usa a vitrine Next.js e o catálogo nativo do WooCommerce.

| Área | Entrega |
| --- | --- |
| Página inicial | Três banners com os destinos de Rapé, Sacred Incense e Sananga, seis fotos de categoria, seleção de mais vendidos, lançamentos sem repetição, história responsiva, Gift Shop e dois links de projetos. A página de projetos aceita conteúdo editorial do WordPress sob o slug `projects-supported-by-katukina`. |
| Catálogo | Sete departamentos, 52 termos de categorias e produtores e 213 novas associações entre itens e categorias no catálogo local. As procedências de Rapé usam as fichas originais. A árvore distingue povos, Caboclo e misturas da loja. Estoque e preços permanecem no WooCommerce. |
| Filtros | Os seis atalhos gerais mantêm o contexto da busca ou coleção. Os filtros específicos leem atributos nativos. A peça Shipibo Embroidery, por exemplo, combina Peru, Shipibo e Textile. A entrada de Kambô depende do estoque e os avisos de reposição foram desativados para essa linha. |
| Vitrines | Best Sellers agrega as unidades de pedidos de varejo concluídos pelo canal da vitrine, desconta devoluções e exclui o adesivo e os pagamentos de teste. A lista original confirmou 25 lançamentos, identificados pela etiqueta nativa `new-arrival`. Reposições passam a usar as transições registradas pelo WooCommerce. |
| Busca e compra | A busca reconhece grafias alternativas, código completo e código curto único. As sugestões de SKU abrem a variação correspondente. O adesivo de Yawanawa Tsunu saiu das opções de compra. O preço inicial observado foi US$ 22,69. Katukina Menta mostra peso e volume. Sacola, carrinho e resumo de checkout identificam a apresentação escolhida. |
| Conteúdo e navegação | O Journal ganhou os títulos e resumos aprovados, índice de leitura e retorno ao ponto anterior. A vitrine recuperou FAQ e termos originais, formulário de contato na caixa de entrada local e os links de atendimento. Coleções e produtos têm endereços canônicos. O ambiente de teste usa `noindex`. |

## Textos de produto

Dos 370 produtos com endereços históricos mapeados, a recuperação identificou texto original com SKU correspondente para **348**. Foram preenchidas **342 descrições que estavam vazias**. A rotina preserva o conteúdo já cadastrado e compara o identificador do produto antes de importar texto, inclusive quando o site antigo serve uma página diferente no mesmo endereço.

**A VALIDAR** com outra cópia da loja, os 22 SKUs cujo texto original correspondente não pôde ser recuperado nesta rodada.

`2174, 1867, 1504, 2182, 1475, 1701, 2282, 2077, 2111, 2133, 2099, 1491, 1511, 1506, 1514, 1508, 1515, 1509, 1513, 1516, 1507, 1505`

## Validação executada

- Os [86 endereços do anexo](evidence/storefront-review-2026-12-16-routes.json) retornaram HTTP 200 com título no ambiente local. Os seis problemas destacados na página 11 também abriram diretamente. O atalho `/i/2108` retorna um único 308 para Katukina Menta. O endereço `/doc/yawanawa` abre o artigo.
- Os 16 testes de `review-shopping`, `presentations`, `side-cart`, `reference-home`, `storefront-navigation`, `collections`, `live-search`, `reference-product` e `checkout-loading` passaram no Chromium. O teste de compra criou uma variação temporária, conferiu a apresentação no WooCommerce e no checkout, testou Undo e removeu a fixture. Os quatro cenários de integração dos meios de pagamento usaram respostas simuladas.
- O Journal recuperou os 12 artigos carregados e o foco no link anterior. A página inicial foi inspecionada a 390 e 1440 px. Em um teste adicional no celular, os nove cliques em foto, título e botão dos três banners chegaram às respectivas coleções. Em 390 × 844 px, o início de Conexão Ancestral foi medido a 3.030 px do topo, em uma página de 5.116 px com os dados locais.
- O formulário de contato aceitou a mensagem sintética e a repetição com a mesma chave. O endpoint devolveu confirmação nas duas chamadas. A consulta à caixa operacional confirmou uma única mensagem gravada no WordPress.
- `npm.cmd run typecheck` e `npm.cmd run build` passaram.

## Reprodução

O preparo local e a aplicação da planilha executam `wordpress/plugins/katukina-core/data/apply-storefront.php` via WP-CLI. O script cria os termos e páginas e vincula os SKUs presentes. Para recuperar descrições após restaurar o catálogo, executar `python scripts/recover_storefront_copy.py` com Python e lxml e reaplicar o script PHP com `wp eval-file /var/www/html/wp-content/plugins/katukina-core/data/apply-storefront.php` no contêiner CLI do projeto. O material intermediário fica em `wordpress/tools/.imports/storefront-copy/`. A reaplicação no catálogo revisado registrou zero novas associações e zero descrições sobrescritas. [Preparo do ambiente](LOCAL-SETUP.md)

## Pendências

- **BLOQUEADO por falta de material da loja.** O responsável confirmou que não dispõe da lista de projetos validada por Frans, da foto autorizada e creditada para Our Story ou de referência dos lotes sob luz neutra. A página de projetos contém a introdução e as duas seções. A publicação dos registros de apoio e o tratamento de cor aguardam esse material.
- **A VALIDAR com a operação.** A consulta local devolveu zero produtos para Best Sellers. Faltam o histórico de vendas de varejo para povoar Featured Products, quantidades físicas das apresentações de Menta, atributos de força e intenção por lote, acesso e recuperação de conta de um cliente antigo e experiência de compra com visitantes. As sugestões que dependem desses dados aparecem conforme os cadastros disponíveis.
- **A VALIDAR na publicação.** A propriedade de katukina.com não consta nas contas do Search Console disponíveis nesta sessão. O comparativo dos 28 dias, a observação posterior de indexação e a verificação de pagamentos e transportadoras reais dependem dos respectivos acessos e ambientes. A publicação permanece a cargo da loja.
