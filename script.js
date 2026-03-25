let cardContainer = document.querySelector(".card-container");
let dados = [];

let inputBusca = document.querySelector("input[type='text']");

async function IniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();

    let termoBusca = inputBusca.value.toLowerCase();
    let resultados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(resultados);

}

function renderizarCards(dados){
    cardContainer.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <div class="card-content">
            <h2>${dado.nome}</h2>
            <p class="card-creation-date">${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais!</a>
        </div>
        `;
        cardContainer.appendChild(article);
    
    }
}

inputBusca.addEventListener("input", IniciarBusca);

IniciarBusca();