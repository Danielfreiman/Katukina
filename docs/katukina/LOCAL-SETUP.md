# Reproduzir o ambiente em outro computador

## Vitrine local com WordPress e WooCommerce remotos

Para instalar a vitrine, siga os três passos do [README principal](../../README.md#instalar-em-outro-computador). Crie `.env.local` ao lado de `package.json`, copiando o modelo [`.env.example`](../../.env.example). Se o arquivo já existir, edite-o para preservar sua configuração.

| Variável | Valor ou origem |
| --- | --- |
| `WOO_URL` | `https://teste.hauxhauxshop.com`. Use a origem HTTPS, sem acrescentar `/wp-json`. |
| `WOO_CK` e `WOO_CS` | Consumer key e consumer secret da mesma chave REST do WooCommerce de homologação. A verificação consulta produtos e requer acesso de leitura. |
| `WP_USER` | Nome do usuário WordPress associado ao acesso REST. |
| `WP_PASS` | Senha de aplicação do WordPress fornecida para esse usuário. |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3001`, endereço da vitrine na máquina. |
| `SITE_INDEXABLE` | `false` em desenvolvimento. |
| `KATUKINA_CHANNEL` | Opcional. Em branco, usa o canal padrão configurado no servidor. |

Peça as credenciais à equipe responsável pela homologação. O Git ignora o arquivo `.env.local`. Mantenha as chaves com os nomes indicados na tabela para que permaneçam no servidor Next.js.

Na raiz, `npm run api:check` deve mostrar **OK** para WordPress, WooCommerce REST, WooCommerce Store e Katukina. Se aparecer `Missing configuration`, preencha as variáveis listadas. Para HTTP 401 ou 403, confira as credenciais e permissões da API indicada. Depois de editar o arquivo, reinicie `npm run dev` e abra [a vitrine](http://localhost:3001/). Para acessar o painel remoto, use o [wp-admin de homologação](https://teste.hauxhauxshop.com/wp-admin/).

## Uso diário

Execute `npm run dev` na raiz. O catálogo, as mídias, os usuários e os pedidos pertencem ao WordPress definido em `WOO_URL`. Todas as máquinas da equipe devem usar a mesma origem de homologação.
