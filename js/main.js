
// ==========================
// Responsive Mobile Menu
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuToggle && navigation) {

    document.documentElement.classList.add("js-enabled");

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.textContent = isOpen ? "Close menu" : "Menu";

    });
}
