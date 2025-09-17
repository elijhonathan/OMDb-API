// Seleciona os elementos HTML usando seus IDs para manipulá-los no JavaScript
const movieSearchBox = document.getElementById('movie-search-box');
const searchList = document.getElementById('search-list');
const resultGrid = document.getElementById('result-grid');


// Função assíncrona para carregar filmes da API do OMDB
async function loadMovies(searchTerm) {
    // Constrói a URL da API com o termo de busca e a chave da API
    const Url = `https://www.omdbapi.com/?s=${searchTerm}&page=1&apikey=9b37c751`;

    // Faz a requisição à API
    const res = await fetch(`${Url}`);

    // Converte a resposta para JSON
    const data = await res.json();

    // Se a resposta for verdadeira, exibe a lista de filmes
    if(data.Response === "True") displayMovieList(data.Search);

}

// Função para iniciar a busca de filmes baseada no valor do campo de pesquisa
function findMovies(){
    // Pega o valor do campo de pesquisa e remove espaços em branco extras
    let searchTerm = (movieSearchBox.value).trim();
    if(searchTerm.length > 0){
        // Remove a classe para exibir a lista de pesquisa se o termo não estiver vazio
        searchList.classList.remove('hide-search-list')
        loadMovies(searchTerm);
    }

    else{
        // Adiciona a classe para esconder a lista de pesquisa se o termo estiver vazio
        searchList.classList.add('hide-search-list')
    }
}

// Função para exibir a lista de filmes na interface
function displayMovieList(movies){
    // Limpa a lista de resultados anterior
    searchList.innerHTML = "";

    for(let idx = 0; idx < movies.length; idx++){
        // Cria um novo elemento div para cada item da lista de filmes
        let movieListItem = document.createElement('div');

        // Armazena o ID do filme como um atributo de dados (data-id)
        movieListItem.dataset.id = movies[idx].imdbID;

        // Adiciona a classe CSS ao novo elemento
        movieListItem.classList.add('search-list-item');

        let moviePoster;
        // Verifica se o pôster está disponível; se não, usa uma imagem padrão
        if(movies[idx].Poster !== "N/A")
            moviePoster = movies[idx].Poster;
        
        else
            moviePoster = "not-found.jpg";
        

        // Define o conteúdo HTML interno do item da lista
        movieListItem.innerHTML = `
            <div class="search-item-thumbnail">
                <img src="${moviePoster}">

            </div>
            <div class="search-item-info">
                <h3>${movies[idx].Title}</h3>
                <p>${movies[idx].Year}</p>
            </div>

        `;

        // Adiciona o item à lista de pesquisa
        searchList.appendChild(movieListItem);
    }

    // Chama a função para adicionar eventos de clique aos itens da lista
    loadMoviesDetails();
}

// Função para adicionar eventos de clique a cada item da lista de filmes
function loadMoviesDetails(){
    const searchListMovies = searchList.querySelectorAll('.search-list-item');

    searchListMovies.forEach(movie => {
        movie.addEventListener('click', async () => {
            // Esconde a lista de pesquisa e limpa o campo de busca
            searchList.classList.add('hide-search-list');
            movieSearchBox.value = "";
            // Faz uma nova requisição para obter os detalhes completos do filme usando o ID
            const result = await fetch(`https://www.omdbapi.com/?i=${movie.dataset.id}&apikey=9b37c751`);
            const movieDetails = await result.json();
            // Exibe os detalhes do filme na grade de resultados
            displayMovieDetails(movieDetails);

        })
    })

}

// Função para exibir os detalhes do filme na área de resultados
function displayMovieDetails(details){
    // Define o HTML da grade de resultados com as informações do filme
    resultGrid.innerHTML = `
                        <div class="movie-poster">
                        <img src="${(details.Poster !== "N/A") ? details.Poster : "not-found.jpg"}" alt="Poster do filme">

                    </div>
                    <div class="movie-info">
                        <h3 class="movie-title">${details.Title}</h3>
                        <ul class="movie-misc-info">
                            <li class="year"> Ano: ${details.Year}</li>
                            <li class="rated">Classificação indicativa: ${details.Rated}</li>
                            <li class="released">Lançamento: ${details.Released}</li>

                        </ul>
                        <p class="genre"><b>Genero: </b>${details.Genre}</p>
                        <p class="writer"><b>Escritor: </b> ${details.Writer}</p>
                        <p class="actors"><b>Atores: </b>${details.Actors}</p>
                        <p class="plot"><b>Plot: </b>${details.Plot}</p>
                        <p class="language"><b>Idioma: </b>${details.Language}</p>
                        <p class="awards"><b><i class="fas fa-award"></i></b> ${details.Awards}</p>

                    </div>

    
    `
}


// Ouve cliques em qualquer lugar da janela
window.addEventListener('click', (event) => {
    // Se o clique não for no campo de pesquisa, a lista de resultados é escondida
    if(event.target.className !== "form-control"){
        searchList.classList.add('hide-search-list');
    }
});