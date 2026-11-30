import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";

const products = [
  { id:"phantom-violeta", name:"Phantom Violeta", price:"R$ 49,90", priceValue:49.9, rarity:"RARIDADE RARA", badge:"Rara", category:"Rifle", categoryKey:"rifle", style:"Violeta", description:"Uma skin fictícia com visual violeta, criada para demonstrar a página de detalhes do produto.", image:"/img/phantom-violeta.svg", detailImage:"/img/phantom-violeta.svg" },
  { id:"lamina-neon", name:"Lâmina Neon", price:"R$ 79,90", priceValue:79.9, rarity:"RARIDADE ÉPICA", badge:"Épica", category:"Faca", categoryKey:"faca", style:"Neon", description:"Uma skin fictícia de lâmina com detalhes em verde neon, criada para demonstrar os detalhes do item.", image:"/img/lamina-neon.svg", detailImage:"/img/lamina-neon.svg" },
  { id:"fantasma-artico", name:"Fantasma Ártico", price:"R$ 34,90", priceValue:34.9, rarity:"RARIDADE ESPECIAL", badge:"Especial", category:"Equipamento", categoryKey:"equipamento", style:"Ártico", description:"Um item fictício com visual inspirado em tons frios, criado para demonstrar os detalhes do catálogo.", image:"/img/fantasma-artico.svg", detailImage:"/img/fantasma-artico.svg" }
];

function PageTitle({ title }) {
  useEffect(() => { document.title = title; }, [title]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["/","Início"],["/catalogo","Catálogo"],["/seguranca","Segurança"],["/sobre","Sobre"],["/suporte","Suporte"]];
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Loja de Skins - página inicial" onClick={() => setOpen(false)}><strong>LOJA DE SKINS</strong></Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-principal" onClick={() => setOpen(value => !value)}>
        <span></span><span></span><span></span>
      </button>
      <nav id="menu-principal" className={open ? "is-open" : ""} aria-label="Navegação principal">
        <ul>{links.map(([to,label]) => <li key={to}><NavLink to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink></li>)}</ul>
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
              <li><Link to="/">Início</Link></li><li><Link to="/catalogo">Catálogo</Link></li><li><Link to="/seguranca">Segurança</Link></li><li><Link to="/sobre">Sobre</Link></li><li><Link to="/suporte">Suporte</Link></li>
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

function Home() {
  return <><PageTitle title="Loja de Skins | Marketplace Gamer" /><main>
    <section id="inicio" className="hero">
      <p className="eyebrow">SEU INVENTÁRIO, SEU ESTILO</p>
      <h1>Encontre a skin que combina com você.</h1>
      <p>Explore itens de jogos, descubra novos visuais e encontre sua próxima skin favorita em um só lugar.</p>
      <div className="button-row"><Link className="button" to="/catalogo">Ver catálogo</Link><Link className="button secondary" to="/seguranca">Como funciona</Link></div>
      <figure className="hero-image"><img src="/img/hero.svg" alt="Ilustração da Loja de Skins em tons roxos e verde neon" /><figcaption>Conheça o universo Loja de Skins.</figcaption></figure>
    </section>
    <section id="catalogo"><h2>Skins em destaque</h2><p>Confira alguns exemplos de itens do catálogo.</p>
      <ul className="product-grid">{products.map(product => <li key={product.id}><article><figure><img src={product.image} alt={`Skin ilustrativa ${product.name}`} /><figcaption>{product.badge}</figcaption></figure><div className="card-content"><h3>{product.name}</h3><p>Categoria: {product.category}</p><p className="price">{product.price}</p><Link className="button" to={`/produto/${product.id}`}>Ver item</Link></div></article></li>)}</ul>
    </section>
    <section id="categorias"><h2>Explore por categoria</h2><p>Encontre o tipo de item que procura.</p><ul><li><Link to="/catalogo">Facas e lâminas</Link></li><li><Link to="/catalogo">Rifles e armas</Link></li><li><Link to="/catalogo">Personagens</Link></li><li><Link to="/catalogo">Acessórios</Link></li></ul></section>
    <section id="seguranca"><h2>Compre com mais confiança</h2><p>A proposta é reunir itens em um só lugar, com informações claras para ajudar na escolha.</p><ul><li><strong>Transparência:</strong> detalhes e preços visíveis.</li><li><strong>Visualização:</strong> imagens e prévias dos itens.</li><li><strong>Acessibilidade:</strong> conteúdo organizado e textos alternativos.</li></ul><p className="note">Este é um protótipo acadêmico. Não há compras reais disponíveis.</p></section>
  </main></>;
}

function Catalog() {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("todas");
  const [sort,setSort] = useState("padrao");
  const [favorites,setFavorites] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("lojaSkinsFavoritos") || "[]"); return Array.isArray(saved) ? saved.filter(name => products.some(item => item.name === name)) : []; } catch { return []; }
  });
  useEffect(() => { localStorage.setItem("lojaSkinsFavoritos", JSON.stringify(favorites)); }, [favorites]);
  const filtered = useMemo(() => {
    const found = products.filter(product => product.name.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR")) && (category === "todas" || product.categoryKey === category));
    if (sort === "menor") return [...found].sort((a,b) => a.priceValue-b.priceValue);
    if (sort === "maior") return [...found].sort((a,b) => b.priceValue-a.priceValue);
    if (sort === "nome") return [...found].sort((a,b) => a.name.localeCompare(b.name,"pt-BR"));
    return found;
  }, [query,category,sort]);
  const toggleFavorite = name => setFavorites(items => items.includes(name) ? items.filter(item => item !== name) : [...items,name]);
  return <><PageTitle title="Catálogo | Loja de Skins" /><main>
    <section className="page-intro"><p className="eyebrow">INVENTÁRIO</p><h1>Catálogo de skins</h1><p>Explore nossos exemplos de itens e encontre seu estilo.</p></section>
    <section className="catalog-tools" aria-label="Ferramentas do catálogo">
      <div className="tool-field"><label htmlFor="pesquisa">Pesquisar skin</label><input id="pesquisa" type="search" placeholder="Digite o nome da skin..." value={query} onChange={event => setQuery(event.target.value)} /></div>
      <div className="tool-field"><label htmlFor="filtroCategoria">Categoria</label><select id="filtroCategoria" value={category} onChange={event => setCategory(event.target.value)}><option value="todas">Todas as categorias</option><option value="rifle">Rifle</option><option value="faca">Faca</option><option value="equipamento">Equipamento</option></select></div>
      <div className="tool-field"><label htmlFor="ordenacao">Ordenar por</label><select id="ordenacao" value={sort} onChange={event => setSort(event.target.value)}><option value="padrao">Padrão</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option></select></div>
      <div className="catalog-summary">
        <p className="catalog-counter" aria-live="polite">{filtered.length} {filtered.length === 1 ? "skin encontrada" : "skins encontradas"}</p>
        <p className="catalog-counter" aria-live="polite">{favorites.length} {favorites.length === 1 ? "favorito" : "favoritos"}</p>
      </div>
    </section>
    <section className="product-grid" aria-label="Lista de skins">{filtered.map(product => {
      const favorite = favorites.includes(product.name);
      return <article className="skin-card" key={product.id}><figure><img src={product.image} alt={`Skin ${product.name}`} /><figcaption>{product.badge}</figcaption></figure><h3>{product.name}</h3><p>Categoria: {product.category}</p><p className="price">{product.price}</p><div className="button-row"><Link className="button" to={`/produto/${product.id}`}>Ver detalhes</Link><button className="favorite-button" type="button" aria-pressed={favorite} aria-label={`${favorite ? "Remover" : "Adicionar"} ${product.name} ${favorite ? "dos" : "dos"} favoritos`} onClick={() => toggleFavorite(product.name)}>{favorite ? "♥ Favoritado" : "♡ Favoritar"}</button></div></article>;
    })}</section>
    {filtered.length === 0 && <p className="empty-message">Nenhuma skin encontrada. Tente mudar a pesquisa ou o filtro.</p>}
    <p className="note">Todos os produtos e preços são ilustrativos.</p>
  </main></>;
}

