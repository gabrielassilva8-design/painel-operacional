// ELEMENTOS HTML
const filtros = document.querySelectorAll(".filter-btn");
const cards = Array.from(document.querySelectorAll(".card"));

const firstPage = document.querySelector("#first-page");
const prevPage = document.querySelector("#prev-page");
const nextPage = document.querySelector("#next-page");
const lastPage = document.querySelector("#last-page");
const pageInfo = document.querySelector("#page-info");

// CONFIGURAÇÕES
const cardsPorPagina = 4;

let paginaAtual = 1;
let categoriaAtual = "todos";

// REGISTROS FILTRADOS
function obterCardsFiltrados() {
    return cards.filter(card => {
        return categoriaAtual === "todos" ||
        card.dataset.category === categoriaAtual;
    });
}

// ATUALIZAR TELA
function atualizarTela() {

    const cardsFiltrados = obterCardsFiltrados();

    const totalPaginas = Math.max(
        1,
        Math.ceil(cardsFiltrados.length / cardsPorPagina)
    );

    // Impedir página inexistente
    paginaAtual = Math.min(paginaAtual, totalPaginas);

    // Calcular os registros visíveis
    const inicio = (paginaAtual - 1) * cardsPorPagina;
    const fim = inicio + cardsPorPagina;

    // Esconder todos os cards
    cards.forEach(function(card) {
        card.style.display = "none";
    });

    // Mostrar somente os quatro da página
    cardsFiltrados.slice(inicio, fim).forEach(function(card) {
        card.style.display = "block";
    });

    // Atualizar informação
    pageInfo.textContent =
    `Página ${paginaAtual} de ${totalPaginas}`;

    // Controlar botões
    firstPage.disabled = paginaAtual === 1;
    prevPage.disabled = paginaAtual === 1;

    nextPage.disabled = paginaAtual === totalPaginas;
    lastPage.disabled = paginaAtual === totalPaginas;
}

// FILTROS
filtros.forEach(botao => {
    botao.addEventListener("click", () => {

        categoriaAtual = botao.textContent
        .trim()
        .toLowerCase();

        paginaAtual = 1;

        filtros.forEach(filtro => {
            filtro.classList.remove("active");
        });

        botao.classList.add("active");

        atualizarTela();
    });

});

// PRIMEIRA PÁGINA
firstPage.addEventListener("click", () => {
    paginaAtual = 1;
    atualizarTela();
});

// PÁGINA ANTERIOR
prevPage.addEventListener("click", () => {
    if (paginaAtual > 1) {
        paginaAtual--;
        atualizarTela();
    }
});

// PRÓXIMA PÁGINA
nextPage.addEventListener("click", () => {
    const totalPaginas = Math.ceil(
        obterCardsFiltrados().length / cardsPorPagina
    );

    if (paginaAtual < totalPaginas) {
        paginaAtual++;
        atualizarTela();
    }
});

// ÚLTIMA PÁGINA
lastPage.addEventListener("click", () => {
    const totalPaginas =  Math.ceil(
        obterCardsFiltrados().length / cardsPorPagina
    );

    paginaAtual = Math.max(1, totalPaginas);
    atualizarTela();
});

// INICIAR O SISTEMA
atualizarTela();

// SELECIONAR OS BOTÕES DE CURTIDA
const botoesCurtir = document.querySelectorAll(".like-btn");

// ADICIONAR EVENTO DE CLIQUE
botoesCurtir.forEach(function(botao) {

    botao.addEventListener("click", function() {

        // Selecionar o contador
        const contador = botao.querySelector("span");

        // Obter a quantidade atual
        let curtidas = Number(contador.textContent);

        // Verificar se já está curtido
        if (botao.classList.contains("active")) {

            // Retirar curtida
            curtidas--;

            botao.classList.remove("active");

        } else {

            // Adicionar curtida
            curtidas++;

            botao.classList.add("active");
        }

        // Atualizar contador
        contador.textContent = curtidas;

    });
});

// SELECIONAR TODOS OS CARDS 
const cardsComentarios = document.querySelectorAll(".card");

// PERCORRER OS CARDS
cardsComentarios.forEach(function(card) {

    const botaoComentario = card.querySelector(".comment-btn");
    const areaComentarios = card.querySelector(".comments-section");
    const listaComentarios = card.querySelector(".comments-list");
    const campoComentario = card.querySelector(".comment-input");
    const botaoEnviar = card.querySelector(".send-comment");
    const mensagemErro = card.querySelector(".comment-error");

    // ABRIR E FECHAR COMENTÁRIOS
    botaoComentario.addEventListener("click", function() {

        areaComentarios.hidden = !areaComentarios.hidden;
    });

    // ENVIAR COMENTÁRIO
    botaoEnviar.addEventListener("click", function() {

        console.log("Botão enviar clicado!");

        const texto = campoComentario.value.trim();

        // VALIDAR COMENTÁRIO
        if (texto.length <= 2) {

            mensagemErro.textContent =
            "não é possível enviar um comentário vazio.";

            return
        }

        // CRIAR NOVO COMENTÁRIO
        const novoComentario = document.createElement("div");

        novoComentario.classList.add("comment-item");

        novoComentario.textContent = texto;

        // ADICIONAR À LISTA
        listaComentarios.appendChild(novoComentario);

        // ATUALIZAR CONTADOR
        const contador = botaoComentario.querySelector("span");

        contador.textContent = Number(contador.textContent) + 1;

        // LIMPAR CAMPO E ERRO
        campoComentario.value = "";
        mensagemErro.textContent = "";
    });
});