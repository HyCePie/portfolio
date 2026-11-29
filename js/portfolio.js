const melding = document.querySelector("#projecten-melding");
const legeMelding = document.querySelector("#projecten-leeg");
const foutMelding = document.querySelector("#projecten-fout");
const projectenLijst = document.querySelector("#projecten-lijst");
const sjabloon = document.querySelector("#project-template");

fetch("json/projecten.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP-fout: ${response.status}`);
        }
        return response.json();
    })
    .then((data) => {
        melding.hidden = true;

        const projecten = data.projecten;

        if (!Array.isArray(projecten) || projecten.length === 0) {
            legeMelding.classList.remove("hidden");
            return;
        }

        for (const project of projecten) {
            const kaart = sjabloon.content.cloneNode(true);

            const afbeelding = kaart.querySelector(".project-afbeelding");
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;

            kaart.querySelector(".project-titel").textContent = project.titel;
            kaart.querySelector(".project-samenvatting").textContent = project.samenvatting;

            const projectLinks = kaart.querySelectorAll(".project-link");
            for (const link of projectLinks) {
                link.href = project.link;
            }

            projectenLijst.append(kaart);
        }
    })
    .catch((fout) => {
        melding.hidden = true;
        foutMelding.classList.remove("hidden");
        console.error("De projecten konden niet worden opgehaald:", fout);
    });