function Product() {
  const { id } = useParams();
  const product = products.find(item => item.id === id) || products[0];
  return <><PageTitle title={`${product.name} | Loja de Skins`} /><main>
    <section className="page-intro"><p className="eyebrow">DETALHES DO ITEM</p><h1>{product.name}</h1><p>Confira as informações deste item demonstrativo.</p></section>
    <section className="two-column"><figure><img src={product.detailImage} alt={`Imagem ilustrativa da skin ${product.name}`} /><figcaption>Imagem demonstrativa de {product.name}.</figcaption></figure><div className="panel"><p className="eyebrow">{product.rarity}</p><h2>{product.name}</h2><p className="price">{product.price}</p><p>{product.description}</p><ul className="feature-list"><li><strong>Categoria:</strong> {product.category}</li><li><strong>Estilo:</strong> {product.style}</li><li><strong>Disponibilidade:</strong> Item demonstrativo</li></ul><div className="button-row"><Link className="button" to="/catalogo">Voltar ao catálogo</Link><Link className="button secondary" to="/seguranca">Segurança</Link></div><p className="note">Este protótipo não realiza compras reais.</p></div></section>
  </main></>;
}

function About() {
  return <><PageTitle title="Sobre o projeto | Loja de Skins" /><main><section className="page-intro"><p className="eyebrow">SOBRE O PROJETO</p><h1>Um espaço para explorar estilos gamer.</h1><p>A Loja de Skins é um protótipo de marketplace criado para apresentar itens virtuais em uma interface organizada.</p></section><section className="two-column"><div className="panel"><h2>Objetivo</h2><p>Demonstrar como um catálogo digital pode apresentar itens, categorias e detalhes de forma clara.</p><h3>Público-alvo</h3><p>Jogadores casuais e fãs de eSports interessados em personalizar sua experiência nos jogos.</p></div><div className="panel"><h2>Identidade visual</h2><p><strong>Roxo:</strong> destaca a identidade do projeto.</p><p><strong>Verde neon:</strong> destaca ações importantes.</p><p><strong>Fundo escuro:</strong> reforça a estética gamer.</p><p className="note">Projeto acadêmico com itens e preços fictícios.</p></div></section><section><h2>Conheça as páginas</h2><ul className="feature-list"><li><strong>Início:</strong> apresentação do projeto.</li><li><strong>Catálogo:</strong> lista de skins.</li><li><strong>Produto:</strong> detalhes de um item.</li><li><strong>Segurança:</strong> transparência e acessibilidade.</li><li><strong>Suporte:</strong> orientações e dúvidas frequentes.</li></ul><p><Link className="button" to="/catalogo">Acessar catálogo</Link></p></section></main></>;
}

