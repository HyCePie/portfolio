const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const maanIcoon = document.getElementById("maan-icoon");
const zonIcoon = document.getElementById("zon-icoon");

function zetModus(donker) {
    html.classList.toggle("dark", donker);

    if (knop) {
        maanIcoon.classList.toggle("hidden", donker);
        zonIcoon.classList.toggle("hidden", !donker);
    }
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;

zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}
