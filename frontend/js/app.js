
const formulario = document.getElementById("formFornecedor");
const lista = document.getElementById("lista");
const campoBusca = document.getElementById("busca");

let fornecedores = JSON.parse(
    localStorage.getItem("w2b_fornecedores") || "[]"
);

function salvar() {
    localStorage.setItem(
        "w2b_fornecedores",
        JSON.stringify(fornecedores)
    );
}

function mostrarFornecedores(filtro = "") {
    lista.innerHTML = "";

    const resultado = fornecedores.filter(fornecedor =>
        `${fornecedor.nome} ${fornecedor.categoria} ${fornecedor.pais}`
            .toLowerCase().includes(filtro.toLowerCase())
    );

    if (resultado.length === 0) {
        lista.innerHTML = "<p>Nenhum fornecedor encontrado.</p>";
        return;
    }

    resultado.forEach(fornecedor => {
        const card = document.createElement("article");
        card.className = "supplier-card";

        const nome = document.createElement("h3");
        nome.textContent = fornecedor.nome;

        const pais = document.createElement("p");
        pais.textContent = "País: " + fornecedor.pais;

        const categoria = document.createElement("p");
        categoria.textContent = "Categoria: " + fornecedor.categoria;

        const email = document.createElement("p");
        email.textContent = "E-mail: " + fornecedor.email;

        const descricao = document.createElement("p");
        descricao.textContent = fornecedor.descricao;

        const status = document.createElement("span");
        status.className = "demo-tag";
        status.textContent = "Aguardando verificação";

        card.append(nome, pais, categoria, email, descricao, status);
        lista.appendChild(card);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const fornecedor = {
        nome: document.getElementById("nome").value.trim(),
        pais: document.getElementById("pais").value,
        categoria: document.getElementById("categoria").value.trim(),
        email: document.getElementById("email").value.trim(),
        descricao: document.getElementById("descricao").value.trim()
    };

    fornecedores.push(fornecedor);
    salvar();
    mostrarFornecedores();

    formulario.reset();
    alert("Fornecedor cadastrado com sucesso!");
});

document.getElementById("btnPesquisar")
    .addEventListener("click", function() {
        mostrarFornecedores(campoBusca.value);
    });

mostrarFornecedores();
