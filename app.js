// Load user from localStorage
document.getElementById("user").textContent =
  localStorage.getItem("username") || "Guest";

// Save sample user
localStorage.setItem("username", "Djamware User");

// Geolocation
function getLocation() {
  navigator.geolocation.getCurrentPosition(pos => {
    document.getElementById("location").textContent =
      `${pos.coords.latitude}, ${pos.coords.longitude}`;
  });
}
