const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#hoofdnavigatie");
const projectsToggle = document.querySelector("#projecten-toggle");
const projectsSubmenu = document.querySelector("#projecten-submenu");

function setSubmenuOpen(open) {
    if (!projectsToggle || !projectsSubmenu) {
        return;
    }

    projectsToggle.setAttribute("aria-expanded", String(open));
    projectsSubmenu.hidden = !open;
    projectsSubmenu.classList.toggle("hidden", !open);
}

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        navigation.classList.toggle("hidden", isOpen);

        if (isOpen) {
            setSubmenuOpen(false);
        }
    });
}

if (projectsToggle && projectsSubmenu) {
    projectsToggle.addEventListener("click", function () {
        const isOpen = projectsToggle.getAttribute("aria-expanded") === "true";
        setSubmenuOpen(!isOpen);
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
        return;
    }

    const submenuIsOpen =
        projectsToggle &&
        projectsToggle.getAttribute("aria-expanded") === "true";

    const mobileMenuIsOpen =
        menuToggle &&
        menuToggle.getAttribute("aria-expanded") === "true";

    if (submenuIsOpen) {
        setSubmenuOpen(false);
        projectsToggle.focus();
    } else if (mobileMenuIsOpen) {
        menuToggle.setAttribute("aria-expanded", "false");
        navigation.classList.add("hidden");
        menuToggle.focus();
    }
});
