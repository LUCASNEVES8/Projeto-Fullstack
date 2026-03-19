const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const id = params.get('id');
const container = document.getElementById("container");

// Busca os detalhes do livro específico
fetch("http://localhost:3000/livros/" + id)
    .then(response => {
        if (!response.ok) throw new Error("Livro não encontrado");
        return response.json();
    })
    .then(livro => {
        // Define o título da aba do navegador
        document.title = livro.nome;

        // Criação dos elementos (usando div padrão em vez de div2)
        const divImagem = document.createElement("div");
        const divDetalhes = document.createElement("div"); // Substituído div2 por div
        
        const nome = document.createElement("h2");
        const imagem = document.createElement("img");
        const preco = document.createElement("p");
        const descricao = document.createElement("p");
        const btnExcluir = document.createElement("button");

        // Configuração do botão de excluir
        btnExcluir.id = "btnExcluir";
        btnExcluir.innerText = "Excluir Livro";
        btnExcluir.addEventListener("click", () => {
            if (confirm(`Tem certeza que deseja excluir "${livro.nome}"?`)) {
                fetchExcluir();
            }
        });

        // Preenchimento dos dados
        nome.innerText = livro.nome;
        preco.innerText = `R$ ${parseFloat(livro.preco).toFixed(2)}`;
        imagem.src = livro.imagem;
        imagem.alt = livro.nome;
        descricao.innerText = livro.descricao;

        // Organização da estrutura (conforme o livro.css que espera dois filhos no container)
        divImagem.appendChild(imagem);
        
        divDetalhes.appendChild(nome);
        divDetalhes.appendChild(preco);
        divDetalhes.appendChild(descricao);
        divDetalhes.appendChild(btnExcluir);

        container.appendChild(divImagem);
        container.appendChild(divDetalhes);

        // Função de exclusão interna
        function fetchExcluir() {
            fetch("http://localhost:3000/livros/" + id, {
                method: "DELETE"
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message || data.mensage || "Livro excluído!"); 
                window.location.href = "index.html"; // Redireciona para a home após deletar
            })
            .catch(err => console.error("Erro ao excluir:", err));
        }
    })
    .catch(err => {
        container.innerHTML = `<h2>Erro: ${err.message}</h2>`;
    });