import { RestaurantService } from "../../service/restaurant.service";
import { Restaurant } from "../../model/restaurant";
import { initAuth } from "../../../auth";

const restaurantService = new RestaurantService();

function loadRestaurants(): void {
  const ownerIdString = localStorage.getItem("id");
  const restaurantsContainer = document.querySelector(
    "#restaurantsContainer",
  ) as HTMLDivElement;

  if (!ownerIdString) {
    alert("You must be logged in to view your restaurants!");
    window.location.href = "../../../users/pages/login/login.html";
    return;
  }

  if (!restaurantsContainer) return;

  const ownerId = parseInt(ownerIdString);

  restaurantService
    .getAllForOwner(ownerId)
    .then((restaurants: Restaurant[]) => {
      restaurantsContainer.innerHTML = "";

      if (restaurants.length === 0) {
        const noRestaurantMsg = document.createElement("p");
        noRestaurantMsg.textContent =
          "You don't have any restaurants yet. Click 'Add restaurant' to create one.";
        restaurantsContainer.appendChild(noRestaurantMsg);
        return;
      }

      restaurants.forEach((restaurant: Restaurant) => {
        const card = document.createElement("div");
        card.className = "restaurant-card";

        const title = document.createElement("h3");
        title.textContent = restaurant.name;
        card.appendChild(title);

        const description = document.createElement("p");
        description.className = "restaurant-description";
        description.textContent = restaurant.description;
        card.appendChild(description);

        const capacity = document.createElement("p");
        capacity.innerHTML = `<strong>Capacity:</strong> ${restaurant.capacity}`;
        card.appendChild(capacity);

        const latitude = document.createElement("p");
        latitude.innerHTML = `<strong>Latitude:</strong> ${restaurant.latitude}`;
        card.appendChild(latitude);

        const longitude = document.createElement("p");
        longitude.innerHTML = `<strong>Longitude:</strong> ${restaurant.longitude}`;
        card.appendChild(longitude);

        const images = document.createElement("p");
        images.innerHTML = `<strong>Images:</strong> ${(restaurant.imageUrls || []).join(", ")}`;       
        card.appendChild(images);

        const statusLabel = document.createElement("p");
        const trenutniStatus = restaurant.status ? restaurant.status : "u pripremi";
        statusLabel.innerHTML = `<strong>Status:</strong> <span class="status-text">${trenutniStatus}</span>`;

        const statusSpan = statusLabel.querySelector(".status-text") as HTMLElement;
        if (trenutniStatus === "objavljeno") {
          statusSpan.classList.add("status-objavljeno");
        } else if (trenutniStatus === "zatvoreno") {
          statusSpan.classList.add("status-zatvoreno");
        } else {
          statusSpan.classList.add("status-u-pripremi");
        }
        card.appendChild(statusLabel);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "restaurant-actions";

        const editButton = document.createElement("button");
        editButton.className = "btn-edit";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          if (restaurant.id) {
            window.location.href = `/restaurants/pages/add-restaurant/add-restaurant.html?id=${restaurant.id}`;
          }
        });
        actionsDiv.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn-delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          if (restaurant.id) {
            const confirmDelete = confirm(
              `Are you sure you want to delete ${restaurant.name}?`,
            );
            if (confirmDelete) {
              restaurantService
                .delete(restaurant.id)
                .then(() => {
                  card.remove();
                })
                .catch((error) => {
                  alert("Failed to delete restaurant.");
                  console.error(error.status, error.message);
                });
            }
          }
        });
        actionsDiv.appendChild(deleteButton);

        card.appendChild(actionsDiv);
        restaurantsContainer.appendChild(card);
      });
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to load restaurants.");
    });
}

initAuth();
loadRestaurants();