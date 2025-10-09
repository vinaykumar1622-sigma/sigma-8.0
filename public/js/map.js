const map = L.map('map').setView([26.500000, 83.779999], 13); // Deoria center

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Deoria marker
L.marker([26.500000, 83.779999]).addTo(map)
    .bindPopup('Deoria, Uttar Pradesh')
    .openPopup();

    