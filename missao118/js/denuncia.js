function enviarDenuncia() {

    let nome = document.getElementById("nome").value.trim();
    let tipo = document.getElementById("tipo").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let descricao = document.getElementById("descricao").value.trim();

    if (nome === "" || tipo === "" || telefone === "" || descricao === "") {
        alert("Preencha todos os campos antes de enviar a denúncia.");
        return;
    }

    alert("Sua denúncia foi enviada com sucesso!\n\nObrigado por confiar na Aurora. 💜");

    document.getElementById("nome").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("descricao").value = "";
}