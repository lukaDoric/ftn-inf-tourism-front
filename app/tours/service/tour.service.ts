import { Tour } from "../model/tour.model";
export class TourService {
  private apiUrl: string;

  constructor() {
    this.apiUrl = "http://localhost:5105/api/tours";
  }

  create(tour: Tour): Promise<Tour> {
    return fetch(this.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tour),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorMessage) => {
            throw { status: response.status, message: errorMessage };
          });
        }
        return response.json();
      })
      .then((createdTour: Tour) => {
        return createdTour;
      })
      .catch((error) => {
        console.log("Error creating tour:", error.status, error.message);
        throw error;
      });
  }
}
