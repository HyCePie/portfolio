const nijlenCentrum = [51.16096, 4.67008];

const kaart = L.map("contact-kaart").setView(nijlenCentrum, 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(kaart);

L.marker(nijlenCentrum)
    .addTo(kaart)
    .openPopup();
