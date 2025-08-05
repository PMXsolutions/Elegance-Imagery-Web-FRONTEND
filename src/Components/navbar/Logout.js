// "use client";
// import Cookies from "js-cookie";

export function Logout() {
  console.log("out");

  // Check if the window object is available (client-side)
  // if (typeof window !== "undefined") {
  //   // Remove cookies
  //   Cookies.remove("authToken");
  //   Cookies.remove("login");
  //   Cookies.remove("docProfile");
  //   Cookies.remove("patProfile");

  //   // Clear localStorage
  //   localStorage.clear();

  //   // Remove specific items if necessary (optional, since clear() removes everything)
  //   localStorage.removeItem("serviceType");
  //   localStorage.removeItem("selectedDate");
  //   localStorage.removeItem("selectedTime");
  //   localStorage.removeItem("saveTime");
  //   localStorage.removeItem("description");
  //   localStorage.removeItem("healthProTypeId");

  //   // Redirect to login page
  //   window.location.replace("/auth/login");
}

