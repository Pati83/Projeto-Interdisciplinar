const botoes = document.querySelectorAll('.add');
const lista = document.getElementById('lista');
const totalSpan = document.getElementById('total');
const limpar = document.getElementById('limpar');

let total = 0;

botoes.forEach(btn => {
    btn.addEventListener('click', () => {

        const nome = btn.dataset.nome;
        const preco = parseFloat(btn.dataset.preco);

        const li = document.createElement('li');
        li.textContent = `${nome} - R$ ${preco.toFixed(2)}`;

        lista.appendChild(li);

        total += preco;
        totalSpan.textContent = total.toFixed(2);
    });
});

limpar.addEventListener('click', () => {
    lista.innerHTML = '';
    total = 0;
    totalSpan.textContent = '0.00';
});