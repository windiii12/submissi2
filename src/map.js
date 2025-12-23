import L from "leaflet";
import "leaflet/dist/leaflet.css";
import icon from "leaflet/dist/images/marker-icon.png";
import shadow from "leaflet/dist/images/marker-shadow.png";
import { getStories } from "./api.js";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: icon,
  shadowUrl: shadow,
});

export function showStoriesOnMap(token, mapId) {
  const map = L.map(mapId).setView([-2.5, 118], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
  }).addTo(map);

  getStories(token).then((stories) => {
    stories.forEach((s) => {
      if (s.lat && s.lon) {
        L.marker([s.lat, s.lon])
          .addTo(map)
          .bindPopup(`<strong>${s.name}</strong><br>${s.description}`);
      }
    });
  });
}

export function enablePickLocation(mapId, cb) {
  const map = L.map(mapId).setView([-2.5, 118], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
  }).addTo(map);

  let marker;
  map.on("click", (e) => {
    if (marker) map.removeLayer(marker);
    marker = L.marker(e.latlng).addTo(map);
    cb(e.latlng.lat, e.latlng.lng);
  });
}
