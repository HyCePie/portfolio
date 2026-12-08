const nijlenCentrum = [51.16096, 4.67008];

const kaart = L.map("contact-kaart").setView(nijlenCentrum, 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(kaart);

// Benadruk de omgeving van Nijlen met een transparant blauw gebied.
L.circle(nijlenCentrum, {
    color: "#4F8CFF",
    fillColor: "#4F8CFF",
    fillOpacity: 0.18,
    weight: 2,
    radius: 500
}).addTo(kaart);

// Gebruik het eigen DB-logo in plaats van de standaard Leaflet-pin.
const logoIcon = L.icon({
    iconUrl: "images/logo.svg",
    iconSize: [64, 43],
    iconAnchor: [32, 22],
    popupAnchor: [0, -22]
});

L.marker(nijlenCentrum, {
    icon: logoIcon,
    alt: "DB-logo",
})
    .addTo(kaart);
