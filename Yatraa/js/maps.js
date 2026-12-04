window.YatraaMaps = (function () {
  function renderDestinationMap(containerId, dest) {
    const el = document.getElementById(containerId);
    if (!el || !window.L) return null;

    const map = L.map(containerId, { scrollWheelZoom: false }).setView([dest.lat, dest.lon], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const bounds = [[dest.lat, dest.lon]];
    L.marker([dest.lat, dest.lon]).addTo(map).bindPopup(`<strong>${dest.name}</strong><br>${dest.hubs.rail}`);

    (dest.attractions || []).forEach((attr) => {
      if (attr.lat && attr.lon) {
        bounds.push([attr.lat, attr.lon]);
        L.marker([attr.lat, attr.lon])
          .addTo(map)
          .bindPopup(`<strong>${attr.name}</strong><br>${attr.cluster} · ${attr.duration}`);
      }
    });

    (dest.food || []).forEach((spot) => {
      if (spot.lat && spot.lon) {
        bounds.push([spot.lat, spot.lon]);
        L.circleMarker([spot.lat, spot.lon], { radius: 7, color: '#F5B95F', fillOpacity: 0.85 })
          .addTo(map)
          .bindPopup(`<strong>${spot.name}</strong><br>${spot.dish} (${spot.priceRange})`);
      }
    });

    if (bounds.length > 1) map.fitBounds(bounds, { padding: [32, 32] });
    return map;
  }

  return {
    renderDestinationMap
  };
})();
