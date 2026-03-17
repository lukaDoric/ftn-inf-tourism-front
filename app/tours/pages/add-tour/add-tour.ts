import { Tour } from "../../model/tour.model";
import { TourService } from "../../service/tour.service";

const tourService = new TourService();

function initializeForm(): void {
  const submitBtn = document.querySelector("#submitBtn") as HTMLButtonElement;
  const cancelBtn = document.querySelector("#cancelBtn") as HTMLButtonElement;

  if (submitBtn) {
    submitBtn.addEventListener("click", submitForm);
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }
}

function submitForm(): void {
  const guideIdString = localStorage.getItem("id");
  if (!guideIdString) {
    alert("You must be logged in to create a tour!");
    return;
  }
  const guideId = parseInt(guideIdString);

  const name = (document.querySelector("#name") as HTMLInputElement).value;
  const description = (
    document.querySelector("#description") as HTMLInputElement
  ).value;
  const dateTime = (document.querySelector("#dateTime") as HTMLInputElement)
    .value;
  const maxGuestsString = (
    document.querySelector("#maxGuests") as HTMLInputElement
  ).value;

  if (!name || !description || !dateTime || !maxGuestsString) {
    alert("Please fill in all fields");
    return;
  }
  const maxGuests = parseInt(maxGuestsString);
  const newTour: Tour = {
    name: name,
    description: description,
    dateTime: dateTime,
    maxGuests: maxGuests,
    guideId: guideId,
  };

  tourService
    .create(newTour)
    .then(() => {
      window.location.href = "/index.html";
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to add tour.");
    });
}

//LOGIN
const loginLink = document.querySelector("#login") as HTMLElement;
const logoutLink = document.querySelector("#logout") as HTMLElement;

function setUserLoginState(isLoggedIn: boolean) {
  if (loginLink && logoutLink) {
    if (isLoggedIn) {
      loginLink.style.display = "none";
      logoutLink.style.display = "block";
    } else {
      loginLink.style.display = "block";
      logoutLink.style.display = "none";
    }
  }
}

function handleLogout() {
  localStorage.removeItem("username");
  localStorage.removeItem("role");
  localStorage.removeItem("id");

  setUserLoginState(false);

  window.location.href = "/index.html";
}

function checkLoginStatus() {
  const username = localStorage.getItem("username");
  if (username) {
    setUserLoginState(true);
  } else {
    setUserLoginState(false);
  }
}

const logoutElement = document.querySelector("#logout");
if (logoutElement) {
  logoutElement.addEventListener("click", handleLogout);
}

checkLoginStatus();

document.addEventListener("DOMContentLoaded", initializeForm);
