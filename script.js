"use strict";

const API_URL = "https://dog.ceo/api/breeds/image/random";

const elements = {
  image: document.getElementById("dog-image"),
  status: document.getElementById("status"),
  button: document.getElementById("new-dog"),
};

// ---------- API ----------
function requestDogUrl() {
  return fetch(API_URL)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => data.message);
}

// Resolves only once the photo itself has downloaded
function loadImage(url) {
  return new Promise((resolve, reject) => {
    elements.image.onload = resolve;
    elements.image.onerror = () => reject(new Error("Image failed to load"));
    elements.image.src = url;
  });
}

// ---------- UI states ----------
function showLoading() {
  elements.status.textContent = "Loading...";
  elements.status.hidden = false;
  elements.image.hidden = true;
  elements.button.disabled = true;
}

function showDog() {
  elements.status.hidden = true;
  elements.image.hidden = false;
}

function showError(error) {
  console.error(error);
  elements.status.textContent = "Error fetching dog. Try again!";
  elements.status.hidden = false;
  elements.image.hidden = true;
}

// ---------- Controller ----------
function fetchDog() {
  showLoading();

  requestDogUrl()
    .then(loadImage)
    .then(showDog)
    .catch(showError)
    .finally(() => {
      elements.button.disabled = false;
    });
}

elements.button.addEventListener("click", fetchDog);
fetchDog(); // load a dog when the page opens