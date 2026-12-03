-- Loja de Skins: tabela para salvar os favoritos de cada navegador.
-- Execute no SQL Editor do projeto Supabase.

create table if not exists public.app_states (
  client_id uuid primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.app_states enable row level security;

-- A chave service_role fica somente no servidor (Vercel), nunca no React.
revoke all on table public.app_states from anon, authenticated;
grant all on table public.app_states to service_role;

-- Catálogo de produtos. Os preços em reais são fictícios e demonstrativos.
create table if not exists public.products (
  id text primary key,
  api_id text unique,
  name text not null,
  game text not null,
  price text not null,
  price_value numeric(10,2) not null check (price_value >= 0),
  price_currency text not null default 'BRL',
  rarity text not null,
  badge text not null,
  category text not null,
  category_key text not null,
  style text not null,
  availability text not null,
  description text not null,
  image text not null,
  detail_image text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products
  alter column price_value type numeric(10,2) using price_value::numeric,
  add column if not exists price_currency text not null default 'BRL';

alter table public.products enable row level security;

drop policy if exists "Produtos visíveis publicamente" on public.products;
create policy "Produtos visíveis publicamente"
  on public.products for select
  to anon, authenticated
  using (true);

revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;
grant all on table public.products to service_role;

insert into public.products (
  id, api_id, name, game, price, price_value, price_currency, rarity, badge, category,
  category_key, style, availability, description, image, detail_image
) values
  (
    'aura', 'CID_397_Athena_Commando_F_TreasureHunterFashion', 'Aura', 'Fortnite',
    'R$ 29,90', 29.90, 'BRL', 'RARIDADE INCOMUM', 'Incomum',
    'Traje', 'traje', 'Aventureira',
    'Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.',
    'Traje Aura, cosmético oficial de Fortnite. O preço em reais é fictício e serve somente para demonstrar a loja.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_397_athena_commando_f_treasurehunterfashion.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_397_athena_commando_f_treasurehunterfashion.webp'
  ),
  (
    'brite-bomber', 'CID_044_Athena_Commando_F_SciPop', 'Brite Bomber', 'Fortnite',
    'R$ 39,90', 39.90, 'BRL', 'RARIDADE RARA', 'Rara',
    'Traje', 'traje', 'Colorido',
    'Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.',
    'Traje Brite Bomber, cosmético oficial de Fortnite. O preço em reais é fictício e serve somente para demonstrar a loja.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_044_athena_commando_f_scipop.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_044_athena_commando_f_scipop.webp'
  ),
  (
    'fishstick', 'CID_315_Athena_Commando_M_TeriyakiFish', 'Fishstick', 'Fortnite',
    'R$ 39,90', 39.90, 'BRL', 'RARIDADE RARA', 'Rara',
    'Traje', 'traje', 'Peixe',
    'Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.',
    'Traje Fishstick, cosmético oficial de Fortnite, integrante do conjunto Fish Food. O preço em reais é fictício e serve somente para demonstrar a loja.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_315_athena_commando_m_teriyakifish.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_315_athena_commando_m_teriyakifish.webp'
  ),
  (
    'drift', 'CID_161_Athena_Commando_M_Drift', 'Drift', 'Fortnite',
    'R$ 49,90', 49.90, 'BRL', 'RARIDADE LENDÁRIA', 'Lendária',
    'Traje', 'traje', 'Estágios evolutivos',
    'Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.',
    'Traje Drift, cosmético oficial que fez parte do Passe de Batalha do Capítulo 1: Temporada 5. O preço em reais é fictício e não representa uma oferta atual.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_161_athena_commando_m_drift.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_161_athena_commando_m_drift.webp'
  ),
  (
    'peely', 'CID_349_Athena_Commando_M_Banana', 'Peely', 'Fortnite',
    'R$ 49,90', 49.90, 'BRL', 'RARIDADE ÉPICA', 'Épica',
    'Traje', 'traje', 'Banana',
    'Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.',
    'Traje Peely, cosmético oficial que fez parte do Passe de Batalha do Capítulo 1: Temporada 8. O preço em reais é fictício e não representa uma oferta atual.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_349_athena_commando_m_banana.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_349_athena_commando_m_banana.webp'
  ),
  (
    'midas', 'CID_694_Athena_Commando_M_CatBurglar', 'Midas', 'Fortnite',
    'R$ 59,90', 59.90, 'BRL', 'RARIDADE LENDÁRIA', 'Lendária',
    'Traje', 'traje', 'Dourado',
    'Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.',
    'Traje Midas, cosmético oficial que fez parte do Passe de Batalha do Capítulo 2: Temporada 2. O preço em reais é fictício e não representa uma oferta atual.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_694_athena_commando_m_catburglar.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_694_athena_commando_m_catburglar.webp'
  ),
  (
    'agent-peely', 'CID_701_Athena_Commando_M_BananaAgent', 'Agent Peely', 'Fortnite',
    'R$ 59,90', 59.90, 'BRL', 'RARIDADE ÉPICA', 'Épica',
    'Traje', 'traje', 'Agente',
    'Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.',
    'Traje Agent Peely, cosmético oficial que fez parte do Passe de Batalha do Capítulo 2: Temporada 2. O preço em reais é fictício e não representa uma oferta atual.',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_701_athena_commando_m_bananaagent.webp',
    'https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_701_athena_commando_m_bananaagent.webp'
  )
on conflict (id) do update set
  api_id = excluded.api_id,
  name = excluded.name,
  game = excluded.game,
  price = excluded.price,
  price_value = excluded.price_value,
  price_currency = excluded.price_currency,
  rarity = excluded.rarity,
  badge = excluded.badge,
  category = excluded.category,
  category_key = excluded.category_key,
  style = excluded.style,
  availability = excluded.availability,
  description = excluded.description,
  image = excluded.image,
  detail_image = excluded.detail_image,
  updated_at = now();
