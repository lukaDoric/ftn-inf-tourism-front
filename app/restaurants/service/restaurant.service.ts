import { Restaurant } from "../model/restaurant";

export class RestaurantService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = "http://localhost:5105/api/restaurants";
  }

  create(restaurant: Restaurant): Promise<Restaurant> {
    return fetch(this.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(restaurant),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((createdRestaurant: Restaurant) => {
        return createdRestaurant;
      })
      .catch((error) => {
        console.log("Error creating restaurant:", error.status, error.message);
        throw error;
      });
  }

  getAllForOwner(ownerId: number): Promise<Restaurant[]> {
    const url = `${this.apiUrl}?ownerId=${ownerId}`;
    return fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((restaurants: Restaurant[]) => {
        return restaurants;
      })
      .catch((error) => {
        console.log("Error fetching restaurants:", error.status, error.message);
        throw error;
      });
  }

  getById(id: number): Promise<Restaurant> {
    return fetch(this.apiUrl + "/" + id)
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((restaurant: Restaurant) => {
        return restaurant;
      })
      .catch((error) => {
        console.log("Error fetching restaurant:", error.status, error.message);
        throw error;
      });
  }

  update(restaurant: Restaurant): Promise<Restaurant> {
    return fetch(this.apiUrl + "/" + restaurant.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(restaurant),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((updatedRestaurant: Restaurant) => {
        return updatedRestaurant;
      })
      .catch((error) => {
        console.log("Error updating restaurant:", error.status, error.message);
        throw error;
      });
  }

  delete(id: number): Promise<void> {
    return fetch(this.apiUrl + "/" + id, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
      })
      .catch((error) => {
        console.log("Error deleting restaurant:", error.status, error.message);
        throw error;
      });
  }
}