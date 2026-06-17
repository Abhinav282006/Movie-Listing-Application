const apiKey = "856010ca";

async function searchMovie() {

    const movieName = document.getElementById("movieInput").value;

    if(movieName === ""){
        alert("Please enter a movie name");
        return;
    }

    const url = `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    const movieContainer = document.getElementById("movies");

    movieContainer.innerHTML = "";

    if(data.Response === "False"){
        movieContainer.innerHTML =
        "<h2>No movies found!</h2>";
        return;
    }

    data.Search.forEach(movie => {

        movieContainer.innerHTML += `
        <div class="movie-card">

            <img src="${movie.Poster}" alt="${movie.Title}">

            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p><strong>Year:</strong> ${movie.Year}</p>
                <p><strong>Type:</strong> ${movie.Type}</p>
                <p class="rating">⭐ IMDb Movie</p>
            </div>

        </div>
        `;
    });
}