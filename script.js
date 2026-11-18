// Loja de Skins — funcionalidades JavaScript

// Dados dos produtos exibidos na página de detalhes.
const dadosProdutos = {
    "phantom-violeta": {
        nome: "Phantom Violeta",
        preco: "R$ 49,90",
        raridade: "RARIDADE RARA",
        categoria: "Rifle",
        estilo: "Violeta",
        descricao: "Uma skin fictícia com visual violeta, criada para demonstrar a página de detalhes do produto.",
        imagem: "https://placehold.co/900x700/1F2937/C4B5FD?text=PHANTOM+VIOLETA"
    },
    "lamina-neon": {
        nome: "Lâmina Neon",
        preco: "R$ 79,90",
        raridade: "RARIDADE ÉPICA",
        categoria: "Faca",
        estilo: "Neon",
        descricao: "Uma skin fictícia de lâmina com detalhes em verde neon, criada para demonstrar os detalhes do item.",
        imagem: "https://placehold.co/900x700/1F2937/00E5A8?text=LAMINA+NEON"
    },
    "fantasma-artico": {
        nome: "Fantasma Ártico",
        preco: "R$ 34,90",
        raridade: "RARIDADE ESPECIAL",
        categoria: "Equipamento",
        estilo: "Ártico",
        descricao: "Um item fictício com visual inspirado em tons frios, criado para demonstrar os detalhes do catálogo.",
        imagem: "https://placehold.co/900x700/1F2937/F3F4F6?text=FANTASMA+ARTICO"
    }
};

// Atualiza os textos da página de produto conforme o item selecionado.
const produtoNome = document.querySelector("#produtoNome");
if (produtoNome) {
    const parametros = new URLSearchParams(window.location.search);
    const codigoProduto = parametros.get("produto") || "phantom-violeta";
    const produto = dadosProdutos[codigoProduto] || dadosProdutos["phantom-violeta"];

    document.querySelector("#produtoNome").textContent = produto.nome;
    document.querySelector("#produtoNomePainel").textContent = produto.nome;
    document.querySelector("#produtoPreco").textContent = produto.preco;
    document.querySelector("#produtoRaridade").textContent = produto.raridade;
    document.querySelector("#produtoCategoria").textContent = produto.categoria;
    document.querySelector("#produtoEstilo").textContent = produto.estilo;
    document.querySelector("#produtoDescricao").textContent = produto.descricao;
    document.querySelector("#produtoImagem").src = produto.imagem;
    document.querySelector("#produtoImagem").alt = `Imagem ilustrativa da skin ${produto.nome}`;
    document.querySelector("#produtoLegenda").textContent = `Imagem demonstrativa de ${produto.nome}.`;
    document.title = `${produto.nome} | Loja de Skins`;
}

// Funcionalidades do catálogo.
const pesquisa = document.querySelector("#pesquisa");
const filtroCategoria = document.querySelector("#filtroCategoria");
const ordenacao = document.querySelector("#ordenacao");
const listaProdutos = document.querySelector("#listaProdutos");
const contador = document.querySelector("#contador");
const contadorFavoritos = document.querySelector("#contadorFavoritos");
const mensagemVazia = document.querySelector("#mensagemVazia");
const produtos = Array.from(document.querySelectorAll(".skin-card"));

let favoritos = [];

function carregarFavoritos() {
    try {
        const salvos = JSON.parse(localStorage.getItem("lojaSkinsFavoritos") || "[]");
        if (Array.isArray(salvos)) {
            favoritos = salvos.filter((nome) =>
                produtos.some((produto) =>
                    produto.querySelector("h3").textContent.trim() === nome
                )
            );
        }
    } catch (erro) {
        favoritos = [];
    }
}

function salvarFavoritos() {
    try {
        localStorage.setItem("lojaSkinsFavoritos", JSON.stringify(favoritos));
    } catch (erro) {
        console.warn("Não foi possível salvar os favoritos neste navegador.", erro);
    }
}

function atualizarFavoritos() {
    produtos.forEach((produto) => {
        const nome = produto.querySelector("h3").textContent.trim();
        const botao = produto.querySelector(".favorite-button");
        const favorito = favoritos.includes(nome);

        botao.setAttribute("aria-pressed", String(favorito));
        botao.textContent = favorito ? "♥ Favoritado" : "♡ Favoritar";
        botao.setAttribute(
            "aria-label",
            favorito ? `Remover ${nome} dos favoritos` : `Adicionar ${nome} aos favoritos`
        );
    });

    if (contadorFavoritos) {
        contadorFavoritos.textContent =
            `${favoritos.length} ${favoritos.length === 1 ? "favorito" : "favoritos"}`;
    }
}

function filtrarProdutos() {
    if (!pesquisa || !filtroCategoria || !ordenacao || !listaProdutos) return;

    const termo = pesquisa.value.trim().toLocaleLowerCase("pt-BR");
    const categoria = filtroCategoria.value;

    let encontrados = produtos.filter((produto) => {
        const nome = produto.querySelector("h3").textContent.toLocaleLowerCase("pt-BR");
        const correspondeNome = nome.includes(termo);
        const correspondeCategoria =
            categoria === "todas" || produto.dataset.categoria === categoria;

        return correspondeNome && correspondeCategoria;
    });

    switch (ordenacao.value) {
        case "menor":
            encontrados.sort((a, b) => Number(a.dataset.preco) - Number(b.dataset.preco));
            break;
        case "maior":
            encontrados.sort((a, b) => Number(b.dataset.preco) - Number(a.dataset.preco));
            break;
        case "nome":
            encontrados.sort((a, b) =>
                a.querySelector("h3").textContent.localeCompare(
                    b.querySelector("h3").textContent, "pt-BR"
                )
            );
            break;
    }

    encontrados.forEach((produto) => listaProdutos.appendChild(produto));

    produtos.forEach((produto) => {
        produto.hidden = !encontrados.includes(produto);
    });

    if (contador) {
        contador.textContent =
            `${encontrados.length} ${encontrados.length === 1 ? "skin encontrada" : "skins encontradas"}`;
    }

    if (mensagemVazia) {
        mensagemVazia.hidden = encontrados.length !== 0;
    }
}

if (produtos.length > 0) {
    carregarFavoritos();

    produtos.forEach((produto) => {
        const botao = produto.querySelector(".favorite-button");

        botao.addEventListener("click", () => {
            const nome = produto.querySelector("h3").textContent.trim();

            if (favoritos.includes(nome)) {
                favoritos = favoritos.filter((item) => item !== nome);
            } else {
                favoritos.push(nome);
            }

            salvarFavoritos();
            atualizarFavoritos();
        });
    });

    pesquisa.addEventListener("input", filtrarProdutos);
    filtroCategoria.addEventListener("change", filtrarProdutos);
    ordenacao.addEventListener("change", filtrarProdutos);

    atualizarFavoritos();
    filtrarProdutos();
}
