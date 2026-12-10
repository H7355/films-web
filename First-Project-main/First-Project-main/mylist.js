let movies = JSON.parse(localStorage.getItem("movies")) || [];
function posterUrl(posterPath, size = "_m") {
    if (!posterPath) {
        return "https://wsrv.nl/?url=https://simkl.in/poster_no_pic_c.png";
    }

    return `https://wsrv.nl/?url=https://simkl.in/posters/${posterPath}${size}.webp&q=90`;
}

let watchedMovies = document.getElementById("watchedMovies");
let favoriteMovies = document.getElementById("favoriteMovies");
let wantMovies = document.getElementById("wantMovies");

function displayMovie(movie, container) {

    let card = document.createElement("div");
    card.classList.add("film1");

    let poster = document.createElement("img");

poster.classList.add("poster");

poster.src = movie.Poster
    ? posterUrl(movie.Poster)
    : "https://wsrv.nl/?url=https://simkl.in/poster_no_pic_c.png";

poster.alt = movie.Title;

card.appendChild(poster);

    let title = document.createElement("h3");
    title.textContent = movie.Title;

    let genre = document.createElement("p");
    genre.textContent = "Genre: " + movie.Genre;

    let year = document.createElement("p");
    year.textContent = "Year: " + movie.Year;

    card.appendChild(title);
    card.appendChild(genre);
    card.appendChild(year);

    container.appendChild(card);
}

movies.forEach(function(movie) {

    if (movie.watched === true) {
        displayMovie(movie, watchedMovies);
    }

    if (movie.favorite === true) {
        displayMovie(movie, favoriteMovies);
    }

    if (movie.wantToWatch === true) {
        displayMovie(movie, wantMovies);
    }

});