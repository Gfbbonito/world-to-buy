
const formulario = document.getElementById("formDocumento");
const lista = document.getElementById("listaDocumentos");

let documentos = JSON.parse(
    localStorage.getItem("w2b_documentos") || "[]"
);

function salvarDocumentos() {
    localStorage.setItem(
        "w2b_documentos",
        JSON.stringify(documentos)
    );
}

function mostrarDocumentos() {
    lista.innerHTML = "";

    if (documentos.length === 0) {
        lista.textContent = "Nenhum documento cadastrado.";
        return;
    }

    documentos.forEach((documento, indice) => {
        const card = document.createElement("article");
        card.className = "supplier-card";

        const titulo = document.createElement("h3");
        titulo.textContent = documento.nome;

        const detalhes = document.createElement("p");
        detalhes.textContent =
            "Tipo: " + documento.tipo +
            " | Importação: " + documento.importacao;

        const arquivo = document.createElement("p");
        arquivo.textContent =
            "Arquivo: " + documento.arquivo;

        const remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.type = "button";

        remover.addEventListener("click", () => {
            documentos.splice(indice, 1);
            salvarDocumentos();
            mostrarDocumentos();
        });

        card.append(titulo, detalhes, arquivo, remover);
        lista.appendChild(card);
    });
}

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const arquivo = document.getElementById("arquivoDocumento").files[0];

    if (!arquivo) return;

    const documento = {
        nome: document.getElementById("nomeDocumento").value.trim(),
        tipo: document.getElementById("tipoDocumento").value,
        importacao: document.getElementById("importacaoDocumento").value.trim(),
        arquivo: arquivo.name
    };

    documentos.push(documento);

    salvarDocumentos();
    mostrarDocumentos();
    formulario.reset();

    alert("Documento cadastrado!");
});

mostrarDocumentos();
