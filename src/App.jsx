import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";
import { getClientId, getLocalFavorites, loadCloudFavorites, saveCloudFavorites, saveLocalFavorites } from "./services/favoritesStorage.js";
import { enterDemoCustomer, getDemoCustomer, leaveDemoCustomer, registerDemoCustomer } from "./services/demoCustomers.js";

const products = [
  // Trajes oficiais de Fortnite. As imagens são servidas pelo CDN de cosméticos FNLB.
  {
    id: "aura", apiId: "CID_397_Athena_Commando_F_TreasureHunterFashion", name: "Aura", game: "Fortnite", price: "R$ 29,90", priceValue: 29.9,
    rarity: "RARIDADE INCOMUM", badge: "Incomum", category: "Traje", categoryKey: "traje", style: "Aventureira", availability: "Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.",
    description: "Traje Aura, cosmético oficial de Fortnite. O valor exibido é fictício e serve somente para demonstrar a loja.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_397_athena_commando_f_treasurehunterfashion.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_397_athena_commando_f_treasurehunterfashion.webp"
  },
  {
    id: "brite-bomber", apiId: "CID_044_Athena_Commando_F_SciPop", name: "Brite Bomber", game: "Fortnite", price: "R$ 39,90", priceValue: 39.9,
    rarity: "RARIDADE RARA", badge: "Rara", category: "Traje", categoryKey: "traje", style: "Colorido", availability: "Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.",
    description: "Traje Brite Bomber, cosmético oficial de Fortnite. O valor exibido é fictício e serve somente para demonstrar a loja.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_044_athena_commando_f_scipop.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_044_athena_commando_f_scipop.webp"
  },
  {
    id: "fishstick", apiId: "CID_315_Athena_Commando_M_TeriyakiFish", name: "Fishstick", game: "Fortnite", price: "R$ 39,90", priceValue: 39.9,
    rarity: "RARIDADE RARA", badge: "Rara", category: "Traje", categoryKey: "traje", style: "Peixe", availability: "Consulte a loja do jogo; o catálogo não confirma disponibilidade atual.",
    description: "Traje Fishstick, cosmético oficial de Fortnite, integrante do conjunto Fish Food. O valor exibido é fictício e serve somente para demonstrar a loja.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_315_athena_commando_m_teriyakifish.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_315_athena_commando_m_teriyakifish.webp"
  },
  {
    id: "drift", apiId: "CID_161_Athena_Commando_M_Drift", name: "Drift", game: "Fortnite", price: "R$ 49,90", priceValue: 49.9,
    rarity: "RARIDADE LENDÁRIA", badge: "Lendária", category: "Traje", categoryKey: "traje", style: "Estágios evolutivos", availability: "Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.",
    description: "Traje Drift, cosmético oficial que fez parte do Passe de Batalha do Capítulo 1: Temporada 5. O valor exibido é fictício e não representa uma oferta atual.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_161_athena_commando_m_drift.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_161_athena_commando_m_drift.webp"
  },
  {
    id: "peely", apiId: "CID_349_Athena_Commando_M_Banana", name: "Peely", game: "Fortnite", price: "R$ 49,90", priceValue: 49.9,
    rarity: "RARIDADE ÉPICA", badge: "Épica", category: "Traje", categoryKey: "traje", style: "Banana", availability: "Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.",
    description: "Traje Peely, cosmético oficial que fez parte do Passe de Batalha do Capítulo 1: Temporada 8. O valor exibido é fictício e não representa uma oferta atual.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_349_athena_commando_m_banana.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_349_athena_commando_m_banana.webp"
  },
  {
    id: "midas", apiId: "CID_694_Athena_Commando_M_CatBurglar", name: "Midas", game: "Fortnite", price: "R$ 59,90", priceValue: 59.9,
    rarity: "RARIDADE LENDÁRIA", badge: "Lendária", category: "Traje", categoryKey: "traje", style: "Dourado", availability: "Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.",
    description: "Traje Midas, cosmético oficial que fez parte do Passe de Batalha do Capítulo 2: Temporada 2. O valor exibido é fictício e não representa uma oferta atual.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_694_athena_commando_m_catburglar.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_694_athena_commando_m_catburglar.webp"
  },
  {
    id: "agent-peely", apiId: "CID_701_Athena_Commando_M_BananaAgent", name: "Agent Peely", game: "Fortnite", price: "R$ 59,90", priceValue: 59.9,
    rarity: "RARIDADE ÉPICA", badge: "Épica", category: "Traje", categoryKey: "traje", style: "Agente", availability: "Traje de Passe de Batalha de temporada passada; não é uma oferta atual confirmada.",
    description: "Traje Agent Peely, cosmético oficial que fez parte do Passe de Batalha do Capítulo 2: Temporada 2. O valor exibido é fictício e não representa uma oferta atual.",
    image: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_701_athena_commando_m_bananaagent.webp",
    detailImage: "https://cdn.fnlb.net/cosmetics/media/icons/outfits/cid_701_athena_commando_m_bananaagent.webp"
  }
];

