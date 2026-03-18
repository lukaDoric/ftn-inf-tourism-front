import { Tour } from "../../model/tour.model";
import { TourService } from "../../service/tour.service";

const tourService = new TourService();

function initializeForm(): void {
  const submitBtn = document.querySelector("#submitBtn") as HTMLButtonElement;
  const cancelBtn = document.querySelector("#cancelBtn") as HTMLButtonElement;
  const urlParams = new URLSearchParams(window.location.search);
  const tourId = urlParams.get("id");

  const formTitle = document.querySelector("h2");

  if (tourId) {
    if (formTitle) formTitle.textContent = "Update Your Tour";
    if (submitBtn) submitBtn.textContent = "Save changes";
    const statusContainer = document.querySelector(
      "#statusContainer",
    ) as HTMLDivElement;
    if (statusContainer) statusContainer.style.display = "flex";

    tourService
      .getById(parseInt(tourId))
      .then((tour) => {
        (document.querySelector("#name") as HTMLInputElement).value = tour.name;
        (document.querySelector("#description") as HTMLInputElement).value =
          tour.description;
        (document.querySelector("#maxGuests") as HTMLInputElement).value =
          tour.maxGuests.toString();
        const formattedDate = tour.dateTime.substring(0, 16);
        (document.querySelector("#dateTime") as HTMLInputElement).value =
          formattedDate;
        const statusSelect = document.querySelector(
          "#status",
        ) as HTMLSelectElement;
        if (statusSelect && tour.status) {
          statusSelect.value = tour.status;
        }
      })
      .catch((error) => {
        alert("Failed to load tour details.");
        console.error(error.status, error.message);
      });

    if (submitBtn) {
      submitBtn.addEventListener("click", updateTour);
    }
  } else {
    if (formTitle) formTitle.textContent = "Create a New Tour";
    if (submitBtn) submitBtn.addEventListener("click", saveNewTour);
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      window.location.href = "/tours/pages/tour-list/tour-list.html";
    });
  }
}

function collectData(): Tour | null {
  const guideIdString = localStorage.getItem("id");
  if (!guideIdString) {
    alert("You must be logged in to create a tour!");
    return;
  }
  const name = (document.querySelector("#name") as HTMLInputElement).value;
  const description = (
    document.querySelector("#description") as HTMLInputElement
  ).value;
  const dateTimeRaw = (document.querySelector("#dateTime") as HTMLInputElement)
    .value;
  const maxGuestsString = (
    document.querySelector("#maxGuests") as HTMLInputElement
  ).value;

  if (!name || !description || !dateTimeRaw || !maxGuestsString) {
    alert("Please fill in all fields");
    return;
  }
  const status = (document.querySelector("#status") as HTMLSelectElement).value;
  const dateTime = dateTimeRaw + ":00";
  const maxGuests = parseInt(maxGuestsString);
  const guideId = parseInt(guideIdString);

  return {
    name: name,
    description: description,
    dateTime: dateTime,
    maxGuests: maxGuests,
    guideId: guideId,
    status: status,
  };
}

function saveNewTour(): void {
  const newTour = collectData();
  if (!newTour) return;

  tourService
    .create(newTour)
    .then(() => {
      window.location.href = "/tours/pages/tour-list/tour-list.html";
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to add tour.");
    });
}

function updateTour(): void {
  const urlParams = new URLSearchParams(window.location.search);
  const tourId = urlParams.get("id");
  const tourData = collectData();

  if (!tourData || !tourId) return;

  tourData.id = parseInt(tourId);
  tourService
    .update(tourData)
    .then(() => {
      window.location.href = "/tours/pages/tour-list/tour-list.html";
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to update tour.");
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
