// Assignments:

// Remove all advertising blocks from the page (the right-hand side of the website).

// Change the movie genre from "Comedy" to "Drama".

// Change the background image of the movie poster to bg.jpg, located in the img folder.
// Implement this using JavaScript only.

// Generate the list of movies on the page using the data from this JavaScript file.
// Sort the movies alphabetically.

// Add numbering to the displayed movies.

"use strict";

const movieDB = {
  movies: [
    "Logan",
    "Justice League",
    "La La Land",
    "Whiplash",
    "Scott Pilgrim vs. the World",
  ],
};

const adv = document.querySelectorAll(".promo__adv img"),
  genreName = document.querySelector(".promo__genre"),
  moviePoster = document.querySelector(".promo__bg"),
  movieList = document.querySelector(".promo__interactive-list");

adv.forEach((item) => {
  item.style.display = "none";
});

genreName.textContent = "Drama";

moviePoster.style.backgroundImage = "url('../img/bg.jpg')";

movieList.innerHTML = "";

movieDB.movies.sort();

movieDB.movies.forEach((item, i) => {
  movieList.innerHTML += `
        <li class="promo__interactive-item">${i + 1} ${item}
            <div class="delete"></div>
        </li>
      `;
});
