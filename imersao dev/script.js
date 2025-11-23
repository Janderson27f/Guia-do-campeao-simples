let cardcontainer = document.querySelector(".card-container");
let dados = [];

async function carregarDados() {
    let resposta = await fetch ("data.json");
    dados =  await resposta.json();
    renderizarCards(dados); // Renderiza todos os cards inicialmente
}

function iniciarBusca() {
    // 1. Pega o elemento do input e o valor digitado
    const buscaInput = document.getElementById("busca-input");
    const termoBusca = buscaInput.value.trim().toLowerCase();

    // 2. Se o termo de busca estiver vazio, mostra todos os campeões
    if (termoBusca === "") {
        renderizarCards(dados);
        return;
    }

    // 3. Filtra os campeões buscando uma correspondência exata
    const campeoesFiltrados = dados.filter(campeao => {
        const nomeCampeao = campeao.nome.trim().toLowerCase();
        return nomeCampeao === termoBusca;
    });
    renderizarCards(campeoesFiltrados);
}

function renderizarCards(dados) {
    // Limpa o container antes de renderizar novos cards
    cardcontainer.innerHTML = ""; 
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        // Cria o HTML do card usando os dados do JSON
        article.innerHTML = `
            <div class="card-header">
                <img src="${dado.imagem}" alt="Imagem do campeão ${dado.nome}">
                <h2>${dado.nome.trim()}</h2>
            </div>
            <p><strong>Dificuldade:</strong> ${dado.dificuldade}</p>
            <p>${dado.dica}</p>
            <p><strong>Tipo:</strong> ${dado.tipo}</p>
            <p><strong>Runas:</strong> ${dado.runas}</p>
            <p><strong>Speel:</strong> ${dado.speels}</p>
            <a href="${dado.link}" target="_blank">Ver mais detalhes</a>
        `;
        cardcontainer.appendChild(article);
    }
}

// Inicia a busca e a renderização dos dados quando o script é carregado
carregarDados();