# Banners da vitrine Katukina

Guia de produção de 02/01/2027. Todos os caminhos abaixo começam em `public/images/`. Mantenha os arquivos editáveis em `Assets Site/`, fora da pasta pública. Exporte em WebP, perfil sRGB, sem texto, botão ou traçado. A interface aplica esses elementos.

## Home

| Área | Local e dimensões de produção |
| --- | --- |
| Carrossel principal | `home/hero-slider/desktop/banner-01.webp` (2400 × 900 px) e `home/hero-slider/mobile/banner-01-mobile.webp` (1080 × 1350 px). Repita com 02 e 03. |
| Shop by Category | `home/shop-by-category/desktop/` e `home/shop-by-category/mobile/`. Os sete nomes coincidem. Consulte os [tamanhos desktop](../../public/images/home/shop-by-category/desktop/LEIA-ME.txt) e [mobile](../../public/images/home/shop-by-category/mobile/LEIA-ME.txt). |
| Make room for a little ritual | `home/ritual-banner/ritual-incense-desktop.webp` e `ritual-incense-mobile.webp`. [Composição e prioridades](../../public/images/home/ritual-banner/LEIA-ME.md). |
| Our Roots | `about/cover.webp`. O recorte muda conforme a largura e a altura do cartão. Centralize o assunto. |
| Gift Shop | `home/giftshop-banner/giftshop-desktop.webp` (1000 × 1000 px). Mantenha os objetos à direita e deixe espaço para o texto e o botão à esquerda. |
| Conexão Ancestral | `home/conexao-ancestral/`. Preserve os arquivos de descrição, as pastas de fotos e as prévias. |
| Journal | `home/journal/`. A busca por `<slug>-materia.webp` é dinâmica. Preserve também os nomes referenciados nos artigos. |

O carrossel exibe 02 (Rapé), 01 (Sacred Incense) e 03 (Sananga), nessa ordem. Our Roots e Gift Shop dividem a linha em 60% e 40%. Até 700 px, Our Roots vem imediatamente acima de Gift Shop.

## Páginas de coleção

Use `collections/banners/desktop/<slug>.webp` (2880 × 640 px). A mesma imagem recebe recortes diferentes no computador e no celular. Deixe a área esquerda livre para o título e a descrição. No celular, confira o enquadramento em `app/category-reference.css`.

| Coleção | Arquivo especial |
| --- | --- |
| ceremonial-tea | `herbal-teas.webp` |
| mapacho | `raw-tabaco.webp` |
| raw-tabaco (Tobacco Rolls) | `raw-tabaco-collection.webp`, com `raw-tabaco.webp` como alternativa |
| botanicals | `plant-extracts.webp` |
| sacred-arts | `shipibo-art.webp` |
| shipibo-art | `shipibo-art-collection.webp`, com `shipibo-art.webp` como alternativa |

A coleção Giftshop usa `collections/banners/desktop/giftshop.webp`. Ela tem uma arte diferente do cartão quadrado da Home.

## Conferência

Recarregue a página local com a janela larga e estreita. Verifique os recortes, o contraste e a posição do botão. O visitante só recebe a atualização depois da publicação.
