
// Ouvrir et fermer le menu sur téléphone
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    const isOpen = navbar.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

// Fermer le menu après avoir choisi une rubrique
const links = document.querySelectorAll(".navbar a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
});

// Afficher automatiquement l'année
document.getElementById("year").textContent =
    new Date().getFullYear();
