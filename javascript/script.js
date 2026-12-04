// PRIMEIRO JAVASCRIPT DO PORTFÓLIO

// 1. Mensagem no console
console.log("Meu portfólio está funcionando!");

// 2. Selecionar todos os cartões
const cards = document.querySelectorAll(".card");

// 3. Adicionar interação aos cartões
cards.forEach((card) => {

    card.addEventListener("click", () => {

        card.classList.toggle("selecionado");

    });

});

// 4. Atualizar o ano automaticamente
const ano = document.querySelector("#ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}
