import { baseURL } from "../api/http";

export async function loadAvailability() {
  try {
    const res = await fetch(
      baseURL + `/Availabilities/get_all_availabilities`,
      {
        cache: "no-store",
      }
    );
    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Error fetching availabilities:", error);
    // You can handle errors here, e.g., return an empty object or throw the error further
    return;
  }
}

export async function loadServicePrice() {
  try {
    const res = await fetch(baseURL + `/ServicePrices/get_all`, {
      cache: "no-store",
    });
    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    // You can handle errors here, e.g., return an empty object or throw the error further
    return;
  }
}
