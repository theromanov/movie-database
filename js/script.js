// 1. Implement the functionality so that after filling out the form and clicking the "Confirm" button, a new movie is added to the list. The page should not reload.

// The new movie must also be added to movieDB.movies.

// To get the input value, access it using input.value.

//    P.S. There are several ways to solve this task. Any working solution is acceptable.

// 2. If the movie title is longer than 21 characters, truncate it and add three dots (...).

// 3. When clicking the trash bin icon, the corresponding movie should be removed from the list. (This one is challenging.)

// 4. If the "Make it a favorite" checkbox is checked in the form, output the following message to the console:

// "Adding a favorite movie"

// 5. Movies must be sorted alphabetically.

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
  movieList = document.querySelector(".promo__interactive-list"),
  addForm = document.querySelector("form.add"),
  addInput = addForm.querySelector(".adding__input"),
  addCheckbox = addForm.querySelector("[type='checkbox']");

function addNewFilm(form, checkbox, films, parent) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let newFilm = addInput.value;

    if (newFilm.length > 21) {
      newFilm = `${newFilm.substring(0, 22)}...`;
    }

    if (checkbox.checked) {
      console.log("added our favorite movie");
    }

    films.push(newFilm);

    createMovieList(films, parent);
    form.reset();
  });
}

function deleteAdv(advArray) {
  advArray.forEach((item) => {
    item.style.display = "none";
  });
}

function changeContent(genre, poster) {
  genre.textContent = "Drama";

  poster.style.backgroundImage = "url('../img/bg.jpg')";
}

function createMovieList(films, parent) {
  parent.innerHTML = "";

  films.sort();

  films.forEach((item, i) => {
    parent.innerHTML += `
        <li class="promo__interactive-item">${i + 1} ${item}
            <div class="delete"></div>
        </li>
      `;
  });

  document.querySelectorAll(".delete").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      btn.parentElement.remove();
      films.splice(i, 1);

      createMovieList(films, parent);
    });
  });
}

addNewFilm(addForm, addCheckbox, movieDB.movies, movieList);
deleteAdv(adv);
changeContent(genreName, moviePoster);
createMovieList(movieDB.movies, movieList);
