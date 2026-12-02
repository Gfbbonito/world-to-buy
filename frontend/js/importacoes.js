
const formulario = document.getElementById("formImportacao");
const lista = document.getElementById("listaImportacoes");

let importacoes = JSON.parse(
    localStorage.getItem("w2b_importacoes") || "[]"
);

function mostrarImportacoes() {
    lista.innerHTML = "";

    if (importacoes.length === 0) {
        lista.textContent = "Nenhuma importação cadastrada.";
        return;
    }

    importacoes.forEach((item, indice) => {
        const card = document.createElement("article");
        card.className = "supplier-card";

        const titulo = document.createElement("h3");
        titulo.textContent = item.produto;

        const fornecedor = document.createElement("p");
        fornecedor.textContent = "Fornecedor: " + item.fornecedor;

        const pais = document.createElement("p");
        pais.textContent = "País: " + item.pais;

        const valor = document.createElement("p");
        valor.textContent = "Valor informado: R$ " +
            Number(item.valor).toLocaleString("pt-BR", {
                minimumFractionDigits: 2
            });

        const data = document.createElement("p");
        data.textContent = "Previsão de chegada: " + item.data;

        const status = document.createElement("strong");
        status.textContent = "Status: " + item.status;

        const seletor = document.createElement("select");

        ["Negociação", "Pagamento", "Produção", "Enviado", "Entregue"]
            .forEach(opcao => {
                const option = document.createElement("option");
                option.value = opcao;
                option.textContent = opcao;
                option.selected = item.status === opcao;
                seletor.appendChild(option);
            });

        seletor.addEventListener("change", () => {
            importacoes[indice].status = seletor.value;
            salvar();
            mostrarImportacoes();
        });

        card.append(titulo, fornecedor, pais, valor, data, status, seletor);
        lista.appendChild(card);
    });
}

function salvar() {
    localStorage.setItem(
        "w2b_importacoes",
        JSON.stringify(importacoes)
    );
}

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const item = {
        produto: document.getElementById("produto").value.trim(),
        fornecedor: document.getElementById("fornecedor").value.trim(),
        pais: document.getElementById("pais").value.trim(),
        valor: document.getElementById("valor").value,
        data: document.getElementById("data").value,
        status: document.getElementById("status").value
    };

    importacoes.push(item);
    salvar();
    mostrarImportacoes();
    formulario.reset();

    alert("Importação cadastrada com sucesso!");
});

mostrarImportacoes();