function Security() {
  return <><PageTitle title="Segurança | Loja de Skins" /><main><section className="page-intro"><p className="eyebrow">TRANSPARÊNCIA E CONFIANÇA</p><h1>Mais clareza em cada escolha.</h1><p>Conheça as propostas de segurança e acessibilidade do projeto.</p></section><section className="product-grid"><article className="panel"><h2>Informações claras</h2><p>Os detalhes e preços ilustrativos ficam visíveis para facilitar a comparação.</p></article><article className="panel"><h2>Prévia dos itens</h2><p>As imagens ajudam a conhecer a aparência dos itens apresentados.</p></article><article className="panel"><h2>Acessibilidade</h2><p>O site utiliza títulos organizados, textos alternativos e foco visível no teclado.</p></article></section><section><h2>Boas práticas do protótipo</h2><ul className="feature-list"><li>Layout adaptável a diferentes telas.</li><li>Contraste entre texto e fundo.</li><li>Imagens com descrições alternativas.</li><li>Links com foco visível pelo teclado.</li><li>Informações claras sobre o projeto.</li></ul><p className="note">Esta página apresenta as propostas do projeto acadêmico. Não representa uma garantia de segurança de uma loja real.</p></section></main></>;
}

function Support() {
  const faqs = [
    ["Como acessar o catálogo de skins?", ["Abra a página Início.","Clique em Ver catálogo ou em Explorar skins.","Confira os itens demonstrativos disponíveis."]],
    ["Como visualizar os detalhes de uma skin?", ["Abra a página Catálogo.","Escolha um dos produtos apresentados.","Clique em Ver detalhes.","Confira as informações disponíveis sobre o item demonstrativo."]],
    ["Como voltar do produto para o catálogo?", ["Na página do produto, localize os botões abaixo das informações.","Clique em Voltar ao catálogo.","Você retornará à lista de skins."]],
    ["Onde encontro as informações de segurança?", ["Abra o menu de navegação.","Clique em Segurança ou, na página inicial, em Como funciona.","Leia as informações sobre transparência, acessibilidade e funcionamento do protótipo."]],
    ["Como conhecer o objetivo do projeto?", ["Abra o menu de navegação.","Clique em Sobre.","Consulte o objetivo, o público-alvo e a identidade visual da Loja de Skins."]],
    ["Como acessar esta página de suporte?", ["Localize o menu de navegação no topo de qualquer página.","Clique em Suporte.","Escolha uma das perguntas para abrir sua orientação."]]
  ];
  return <><PageTitle title="Suporte | Loja de Skins" /><main className="support-main"><section className="page-intro support-intro"><p className="eyebrow">CENTRAL DE AJUDA</p><h1>Como podemos ajudar?</h1><p>Encontre orientações rápidas para navegar pelo protótipo da Loja de Skins.</p><p className="support-hint">Selecione uma pergunta para abrir o passo a passo.</p></section><section className="support-section" aria-labelledby="support-title"><div className="support-heading"><div><p className="eyebrow">PASSO A PASSO</p><h2 id="support-title">Dúvidas frequentes</h2></div><span className="support-count">6 orientações</span></div><div className="support-list">{faqs.map(([question,steps],index) => <details className="faq-item" key={question}><summary><span className="faq-number">{String(index+1).padStart(2,"0")}</span><span>{question}</span></summary><div className="faq-answer"><ol>{steps.map(step => <li key={step}><strong>{step}</strong></li>)}</ol></div></details>)}</div></section><section className="support-notice"><div className="support-notice-icon" aria-hidden="true">i</div><div><h2>Sobre este protótipo</h2><p>A Loja de Skins é um projeto acadêmico demonstrativo. Os produtos e preços são ilustrativos e o site não realiza compras, pagamentos ou cadastro de usuários.</p></div></section></main></>;
}

export default function App() {
  return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/catalogo" element={<Catalog />} /><Route path="/produto/:id" element={<Product />} /><Route path="/sobre" element={<About />} /><Route path="/seguranca" element={<Security />} /><Route path="/suporte" element={<Support />} /><Route path="*" element={<Home />} /></Routes><Footer /></>;
}