const CART_STORAGE_KEY = "lojaSkinsCarrinhoDemo";
const currencyFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function readDemoCart() {
  let serialized;
  try {
    serialized = localStorage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error("Não foi possível ler o carrinho salvo neste navegador.", error);
    return [];
  }
  if (!serialized) return [];

  let storedItems;
  try {
    storedItems = JSON.parse(serialized);
  } catch (error) {
    console.error("Os dados salvos do carrinho são inválidos.", error);
    return [];
  }
  if (!Array.isArray(storedItems)) return [];

  const items = new Map();
  for (const item of storedItems) {
    if (
      item &&
      products.some(product => product.id === item.productId) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    ) {
      items.set(item.productId, Math.min(99, (items.get(item.productId) || 0) + item.quantity));
    }
  }
  return [...items].map(([productId, quantity]) => ({ productId, quantity }));
}

function formatCurrency(cents) {
  return currencyFormatter.format(cents / 100);
}

// Carrega as artes em alta resolução publicadas para os cosméticos.
// A imagem original do catálogo continua como alternativa caso a API esteja indisponível.
function useCosmeticArtwork() {
  const [artwork, setArtwork] = useState({});

  useEffect(() => {
    let active = true;

    async function loadArtwork() {
      const results = await Promise.all(products.map(async product => {
        try {
          const response = await fetch(`https://prod.fn-api.cc/v1/cosmetics/br/${encodeURIComponent(product.apiId)}`);
          if (!response.ok) return [product.id, null];
          const payload = await response.json();
          const cosmetic = payload.data ?? payload;
          const images = cosmetic.images ?? {};
          const imageUrl = value => typeof value === "string" ? value : value?.url ?? value?.src ?? null;
          return [product.id, {
            render: imageUrl(images.render),
            featured: imageUrl(images.featured),
            icon: imageUrl(images.icon)
          }];
        } catch {
          return [product.id, null];
        }
      }));

      if (active) {
        setArtwork(Object.fromEntries(results.filter(([, value]) => value)));
      }
    }

    loadArtwork();
    return () => { active = false; };
  }, []);

  return artwork;
}

function ProductArtwork({ product, artwork, detail = false }) {
  const candidates = [...new Set((detail
    ? [artwork?.render, artwork?.featured, artwork?.icon, product.detailImage]
    : [artwork?.featured, artwork?.render, artwork?.icon, product.image]
  ).filter(Boolean))];
  const [sourceIndex, setSourceIndex] = useState(0);

  useEffect(() => { setSourceIndex(0); }, [product.id, candidates.join("|")]);

  return (
    <img
      src={candidates[Math.min(sourceIndex, candidates.length - 1)]}
      alt={`Imagem do traje ${product.name} de Fortnite`}
      loading={detail ? "eager" : "lazy"}
      onError={() => setSourceIndex(index => Math.min(index + 1, candidates.length - 1))}
    />
  );
}

function PageTitle({ title }) {
  useEffect(() => { document.title = title; }, [title]);
  return null;
}

