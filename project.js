let exitPopup = document.getElementById("exit-popup");
let leaveBtn = document.getElementById("leave-btn");
let stayBtn = document.getElementById("stay-btn");

window.addEventListener("beforeunload", function (event) {
  event.preventDefault();
  event.returnValue = "";
  exitPopup.classList.remove("popup-hidden");
});

leaveBtn.addEventListener("click", function () {
  exitPopup.classList.add("popup-hidden");
  window.removeEventListener("beforeunload", () => {});
  window.location.href = "about:blank"; 
});

stayBtn.addEventListener("click", function () {
  exitPopup.classList.add("popup-hidden");
});

const movieCards = document.querySelectorAll('.movie-card');
const moviePopup = document.getElementById('movie-popup');
const downloadLink = document.getElementById('download-link');
const watchLink = document.getElementById('watch-link');
const closePopup = document.getElementById('close-popup');

movieCards.forEach(card => {
  card.addEventListener('click', () => {
    let downloadURL = card.getAttribute('data-download');
    let watchURL = card.getAttribute('data-watch');

    downloadLink.href = downloadURL;
    watchLink.href = watchURL;

    moviePopup.classList.remove('popup-hidden');
  });
});

closePopup.addEventListener('click', () => {
  moviePopup.classList.add('popup-hidden');
});














