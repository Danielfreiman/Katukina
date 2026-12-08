# Auditoria da vitrine Katukina · 8 de dezembro de 2026

Revisão local `2f2f481`. A principal dificuldade reproduzida afeta quem percorre o Journal pelo teclado. Busca do catálogo, filtros e revisão do checkout simulado passaram nos testes de regressão. A decisão de preservar a paleta e o contraste, registrada na [auditoria de novembro](AUDITORIA-FRONTEND-2026-11-26.md), continua como referência.

## Achados por prioridade

| Prioridade | Evidência e impacto | Correção proposta e aceite |
|---|---|---|
| P2 · Navegação do Journal | **CONFIRMADO em Chromium.** Com foco em “Load more”, Enter expande a lista de 6 para 12 artigos. O foco fica no botão, abaixo dos cards inseridos. O próximo Tab chega ao logotipo do rodapé. Quem segue em frente pula todos os novos artigos. Origem em `app/journal/journal-grid.tsx`. | Levar o foco ao primeiro artigo inserido quando a expansão for acionada pelo teclado. Conferir a sequência também no último lote, quando o botão desaparece. |
| P2 · Recuperação da conta | **CONFIRMADO com falha simulada.** Em `/account`, uma resposta 503 para a leitura inicial da sessão exibe simultaneamente o alerta de erro e “Loading your account…”. A espera segue visível depois de a requisição terminar. O formulário depende dessa leitura. Origem em `components/commerce/account.tsx`. | Encerrar o indicador ao receber o erro e oferecer nova tentativa. Simular 503 seguido de sucesso e verificar que o formulário reaparece sem recarregar a página. |
| P2 · Ampliação de texto | **CONFIRMADO em Chromium a 390 px.** Ao configurar a fonte raiz em 200%, o título de Palo Santo beads permaneceu em 28 px e o do Journal em 32 px. O verificador registrou 24 declarações em pixels na ficha e 14 na sacola lateral. Ele só percorre os 12 arquivos CSS diretamente em `app/`, deixando de fora `app/journal/journal.css` e outros estilos de rota. | Adotar limites relativos nos títulos e nas informações de compra. Conferir a preferência de fonte a 100% e 200%, quebras e sobreposição. Incluir os estilos aninhados na verificação. |
| P3 · Alcance da busca editorial | **CONFIRMADO no código, impacto atual A VALIDAR.** `app/journal/stories.ts` solicita só a primeira página de até 100 posts WordPress, antes de excluir exemplos. Busca e “Load more” operam sobre esse conjunto e o arquivo editorial estático. Posts WordPress a partir da segunda página ficam fora de ambos. | Percorrer a paginação ou consultar a busca no servidor. Validar com uma coleção de teste superior a 100 posts, buscando um título antigo e abrindo o resultado. |

## Cobertura executada

- Chromium local, 320, 390, 768 e 1440 px. Home, loja, coleções, favoritos, conta, checkout, sacola, inscrição, entrega, cookies, privacidade, história e Journal responderam HTTP 200. Uma URL inexistente respondeu 404. As 56 combinações apresentaram um H1 e largura do documento igual à da janela na medição após o carregamento do DOM.
- Sete testes Playwright passaram em `live-search`, `storefront-navigation`, `reference-category` e `checkout-loading`. Cobriram sugestões reais e simuladas, Escape e Enter, menu móvel, prateleira da home, filtros e duas variantes de inicialização do checkout com dados de teste.
- O Journal anunciou “0 articles found” para um termo ausente. O símbolo decorativo tem texto alternativo vazio e o navegador registrou 966 bytes de conteúdo SVG.
- A textura do cabeçalho passou a usar WebP. O arquivo local tem 98.974 bytes frente aos 886.811 bytes do JPEG anterior, uma redução de 88,8%. Na amostra desktop da home, os dois primeiros banners transferiram 175.424 e 174.038 bytes de conteúdo. Esses valores descrevem recursos individuais.
- Typecheck passou. O verificador tipográfico falhou nas 38 declarações descritas acima. O detector Impeccable em `app` e `components` retornou zero ocorrências principais e 169 observações consultivas.

## Avaliação de triagem

| Dimensão | Nota local | Base |
|---|---:|---|
| Acessibilidade | 2/4 | A expansão do Journal quebra a sequência de leitura por teclado e o erro da conta mantém um anúncio de espera. |
| Desempenho | 3/4 | A textura compartilhada ficou menor. O primeiro conjunto de seis capas do Journal usa origem externa e carregamento automático. |
| Coerência visual | 3/4 | Cabeçalho e rodapé compartilhados. O Journal reutiliza tokens da marca para cor, controles e cards. |
| Responsividade | 3/4 | As larguras passaram na amostra. Dois títulos não acompanharam a preferência de tamanho da fonte. |
| Integridade funcional | 3/4 | Sete regressões passaram. O índice editorial tem um limite de consulta que a interface não comunica. |

**Total de triagem local: 14/20.** As notas orientam a priorização dentro da amostra. Não foi medida conformidade integral de acessibilidade. Ficaram fora desta rodada o build de produção, métricas de usuários reais, Safari/iOS físico, leitor de tela, conta autenticada e conclusão de compra com pagamento. O 503 foi injetado apenas no navegador. Os testes não demonstram indisponibilidade real do serviço de conta.
