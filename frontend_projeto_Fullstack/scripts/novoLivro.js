const url = "http://localhost:3000/livros";

// Seleção correta dos elementos
const nome = document.getElementById("nome");
const imagem = document.getElementById("imagem");
const descricao = document.getElementById("descricao");
const preco = document.getElementById("preco");
const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
        nome: nome.value,
        imagem: imagem.value,
        descricao: descricao.value,
        preco: parseFloat(preco.value) // Garante que o preço seja número
    };

    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    const item = await res.json();
    alert(`Livro ${item.nome} adicionado!`);
});