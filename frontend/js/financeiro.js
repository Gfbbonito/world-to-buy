
const formulario = document.getElementById("formFinanceiro");
const lista = document.getElementById("listaFinanceira");
const totalGeral = document.getElementById("totalGeral");

let registros = JSON.parse(
    localStorage.getItem("w2b_financeiro") || "[]"
);

function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function salvar() {
    localStorage.setItem(
        "w2b_financeiro",
        JSON.stringify(registros)
    );
}

function mostrarRegistros() {
    lista.innerHTML = "";

    let total = 0;

    registros.forEach(registro => {
        const custo =
            registro.valorProduto +
            registro.frete +
            registro.impostos +
            registro.seguro +
            registro.outros;

        total += custo;

        const card = document.createElement("article");
        card.className = "supplier-card";

        const titulo = document.createElement("h3");
        titulo.textContent = registro.produto;

        const detalhes = document.createElement("p");
        detalhes.textContent =
            "Produtos: " + moeda(registro.valorProduto) +
            " | Frete: " + moeda(registro.frete) +
            " | Impostos: " + moeda(registro.impostos) +
            " | Seguro: " + moeda(registro.seguro) +
            " | Outras despesas: " + moeda(registro.outros);

        const resultado = document.createElement("strong");
        resultado.textContent = "Custo total estimado: " + moeda(custo);

        card.append(titulo, detalhes, resultado);
        lista.appendChild(card);
    });

    if (registros.length === 0) {
        lista.textContent = "Nenhum registro financeiro cadastrado.";
    }

    totalGeral.textContent = moeda(total);
}

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const numero = id => {
        return Number(document.getElementById(id).value);
    };

    const registro = {
        produto: document.getElementById("produto").value.trim(),
        valorProduto: numero("valorProduto"),
        frete: numero("frete"),
        impostos: numero("impostos"),
        seguro: numero("seguro"),
        outros: numero("outros")
    };

    registros.push(registro);

    salvar();
    mostrarRegistros();
    formulario.reset();

    alert("Custos registrados com sucesso!");
});

mostrarRegistros();
