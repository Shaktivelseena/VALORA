const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const toast = document.getElementById("toast");
let cartCount = 0;
let toastTimer;

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount += 1;
    document.getElementById("cartCount").textContent = cartCount;
    showToast(`${button.dataset.product} added to your bag`);
  });
});

document.querySelectorAll(".wish").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
    button.textContent = button.classList.contains("selected") ? "♥" : "♡";
    showToast(button.classList.contains("selected") ? "Added to wishlist" : "Removed from wishlist");
  });
});

document.getElementById("productSearch").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    card.hidden = !card.dataset.name.toLowerCase().includes(query);
  });
});

document.getElementById("cartButton").addEventListener("click", () => {
  showToast(cartCount ? `Your bag has ${cartCount} item(s). Checkout will be added in the next phase.` : "Your shopping bag is empty");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Thank you for joining the VALORA list.");
  event.target.reset();
});
