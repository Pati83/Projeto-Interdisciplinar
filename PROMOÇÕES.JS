const botoes = document.querySelectorAll(".cart-btn");
const lista = document.getElementById("cart-items");
const total = document.getElementById("cart-total");

let carrinho = [];
let valorTotal = 0;

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        const produto = botao.closest(".promo-item");

        const nome = produto.dataset.name;
        const preco = Number(produto.dataset.price);

        carrinho.push({
            nome,
            preco
        });

        atualizarCarrinho();

    });

});

const lista = document.getElementById("cart-items");
const total = document.getElementById("cart-total");
const botaoFinalizar = document.getElementById("finish-order");

let carrinho = [];
let valorTotal = 0;

// Atualiza o carrinho na tela
function atualizarCarrinho() {
    lista.innerHTML = "";
    valorTotal = 0;

    carrinho.forEach((item, index) => {
        valorTotal += item.preco;

        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;

        lista.appendChild(li);
    });

    total.textContent = valorTotal.toFixed(2);
}

/ Carrinho
let carrinho = [];


// Seleciona todos os botões
const botoes = document.querySelectorAll(".cart-btn");

botoes.forEach((botao) => {

    botao.addEventListener("click", () => {

        const item = botao.closest(".promo-item");

        const nome = item.querySelector("h4").innerText;

        const precoTexto = item.querySelector(".price")
            .innerText
            .replace("R$", "")
            .replace(",", ".");

        const preco = Number(precoTexto);


        adicionarCarrinho(nome, preco);

    });

});


// Adicionar produto
function adicionarCarrinho(nome, preco){

    let produto = carrinho.find(item => item.nome === nome);


    if(produto){

        produto.quantidade++;

    }else{

        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
    });
