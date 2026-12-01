// Cart count
let cartCount = 0;
const cartCountEl = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount++;
    cartCountEl.textContent = cartCount;
  });
});

// Refresh
history.scrollRestoration = "manual";

window.addEventListener("load", function () {
  if (window.location.hash) {
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
  window.scrollTo({ top: 0, behavior: "instant" });
});
