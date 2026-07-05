// ==============================
// FAQ
// ==============================

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
        }

    });
});

// ==============================
// TMDB API
// ==============================

const API_KEY = "a903729976a298ddb3444c856f0db2b8";

const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const TRENDING =
`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;

const POPULAR =
`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

const TOP_RATED =
`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;

const ACTION =
`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`;

const COMEDY =
`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`;

const SEARCH_API =
`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

// ==============================
// Modal
// ==============================

const modal = document.getElementById("movieModal");

const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalDate = document.getElementById("modalDate");
const modalOverview = document.getElementById("modalOverview");

// ==============================
// Open Modal
// ==============================

function openModal(movie){

    modal.style.display = "flex";

    modalPoster.src = IMG_PATH + movie.poster_path;

    modalTitle.innerText = movie.title;

    modalRating.innerText = movie.vote_average;

    modalDate.innerText = movie.release_date;

    modalOverview.innerText = movie.overview;
    document.getElementById("watchTrailer").onclick = () => {
    openTrailer(movie.id);
};

}
// ==============================
// Load Movies
// ==============================

async function loadMovies(url, containerId) {

    const response = await fetch(url);
    const data = await response.json();

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    data.results.forEach((movie) => {

        if (!movie.poster_path) return;

        const img = document.createElement("img");

        img.src = IMG_PATH + movie.poster_path;

        img.classList.add("movie-poster");

        img.onclick = () => openModal(movie);

        container.appendChild(img);

    });

}

// ==============================
// Load All Categories
// ==============================

loadMovies(TRENDING, "trending");
loadMovies(POPULAR, "popular");
loadMovies(TOP_RATED, "topRated");
loadMovies(ACTION, "action");
loadMovies(COMEDY, "comedy");

// ==============================
// Search
// ==============================

const search = document.getElementById("search");

search.addEventListener("keyup", async (e) => {

    const query = e.target.value.trim();

    if (query === "") {

        loadMovies(TRENDING, "trending");
        loadMovies(POPULAR, "popular");
        loadMovies(TOP_RATED, "topRated");
        loadMovies(ACTION, "action");
        loadMovies(COMEDY, "comedy");

        return;
    }

    const response = await fetch(SEARCH_API + encodeURIComponent(query));
    const data = await response.json();

    document.getElementById("trending").innerHTML = "";

    data.results.forEach((movie) => {

        if (!movie.poster_path) return;

        const img = document.createElement("img");

        img.src = IMG_PATH + movie.poster_path;

        img.classList.add("movie-poster");

        img.onclick = () => openModal(movie);

        document.getElementById("trending").appendChild(img);

    });

    document.getElementById("popular").innerHTML = "";
    document.getElementById("topRated").innerHTML = "";
    document.getElementById("action").innerHTML = "";
    document.getElementById("comedy").innerHTML = "";

});
// ==============================
// Close Modal
// ==============================

const closeBtn = document.querySelector(".close");

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ==============================
// Trailer
// ==============================

async function openTrailer(movieId) {

    try {

        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
        );

        const data = await response.json();

        const trailer = data.results.find(
            video =>
                video.site === "YouTube" &&
                video.type === "Trailer"
        );

        if (trailer) {

            window.open(
                `https://www.youtube.com/watch?v=${trailer.key}`,
                "_blank"
            );

        } else {

            alert("Trailer not available.");

        }

    } catch (error) {

        console.log(error);

    }

}