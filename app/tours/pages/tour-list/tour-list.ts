import { TourService } from "../../service/tour.service";
import { Tour, TourResults } from "../../model/tour.model";

const tourService = new TourService();

function loadTours(): void {
  const guideIdString = localStorage.getItem("id");
  const toursContainer = document.querySelector(
    "#toursContainer",
  ) as HTMLDivElement;

  if (!guideIdString) {
    alert("You must be logged in to view your tours!.");
    window.location.href = "../../../users/pages/login/login.html";
    return;
  }

  if (!toursContainer) return;

  const guideId = parseInt(guideIdString);

  tourService
    .getAllForGuide(guideId)
    .then((results: TourResults) => {
      toursContainer.innerHTML = "";

      if (results.data.length === 0) {
        const noTourMsg = document.createElement("p");
        noTourMsg.textContent =
          "You don't have any tours yet. Click 'Add tour' to create one.";
        toursContainer.appendChild(noTourMsg);
        return;
      }
      results.data.forEach((tour: Tour) => {
        const card = document.createElement("div");
        card.className = "tour-card";

        const title = document.createElement("h3");
        title.textContent = tour.name;
        card.appendChild(title);

        const description = document.createElement("p");
        description.className = "tour-description";
        description.textContent = tour.description;
        card.appendChild(description);

        const date = document.createElement("p");
        date.innerHTML = `<strong>Date:</strong> ${tour.dateTime.replace("T", " ")}`;
        card.appendChild(date);

        const guests = document.createElement("p");
        guests.innerHTML = `<strong>Max Guests:</strong> ${tour.maxGuests}`;
        card.appendChild(guests);

        const statusLabel = document.createElement("p");
        const trenutniStatus = tour.status ? tour.status : "u pripremi";
        statusLabel.innerHTML = `<strong>Status:</strong> <span class="status-text">${trenutniStatus}</span>`;
        const statusSpan = statusLabel.querySelector(
          ".status-text",
        ) as HTMLElement;
        if (trenutniStatus === "objavljeno") {
          statusSpan.classList.add("status-objavljeno");
        } else if (trenutniStatus === "otkazano") {
          statusSpan.classList.add("status-otkazano");
        } else {
          statusSpan.classList.add("status-u-pripremi");
        }
        card.appendChild(statusLabel);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "tour-actions";

        const editButton = document.createElement("button");
        editButton.className = "btn-edit";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          if (tour.id) {
            window.location.href = `/tours/pages/add-tour/add-tour.html?id=${tour.id}`;
          }
        });
        actionsDiv.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn-delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          if (tour.id) {
            const confirmDelete = confirm(
              `Are you sure you want to delete ${tour.name}?`,
            );
            if (confirmDelete) {
              tourService
                .delete(tour.id)
                .then(() => {
                  card.remove();
                })
                .catch((error) => {
                  alert("Failed to delete tour.");
                  console.error(error.status, error.message);
                });
            }
          }
        });
        actionsDiv.appendChild(deleteButton);

        card.appendChild(actionsDiv);

        toursContainer.appendChild(card);
      });
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to load tours.");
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

document.addEventListener("DOMContentLoaded", loadTours);
