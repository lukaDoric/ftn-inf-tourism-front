import { initAuth } from "../../../auth";
import { Restaurant } from "../../model/restaurant";
import { RestaurantService } from "../../service/restaurant.service";

const restaurantService = new RestaurantService();

function initializeForm(): void {
  const submitBtn = document.querySelector("#submitBtn") as HTMLButtonElement;
  const cancelBtn = document.querySelector("#cancelBtn") as HTMLButtonElement;
  const urlParams = new URLSearchParams(window.location.search);
  const restaurantId = urlParams.get("id");

  const formTitle = document.querySelector("h2");

  if (restaurantId) {
    if (formTitle) formTitle.textContent = "Update Your Restaurant";
    if (submitBtn) submitBtn.textContent = "Save changes";

    const statusContainer = document.querySelector(
      "#statusContainer",
    ) as HTMLDivElement;
    if (statusContainer) statusContainer.style.display = "flex";

    restaurantService
      .getById(parseInt(restaurantId))
      .then((restaurant) => {
        (document.querySelector("#name") as HTMLInputElement).value =
          restaurant.name;
        (document.querySelector("#description") as HTMLInputElement).value =
          restaurant.description;
        (document.querySelector("#capacity") as HTMLInputElement).value =
          restaurant.capacity.toString();
        (document.querySelector("#imageUrls") as HTMLInputElement).value =
          restaurant.imageUrls.join(", ");
        (document.querySelector("#latitude") as HTMLInputElement).value =
          restaurant.latitude.toString();
        (document.querySelector("#longitude") as HTMLInputElement).value =
          restaurant.longitude.toString();

        const statusSelect = document.querySelector(
          "#status",
        ) as HTMLSelectElement;
        if (statusSelect && restaurant.status) {
          statusSelect.value = restaurant.status;
        }
      })
      .catch((error) => {
        alert("Failed to load restaurant details.");
        console.error(error.status, error.message);
      });

    if (submitBtn) {
      submitBtn.addEventListener("click", updateRestaurant);
    }
  } else {
    if (formTitle) formTitle.textContent = "Create a New Restaurant";
    if (submitBtn) submitBtn.addEventListener("click", saveNewRestaurant);
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      window.location.href =
        "/restaurants/pages/restaurant-list/restaurant-list.html";
    });
  }
}

function collectData(): Restaurant | null {
  const ownerIdString = localStorage.getItem("id");
  if (!ownerIdString) {
    alert("You must be logged in to create a restaurant!");
    return null;
  }

  const name = (document.querySelector("#name") as HTMLInputElement).value;
  const description = (
    document.querySelector("#description") as HTMLInputElement
  ).value;
  const capacityString = (
    document.querySelector("#capacity") as HTMLInputElement
  ).value;
  const imageUrlsRaw = (
    document.querySelector("#imageUrls") as HTMLInputElement
  ).value;
  const latitudeString = (
    document.querySelector("#latitude") as HTMLInputElement
  ).value;
  const longitudeString = (
    document.querySelector("#longitude") as HTMLInputElement
  ).value;

  if (
    !name ||
    !description ||
    !capacityString ||
    !imageUrlsRaw ||
    !latitudeString ||
    !longitudeString
  ) {
    alert("Please fill in all fields");
    return null;
  }

  const status = (document.querySelector("#status") as HTMLSelectElement).value;
  const capacity = parseInt(capacityString);
  const latitude = parseFloat(latitudeString);
  const longitude = parseFloat(longitudeString);
  const ownerId = parseInt(ownerIdString);
  const imageUrls = imageUrlsRaw.split(",").map((url) => url.trim());
  const imageUrl = imageUrls[0];

    return {
    name: name,
    description: description,
    capacity: capacity,
    imageUrl: imageUrl,
    latitude: latitude,
    longitude: longitude,
    ownerId: ownerId,
    status: status,
    };
}

function saveNewRestaurant(): void {
  const newRestaurant = collectData();
  if (!newRestaurant) return;

  restaurantService
    .create(newRestaurant)
    .then(() => {
      window.location.href =
        "/restaurants/pages/restaurant-list/restaurant-list.html";
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to add restaurant.");
    });
}

function updateRestaurant(): void {
  const urlParams = new URLSearchParams(window.location.search);
  const restaurantId = urlParams.get("id");
  const restaurantData = collectData();

  if (!restaurantData || !restaurantId) return;

  restaurantData.id = parseInt(restaurantId);
  restaurantService
    .update(restaurantData)
    .then(() => {
      window.location.href =
        "/restaurants/pages/restaurant-list/restaurant-list.html";
    })
    .catch((error) => {
      console.error(error.status, error.message);
      alert("Failed to update restaurant.");
    });
}

initAuth();
initializeForm();