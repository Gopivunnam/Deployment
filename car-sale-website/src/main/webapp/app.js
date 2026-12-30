const cars = [...document.querySelectorAll(".car-card")];
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const fuelFilter = document.getElementById("fuelFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function filterCars() {
  const brand = brandFilter.value;
  const maxPrice = Number(priceFilter.value || 0);
  const fuel = fuelFilter.value;
  let visible = 0;
  cars.forEach(card => {
    const match = (!brand || card.dataset.brand === brand) &&
      (!maxPrice || Number(card.dataset.price) <= maxPrice) &&
      (!fuel || card.dataset.fuel === fuel);
    card.hidden = !match;
    if (match) visible++;
  });
  resultCount.textContent = `Showing ${visible} matching car${visible === 1 ? "" : "s"}`;
  emptyState.hidden = visible !== 0;
}

document.getElementById("searchButton").addEventListener("click", filterCars);
[brandFilter, priceFilter, fuelFilter].forEach(el => el.addEventListener("change", filterCars));

document.querySelectorAll(".heart").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("saved");
    button.textContent = button.classList.contains("saved") ? "♥" : "♡";
    showToast(button.classList.contains("saved") ? "Added to your favourites" : "Removed from your favourites");
  });
});

document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => showToast(`${button.dataset.car}: demo listing. Contact the seller to verify details.`));
});

document.getElementById("sellForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  showToast(`Thanks, ${data.get("name")}! This demo form does not send data yet.`);
  event.currentTarget.reset();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});