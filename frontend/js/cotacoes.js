
const formulario = document.getElementById("formCotacao");
const campoFornecedor = document.getElementById("fornecedor");
const lista = document.getElementById("listaCotacoes");

let fornecedores = JSON.parse(
    localStorage.getItem("w2b_fornecedores") || "[]"
);

let cotacoes = JSON.parse(
    localStorage.getItem("w2b_cotacoes") || "[]"
);

function carregarFornecedores() {
    fornecedores.forEach(fornecedor => {
        const opcao = document.createElement("option");
        opcao.value = fornecedor.nome;
        opcao.textContent = fornecedor.nome + " - " + fornecedor.pais;
        campoFornecedor.appendChild(opcao);
    });
}

function mostrarCotacoes() {
    lista.innerHTML = "";

    if (cotacoes.length === 0) {
        lista.textContent = "Nenhuma solicitação cadastrada.";
        return;
    }

    cotacoes.forEach(cotacao => {
        const card = document.createElement("article");
        card.className = "supplier-card";

        const titulo = document.createElement("h3");
        titulo.textContent = cotacao.produto;

        const quantidade = document.createElement("p");
        quantidade.textContent = "Quantidade: " + cotacao.quantidade;

        const fornecedor = document.createElement("p");
        fornecedor.textContent = "Fornecedor: " + cotacao.fornecedor;

        const detalhes = document.createElement("p");
        detalhes.textContent = "Detalhes: " + cotacao.detalhes;

        const status = document.createElement("span");
        status.className = "demo-tag";
        status.textContent = cotacao.status;

        card.append(titulo, quantidade, fornecedor, detalhes, status);
        lista.appendChild(card);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const cotacao = {
        produto: document.getElementById("produto").value.trim(),
        quantidade: document.getElementById("quantidade").value,
        fornecedor: campoFornecedor.value,
        detalhes: document.getElementById("detalhes").value.trim(),
        status: "Aguardando proposta"
    };

    cotacoes.push(cotacao);

    localStorage.setItem(
        "w2b_cotacoes",
        JSON.stringify(cotacoes)
    );

    mostrarCotacoes();
    formulario.reset();

    alert("Solicitação criada com sucesso!");
});

carregarFornecedores();
mostrarCotacoes();
