const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
    button.textContent = button.classList.contains("selected") ? "♥" : "♡";
  });
});

document.getElementById("property-search").addEventListener("submit", (event) => {
  event.preventDefault();
  const type = document.getElementById("type-filter").value;
  const city = document.getElementById("city-filter").value;

  document.querySelectorAll(".property-card").forEach((card) => {
    const typeMatches = type === "الكل" || card.dataset.type === type;
    const cityMatches = city === "الكل" || card.dataset.city === city;
    card.classList.toggle("hidden", !(typeMatches && cityMatches));
  });

  document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "تم استلام الطلب";
  button.disabled = true;
  event.currentTarget.reset();
});