function Header({ customer, cartCount }) {
  const [open, setOpen] = useState(false);
  const links = [["/","Início"],["/catalogo","Catálogo"],["/carrinho","Carrinho"],["/seguranca","Segurança"],["/sobre","Sobre"],["/suporte","Suporte"],["/entrar",customer ? "Minha conta" : "Entrar"],["/cadastrar","Cadastrar"]];
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Loja de Skins - página inicial" onClick={() => setOpen(false)}><strong>LOJA DE SKINS</strong></Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-principal" onClick={() => setOpen(value => !value)}>
        <span></span><span></span><span></span>
      </button>
      <nav id="menu-principal" className={open ? "is-open" : ""} aria-label="Navegação principal">
        <ul>{links.map(([to,label]) => <li key={to}><NavLink to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}{to === "/carrinho" && cartCount > 0 && <span className="cart-count" aria-label={`${cartCount} ${cartCount === 1 ? "item" : "itens"} no carrinho`}>{cartCount}</span>}</NavLink></li>)}</ul>
      </nav>
      <p className="header-action"><Link className="button" to="/catalogo">Explorar skins</Link></p>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <p><strong>Loja de Skins</strong></p>
            <p>Seu estilo dentro do jogo.</p>
          </div>
          <nav className="footer-nav" aria-label="Links do rodapé">
            <h2>Navegue</h2>
            <ul>
              <li><Link to="/">Início</Link></li><li><Link to="/catalogo">Catálogo</Link></li><li><Link to="/carrinho">Carrinho</Link></li><li><Link to="/seguranca">Segurança</Link></li><li><Link to="/sobre">Sobre</Link></li><li><Link to="/suporte">Suporte</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p><small>&copy; 2026 Loja de Skins. Projeto acadêmico.</small></p>
        </div>
      </div>
    </footer>
  );
}

function Home({ artwork, onAddToCart }) {
  return <><PageTitle title="Loja de Skins | Marketplace Gamer" /><main>
    <section id="inicio" className="hero">
      <p className="eyebrow">SEU INVENTÁRIO, SEU ESTILO</p>
      <h1>Encontre a skin que combina com você.</h1>
      <p>Explore itens de jogos, descubra novos visuais e encontre sua próxima skin favorita em um só lugar.</p>
      <div className="button-row"><Link className="button" to="/catalogo">Ver catálogo</Link><Link className="button secondary" to="/seguranca">Como funciona</Link></div>
      <figure className="hero-image"><img src="/img/hero.svg" alt="Ilustração da Loja de Skins em tons roxos e verde neon" /><figcaption>Conheça o universo Loja de Skins.</figcaption></figure>
    </section>
    <section id="catalogo"><h2>Skins em destaque</h2><p>Confira alguns trajes oficiais de Fortnite no catálogo.</p>
      <ul className="product-grid">{products.map(product => <li key={product.id}><article><figure className="cosmetic-card-visual"><ProductArtwork product={product} artwork={artwork[product.id]} /><figcaption>{product.badge}</figcaption></figure><div className="card-content"><h3>{product.name}</h3><p>Jogo: {product.game}</p><p>Categoria: {product.category}</p><p className="price">{product.price}</p><div className="card-actions"><Link className="button secondary" to={`/produto/${product.id}`}>Ver item</Link><button className="button" type="button" onClick={() => onAddToCart(product.id)}>Adicionar ao carrinho</button></div></div></article></li>)}</ul>
    </section>
    <section id="categorias"><h2>Explore por categoria</h2><p>Encontre o tipo de item que procura.</p><ul><li><Link to="/catalogo">Trajes de personagens</Link></li><li><Link to="/catalogo">Raridades</Link></li><li><Link to="/catalogo">Conjuntos do Fortnite</Link></li></ul></section>
    <section id="seguranca"><h2>Compre com mais confiança</h2><p>A proposta é reunir itens em um só lugar, com informações claras para ajudar na escolha.</p><ul><li><strong>Transparência:</strong> detalhes e preços visíveis.</li><li><strong>Visualização:</strong> imagens e prévias dos itens.</li><li><strong>Acessibilidade:</strong> conteúdo organizado e textos alternativos.</li></ul><p className="note">O carrinho permite simular uma compra. Nenhum pagamento ou entrega real é realizado.</p></section>
  </main></>;
}

