const huidigJaar = new Date().getFullYear();

for (const plek of document.querySelectorAll("[data-jaar]")) {
    plek.textContent = huidigJaar;
}

const menuKnop = document.querySelector("#menu-toggle");
const navigatie = document.querySelector("#hoofdnavigatie");
const portfolioMenu = document.querySelector(".portfolio-menu");

if (menuKnop) {
    const portfolioLink = portfolioMenu.querySelector("a");

    menuKnop.addEventListener("click", function () {
        const gesloten = navigatie.classList.toggle("hidden");
        menuKnop.setAttribute("aria-expanded", String(!gesloten));
    });

    portfolioMenu.addEventListener("focusin", function () {
        portfolioMenu.classList.remove("gesloten");
    });

    portfolioMenu.addEventListener("mouseenter", function () {
        portfolioMenu.classList.remove("gesloten");
    });

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;

        if (portfolioMenu.matches(":focus-within, :hover") && !portfolioMenu.classList.contains("gesloten")) {
            portfolioLink.focus();
            portfolioMenu.classList.add("gesloten");
        } else if (menuKnop.getAttribute("aria-expanded") === "true") {
            navigatie.classList.add("hidden");
            menuKnop.setAttribute("aria-expanded", "false");
            menuKnop.focus();
        }
    });
}
