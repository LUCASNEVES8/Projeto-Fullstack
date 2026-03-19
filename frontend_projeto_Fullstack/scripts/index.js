const container = document.getElementById("container");
const url = "http://localhost:3000/livros";

// Função para buscar e exibir os livros
async function carregarLivros() {
    try {
        const response = await fetch(url);
        const livros = await response.json();

        // Limpa o container antes de renderizar (boa prática)
        container.innerHTML = "";

        livros.forEach(livro => {
            // Criação dos elementos seguindo a estrutura do index.css
            const card = document.createElement("div");
            const nome = document.createElement("p");
            const imagem = document.createElement("img");
            const link = document.createElement("a");

            // Configuração dos conteúdos
            nome.innerText = livro.nome;
            imagem.src = livro.imagem; // Corrigido de .scr para .src
            imagem.alt = `Capa do livro ${livro.nome}`;
            
            link.innerText = "Ver detalhes";
            link.href = `./livro.html?id=${livro.id}`; // Passa o ID via URL Query

            // Montagem da árvore de elementos (DOM)
            card.appendChild(nome);
            card.appendChild(imagem);
            card.appendChild(link);
            
            container.appendChild(card);
        });
    } catch (error) {
        console.error("Erro ao carregar livros:", error);
        container.innerHTML = "<p>Erro ao carregar os livros. Verifique se o servidor está rodando.</p>";
    }
}

// Executa a função ao carregar a página
carregarLivros();