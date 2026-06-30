document.getElementById("formCliente")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem");

    if("nome === ")
      (cpf ==="" ) 
      (telefone === "")
      ( email === "")
    { 
        mensagem.style.color = "red";
        mensagem.textContent = "Preencha todos os campos obrigatórios.";
        return;
    }

    mensagem.style.color = "green";
    mensagem.textContent = "Cliente cadastrado com sucesso!";

    const cliente = {
        nome,
        cpf,
        telefone,
        email,
        nascimento: document.getElementById("nascimento").value,
        endereco: document.getElementById("endereco").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    console.log(cliente);

    document.getElementById("formCliente").reset();
});