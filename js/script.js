function trocarModo() {
    atual = document.getElementById("body").className;
    if (atual == "padrao") {
        document.getElementById("body").className = "dark";
        document.getElementById("trocar").textContent = "Modo Claro";
    } else {
        document.getElementById("body").className = "padrao";
        document.getElementById("trocar").textContent = "Modo Escuro";
    }
    localStorage.setItem("modo", document.getElementById("body").className);
    localStorage.setItem("texto",document.getElementById("trocar").textContent);
}

window.onload = function() {
    if (localStorage.getItem("modo")) {
        document.getElementById("body").className = localStorage.getItem("modo");
        document.getElementById("trocar").textContent = localStorage.getItem("texto");
    }
    
}

function enviarFormulario() {
    nome = document.getElementById("nome").value;
    email = document.getElementById("email").value;
    mensagem = document.getElementById("mensagem").value;

    if (nome && email && mensagem) {
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
        document.getElementById("mensagem").value = "";
        alert("Mensagem enviada com sucesso!");
    } else {
        alert("Preencha todos os campos corretamente.");
    }
    
}
