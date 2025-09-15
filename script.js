// Lista de filmes
const filmes = [
    {
        titulo: "O Poderoso Chefão",
        descricao: "Um clássico filme de máfia dirigido por Francis Ford Coppola.",
        imagem: "https://upload.wikimedia.org/wikipedia/en/1/1e/Godfather_ver1.jpg"
    },
    {
        titulo: "Star Wars: Uma Nova Esperança",
        descricao: "A aventura espacial de Luke Skywalker na galáxia muito, muito distante.",
        imagem: "https://upload.wikimedia.org/wikipedia/en/8/87/Star_Wars_The_Original_Film.jpg"
    },
    {
        titulo: "Inception",
        descricao: "Um filme de ficção científica e ação dirigido por Christopher Nolan.",
        imagem: "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg"
    },
    {
        titulo: "Pulp Fiction",
        descricao: "Um filme de Quentin Tarantino com narrativa não linear.",
        imagem: "https://upload.wikimedia.org/wikipedia/en/8/82/Pulp_Fiction_cover.jpg"
    },
    {
        titulo: "Forrest Gump",
        descricao: "A história de um homem simples com uma vida extraordinária.",
        imagem: "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg"
    }
];

// Função para criar elementos de filme
function criarFilme(filme) {
    const div = document.createElement('div');
    div.className = 'filme';

    const img = document.createElement('img');
    img.src = filme.imagem;
    img.alt = filme.titulo;

    const infoDiv = document.createElement('div');
    infoDiv.className = 'filme-info';

    const titulo = document.createElement('div');
    titulo.className = 'filme-titulo';
    titulo.textContent = filme.titulo;

    const descricao = document.createElement('div');
    descricao.className = 'filme-descricao';
    descricao.textContent = filme.descricao;

    infoDiv.appendChild(titulo);
    infoDiv.appendChild(descricao);

    div.appendChild(img);
    div.appendChild(infoDiv);

    return div;
}

// Função para mostrar os filmes na tela
function mostrarFilmes() {
    const container = document.getElementById('filmes-container');
    container.innerHTML = ''; // Limpa o container antes de inserir

    filmes.forEach(filme => {
        const elementoFilme = criarFilme(filme);
        container.appendChild(elementoFilme);
    });
}

// Adiciona evento ao botão
document.getElementById('mostrarFilmes').addEventListener('click', mostrarFilmes);
