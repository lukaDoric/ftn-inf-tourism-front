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
document.addEventListener("DOMContentLoaded", initializeForm);