function Catalog({ artwork, onAddToCart }) {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("todas");
  const [sort,setSort] = useState("padrao");
  const [clientId] = useState(() => getClientId());
  const [favorites,setFavorites] = useState(() => getLocalFavorites().filter(name => products.some(item => item.name === name)));
  const [storageReady,setStorageReady] = useState(false);
  const [syncStatus,setSyncStatus] = useState("Carregando favoritos...");

  // Primeiro recupera a cópia persistida no servidor. Se a API estiver indisponível,
  // mantém os favoritos locais para que a página continue funcionando.
  useEffect(() => {
    let active = true;
    loadCloudFavorites(clientId)
      .then(remoteFavorites => {
        if (!active) return;
        if (Array.isArray(remoteFavorites)) {
          setFavorites(remoteFavorites.filter(name => products.some(item => item.name === name)));
        }
        setSyncStatus("Favoritos carregados");
        setStorageReady(true);
      })
      .catch(() => {
        if (!active) return;
        setSyncStatus("Banco indisponível — usando cópia local");
        setStorageReady(true);
      });
    return () => { active = false; };
  }, [clientId]);

  // Mantém uma cópia local de segurança e envia as alterações para o banco remoto.
  useEffect(() => {
    if (!storageReady) return;
    saveLocalFavorites(favorites);
    setSyncStatus("Salvando favoritos...");
    saveCloudFavorites(clientId, favorites)
      .then(() => setSyncStatus("Favoritos salvos no banco de dados"))
      .catch(() => setSyncStatus("Não foi possível sincronizar — cópia local mantida"));
  }, [clientId, favorites, storageReady]);
  const filtered = useMemo(() => {
    const found = products.filter(product => (product.name + " " + product.game).toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR")) && (category === "todas" || product.categoryKey === category));
    if (sort === "menor") return [...found].sort((a,b) => a.priceValue-b.priceValue);
    if (sort === "maior") return [...found].sort((a,b) => b.priceValue-a.priceValue);
    if (sort === "nome") return [...found].sort((a,b) => a.name.localeCompare(b.name,"pt-BR"));
    return found;
  }, [query,category,sort]);
  const toggleFavorite = name => setFavorites(items => items.includes(name) ? items.filter(item => item !== name) : [...items,name]);
  return <><PageTitle title="Catálogo | Loja de Skins" /><main>
    <section className="page-intro"><p className="eyebrow">INVENTÁRIO</p><h1>Catálogo de skins</h1><p>Explore nossos exemplos de itens e encontre seu estilo.</p></section>
    <section className="catalog-tools" aria-label="Ferramentas do catálogo">
      <div className="tool-field"><label htmlFor="pesquisa">Pesquisar skin</label><input id="pesquisa" type="search" placeholder="Digite o nome da skin ou do jogo..." value={query} onChange={event => setQuery(event.target.value)} /></div>
      <div className="tool-field"><label htmlFor="filtroCategoria">Categoria</label><select id="filtroCategoria" value={category} onChange={event => setCategory(event.target.value)}><option value="todas">Todas as categorias</option><option value="traje">Traje</option></select></div>
      <div className="tool-field"><label htmlFor="ordenacao">Ordenar por</label><select id="ordenacao" value={sort} onChange={event => setSort(event.target.value)}><option value="padrao">Padrão</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option></select></div>
      <div className="catalog-summary">
        <p className="catalog-counter" aria-live="polite">{filtered.length} {filtered.length === 1 ? "skin encontrada" : "skins encontradas"}</p>
        <p className="catalog-counter" aria-live="polite">{favorites.length} {favorites.length === 1 ? "favorito" : "favoritos"}</p>
        <p className="sync-status" aria-live="polite">{syncStatus}</p>
      </div>
    </section>
    <section className="product-grid" aria-label="Lista de skins">{filtered.map(product => {
      const favorite = favorites.includes(product.name);
      return <article className="skin-card" key={product.id}><figure className="cosmetic-card-visual"><ProductArtwork product={product} artwork={artwork[product.id]} /><figcaption>{product.badge}</figcaption></figure><h3>{product.name}</h3><p>Jogo: {product.game}</p><p>Categoria: {product.category}</p><p className="price">{product.price}</p><div className="button-row"><Link className="button secondary" to={`/produto/${product.id}`}>Ver detalhes</Link><button className="favorite-button" type="button" aria-pressed={favorite} aria-label={`${favorite ? "Remover" : "Adicionar"} ${product.name} ${favorite ? "dos" : "dos"} favoritos`} onClick={() => toggleFavorite(product.name)}>{favorite ? "♥ Favoritado" : "♡ Favoritar"}</button></div><button className="button add-to-cart-button" type="button" onClick={() => onAddToCart(product.id)}>Adicionar ao carrinho</button></article>;
    })}</section>
    {filtered.length === 0 && <p className="empty-message">Nenhuma skin encontrada. Tente mudar a pesquisa ou o filtro.</p>}
    <p className="note">Os preços em reais e o carrinho são apenas demonstrativos. O catálogo não vende itens oficiais de Fortnite e não processa pagamentos.</p>
  </main></>;
}

function Product({ artwork, onAddToCart }) {
  const { id } = useParams();
  const product = products.find(item => item.id === id) || products[0];
  return <><PageTitle title={`${product.name} | Loja de Skins`} /><main>
    <section className="page-intro"><p className="eyebrow">DETALHES DO ITEM</p><h1>{product.name}</h1><p>Confira as informações deste cosmético oficial de Fortnite.</p></section>
    <section className="two-column product-detail-layout"><figure className="product-detail-visual"><ProductArtwork product={product} artwork={artwork[product.id]} detail /><figcaption>Render completo do traje {product.name}, quando disponibilizado pela API de cosméticos.</figcaption></figure><div className="panel"><p className="eyebrow">{product.rarity}</p><h2>{product.name}</h2><p className="price">{product.price}</p><p>{product.description}</p><ul className="feature-list"><li><strong>Jogo:</strong> {product.game}</li><li><strong>Categoria:</strong> {product.category}</li><li><strong>Estilo:</strong> {product.style}</li><li><strong>Disponibilidade:</strong> {product.availability}</li></ul><button className="button product-add-button" type="button" onClick={() => onAddToCart(product.id)}>Adicionar ao carrinho</button><div className="button-row"><Link className="button secondary" to="/catalogo">Voltar ao catálogo</Link><Link className="button secondary" to="/seguranca">Segurança</Link></div><p className="note">Finalização demonstrativa: nenhum pagamento, pedido real ou entrega será realizado.</p></div></section>
  </main></>;
}

function Cart({ cart, artwork, onRemove, onQuantityChange, onCheckout }) {
  const [confirmation, setConfirmation] = useState(false);
  const items = cart.map(item => ({
    ...item,
    product: products.find(product => product.id === item.productId)
  })).filter(item => item.product);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const totalCents = items.reduce((total, item) => total + Math.round(item.product.priceValue * 100) * item.quantity, 0);

  function finishDemoCheckout() {
    onCheckout();
    setConfirmation(true);
  }

  return <><PageTitle title="Carrinho | Loja de Skins" /><main>
    <section className="page-intro"><p className="eyebrow">SEU PEDIDO</p><h1>Carrinho</h1><p>Revise os itens e ajuste as quantidades antes de finalizar a simulação.</p></section>
    {confirmation && <p className="cart-confirmation" role="status">Simulação concluída. Nenhum pagamento foi processado.</p>}
    {items.length === 0
      ? <section className="panel cart-empty-state"><h2>Seu carrinho está vazio</h2><p>Adicione uma skin do catálogo para começar.</p><Link className="button" to="/catalogo">Explorar catálogo</Link></section>
      : <section className="cart-layout" aria-label="Itens no carrinho">
          <ul className="cart-list">{items.map(({ product, quantity }) => {
            const lineTotalCents = Math.round(product.priceValue * 100) * quantity;
            return <li className="cart-item" key={product.id}>
              <figure className="cart-item-visual"><ProductArtwork product={product} artwork={artwork[product.id]} /><figcaption>{product.badge}</figcaption></figure>
              <div className="cart-item-details"><h2>{product.name}</h2><p>{product.price} <span>por unidade</span></p><div className="cart-quantity" aria-label={`Quantidade de ${product.name}`}><button type="button" aria-label={`Diminuir quantidade de ${product.name}`} disabled={quantity <= 1} onClick={() => onQuantityChange(product.id, quantity - 1)}>−</button><output>{quantity}</output><button type="button" aria-label={`Aumentar quantidade de ${product.name}`} disabled={quantity >= 99} onClick={() => onQuantityChange(product.id, quantity + 1)}>+</button></div></div>
              <div className="cart-item-total"><strong>{formatCurrency(lineTotalCents)}</strong><button className="cart-remove-button" type="button" onClick={() => onRemove(product.id)}>Remover</button></div>
            </li>;
          })}</ul>
          <aside className="panel cart-summary"><h2>Resumo</h2><p><span>Itens</span><strong>{itemCount}</strong></p><p className="cart-total"><span>Total demonstrativo</span><strong>{formatCurrency(totalCents)}</strong></p><p className="note">Valores fictícios. Esta finalização não cobra, não cria um pedido real e não entrega itens.</p><button className="button" type="button" onClick={finishDemoCheckout}>Finalizar compra simulada</button></aside>
        </section>}
  </main></>;
}

function About() {
  return <><PageTitle title="Sobre o projeto | Loja de Skins" /><main><section className="page-intro"><p className="eyebrow">SOBRE O PROJETO</p><h1>Um espaço para explorar estilos gamer.</h1><p>A Loja de Skins é um protótipo de marketplace criado para apresentar itens virtuais em uma interface organizada.</p></section><section className="two-column"><div className="panel"><h2>Objetivo</h2><p>Demonstrar como um catálogo digital pode apresentar itens, categorias e detalhes de forma clara.</p><h3>Público-alvo</h3><p>Jogadores casuais e fãs de eSports interessados em personalizar sua experiência nos jogos.</p></div><div className="panel"><h2>Identidade visual</h2><p><strong>Roxo:</strong> destaca a identidade do projeto.</p><p><strong>Verde neon:</strong> destaca ações importantes.</p><p><strong>Fundo escuro:</strong> reforça a estética gamer.</p><p className="note">Projeto acadêmico com catálogo demonstrativo de cosméticos oficiais.</p></div></section><section><h2>Conheça as páginas</h2><ul className="feature-list"><li><strong>Início:</strong> apresentação do projeto.</li><li><strong>Catálogo:</strong> lista de skins.</li><li><strong>Produto:</strong> detalhes de um item.</li><li><strong>Segurança:</strong> transparência e acessibilidade.</li><li><strong>Suporte:</strong> orientações e dúvidas frequentes.</li></ul><p><Link className="button" to="/catalogo">Acessar catálogo</Link></p></section></main></>;
}

function Security() {
  return <><PageTitle title="Segurança | Loja de Skins" /><main><section className="page-intro"><p className="eyebrow">TRANSPARÊNCIA E CONFIANÇA</p><h1>Mais clareza em cada escolha.</h1><p>Conheça as propostas de segurança e acessibilidade do projeto.</p></section><section className="product-grid"><article className="panel"><h2>Informações claras</h2><p>Os preços em reais são fictícios e estão identificados como demonstrativos; não há venda de itens oficiais.</p></article><article className="panel"><h2>Prévia dos itens</h2><p>As imagens dos trajes são carregadas de um CDN de cosméticos de Fortnite.</p></article><article className="panel"><h2>Acessibilidade</h2><p>O site utiliza títulos organizados, textos alternativos e foco visível no teclado.</p></article></section><section><h2>Boas práticas do protótipo</h2><ul className="feature-list"><li>Layout adaptável a diferentes telas.</li><li>Contraste entre texto e fundo.</li><li>Imagens com descrições alternativas.</li><li>Links com foco visível pelo teclado.</li><li>Informações claras sobre o projeto.</li></ul><p className="note">Esta página apresenta as propostas do projeto acadêmico. Não representa uma garantia de segurança de uma loja real.</p></section></main></>;
}

function Support() {
  const faqs = [
    ["Como acessar o catálogo de skins?", ["Abra a página Início.","Clique em Ver catálogo ou em Explorar skins.","Confira os trajes de Fortnite disponíveis no catálogo."]],
    ["Como visualizar os detalhes de uma skin?", ["Abra a página Catálogo.","Escolha um dos produtos apresentados.","Clique em Ver detalhes.","Confira as informações disponíveis sobre o cosmético."]],
    ["Como simular uma compra?", ["Clique em Adicionar ao carrinho em um produto.","Abra Carrinho no menu para revisar itens e quantidades.","Clique em Finalizar compra simulada. Nenhum pagamento ou entrega real acontece."]],
    ["Como voltar do produto para o catálogo?", ["Na página do produto, localize os botões abaixo das informações.","Clique em Voltar ao catálogo.","Você retornará à lista de skins."]],
    ["Como cadastrar uma conta demonstrativa?", ["Clique em Cadastrar no menu.","Informe seu nome e e-mail.","O perfil ficará salvo somente neste navegador."]],
    ["Onde encontro as informações de segurança?", ["Abra o menu de navegação.","Clique em Segurança ou, na página inicial, em Como funciona.","Leia as informações sobre transparência, acessibilidade e funcionamento do protótipo."]],
    ["Como conhecer o objetivo do projeto?", ["Abra o menu de navegação.","Clique em Sobre.","Consulte o objetivo, o público-alvo e a identidade visual da Loja de Skins."]],
    ["Como acessar esta página de suporte?", ["Localize o menu de navegação no topo de qualquer página.","Clique em Suporte.","Escolha uma das perguntas para abrir sua orientação."]]
  ];
  return <>
    <PageTitle title="Suporte | Loja de Skins" />
    <main className="support-main">
      <section className="page-intro support-intro">
        <p className="eyebrow">CENTRAL DE AJUDA</p>
        <h1>Como podemos ajudar?</h1>
        <p>Encontre orientações rápidas para navegar pelo protótipo da Loja de Skins.</p>
        <p className="support-hint">Selecione uma pergunta para abrir o passo a passo.</p>
      </section>
      <section className="support-section" aria-labelledby="support-title">
        <div className="support-heading">
          <div><p className="eyebrow">PASSO A PASSO</p><h2 id="support-title">Dúvidas frequentes</h2></div>
          <span className="support-count">8 orientações</span>
        </div>
        <div className="support-list">
          {faqs.map(([question, steps], index) => (
            <details className="faq-item" key={question}>
              <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{question}</span></summary>
              <div className="faq-answer"><ol>{steps.map(step => <li key={step}><strong>{step}</strong></li>)}</ol></div>
            </details>
          ))}
        </div>
      </section>
      <section className="support-notice">
        <div className="support-notice-icon" aria-hidden="true">i</div>
        <div>
          <h2>Sobre este protótipo</h2>
          <p>A Loja de Skins é um projeto acadêmico demonstrativo. Preços e carrinho são fictícios; não há compras nem pagamentos reais. As contas de demonstração não autenticam clientes.</p>
        </div>
      </section>
    </main>
  </>;
}

function CustomerAccount({ customer, onEnter, onLeave }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    try {
      onEnter(email);
      setError("");
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return <><PageTitle title="Conta demonstrativa | Loja de Skins" /><main>
    <section className="page-intro"><p className="eyebrow">ÁREA DO CLIENTE</p><h1>{customer ? "Minha conta" : "Entrar"}</h1><p>Acesso demonstrativo para navegar como cliente da loja.</p></section>
    {customer
      ? <section className="panel demo-account-panel"><h2>Olá, {customer.name}!</h2><p><strong>E-mail:</strong> {customer.email}</p><p className="note">Esta conta é apenas demonstrativa. O perfil fica salvo neste navegador e não é uma conta autenticada.</p><div className="demo-account-actions"><button className="button secondary" type="button" onClick={onLeave}>Sair</button><Link className="button" to="/cadastrar">Cadastrar outra conta</Link></div></section>
      : <form className="panel demo-account-form" onSubmit={handleSubmit}>
          <div className="tool-field"><label htmlFor="customer-email">E-mail cadastrado</label><input id="customer-email" name="email" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></div>
          {error && <p className="demo-account-error" role="alert">{error}</p>}
          <button className="button" type="submit">Entrar</button>
          <p className="demo-account-switch">Não tem cadastro? <Link to="/cadastrar">Cadastrar</Link></p>
          <p className="note">Acesso demonstrativo sem senha ou verificação de e-mail. Não use para compras reais.</p>
        </form>}
  </main></>;
}

function CustomerRegistration({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    try {
      const customer = onRegister(name, email);
      setSuccess(`Cadastro demonstrativo criado para ${customer.name}.`);
      setError("");
      setName("");
      setEmail("");
    } catch (submitError) {
      setError(submitError.message);
      setSuccess("");
    }
  }

  return <><PageTitle title="Cadastrar | Loja de Skins" /><main>
    <section className="page-intro"><p className="eyebrow">NOVO CLIENTE</p><h1>Cadastrar</h1><p>Crie um perfil demonstrativo para navegar pela loja.</p></section>
    <form className="panel demo-account-form" onSubmit={handleSubmit}>
      <div className="tool-field"><label htmlFor="customer-name">Nome</label><input id="customer-name" name="name" autoComplete="name" required value={name} onChange={event => setName(event.target.value)} /></div>
      <div className="tool-field"><label htmlFor="customer-email">E-mail</label><input id="customer-email" name="email" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></div>
      {error && <p className="demo-account-error" role="alert">{error}</p>}
      {success && <p className="demo-account-success" role="status">{success}</p>}
      <button className="button" type="submit">Cadastrar</button>
      <p className="demo-account-switch">Já tem cadastro? <Link to="/entrar">Entrar</Link></p>
      <p className="note">Este cadastro não é autenticado. Nome e e-mail ficam apenas neste navegador; não há senha nem compras reais.</p>
    </form>
  </main></>;
}

export default function App() {
  const artwork = useCosmeticArtwork();
  const [customer, setCustomer] = useState(() => getDemoCustomer());
  const [cart, setCart] = useState(readDemoCart);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Não foi possível salvar o carrinho neste navegador.", error);
    }
  }, [cart]);

  const addToCart = productId => {
    setCart(items => {
      const currentItem = items.find(item => item.productId === productId);
      if (!currentItem) return [...items, { productId, quantity: 1 }];
      return items.map(item => item.productId === productId
        ? { ...item, quantity: Math.min(99, item.quantity + 1) }
        : item);
    });
  };
  const removeFromCart = productId => setCart(items => items.filter(item => item.productId !== productId));
  const changeCartQuantity = (productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    setCart(items => items.map(item => item.productId === productId ? { ...item, quantity } : item));
  };
  const handleEnter = email => setCustomer(enterDemoCustomer(email));
  const handleRegister = (name, email) => {
    const newCustomer = registerDemoCustomer(name, email);
    setCustomer(newCustomer);
    return newCustomer;
  };
  const handleLeave = () => {
    leaveDemoCustomer();
    setCustomer(null);
  };
  return <><Header customer={customer} cartCount={cartCount} /><Routes><Route path="/" element={<Home artwork={artwork} onAddToCart={addToCart} />} /><Route path="/catalogo" element={<Catalog artwork={artwork} onAddToCart={addToCart} />} /><Route path="/produto/:id" element={<Product artwork={artwork} onAddToCart={addToCart} />} /><Route path="/carrinho" element={<Cart cart={cart} artwork={artwork} onRemove={removeFromCart} onQuantityChange={changeCartQuantity} onCheckout={() => setCart([])} />} /><Route path="/entrar" element={<CustomerAccount customer={customer} onEnter={handleEnter} onLeave={handleLeave} />} /><Route path="/cadastrar" element={<CustomerRegistration onRegister={handleRegister} />} /><Route path="/sobre" element={<About />} /><Route path="/seguranca" element={<Security />} /><Route path="/suporte" element={<Support />} /><Route path="*" element={<Home artwork={artwork} onAddToCart={addToCart} />} /></Routes><Footer /></>;
}
