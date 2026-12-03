# Loja de Skins

Protótipo acadêmico de um catálogo gamer com skins demonstrativas, favoritos sincronizados pelo Supabase e uma área de cliente demonstrativa.

## Funcionalidades

- Catálogo de sete trajes oficiais de Fortnite, com busca, filtro e ordenação.
- Imagens de cosméticos carregadas pela API pública FN API, com alternativas caso o serviço esteja indisponível.
- Favoritos salvos no navegador e sincronizados com Supabase pela rota serverless `/api/state`.
- Áreas **Entrar** e **Cadastrar** demonstrativas, sem senha ou autenticação real; os perfis ficam somente neste navegador.
- Carrinho demonstrativo salvo neste navegador, com ajuste de quantidades e total em reais fictícios; finalizar apenas exibe uma confirmação, sem cobrar.
- Aplicativo PWA instalável, com interface básica disponível offline depois da primeira visita.
- Layout responsivo e páginas de detalhes, segurança, sobre e suporte.

## Configurar o Supabase

1. Abra o **SQL Editor** do projeto Supabase.
2. Execute o conteúdo completo de [`supabase/schema.sql`](./supabase/schema.sql). Ele cria `app_states` para os favoritos e `products` com sete registros de exemplo. Os valores em reais são fictícios e não são ofertas de itens oficiais.
3. Confirme no **Table Editor** que as tabelas `app_states` e `products` foram criadas.

Para consultar os favoritos:

```sql
SELECT client_id, state -> 'favorites' AS favorites, updated_at
FROM public.app_states
WHERE jsonb_typeof(state -> 'favorites') = 'array'
ORDER BY updated_at DESC
LIMIT 20;
```

Para listar os produtos:

```sql
SELECT id, name, game, price, price_value, price_currency
FROM public.products
ORDER BY name;
```

O script `supabase/products.sql` também pode ser executado sozinho para criar e popular a tabela de produtos. Ele pode ser repetido sem duplicar os mesmos IDs.

## Configurar as variáveis no Vercel

Em **Project Settings > Environment Variables**, configure:

- `SUPABASE_URL`: URL do projeto Supabase.
- `SUPABASE_SERVICE_ROLE_KEY`: chave de serviço secreta do Supabase.

Use as variáveis apenas no servidor e faça um novo deploy depois de configurá-las. Nunca coloque a chave `service_role` em código React, em uma variável `VITE_*`, no GitHub ou em mensagens. O `.gitignore` exclui `.env` e `.env.*`; o arquivo `.env.example` contém somente valores de exemplo.

## Teste local

Copie `.env.example` para `.env.local`, preencha os valores de desenvolvimento e execute a API pelo Vercel CLI:

```bash
npm install
npx vercel dev
```

O Vite puro não executa as funções da pasta `api/`.

## Instalar como aplicativo

Publique o site em HTTPS e abra-o pelo navegador. No menu do navegador, escolha **Instalar aplicativo** ou **Adicionar à tela inicial**. O service worker salva a interface e os recursos locais para abrir o app sem conexão depois da primeira visita. Imagens remotas e sincronização com o Supabase continuam dependendo de internet. Se o ícone antigo continuar após a atualização, remova o app instalado e instale-o novamente.

## Imagens

As imagens em maior resolução vêm da API pública FN API e precisam de conexão com a internet. Quando a API ou uma imagem falha, o catálogo usa a imagem de reserva do produto. Os renders são imagens 2D, não modelos 3D. O projeto não é afiliado à Epic Games.

## Limitações

- Os preços exibidos em reais são valores fictícios de demonstração. A área de cliente é apenas demonstrativa: não verifica identidade, não usa senha e mantém os perfis no armazenamento local do navegador. Não use esses perfis para compras.
- O carrinho não cria pedidos nem realiza pagamentos ou entregas reais; o projeto também não possui autenticação de clientes.
- Uma loja real precisa de autenticação (por exemplo, Supabase Auth), perfis vinculados a usuários autenticados e integração com um provedor de pagamentos. Não armazene dados de cartão no projeto.
